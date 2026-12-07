import { useMemo } from 'react';
import { Layers } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { PageShell, PageHeader, usePageTitle } from '../ui/Common';
import { Link } from '../router/Router';
import { CATEGORIES, FORMATS, type FormatCategory } from '../data/formats';
import { Icon } from '../components/Icon';
import { supportedPairsForCategory } from '../data/conversions';

function CategorySection({ id }: { id: FormatCategory }) {
  const { t } = useI18n();
  const meta = CATEGORIES.find((c) => c.id === id)!;
  const formats = FORMATS.filter((f) => f.category === id);
  const pairs = useMemo(() => supportedPairsForCategory(id), [id]);

  return (
    <section id={id} className="glass-card scroll-mt-24 rounded-2xl p-6" style={{ borderColor: `${meta.color}30` }}>
      <div className="flex items-center gap-3">
        <span
          className="flex h-11 w-11 items-center justify-center rounded-xl border"
          style={{ borderColor: `${meta.color}55`, backgroundColor: `${meta.color}14` }}
        >
          <Icon name={meta.icon} className="h-5 w-5" style={{ color: meta.color }} />
        </span>
        <div>
          <h2 className="text-lg font-extrabold text-ink">{t(`cat.${id}`)}</h2>
          <p className="text-xs text-muted">
            {t('cats.count', { n: formats.length })} · {t('cats.conversions', { n: pairs.length })}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {formats.map((f) => (
          <span
            key={f.ext}
            title={f.name}
            className="rounded-lg border border-line bg-bg-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-ink/90"
          >
            {f.ext}
          </span>
        ))}
      </div>

      {pairs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2 border-t border-line/50 pt-4">
          {pairs.slice(0, 12).map((p) => (
            <Link
              key={`${p.from}-${p.to}`}
              to={`/convert/${p.from}-to-${p.to}`}
              className="rounded-lg border border-neon/30 bg-neon/5 px-3 py-1.5 text-[11px] font-bold uppercase text-neon transition-colors hover:bg-neon/15"
            >
              {p.from} → {p.to}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export function CategoriesPage() {
  const { t, lang } = useI18n();
  usePageTitle(lang, t('cats.title'));
  return (
    <PageShell>
      <PageHeader title={t('cats.title')} subtitle={t('cats.subtitle')} icon={Layers} />
      <div className="space-y-5">
        {CATEGORIES.map((c) => (
          <CategorySection key={c.id} id={c.id} />
        ))}
      </div>
    </PageShell>
  );
}
