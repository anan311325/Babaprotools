import { ArrowRight, QrCode, Link2, Hash } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useI18n } from '../i18n/I18nProvider';
import { Link } from '../router/Router';
import { PageShell, usePageTitle } from '../ui/Common';

const CONVERSIONS = ['PNG → JPG', 'JPG → PDF', 'PDF → DOCX', 'MP4 → MP3'];

/** An animated neon "arm" that grows out of the hub. `dir` is the direction light travels. */
function Arm({ side }: { side: 'left' | 'right' }) {
  const rev = side === 'left';
  return (
    <svg viewBox="0 0 200 48" preserveAspectRatio="none" className="hidden h-12 w-full lg:block" aria-hidden>
      <defs>
        <linearGradient id={`arm-${side}`} x1={rev ? '1' : '0'} x2={rev ? '0' : '1'} y1="0" y2="0">
          <stop offset="0" stopColor="#00f0ff" stopOpacity="0.9" />
          <stop offset="1" stopColor={side === 'left' ? '#ff2bd6' : '#8b5cf6'} stopOpacity="0.9" />
        </linearGradient>
        <filter id={`glow-${side}`} x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="2.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d="M0 24 H200" stroke={`url(#arm-${side})`} strokeWidth="2.5" opacity="0.35" filter={`url(#glow-${side})`} />
      <path d="M0 24 H200" stroke={`url(#arm-${side})`} strokeWidth="2.5" className={rev ? 'flow-line-rev' : 'flow-line'} filter={`url(#glow-${side})`} />
      <circle cx={rev ? 4 : 196} cy="24" r="4" fill="#00f0ff" filter={`url(#glow-${side})`} />
    </svg>
  );
}

