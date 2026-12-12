import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, KeyRound, Phone, User } from 'lucide-react';
import { StudentUser } from '../types/maths';

interface LoginPageProps {
  onSuccess: (token: string | null, user: StudentUser) => void;
  onGoHome: () => void;
  existingUser: StudentUser | null;
  onLogout: () => void;
}

interface LocalOtpChallenge {
  mobile: string;
  name: string;
  otpHash: string;
  expiresAt: number;
  lastSentAt: number;
  attempts: number;
}

function normalizeMobileInput(raw: string): string | null {
  const cleaned = raw.replace(/[\s()-]/g, '');
  if (/^\d{10}$/.test(cleaned)) return cleaned;
  if (/^0\d{10}$/.test(cleaned)) return cleaned.slice(1);
  if (/^\+91\d{10}$/.test(cleaned)) return cleaned.slice(3);
  if (/^\+[1-9]\d{9,14}$/.test(cleaned)) return cleaned;
  return null;
}

function maskMobileNumber(mobile: string): string {
  if (mobile.length < 4) return mobile;
  return `${'*'.repeat(Math.max(0, mobile.length - 4))}${mobile.slice(-4)}`;
}

function generateSecureOtp(): string {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return String(100000 + (arr[0] % 900000));
  }
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function digestOtp(mobile: string, otp: string): Promise<string> {
  const payload = `${mobile}:${otp}`;
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(payload);
    const buffer = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return payload;
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeoutMs = 6000
): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onSuccess,
  onGoHome,
  existingUser,
  onLogout,
}) => {
  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [name, setName] = useState(existingUser?.name || '');
  const [mobile, setMobile] = useState(existingUser?.mobile || '');
  const [otp, setOtp] = useState('');
  const [maskedMobile, setMaskedMobile] = useState('');
  const [previewOtp, setPreviewOtp] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<'server' | 'local'>('server');
  const [localChallenge, setLocalChallenge] = useState<LocalOtpChallenge | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((c) => Math.max(0, c - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const startLocalOtpChallenge = async (trimmedName: string, normalizedMobile: string) => {
    const now = Date.now();
    if (
      localChallenge &&
      localChallenge.mobile === normalizedMobile &&
      now - localChallenge.lastSentAt < 25_000
    ) {
      const waitSeconds = Math.ceil((25_000 - (now - localChallenge.lastSentAt)) / 1000);
      setError(`Please wait ${waitSeconds}s before requesting another OTP.`);
      return;
    }

    const generatedOtp = generateSecureOtp();
    const otpHash = await digestOtp(normalizedMobile, generatedOtp);

    setLocalChallenge({
      mobile: normalizedMobile,
      name: trimmedName,
      otpHash,
      expiresAt: now + 5 * 60 * 1000,
      lastSentAt: now,
      attempts: 0,
    });
    setAuthMode('local');
    setMaskedMobile(maskMobileNumber(normalizedMobile));
    setPreviewOtp(generatedOtp);
    setCooldown(30);
    setStep('otp');
  };

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);

    const trimmedName = name.trim().replace(/\s+/g, ' ');
    const normalizedMobile = normalizeMobileInput(mobile);

    if (trimmedName.length < 2 || trimmedName.length > 60) {
      setError('Please enter your name (2 to 60 characters).');
      return;
    }
    if (!normalizedMobile) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetchWithTimeout('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmedName, mobile: normalizedMobile }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (res.ok) {
          setAuthMode('server');
          setLocalChallenge(null);
          setMaskedMobile(data.maskedMobile || maskMobileNumber(normalizedMobile));
          setPreviewOtp(data.previewOtp || null);
          setCooldown(30);
          setStep('otp');
          return;
        }
        if (res.status === 400 || res.status === 429) {
          setError(data.error || 'Could not send OTP.');
          return;
        }
      }

      // Static/serverless host without persistent API (e.g., Vercel static build)
      await startLocalOtpChallenge(trimmedName, normalizedMobile);
    } catch {
      await startLocalOtpChallenge(trimmedName, normalizedMobile);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim().replace(/\s+/g, ' ');
    const normalizedMobile = normalizeMobileInput(mobile);
    const trimmedOtp = otp.trim();

    if (!normalizedMobile) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^\d{6}$/.test(trimmedOtp)) {
      setError('Enter the 6-digit OTP code.');
      return;
    }

    if (authMode === 'local') {
      if (!localChallenge || localChallenge.mobile !== normalizedMobile) {
        setError('No active OTP found. Please request a new OTP.');
        return;
      }
      if (Date.now() > localChallenge.expiresAt) {
        setLocalChallenge(null);
        setError('OTP has expired. Please request a new code.');
        return;
      }
      if (localChallenge.attempts >= 5) {
        setLocalChallenge(null);
        setError('Too many incorrect attempts. Please request a new OTP.');
        return;
      }

      const candidateHash = await digestOtp(normalizedMobile, trimmedOtp);
      if (candidateHash !== localChallenge.otpHash) {
        setLocalChallenge((prev) =>
          prev ? { ...prev, attempts: prev.attempts + 1 } : null
        );
        setError('Incorrect OTP. Please try again.');
        return;
      }

      setLocalChallenge(null);
      onSuccess(null, {
        name: trimmedName || localChallenge.name,
        mobile: normalizedMobile,
        progress: {},
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetchWithTimeout('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          mobile: normalizedMobile,
          otp: trimmedOtp,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (res.ok) {
          onSuccess(data.token, data.user);
          return;
        }
        if (res.status === 400 || res.status === 401 || res.status === 429) {
          setError(data.error || 'Incorrect OTP.');
          return;
        }
      }
      setError('Verification service unavailable. Please tap Resend OTP.');
    } catch {
      setError('Connection interrupted. Please tap Resend OTP.');
    } finally {
      setLoading(false);
    }
  };

  if (existingUser) {
    const completedLessons = Object.keys(existingUser.progress || {}).length;
    return (
      <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-10">
        <section className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-7 space-y-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Signed In</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-900">{existingUser.name}</h1>
            <p className="text-sm text-slate-500 font-mono tabular-nums">{existingUser.mobile}</p>
          </div>

          <p className="text-sm text-slate-600 tabular-nums">
            Progress saved for <strong className="text-slate-900">{completedLessons}</strong> of 12
            lessons.
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onGoHome}
              className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <span>Go to Home</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          </div>

          <div className="pt-4 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-500">Created by Inbaraj</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10 bg-[#F8FAFC]">
      <section className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-sky-700">XII Mathematics · Volumes 1 &amp; 2</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {step === 'details' ? 'Student Sign In' : 'Verify OTP'}
          </h1>
          <p className="text-sm text-slate-600">
            {step === 'details'
              ? 'Enter your name and mobile number to sign in with OTP.'
              : `Enter the 6-digit code sent to ${maskedMobile}.`}
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-sm text-rose-800 font-medium"
          >
            {error}
          </div>
        )}

        {step === 'details' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="student-name" className="block text-xs font-semibold text-slate-700">
                Your Name
              </label>
              <div className="relative">
                <User
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="student-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  maxLength={60}
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="student-mobile"
                className="block text-xs font-semibold text-slate-700"
              >
                Mobile Number
              </label>
              <div className="relative">
                <Phone
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="student-mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full pl-10 pr-4 py-2.5 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-5 py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 disabled:opacity-50 rounded-xl transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <span>{loading ? 'Sending OTP...' : 'Send OTP'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            {previewOtp && (
              <div className="p-3 bg-sky-50 border border-sky-200 rounded-xl flex items-center justify-between gap-2">
                <span className="text-xs text-sky-900">
                  OTP: <strong className="font-mono text-sm tracking-widest">{previewOtp}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setOtp(previewOtp)}
                  className="px-2.5 py-1 text-xs font-semibold text-sky-700 bg-white border border-sky-200 hover:bg-sky-100 rounded-md cursor-pointer"
                >
                  Auto-fill
                </button>
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="otp-code" className="block text-xs font-semibold text-slate-700">
                Enter 6-Digit OTP
              </label>
              <div className="relative">
                <KeyRound
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="otp-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="6-digit OTP"
                  className="w-full pl-10 pr-4 py-2.5 text-base font-mono tracking-[0.2em] tabular-nums bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 rounded-xl transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <span>{loading ? 'Verifying...' : 'Sign In & Continue'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => {
                  setStep('details');
                  setOtp('');
                  setError(null);
                }}
                className="text-slate-600 hover:text-slate-900 font-medium cursor-pointer"
              >
                Edit Number
              </button>
              <button
                type="button"
                disabled={cooldown > 0 || loading}
                onClick={() => handleSendOtp()}
                className="text-sky-700 hover:underline disabled:text-slate-400 font-semibold cursor-pointer tabular-nums"
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP'}
              </button>
            </div>
          </form>
        )}

        <div className="pt-4 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-500">Created by Inbaraj</p>
        </div>
      </section>
    </main>
  );
};
