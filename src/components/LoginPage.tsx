import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, KeyRound, Phone, User } from 'lucide-react';
import { StudentUser } from '../types/maths';

interface LoginPageProps {
  onSuccess: (token: string, user: StudentUser) => void;
  onMaybeLater: () => void;
  existingUser: StudentUser | null;
  onLogout: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onSuccess,
  onMaybeLater,
  existingUser,
  onLogout,
}) => {
  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [name, setName] = useState(existingUser?.name || '');
  const [mobile, setMobile] = useState(existingUser?.mobile || '');
  const [otp, setOtp] = useState('');
  const [maskedMobile, setMaskedMobile] = useState('');
  const [previewOtp, setPreviewOtp] = useState<string | null>(null);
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

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const cleanedMobile = mobile.replace(/[\s()-]/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^\d{10}$/.test(cleanedMobile) && !/^\+[1-9]\d{9,14}$/.test(cleanedMobile)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmedName, mobile: cleanedMobile }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not send OTP.');
        return;
      }
      setMaskedMobile(data.maskedMobile || cleanedMobile);
      setPreviewOtp(data.previewOtp || null);
      setCooldown(30);
      setStep('otp');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedOtp = otp.trim();
    if (!/^\d{6}$/.test(trimmedOtp)) {
      setError('Enter the 6-digit OTP code.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          mobile: mobile.replace(/[\s()-]/g, ''),
          otp: trimmedOtp,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Incorrect OTP.');
        return;
      }
      onSuccess(data.token, data.user);
    } catch {
      setError('Network error while verifying OTP.');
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
              onClick={onMaybeLater}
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

        <div className="pt-4 border-t border-slate-100 flex flex-col items-center gap-2 text-center">
          <button
            type="button"
            onClick={onMaybeLater}
            className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:underline cursor-pointer"
          >
            Maybe later, go to Home Page
          </button>
          <p className="text-xs text-slate-500">Created by Inbaraj</p>
        </div>
      </section>
    </main>
  );
};
