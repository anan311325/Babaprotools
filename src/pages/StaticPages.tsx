import { useMemo, useState } from 'react';
import { Info, ScrollText, Mail, CircleHelp, Search } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { PageShell, PageHeader, usePageTitle } from '../ui/Common';
import { FAQ_ITEMS } from '../data/faq';

export function AboutPage() {
  const { t, lang } = useI18n();
  usePageTitle(lang, t('page.about.title'));
  return (
    <PageShell>
      <PageHeader title={t('page.about.title')} icon={Info} />
      <div className="glass-card mx-auto max-w-2xl rounded-2xl p-6 sm:p-8">
        <p className="text-sm leading-[1.8] text-muted sm:text-base">{t('page.about.body')}</p>
        <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-neon">{t('footer.tagline')}</p>
      </div>
    </PageShell>
  );
}

export function PrivacyPage() {
  const { t, lang } = useI18n();
  usePageTitle(lang, t('page.privacy.title'));
  return (
    <PageShell>
      <PageHeader title={t('page.privacy.title')} icon={ScrollText} />
      <div className="glass-card mx-auto max-w-2xl rounded-2xl p-6 sm:p-8">
        <p className="text-sm leading-[1.8] text-muted sm:text-base">{t('page.privacy.body')}</p>
      </div>
    </PageShell>
  );
}

export function TermsPage() {
  const { t, lang } = useI18n();
  usePageTitle(lang, t('page.terms.title'));
  return (
    <PageShell>
      <PageHeader title={t('page.terms.title')} icon={ScrollText} />
      <div className="glass-card mx-auto max-w-2xl rounded-2xl p-6 sm:p-8">
        <p className="text-sm leading-[1.8] text-muted sm:text-base">{t('page.terms.body')}</p>
      </div>
    </PageShell>
  );
}

export function ContactPage() {
  const { t, lang } = useI18n();
  usePageTitle(lang, t('page.contact.title'));
  return (
    <PageShell>
      <PageHeader title={t('page.contact.title')} subtitle={t('page.contact.subtitle')} icon={Mail} />
      <div className="glass-card mx-auto max-w-md rounded-2xl p-8 text-center">
        <a href="mailto:support@babaproconverter.com" className="text-lg font-bold text-neon hover:underline">
          support@babaproconverter.com
        </a>
      </div>
    </PageShell>
  );
}

export function FaqPage() {
  const { t, lang } = useI18n();
  const [q, setQ] = useState('');
  usePageTitle(lang, t('home.faq.title'));
  const items = useMemo(() => {
    const query = q.trim().toLowerCase();
    return FAQ_ITEMS.filter((i) => !query || t(i.q).toLowerCase().includes(query) || t(i.a).toLowerCase().includes(query));
  }, [q, t]);
  return (
    <PageShell>
      <PageHeader title={t('home.faq.title')} icon={CircleHelp} />
      <div className="relative mx-auto mb-8 max-w-xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('page.help.search')}
          aria-label={t('common.search')}
          className="input-dark !py-3 pl-11"
        />
      </div>
      <div className="mx-auto max-w-2xl space-y-2">
        {items.map((i) => (
          <details key={i.q} className="glass-card group rounded-xl p-5">
            <summary className="cursor-pointer list-none text-sm font-bold text-ink">{t(i.q)}</summary>
            <p className="mt-3 text-sm leading-relaxed text-muted">{t(i.a)}</p>
          </details>
        ))}
        {items.length === 0 && (
          <p className="glass-card rounded-xl p-6 text-center text-sm text-muted">{t('all.tryDifferent')}</p>
        )}
      </div>
    </PageShell>
  );
}

export function HelpPage() {
  const { t, lang } = useI18n();
  usePageTitle(lang, t('page.help.title'));
  const [q, setQ] = useState('');
  const items = useMemo(() => {
    const query = q.trim().toLowerCase();
    return FAQ_ITEMS.filter((i) => !query || t(i.q).toLowerCase().includes(query) || t(i.a).toLowerCase().includes(query));
  }, [q, t]);
  return (
    <PageShell>
      <PageHeader title={t('page.help.title')} subtitle={t('page.help.subtitle')} icon={CircleHelp} />
      <div className="relative mx-auto mb-8 max-w-xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('page.help.search')}
          aria-label={t('common.search')}
          className="input-dark !py-3 pl-11"
        />
      </div>
      <div className="mx-auto max-w-2xl space-y-2">
        {items.map((i) => (
          <details key={i.q} className="glass-card group rounded-xl p-5">
            <summary className="cursor-pointer list-none text-sm font-bold text-ink">{t(i.q)}</summary>
            <p className="mt-3 text-sm leading-relaxed text-muted">{t(i.a)}</p>
          </details>
        ))}
        {items.length === 0 && (
          <p className="glass-card rounded-xl p-6 text-center text-sm text-muted">{t('all.tryDifferent')}</p>
        )}
      </div>
    </PageShell>
  );
}
