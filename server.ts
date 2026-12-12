import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Ephemeral fallback secrets ensure dev/preview runs without hardcoded literals
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const OTP_SECRET = process.env.OTP_SECRET || crypto.randomBytes(32).toString('hex');

interface OtpEntry {
  otpHash: string;
  name: string;
  expiresAt: number;
  lastSentAt: number;
  attempts: number;
}

interface LessonProgressRecord {
  lessonId: number;
  bestScore: number;
  totalQuestions: number;
  lastAttemptDate: string;
  lastAnswers: Record<string, number>;
}

interface StudentProfile {
  name: string;
  mobile: string;
  createdAt: string;
  progress: Record<number, LessonProgressRecord>;
}

interface SessionPayload {
  sub: string;
  name: string;
  iat: number;
  exp: number;
}

const otpStore = new Map<string, OtpEntry>();
const studentStore = new Map<string, StudentProfile>();
const revokedTokenHashes = new Set<string>();

function normalizeMobile(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.replace(/[\s()-]/g, '');
  if (/^\d{10}$/.test(cleaned)) {
    return cleaned;
  }
  if (/^0\d{10}$/.test(cleaned)) {
    return cleaned.slice(1);
  }
  if (/^\+91\d{10}$/.test(cleaned)) {
    return cleaned.slice(3);
  }
  if (/^\+[1-9]\d{9,14}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}

function sanitizeName(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim().replace(/\s+/g, ' ');
  if (trimmed.length < 2 || trimmed.length > 60) return null;
  return trimmed;
}

function hashOtp(mobile: string, otp: string): string {
  return crypto.createHmac('sha256', OTP_SECRET).update(`${mobile}:${otp}`).digest('hex');
}

function signSessionToken(payload: SessionPayload): string {
  const body = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verifySessionToken(token: string): SessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  if (!body || !sig) return null;

  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  if (revokedTokenHashes.has(tokenHash)) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(body)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as SessionPayload;
    if (
      !parsed ||
      typeof parsed.sub !== 'string' ||
      typeof parsed.name !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

interface AuthenticatedRequest extends Request {
  auth?: SessionPayload;
  rawToken?: string;
}

function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  const payload = verifySessionToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Invalid or expired session.' });
    return;
  }
  req.auth = payload;
  req.rawToken = token;
  next();
}

async function createAppServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/auth/send-otp', (req: Request, res: Response) => {
    const mobile = normalizeMobile(req.body?.mobile);
    const name = sanitizeName(req.body?.name);

    if (!name) {
      res.status(400).json({ error: 'Please enter your full name (2 to 60 characters).' });
      return;
    }
    if (!mobile) {
      res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
      return;
    }

    const existing = otpStore.get(mobile);
    const now = Date.now();
    if (existing && now - existing.lastSentAt < 25_000) {
      const waitSeconds = Math.ceil((25_000 - (now - existing.lastSentAt)) / 1000);
      res.status(429).json({ error: `Please wait ${waitSeconds}s before requesting another OTP.` });
      return;
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    otpStore.set(mobile, {
      otpHash: hashOtp(mobile, otp),
      name,
      expiresAt: now + 5 * 60 * 1000,
      lastSentAt: now,
      attempts: 0,
    });

    const maskedMobile =
      mobile.length >= 4
        ? `${'*'.repeat(Math.max(0, mobile.length - 4))}${mobile.slice(-4)}`
        : mobile;

    res.json({
      ok: true,
      maskedMobile,
      expiresInSeconds: 300,
      // Returned for preview/sandbox testing when no external SMS provider is attached
      previewOtp: otp,
    });
  });

  app.post('/api/auth/verify-otp', (req: Request, res: Response) => {
    const mobile = normalizeMobile(req.body?.mobile);
    const name = sanitizeName(req.body?.name);
    const otpRaw = typeof req.body?.otp === 'string' ? req.body.otp.trim() : '';

    if (!mobile || !/^\d{6}$/.test(otpRaw)) {
      res.status(400).json({ error: 'Enter a valid mobile number and 6-digit OTP.' });
      return;
    }

    const record = otpStore.get(mobile);
    if (!record) {
      res.status(400).json({ error: 'No active OTP found. Please request a new OTP.' });
      return;
    }

    if (Date.now() > record.expiresAt) {
      otpStore.delete(mobile);
      res.status(400).json({ error: 'OTP has expired. Please request a new code.' });
      return;
    }

    if (record.attempts >= 5) {
      otpStore.delete(mobile);
      res.status(429).json({ error: 'Too many incorrect attempts. Please request a new OTP.' });
      return;
    }

    const candidateHash = Buffer.from(hashOtp(mobile, otpRaw), 'hex');
    const storedHash = Buffer.from(record.otpHash, 'hex');

    if (
      candidateHash.length !== storedHash.length ||
      !crypto.timingSafeEqual(candidateHash, storedHash)
    ) {
      record.attempts += 1;
      res.status(401).json({ error: 'Incorrect OTP. Please try again.' });
      return;
    }

    otpStore.delete(mobile);

    const finalName = name || record.name;
    let profile = studentStore.get(mobile);
    if (!profile) {
      profile = {
        name: finalName,
        mobile,
        createdAt: new Date().toISOString(),
        progress: {},
      };
      studentStore.set(mobile, profile);
    } else {
      profile.name = finalName;
    }

    const now = Date.now();
    const token = signSessionToken({
      sub: mobile,
      name: profile.name,
      iat: now,
      exp: now + 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      token,
      user: {
        name: profile.name,
        mobile: profile.mobile,
        progress: profile.progress,
      },
    });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const mobile = req.auth!.sub;
    const profile = studentStore.get(mobile) || {
      name: req.auth!.name,
      mobile,
      createdAt: new Date().toISOString(),
      progress: {},
    };
    res.json({
      user: {
        name: profile.name,
        mobile: profile.mobile,
        progress: profile.progress,
      },
    });
  });

  app.post('/api/auth/logout', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    if (req.rawToken) {
      const tokenHash = crypto.createHash('sha256').update(req.rawToken).digest('hex');
      revokedTokenHashes.add(tokenHash);
    }
    res.json({ ok: true });
  });

  app.post('/api/progress', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const mobile = req.auth!.sub;
    const lessonId = Number(req.body?.lessonId);
    const bestScore = Number(req.body?.bestScore);
    const totalQuestions = Number(req.body?.totalQuestions);

    if (
      !Number.isInteger(lessonId) ||
      lessonId < 1 ||
      lessonId > 12 ||
      !Number.isInteger(totalQuestions) ||
      totalQuestions < 1 ||
      totalQuestions > 150 ||
      !Number.isInteger(bestScore) ||
      bestScore < 0 ||
      bestScore > totalQuestions
    ) {
      res.status(400).json({ error: 'Invalid lesson score payload.' });
      return;
    }

    const rawAnswers = req.body?.lastAnswers;
    const cleanAnswers: Record<string, number> = {};
    if (rawAnswers && typeof rawAnswers === 'object' && !Array.isArray(rawAnswers)) {
      const entries = Object.entries(rawAnswers).slice(0, 150);
      for (const [k, v] of entries) {
        if (/^\d{1,2}-\d{1,2}$/.test(k) && typeof v === 'number' && v >= 0 && v <= 3) {
          cleanAnswers[k] = v;
        }
      }
    }

    let profile = studentStore.get(mobile);
    if (!profile) {
      profile = {
        name: req.auth!.name,
        mobile,
        createdAt: new Date().toISOString(),
        progress: {},
      };
      studentStore.set(mobile, profile);
    }

    const existing = profile.progress[lessonId];
    const nextBest = existing ? Math.max(existing.bestScore, bestScore) : bestScore;
    profile.progress[lessonId] = {
      lessonId,
      bestScore: nextBest,
      totalQuestions,
      lastAttemptDate: new Date().toISOString(),
      lastAnswers: cleanAnswers,
    };

    res.json({ progress: profile.progress });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response, next: NextFunction) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createAppServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
