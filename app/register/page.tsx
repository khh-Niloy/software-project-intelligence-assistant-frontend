'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { registerAccount } from '../../lib/api';

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Compute simple visual password strength indicator
  const passwordStrength = React.useMemo(() => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  }, [password]);

  const strengthLabels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = [
    'bg-slate-200',
    'bg-rose-500',
    'bg-amber-500',
    'bg-blue-500',
    'bg-emerald-500',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setToastMessage('Passwords do not match. Please verify.');
      setTimeout(() => setToastMessage(null), 4000);
      return;
    }
    try {
      const invitationToken = new URLSearchParams(window.location.search).get('invitationToken') || undefined;
      await registerAccount({ name: fullName, email, password, organizationName: invitationToken ? undefined : organizationName, invitationToken });
      window.location.href = '/';
    } catch (error) {
      setToastMessage(error instanceof Error ? error.message : 'Registration failed');
      setTimeout(() => setToastMessage(null), 5000);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 md:p-8 bg-[#eef2f9] bg-[radial-gradient(ellipse_85%_75%_at_10%_15%,rgba(215,230,255,0.9),transparent_65%),radial-gradient(ellipse_75%_70%_at_90%_22%,rgba(255,238,225,0.85),transparent_60%),radial-gradient(ellipse_80%_65%_at_50%_92%,rgba(235,241,252,0.95),transparent_70%)] relative overflow-hidden font-sans selection:bg-neutral-200 selection:text-black">
      {/* Background Soft Glow Accents */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-300/35 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-sky-200/25 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Demo Toast */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl border text-xs shadow-xl backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-200 bg-white/95 border-slate-200 text-slate-800">
          <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Central Register Card */}
      <div className="w-full max-w-md relative z-10 py-4">
        {/* Back Link */}
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors group cursor-pointer"
          >
            <div className="w-6 h-6 rounded-lg bg-white/80 border border-slate-200/80 flex items-center justify-center text-slate-600 group-hover:border-slate-300 group-hover:bg-white shadow-2xs transition-all">
              <ArrowLeft className="w-3.5 h-3.5" />
            </div>
            <span>Back to DevMind Workspace</span>
          </Link>
        </div>

        <div className="bg-white/85 backdrop-blur-2xl rounded-[32px] border border-white/90 shadow-[0_25px_70px_rgba(115,130,165,0.12)] p-6 sm:p-8">
          {/* Header Brand */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center p-1.5 shrink-0">
                <Image
                  src="/logo.png"
                  alt="DevMind Logo"
                  width={30}
                  height={30}
                  className="object-contain"
                  priority
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h1 className="text-base font-bold text-slate-900 tracking-tight">
                    DevMind
                  </h1>
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-slate-100 border border-slate-200/80 text-slate-600 font-semibold">
                    RAG
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Intelligence Platform
                </p>
              </div>
            </div>

            <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-full">
              Register
            </span>
          </div>

          {/* Form Welcome Header */}
          <div className="pt-6 pb-5">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Create an account
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Start querying project docs and analyzing codebases with RAG intelligence.
            </p>
          </div>

          {/* Register Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Full Name */}
            {!new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search).has('invitationToken') && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Organization name</label>
                <input required value={organizationName} onChange={(e) => setOrganizationName(e.target.value)} placeholder="Your organization" className="w-full px-3 py-2.5 bg-white border border-slate-200/90 rounded-xl text-xs text-slate-800 outline-none" />
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Full name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Developer"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white/70 hover:bg-white focus:bg-white border border-slate-200/90 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 outline-none transition-all shadow-2xs"
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Work email address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="developer@company.com"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white/70 hover:bg-white focus:bg-white border border-slate-200/90 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 outline-none transition-all shadow-2xs"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full pl-10 pr-10 py-2.5 bg-white/70 hover:bg-white focus:bg-white border border-slate-200/90 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 outline-none transition-all shadow-2xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {password.length > 0 && (
                <div className="mt-2 space-y-1">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4].map((step) => (
                      <div
                        key={step}
                        className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                          passwordStrength >= step
                            ? strengthColors[passwordStrength]
                            : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] text-slate-500 flex justify-between">
                    <span>Password strength:</span>
                    <span className="font-semibold capitalize">
                      {strengthLabels[passwordStrength]}
                    </span>
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Confirm password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat your password"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white/70 hover:bg-white focus:bg-white border border-slate-200/90 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 outline-none transition-all shadow-2xs"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/30 active:scale-[0.99] transition-all cursor-pointer mt-2"
            >
              <span>Create DevMind Account</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Footer Navigation */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-500">
              Already have an account?{' '}
              <Link
                href="/login"
                className="font-semibold text-blue-600 hover:text-blue-700 hover:underline transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Security Info Footer */}
        <div className="mt-4 text-center">
          <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>Developer-grade security & isolated repository indexing</span>
          </p>
        </div>
      </div>
    </div>
  );
}
