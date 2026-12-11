import React, { useState, MouseEvent } from 'react';
import {
  Lock, User, AtSign, Mail, ArrowRight, Sparkles, Loader2, AlertCircle,
  Eye, EyeOff, Check, X, ShieldCheck,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import {
  validateUsername, validateName, validateEmail, validatePassword, validateConfirm,
  passwordChecks, passwordStrength,
} from '../lib/validation';

const INPUT_BASE =
  'w-full bg-bg/50 border rounded-xl py-3 pl-12 text-text placeholder:text-muted/50 focus:ring-1 outline-none transition-all shadow-sm';
const inputClass = (hasError: boolean, extraRight = 'pr-4') =>
  `${INPUT_BASE} ${extraRight} ${
    hasError ? 'border-error focus:border-error focus:ring-error' : 'border-border focus:border-primary focus:ring-primary'
  }`;

const STRENGTH_COLORS = ['bg-border', 'bg-error', 'bg-amber-500', 'bg-lime-500', 'bg-emerald-500'];

type FieldName = 'name' | 'email' | 'username' | 'password' | 'confirm';

function FieldShell({
  label, optional, icon, error, children,
}: {
  label: string;
  optional?: boolean;
  icon: React.ReactNode;
  error: string | null;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-muted ml-1">
        {label} {optional && <span className="text-muted/60 font-normal">(optional)</span>}
      </label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted group-focus-within:text-primary transition-colors">
          {icon}
        </div>
        {children}
      </div>
      {error && (
        <p className="text-xs text-error ml-1 flex items-center gap-1" role="alert">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
}

export function Signup() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const errors: Record<FieldName, string | null> = {
    name: validateName(name),
    email: validateEmail(email),
    username: validateUsername(username),
    password: validatePassword(password, username),
    confirm: validateConfirm(password, confirm),
  };
  const isValid = Object.values(errors).every((e) => e === null);
  // Show a field's error once the user has left it (or tried to submit).
  const shown = (f: FieldName) => (touched[f] ? errors[f] : null);
  const touch = (f: FieldName) => setTouched((t) => ({ ...t, [f]: true }));

  const checks = passwordChecks(password, username);
  const strength = passwordStrength(password, username);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!e.currentTarget) return;
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Subtle tilt for a more natural feel. Reduced further to 3 to match the visual feel of the shorter Login box.
    const rotateX = ((y - centerY) / centerY) * -3;
    const rotateY = ((x - centerX) / centerX) * 3;

    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, username: true, password: true, confirm: true });
    if (!isValid) {
      setError('Please fix the highlighted fields.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await api.signup(username.trim(), password, confirm, name.trim() || undefined, email.trim() || undefined);
      navigate('/app/dashboard', { replace: true });
    } catch (err: any) {
      setError(err.message || 'Sign up failed');
    } finally {
      setLoading(false);
    }
  };

  const eyeButton = (visible: boolean, toggle: () => void, label: string) => (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted hover:text-primary transition-colors"
      tabIndex={-1}
    >
      {visible ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
    </button>
  );

  return (
    <div className="min-h-screen bg-bg flex flex-col md:flex-row">
      {/* Left branding panel — desktop only */}
      <div className="hidden md:flex md:w-2/5 bg-gradient-to-br from-primary to-primary-dark flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-[-10%] right-[-10%] w-96 h-96 rounded-full bg-white" />
          <div className="absolute bottom-[-5%] left-[-5%] w-72 h-72 rounded-full bg-white" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-serif font-semibold text-xl">Lectra AI</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-6">
            Start learning smarter today
          </h1>
          <p className="text-white/80 text-base leading-relaxed max-w-sm">
            Create a free account and upload your first lecture recording to get transcripts, notes, quizzes, and more.
          </p>
        </div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15">
            <Sparkles className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">Free · No card required · NUCES CFD</span>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col justify-start overflow-y-auto px-6 py-10 sm:px-10 md:px-12 lg:px-16">
        {/* Mobile logo */}
        <div className="flex items-center gap-2 mb-8 md:hidden">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-white" />
          </div>
          <span className="font-serif font-semibold text-lg text-text">Lectra AI</span>
        </div>

        <div className="w-full max-w-sm mx-auto md:mx-0">
          <h2 className="text-2xl sm:text-3xl font-bold text-text mb-1">Create account</h2>
          <p className="text-muted text-sm mb-8">Join Lectra AI and transform how you learn</p>

          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-error/30 bg-error-light px-4 py-3 text-sm text-error" role="alert">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <FieldShell label="Full Name" optional icon={<User className="w-5 h-5" />} error={shown('name')}>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onBlur={() => touch('name')}
                      autoComplete="name"
                      maxLength={60}
                      className={inputClass(!!shown('name'))}
                      placeholder="John Doe"
                    />
                  </FieldShell>

                  <FieldShell label="Email" optional icon={<Mail className="w-5 h-5" />} error={shown('email')}>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onBlur={() => touch('email')}
                      autoComplete="email"
                      maxLength={254}
                      className={inputClass(!!shown('email'))}
                      placeholder="john@nuces.edu.pk"
                    />
                  </FieldShell>

                  <FieldShell label="Username" icon={<AtSign className="w-5 h-5" />} error={shown('username')}>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      onBlur={() => touch('username')}
                      autoComplete="username"
                      maxLength={20}
                      className={inputClass(!!shown('username'))}
                      placeholder="your_username"
                    />
                  </FieldShell>
                  <p className="-mt-3 text-xs text-muted/70 ml-1">
                    3-20 characters, starts with a letter. Letters, numbers, _ and . only.
                  </p>

                  <FieldShell label="Password" icon={<Lock className="w-5 h-5" />} error={shown('password')}>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onBlur={() => touch('password')}
                      autoComplete="new-password"
                      maxLength={128}
                      className={inputClass(!!shown('password'), 'pr-12')}
                      placeholder="••••••••"
                    />
                    {eyeButton(showPassword, () => setShowPassword((v) => !v), showPassword ? 'Hide password' : 'Show password')}
                  </FieldShell>

                  {password && (
                    <div className="-mt-2 space-y-3" aria-live="polite">
                      <div className="flex items-center gap-3">
                        <div className="flex flex-1 gap-1.5">
                          {[1, 2, 3, 4].map((i) => (
                            <div
                              key={i}
                              className={`h-1.5 flex-1 rounded-full transition-colors ${
                                i <= strength.score ? STRENGTH_COLORS[strength.score] : 'bg-border'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs font-medium text-muted w-20 text-right">{strength.label}</span>
                      </div>
                      <ul className="grid grid-cols-1 gap-1">
                        {checks.map((c) => (
                          <li
                            key={c.id}
                            className={`flex items-center gap-2 text-xs transition-colors ${
                              c.ok ? 'text-emerald-600' : 'text-muted'
                            }`}
                          >
                            {c.ok ? <Check className="w-3.5 h-3.5 shrink-0" /> : <X className="w-3.5 h-3.5 shrink-0 opacity-50" />}
                            {c.label}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <FieldShell label="Confirm Password" icon={<ShieldCheck className="w-5 h-5" />} error={shown('confirm')}>
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      onBlur={() => touch('confirm')}
                      autoComplete="new-password"
                      maxLength={128}
                      className={inputClass(!!shown('confirm'), 'pr-12')}
                      placeholder="••••••••"
                    />
                    {eyeButton(showConfirm, () => setShowConfirm((v) => !v), showConfirm ? 'Hide confirmation' : 'Show confirmation')}
                  </FieldShell>
                  {confirm && !errors.confirm && (
                    <p className="-mt-3 text-xs text-emerald-600 ml-1 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Passwords match
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-2 bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <span>Create account</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="mt-6 text-center text-sm text-muted">
                    Already have an account?{' '}
                    <Link to="/login" className="font-semibold text-primary hover:text-primary-dark transition-colors">
                      Sign in
                    </Link>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
