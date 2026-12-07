import { useMemo, useState } from 'react';
import { Search, Repeat } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { PageShell, PageHeader, usePageTitle } from '../ui/Common';
import { FORMATS } from '../data/formats';
import { allSupportedPairs } from '../data/conversions';
import { ConverterCard, usePairSearch } from '../components/ConverterCard';

export function AllConvertersPage() {
  const { t, lang } = useI18n();
  const [query, setQuery] = useState('');
  usePageTitle(lang, t('all.title'));

  const pairs = useMemo(() => {
    const supported = new Set(allSupportedPairs().map((p) => `${p.from}>${p.to}`));
    // Build candidate list: all supported pairs plus popular unsupported ones
    const popularExtra = [
      { from: 'pdf', to: 'docx' }, { from: 'docx', to: 'pdf' }, { from: 'gif', to: 'mp4' },
      { from: 'glb', to: 'gltf' }, { from: 'mp4', to: 'gif' }, { from: 'heic', to: 'jpg' },
      { from: 'pdf', to: 'txt' }, { from: 'epub', to: 'pdf' }, { from: 'stl', to: 'obj' },
    ];
    const all = new Map<string, { from: string; to: string; supported: boolean }>();
    for (const p of supported) {
      const [f, tt] = p.split('>');
      all.set(p, { from: f, to: tt, supported: true });
    }
    for (const p of popularExtra) {
      const k = `${p.from}>${p.to}`;
      if (!all.has(k)) all.set(k, { ...p, supported: false });
    }
    return Array.from(all.values()).sort((a, b) =>
      Number(b.supported) - Number(a.supported) || a.from.localeCompare(b.from) || a.to.localeCompare(b.to));
  }, []);

  const results = usePairSearch(query, pairs);

  return (
    <PageShell>
      <PageHeader title={t('all.title')} subtitle={t('all.subtitle')} icon={Repeat} />
      <div className="relative mx-auto mb-8 max-w-xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('all.search')}
          aria-label={t('common.search')}
          className="input-dark !py-3 pl-11"
        />
      </div>
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-wider text-muted">
        {t('all.results', { n: results.length })}
      </p>
      {results.length === 0 ? (
        <div className="glass-card mx-auto max-w-md rounded-2xl p-8 text-center">
          <p className="font-bold text-ink">{t('all.none')}</p>
          <p className="mt-2 text-sm text-muted">{t('all.tryDifferent')}</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <ConverterCard key={`${p.from}-${p.to}`} from={p.from} to={p.to} supported={p.supported} />
          ))}
        </div>
      )}
      <p className="mt-6 text-center text-xs text-muted">{FORMATS.length}+ {t('format.count', { n: '' }).trim() && ''}</p>
    </PageShell>
  );
}
