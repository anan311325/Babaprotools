import { useState } from 'react';
import { Sparkles, Search, ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { Link } from '../router/Router';
import { useFilePicker } from '../hooks/useFilePicker';
import { ConversionWorkflow } from '../components/ConversionWorkflow';
import { CategoryCard, ConverterCard, PopularGrid, TrustRow } from '../components/ConverterCard';
import { PageShell, usePageTitle } from '../ui/Common';
import { CATEGORIES } from '../data/formats';
import { getFormat } from '../data/formats';
import { POPULAR_PAIRS } from '../data/popular';

export function HomePage() {
  const { t, lang } = useI18n();
  const [target, setTarget] = useState('');
  const [formatQuery, setFormatQuery] = useState('');
  const picker = useFilePicker();

  usePageTitle(lang, '');

  const suggestions = formatQuery.trim()
    ? Array.from(new Set(
        ['png','jpg','webp','mp3','wav','mp4','pdf','docx','csv','json','gif','svg']
          .filter((e) => e.includes(formatQuery.trim().toLowerCase()))
      ))
    : [];

  return (
    <PageShell>
      {/* Hero */}
      <section className="animate-fadeUp relative mb-16 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-neon">
          <Sparkles className="h-3.5 w-3.5" />
          BaBaPro Converter
        </span>
        <p className="mx-auto mt-4 w-fit max-w-full rounded-full border border-magenta/40 bg-magenta/10 px-4 py-1.5 text-xs font-bold tracking-wide text-magenta shadow-[0_0_18px_rgba(255,43,214,0.25)]">
          {t('hero.update')}
        </p>
        <h1 className="neon-text mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {t('hero.title')}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {t('hero.subtitle')}
        </p>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-neon/80">{t('hero.supported')}</p>

        <div className="relative mx-auto mt-8 max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={formatQuery}
            onChange={(e) => setFormatQuery(e.target.value)}
            placeholder={t('hero.searchFormat')}
            aria-label={t('common.search')}
            className="input-dark !py-3 pl-11"
          />
          {suggestions.length > 0 && (
            <div className="absolute z-10 mt-2 w-full rounded-xl border border-line bg-card p-2 shadow-neonSoft">
              {suggestions.slice(0, 5).map((e) => {
                const f = getFormat(e)!;
                return (
                  <Link
                    key={e}
                    to={`/converters?${f.category}`}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-neon/10 hover:text-neon"
                  >
                    <span className="font-bold text-ink">{e.toUpperCase()}</span>
                    <span className="text-xs">{f.name}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-10">
          <ConversionWorkflow
            files={picker.files}
            onRemove={picker.removeFile}
            onClear={picker.clearFiles}
            target={target}
            onTargetChange={setTarget}
            browseSlot={picker.input}
            onBrowse={picker.openBrowse}
            dropHandlers={{
              dragging: picker.dragging,
              onDrop: picker.onDrop,
              onDragOver: picker.onDragOver,
              onDragLeave: picker.onDragLeave,
            }}
          />
        </div>
      </section>

      {/* Popular */}
      <section className="mb-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="section-title">{t('home.popular.title')}</h2>
            <p className="mt-1 text-sm text-muted">{t('home.popular.subtitle')}</p>
          </div>
          <Link to="/converters" className="btn-ghost shrink-0 text-xs">
            {t('common.viewAll')}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <PopularGrid />
      </section>

      {/* Categories */}
      <section className="mb-16">
        <div className="mb-6">
          <h2 className="section-title">{t('home.categories.title')}</h2>
          <p className="mt-1 text-sm text-muted">{t('home.categories.subtitle')}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => (
            <CategoryCard key={c.id} id={c.id} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mb-16">
        <h2 className="section-title mb-6 text-center">{t('home.how.title')}</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="glass-card relative rounded-2xl p-6">
              <span className="absolute right-5 top-4 text-4xl font-extrabold text-neon/15">{n}</span>
              <h3 className="text-base font-bold text-ink">{t(`home.how.${n}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t(`home.how.${n}.desc`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mb-16">
        <TrustRow />
      </section>

      {/* Popular shortcuts strip */}
      <section className="mb-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted">{t('hero.popular')}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {POPULAR_PAIRS.slice(0, 8).map((p) => (
            <ConverterCard key={`${p.from}-${p.to}`} from={p.from} to={p.to} supported={p.supported} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
