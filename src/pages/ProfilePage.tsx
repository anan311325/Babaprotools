import { useEffect, useState, type FormEvent } from 'react';
import { Save, Settings } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { useAuth } from '../lib/auth';
import { PageHeader, PageShell, usePageTitle } from '../ui/Common';

const NAME_KEY = 'bpc_display_name';

export function ProfilePage() {
  const { t, lang } = useI18n();
  const { session, loading, signOut } = useAuth();
  const [name, setName] = useState(() => localStorage.getItem(NAME_KEY) ?? '');
  const [saved, setSaved] = useState(false);
  usePageTitle(lang, t('account.profile.title'));

  useEffect(() => {
    if (!loading && !session) window.location.hash = '/signin';
  }, [loading, session]);

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    localStorage.setItem(NAME_KEY, name);
    setSaved(true);
  };

  if (!session) return null;

  return (
    <PageShell>
      <PageHeader title={t('account.profile.title')} subtitle={t('account.profile.subtitle')} icon={Settings} />
      <form onSubmit={saveProfile} className="glass-card mx-auto max-w-xl rounded-2xl p-6 sm:p-8">
        <label className="block text-sm font-semibold text-ink">
          {t('account.profile.name')}
          <input
            value={name}
            onChange={(event) => { setName(event.target.value); setSaved(false); }}
            className="input-dark mt-2"
            placeholder={t('account.profile.namePlaceholder')}
          />
        </label>
        <label className="mt-5 block text-sm font-semibold text-ink">
          {t('account.profile.email')}
          <input
            type="email"
            value={session.user.email ?? ''}
            readOnly
            className="input-dark mt-2 cursor-not-allowed opacity-70"
            placeholder="name@example.com"
          />
        </label>
        <div className="mt-6 flex items-center gap-3">
          <button type="submit" className="btn-primary"><Save className="h-4 w-4" />{t('account.profile.save')}</button>
          {saved && <span className="text-sm font-semibold text-success">{t('account.profile.saved')}</span>}
        </div>
        <button
          type="button"
          onClick={() => { void signOut(); }}
          className="mt-6 text-sm font-semibold text-danger transition-colors hover:text-danger/80"
        >
          {t('account.signOut')}
        </button>
      </form>
    </PageShell>
  );
}
