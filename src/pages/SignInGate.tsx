import { useState } from 'react';
import { Loader2, Mail, Zap } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { useAuth, appleEnabled } from '../lib/auth';
import { authErrorKey } from '../lib/authErrors';
import { EmailAuthForm } from '../components/EmailAuthForm';
import { Logo } from '../components/Logo';

/** Wraps converter pages: they need a signed-in user. `bypass` lets public pages (hub, File Transfer) through. */
export function SignInGate({ children, bypass = false }: { children: React.ReactNode; bypass?: boolean }) {
  const { session, loading } = useAuth();

  if (bypass) return <>{children}</>;
  if (loading) return <GateSplash />;
  if (!session) return <SignInGateScreen />;
  return <>{children}</>;
}

function GateSplash() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6">
      <Logo variant="converter" className="h-20 w-20 animate-pulse drop-shadow-[0_0_24px_rgba(0,240,255,0.6)]" />
      <span className="inline-block h-1 w-40 animate-spin rounded-full border-2 border-neon/30 border-t-neon" role="status" aria-label="loading" />
    </div>
  );
}

function SignInGateScreen() {
  const { t, lang } = useI18n();
  const { signInWithProvider, configured } = useAuth();
  const [busy, setBusy] = useState<'google' | 'apple' | null>(null);
  const [error, setError] = useState('');
  const [showEmail, setShowEmail] = useState(false);

  const start = async (provider: 'google' | 'apple') => {
    setError('');
    setBusy(provider);
    try {
      await signInWithProvider(provider);
    } catch (e) {
      setError(t(authErrorKey(e)));
      setBusy(null);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/4 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-neon/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[320px] w-[420px] rounded-full bg-electric/15 blur-[110px]" />
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,240,255,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.16) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 65% 55% at 50% 45%, black 25%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 55% at 50% 45%, black 25%, transparent 75%)',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-md animate-fadeUp">
        <span className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-neon/40 bg-neon/10 shadow-neonSoft">
          <Logo className="h-14 w-14 drop-shadow-[0_0_20px_rgba(0,240,255,0.6)]" />
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          BaBa<span className="text-neon drop-shadow-[0_0_14px_rgba(0,240,255,0.7)]">Pro</span> Converter
        </h1>
        <p className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold text-neon">
          <Zap className="h-4 w-4" />
          {t('auth.gateTitle')}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{t('auth.gateSubtitle')}</p>

        <div className="glass-card neon-border mt-8 rounded-3xl p-6 sm:p-8">
          {showEmail ? (
            <EmailAuthForm onCancel={() => setShowEmail(false)} />
          ) : (
            <>
              <button
                type="button"
                onClick={() => start('google')}
                disabled={busy !== null}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#1f2430] transition-all duration-200 hover:shadow-[0_0_24px_rgba(255,255,255,0.25)] disabled:opacity-50"
              >
                {busy === 'google' ? <Loader2 className="h-5 w-5 animate-spin" /> : <GoogleGlyph />}
                {t('auth.google')}
              </button>
              {appleEnabled && (
<button
                type="button"
                onClick={() => start('apple')}
                disabled={busy !== null}
                className="mt-4 flex w-full items-center justify-center gap-3 rounded-xl border border-neon/40 bg-black px-6 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:shadow-[0_0_24px_rgba(0,240,255,0.35)] disabled:opacity-50"
              >
                {busy === 'apple' ? <Loader2 className="h-5 w-5 animate-spin" /> : <AppleGlyph />}
                {t('auth.apple')}
              </button>
)}
              {!configured && !error && <p className="mt-4 text-xs font-semibold text-warn">{t('auth.notConfigured')}</p>}
              {error && <p className="mt-4 text-sm font-semibold text-danger">{error}</p>}
              <button
                type="button"
                onClick={() => setShowEmail(true)}
                className="mt-6 flex w-full items-center justify-center gap-2 text-sm font-semibold text-neon transition-colors hover:text-neon/80"
              >
                <Mail className="h-4 w-4" />
                {t('auth.emailSignIn')}
              </button>
            </>
          )}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-muted">{t('auth.unlimitedNote')}</p>
        <p className="mt-1 text-[11px] text-muted/70">
          {lang === 'tr' ? 'Devam ederek kullanım koşullarını kabul etmiş olursunuz.' : 'By continuing you agree to the terms of service.'}
        </p>
      </div>
    </div>
  );
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <path fill="#EA4335" d="M12 5.04c1.62 0 3.06.56 4.2 1.64l3.12-3.12C17.46 1.8 14.96.75 12 .75 7.62.75 3.84 3.28 2.04 6.96l3.66 2.84C6.56 7.13 9.02 5.04 12 5.04z" />
      <path fill="#4285F4" d="M23.25 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.32c-.27 1.48-1.12 2.73-2.39 3.58l3.57 2.77c2.09-1.93 3.75-4.77 3.75-8.59z" />
      <path fill="#FBBC05" d="M5.71 14.2a7.2 7.2 0 0 1 0-4.4L2.04 6.96a11.26 11.26 0 0 0 0 10.08l3.67-2.84z" />
      <path fill="#34A853" d="M12 23.25c3.04 0 5.6-1 7.46-2.72l-3.57-2.77c-.99.66-2.26 1.06-3.89 1.06-2.98 0-5.44-2.09-6.3-4.76l-3.66 2.84c1.8 3.68 5.58 6.35 9.96 6.35z" />
    </svg>
  );
}

function AppleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" aria-hidden>
      <path d="M16.37 12.77c.03 3.26 2.86 4.34 2.89 4.36-.02.08-.45 1.55-1.49 3.06-.9 1.31-1.83 2.61-3.3 2.64-1.44.03-1.9-.86-3.55-.86-1.65 0-2.16.83-3.52.89-1.41.05-2.48-1.42-3.39-2.72-1.84-2.66-3.25-7.52-1.36-10.8.94-1.63 2.61-2.66 4.43-2.69 1.39-.03 2.7.93 3.55.93.85 0 2.44-1.15 4.11-.98.7.03 2.67.28 3.93 2.13-.1.06-2.34 1.37-2.3 4.04M13.66 3.5c.75-.91 1.25-2.17 1.12-3.42-1.08.04-2.38.72-3.16 1.62-.69.8-1.3 2.09-1.14 3.32 1.2.09 2.43-.61 3.18-1.52" />
    </svg>
  );
}
