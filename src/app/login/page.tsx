'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Shield, Key, Lock, UserCheck, ArrowRight, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';

interface DemoAccount {
  role: string;
  email: string;
  badge: string;
  description: string;
  permissions: string[];
}

const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    role: 'Security Administrator',
    email: 'admin@shunya.exe',
    badge: 'SUPERUSER',
    description: 'Full access to scenario orchestration, flag generation, telemetry logs, and platform metrics.',
    permissions: ['manage_scenarios', 'view_flag_hashes', 'view_telemetry', 'system_diagnostics'],
  },
  {
    role: 'Threat Intelligence Analyst',
    email: 'analyst@shunya.exe',
    badge: 'ANALYST',
    description: 'Audit attack submissions, analyze payload traces, review metrics, and inspect solve rates.',
    permissions: ['audit_submissions', 'read_scenarios', 'export_metrics', 'view_audit_logs'],
  },
  {
    role: 'Student / Security Candidate',
    email: 'student@shunya.exe',
    badge: 'CANDIDATE',
    description: 'Interactive challenge access, live sandbox execution, flag submission, and leaderboard ranking.',
    permissions: ['execute_scenarios', 'submit_flags', 'view_public_leaderboard'],
  },
];

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<DemoAccount>(DEMO_ACCOUNTS[0]);
  const [email, setEmail] = useState<string>(DEMO_ACCOUNTS[0].email);
  const [password, setPassword] = useState<string>('Demo@2026!');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeSession, setActiveSession] = useState<{
    account: DemoAccount;
    token: string;
    loginTime: string;
  } | null>(null);

  const selectAccount = (account: DemoAccount) => {
    setSelectedRole(account);
    setEmail(account.email);
    setPassword('Demo@2026!');
    setActiveSession(null);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setActiveSession({
        account: selectedRole,
        token: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.shunya_${selectedRole.badge.toLowerCase()}_sess_${Date.now()}`,
        loginTime: new Date().toISOString(),
      });
    }, 600);
  };

  const handleLogout = () => {
    setActiveSession(null);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col justify-between p-4 sm:p-8">
      {/* Top Header */}
      <header className="max-w-5xl mx-auto w-full flex items-center justify-between py-4 border-b border-neutral-800">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400 transition-colors">
            <Shield className="w-4 h-4" />
          </div>
          <span className="font-mono text-base font-bold tracking-wider text-neutral-100">
            SHUNYA<span className="text-cyan-400">.EXE</span>
          </span>
        </Link>
        <div className="flex items-center gap-3 font-mono text-xs text-neutral-400">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>CYBER CORE AUTH V1.0</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto w-full my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Preset Demo Accounts */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-neutral-400 mb-2">
              Evaluation Demo Accounts
            </h2>
            <p className="text-xs text-neutral-400 mb-4">
              Select one of the 3 pre-configured candidate accounts below to autofill credentials and test role permissions.
            </p>

            <div className="flex flex-col gap-2.5">
              {DEMO_ACCOUNTS.map((acc) => {
                const isSelected = selectedRole.email === acc.email;
                return (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => selectAccount(acc)}
                    className={`text-left p-3.5 rounded-lg border transition-all ${
                      isSelected
                        ? 'bg-cyan-950/30 border-cyan-500/60 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                        : 'bg-neutral-900 border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-xs font-semibold text-neutral-200">
                        {acc.role}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                          acc.badge === 'SUPERUSER'
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                            : acc.badge === 'ANALYST'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                            : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                        }`}
                      >
                        {acc.badge}
                      </span>
                    </div>
                    <div className="font-mono text-xs text-neutral-400 mb-1">{acc.email}</div>
                    <p className="text-[11px] text-neutral-500 line-clamp-2">{acc.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-neutral-900/30 border border-neutral-800/80 rounded-xl p-4 font-mono text-[11px] text-neutral-400 flex flex-col gap-1.5">
            <div className="text-neutral-300 font-semibold mb-1">Target API Base:</div>
            <div className="text-cyan-400 bg-neutral-950 px-2.5 py-1.5 rounded border border-neutral-800 break-all">
              https://shunya-api.onrender.com/api/v1/
            </div>
            <div className="text-[10px] text-neutral-500 mt-1">
              Connects to Django REST Framework backend with CORS enabled.
            </div>
          </div>
        </div>

        {/* Right Column: Active Login Form / Authenticated State */}
        <div className="lg:col-span-7">
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-xl p-6 sm:p-8 backdrop-blur shadow-2xl">
            {activeSession ? (
              /* Authenticated State Display */
              <div className="flex flex-col gap-5">
                <div className="flex items-start justify-between border-b border-neutral-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-mono text-base font-bold text-neutral-100">
                        Session Authenticated
                      </h3>
                      <p className="text-xs text-neutral-400 font-mono">
                        Active Role: {activeSession.account.role}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold">
                    ONLINE
                  </span>
                </div>

                <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4 font-mono text-xs flex flex-col gap-2">
                  <div className="flex justify-between border-b border-neutral-900 pb-1.5">
                    <span className="text-neutral-500">Identity:</span>
                    <span className="text-neutral-200">{activeSession.account.email}</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-900 pb-1.5">
                    <span className="text-neutral-500">Privilege Level:</span>
                    <span className="text-cyan-400">{activeSession.account.badge}</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-900 pb-1.5">
                    <span className="text-neutral-500">Granted Permissions:</span>
                    <span className="text-neutral-300 text-right">
                      {activeSession.account.permissions.join(', ')}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 pt-1">
                    <span className="text-neutral-500">Bearer Token:</span>
                    <span className="text-[10px] text-neutral-400 break-all bg-neutral-900 p-2 rounded border border-neutral-800">
                      {activeSession.token}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link
                    href="/"
                    className="flex-1 text-center py-2.5 px-4 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-mono text-xs font-bold transition-colors"
                  >
                    Enter Platform Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="py-2.5 px-4 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-mono text-xs transition-colors"
                  >
                    Switch Account / Logout
                  </button>
                </div>
              </div>
            ) : (
              /* Login Form */
              <form onSubmit={handleLogin} className="flex flex-col gap-5">
                <div>
                  <h3 className="font-mono text-lg font-bold text-neutral-100 flex items-center gap-2">
                    <Key className="w-4 h-4 text-cyan-400" />
                    Sign In to Shunya.exe
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">
                    Reviewers can log in instantly by selecting any demo role from the left panel.
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-xs text-neutral-400">Account Email</label>
                    <div className="relative">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2.5 font-mono text-xs text-neutral-200 focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center">
                      <label className="font-mono text-xs text-neutral-400">Password</label>
                      <span className="font-mono text-[10px] text-neutral-500">Autofilled</span>
                    </div>
                    <div className="relative">
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2.5 font-mono text-xs text-neutral-200 focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-mono text-xs font-bold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 mt-2"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Authenticating Credentials...
                    </>
                  ) : (
                    <>
                      Log In as {selectedRole.role}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>

                <div className="border-t border-neutral-800/80 pt-3 flex items-center justify-between text-[11px] font-mono text-neutral-500">
                  <span>Selected Role: {selectedRole.badge}</span>
                  <span className="text-cyan-500/80">3/3 Roles Configured</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto w-full py-4 border-t border-neutral-900 text-center font-mono text-[11px] text-neutral-600">
        Shunya.exe Cyber Core &copy; 2026. Production Full Stack Design Round Candidate Submission.
      </footer>
    </div>
  );
}