/** Y-shaped connector for small screens: one trunk from the hub splits into two arms. */
function YConnector() {
  return (
    <svg viewBox="0 0 300 90" className="mx-auto -mt-3 h-24 w-full max-w-md lg:hidden" aria-hidden>
      <defs>
        <linearGradient id="y-l" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#00f0ff" />
          <stop offset="1" stopColor="#ff2bd6" />
        </linearGradient>
        <linearGradient id="y-r" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#00f0ff" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
        <filter id="y-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d="M150 0 V26 C150 52 70 46 70 90" fill="none" stroke="url(#y-l)" strokeWidth="2.5" opacity="0.35" filter="url(#y-glow)" />
      <path d="M150 0 V26 C150 52 230 46 230 90" fill="none" stroke="url(#y-r)" strokeWidth="2.5" opacity="0.35" filter="url(#y-glow)" />
      <path d="M150 0 V26 C150 52 70 46 70 90" fill="none" stroke="url(#y-l)" strokeWidth="2.5" className="flow-line" filter="url(#y-glow)" />
      <path d="M150 0 V26 C150 52 230 46 230 90" fill="none" stroke="url(#y-r)" strokeWidth="2.5" className="flow-line" filter="url(#y-glow)" />
      <circle cx="150" cy="26" r="4.5" fill="#00f0ff" filter="url(#y-glow)" />
    </svg>
  );
}

function ServiceCard({
  to,
  variant,
  title,
  desc,
  cta,
  chips,
  accent,
}: {
  to: string;
  variant: 'converter' | 'transfer';
  title: string;
  desc: string;
  cta: string;
  chips: React.ReactNode;
  accent: 'cyan' | 'magenta';
}) {
  const glow = accent === 'cyan' ? 'hover:shadow-[0_0_50px_-8px_rgba(0,240,255,0.55)]' : 'hover:shadow-[0_0_50px_-8px_rgba(255,43,214,0.5)]';
  const border = accent === 'cyan' ? 'hover:border-neon/70' : 'hover:border-magenta/70';
  return (
    <Link
      to={to}
      className={`glass-card group flex h-full flex-col items-center rounded-3xl p-6 text-center transition-all duration-300 hover:-translate-y-1 sm:p-8 ${glow} ${border}`}
      ariaLabel={title}
    >
      <Logo variant={variant} className="floaty aspect-square h-36 w-36 shrink-0 shadow-[0_0_40px_-6px_rgba(0,240,255,0.55)] sm:h-44 sm:w-44" />
      <h2 className="section-title mt-6 neon-shimmer">{title}</h2>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">{chips}</div>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">{desc}</p>
      <span className="btn-primary mt-7 w-full max-w-xs">
        {cta}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

const chip = 'rounded-full border border-neon/30 bg-neon/5 px-3 py-1 font-mono text-xs font-semibold text-neon';

export function ToolsHome() {
  const { t, lang } = useI18n();
  usePageTitle(lang, '');

  const converter = (
    <ServiceCard
      to="/converter"
      variant="converter"
      title={t('hub.converter.title')}
      desc={t('hub.converter.desc')}
      cta={t('hub.converter.cta')}
      accent="cyan"
      chips={CONVERSIONS.map((c) => (
        <span key={c} className={chip}>
          {c}
        </span>
      ))}
    />
  );
  const transfer = (
    <ServiceCard
      to="/transfer"
      variant="transfer"
      title={t('hub.transfer.title')}
      desc={t('hub.transfer.desc')}
      cta={t('hub.transfer.cta')}
      accent="magenta"
      chips={[
        [Hash, t('hub.transfer.chip1')],
        [QrCode, t('hub.transfer.chip2')],
        [Link2, t('hub.transfer.chip3')],
      ].map(([Icon, label]) => {
        const I = Icon as typeof Hash;
        return (
          <span key={label as string} className={`${chip} inline-flex items-center gap-1.5 border-magenta/30 bg-magenta/5 text-magenta`}>
            <I className="h-3.5 w-3.5" />
            {label as string}
          </span>
        );
      })}
    />
  );

  return (
    <PageShell>
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
        <div className="flex flex-col items-center text-center">
          <span className="mb-5 rounded-full border border-neon/30 bg-neon/5 px-4 py-1 text-xs font-bold uppercase tracking-[0.25em] text-neon">BaBaPro Tools</span>
          <h1 className="neon-shimmer max-w-3xl text-3xl leading-tight sm:text-5xl lg:text-6xl">{t('hub.title')}</h1>
          <p className="mt-4 text-sm text-muted sm:text-base">{t('hub.sub')}</p>
        </div>

        {/* hub: the two services meet in the middle at BaBaPro Tools */}
        <div className="mt-10 grid items-stretch lg:grid-cols-[minmax(0,1fr)_84px_300px_84px_minmax(0,1fr)]">
          <div className="hidden lg:block">{transfer}</div>
          <div className="hidden items-center lg:flex"><Arm side="left" /></div>

          <div className="flex items-center justify-center">
            <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64 lg:h-[300px] lg:w-[300px]">
              <span className="ring-pulse absolute inset-0 rounded-full border-2 border-neon/50" />
              <span className="ring-pulse-late absolute inset-0 rounded-full border-2 border-magenta/40" />
              <Logo variant="tools" large className="floaty relative aspect-square h-full w-full shrink-0 shadow-[0_0_80px_-6px_rgba(0,240,255,0.7)]" />
            </div>
          </div>

          <div className="hidden items-center lg:flex"><Arm side="right" /></div>
          <div className="hidden lg:block">{converter}</div>
        </div>

        {/* small screens: Y connector + stacked cards */}
        <div className="lg:hidden">
          <YConnector />
          <div className="mx-auto -mt-2 grid max-w-md grid-cols-2 gap-4 text-center">
            <Link to="/transfer" className="group flex flex-col items-center gap-2" ariaLabel={t('hub.transfer.title')}>
              <Logo variant="transfer" className="aspect-square h-24 w-24 shrink-0 shadow-[0_0_30px_-6px_rgba(255,43,214,0.5)] transition-transform group-active:scale-95" />
              <span className="text-xs font-bold text-ink">{t('hub.transfer.title')}</span>
            </Link>
            <Link to="/converter" className="group flex flex-col items-center gap-2" ariaLabel={t('hub.converter.title')}>
              <Logo variant="converter" className="aspect-square h-24 w-24 shrink-0 shadow-[0_0_30px_-6px_rgba(0,240,255,0.5)] transition-transform group-active:scale-95" />
              <span className="text-xs font-bold text-ink">{t('hub.converter.title')}</span>
            </Link>
          </div>
          <div className="mx-auto mt-8 grid max-w-xl gap-6">
            {transfer}
            {converter}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
