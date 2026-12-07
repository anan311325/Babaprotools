import { useEffect, useMemo, useState } from 'react';
import { Repeat, CircleHelp, ChevronDown } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { PageShell, usePageTitle } from '../ui/Common';
import { Link } from '../router/Router';
import { useFilePicker } from '../hooks/useFilePicker';
import { ConversionWorkflow } from '../components/ConversionWorkflow';
import { ConverterCard } from '../components/ConverterCard';
import { getFormat, FORMATS } from '../data/formats';
import { getConversionSpec, allSupportedPairs } from '../data/conversions';

export function ConverterPage({ from, to }: { from: string; to: string }) {
  const { t, lang } = useI18n();
  const [target, setTarget] = useState(to);
  const picker = useFilePicker();

  const fromFmt = getFormat(from);
  const toFmt = getFormat(to);
  const supported = Boolean(getConversionSpec(from, to));

  usePageTitle(lang, `${from.toUpperCase()} to ${to.toUpperCase()} Converter`);

  useEffect(() => setTarget(to), [to]);

  const related = useMemo(() => {
    if (!fromFmt) return [];
    const pairs = allSupportedPairs()
      .filter((p) => p.from !== from && p.to !== to)
      .filter((p) => getFormat(p.from)?.category === fromFmt.category)
      .slice(0, 6);
    if (pairs.length < 3) {
      const extra = allSupportedPairs()
        .filter((p) => p.from === from)
        .slice(0, 3);
      for (const e of extra) if (!pairs.find((p) => p.from === e.from && p.to === e.to)) pairs.push(e);
    }
    return pairs.slice(0, 6);
  }, [from, to, fromFmt]);

  if (!fromFmt || !toFmt) {
    return (
      <PageShell>
        <div className="glass-card mx-auto max-w-md rounded-2xl p-8 text-center">
          <p className="font-bold text-ink">{t('all.none')}</p>
          <p className="mt-2 text-sm text-muted">{t('all.tryDifferent')}</p>
        </div>
      </PageShell>
    );
  }

  const inputsInCategory = FORMATS.filter((f) => f.category === fromFmt.category && f.canInput).slice(0, 10);

  return (
    <PageShell>
      <div className="animate-fadeUp mb-10 text-center">
        <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-neon/30 bg-neon/10 shadow-neonSoft">
          <Repeat className="h-7 w-7 text-neon" />
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {from.toUpperCase()} <span className="text-neon">→</span> {to.toUpperCase()}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted">
          {t('hero.subtitle')}
        </p>
        {supported ? (
          <span className="mt-4 inline-block rounded-full border border-success/40 bg-success/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-success">
            {t('all.supported')}
          </span>
        ) : (
          <span className="mt-4 inline-block rounded-full border border-warn/40 bg-warn/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-warn">
            {t('common.comingSoon')}
          </span>
        )}
      </div>

      {!supported ? (
        <div className="glass-card mx-auto max-w-xl rounded-2xl p-8 text-center">
          <p className="text-lg font-bold text-ink">{t('convert.notAvailable')}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {t('convert.notAvailableDesc', { from: from.toUpperCase(), to: to.toUpperCase() })}
          </p>
          <Link to="/converters" className="btn-primary mt-6">
            {t('nav.converters')}
          </Link>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl">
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
      )}

      {/* Supported inputs */}
      {supported && (
        <section className="mx-auto mt-12 max-w-3xl">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted">{t('convert.supportedInputs')}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {inputsInCategory.map((f) => (
              <span key={f.ext} className="rounded-lg border border-line bg-card px-2.5 py-1 text-[11px] font-bold uppercase text-ink/90">
                {f.ext}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* How-to */}
      {supported && (
        <section className="mx-auto mt-10 max-w-3xl">
          <h2 className="text-lg font-extrabold text-ink">
            {t('convert.how', { from: from.toUpperCase(), to: to.toUpperCase() })}
          </h2>
          <ol className="mt-4 space-y-2">
            {[1, 2, 3].map((n) => (
              <li key={n} className="glass-card flex items-start gap-3 rounded-xl p-4">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neon/15 text-xs font-extrabold text-neon">
                  {n}
                </span>
                <p className="text-sm text-muted">
                  {t(`convert.how.${n}`, { from: from.toUpperCase(), to: to.toUpperCase() })}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* FAQ */}
      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-ink">
          <CircleHelp className="h-5 w-5 text-neon" />
          {t('home.faq.title')}
        </h2>
        <div className="mt-4 space-y-2">
          {[1, 2, 3].map((n) => (
            <details key={n} className="glass-card group rounded-xl p-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-ink">
                {t(`convert.page.faq.q${n}`, { from: from.toUpperCase(), to: to.toUpperCase() })}
                <ChevronDown className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {t(`convert.page.faq.a${n}`, { from: from.toUpperCase(), to: to.toUpperCase() })}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto mt-12 max-w-3xl">
          <h2 className="text-lg font-extrabold text-ink">{t('convert.related')}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {related.map((p) => (
              <ConverterCard key={`${p.from}-${p.to}`} from={p.from} to={p.to} supported />
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
