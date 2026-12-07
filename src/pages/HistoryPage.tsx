import { useEffect, useState } from 'react';
import { Download, Trash2, UserRound } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { PageHeader, PageShell, usePageTitle } from '../ui/Common';
import { clearConversionHistory, downloadHistoryItem, readConversionHistory, type HistoryItem } from '../lib/conversionHistory';

export function HistoryPage() {
  const { t, lang } = useI18n();
  const [history, setHistory] = useState<HistoryItem[] | null>(null);
  const [clearing, setClearing] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);
  usePageTitle(lang, t('account.history.title'));

  useEffect(() => {
    let alive = true;
    readConversionHistory()
      .then((rows) => { if (alive) setHistory(rows); })
      .catch(() => { if (alive) { setHistory([]); setLoadError(true); } });
    return () => { alive = false; };
  }, []);

  const clearAll = async () => {
    setClearing(true);
    try {
      await clearConversionHistory();
      setHistory([]);
    } catch {
      setLoadError(true);
    }
    setClearing(false);
  };

  return (
    <PageShell>
      <PageHeader title={t('account.history.title')} subtitle={t('account.history.subtitle')} />
      <div className="mx-auto max-w-3xl">
        {history === null ? (
          <p className="glass-card rounded-2xl p-10 text-center text-sm text-muted">{t('common.loading')}</p>
        ) : history.length === 0 && loadError ? (
          <p className="glass-card rounded-2xl p-10 text-center text-sm font-semibold text-danger">{t('history.loadError')}</p>
        ) : history.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center">
            <UserRound className="mx-auto h-10 w-10 text-neon" />
            <p className="mt-4 font-bold text-ink">{t('account.history.empty')}</p>
            <p className="mt-2 text-sm text-muted">{t('account.history.emptyHint')}</p>
          </div>
        ) : (
          <>
            <div className="mb-4 flex justify-end">
              <button onClick={clearAll} disabled={clearing} className="btn-ghost text-xs">
                <Trash2 className="h-3.5 w-3.5" />
                {t('account.history.clear')}
              </button>
            </div>
            <div className="glass-card overflow-hidden rounded-2xl">
              <ul className="divide-y divide-line/60">
                {history.map((record) => (
                  <li key={record.id} className="flex flex-wrap items-center gap-3 p-4 sm:p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neon/10 text-xs font-extrabold uppercase text-neon">{record.to}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-ink">{record.fileName}</p>
                      <p className="mt-1 text-xs text-muted">{record.from.toUpperCase()} → {record.to.toUpperCase()} · {record.outputName}</p>
                      <time className="mt-1 block text-xs text-muted/70" dateTime={record.completedAt}>
                        {new Date(record.completedAt).toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US')}
                      </time>
                    </div>
                    {record.fileId ? (
                      <button
                        onClick={async () => {
                          setBusyId(record.id);
                          setFailedId(null);
                          const ok = await downloadHistoryItem(record).catch(() => false);
                          setBusyId(null);
                          if (!ok) setFailedId(record.id);
                        }}
                        disabled={busyId === record.id}
                        className="btn-ghost !px-3 !py-1.5 text-xs"
                      >
                        <Download className="h-3.5 w-3.5" />
                        {busyId === record.id ? t('common.loading') : t('queue.download')}
                      </button>
                    ) : (
                      <span className="text-xs text-muted/70">{t('history.notStored')}</span>
                    )}
                    {failedId === record.id && <p className="w-full text-xs text-danger">{t('history.downloadFailed')}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </PageShell>
  );
}
