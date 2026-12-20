import { useRef, useState, type ChangeEvent } from 'react';
import { Download, FileSpreadsheet, ShieldCheck, Upload } from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';

export function BackupVault() {
  const {
    oneThingByDate,
    feelingLogs,
    brainDumpItems,
    hourlyLogs,
    cbtEntries,
    checkins,
    savedStrategies,
    cortisolChecklistState,
    socialExperiments,
    socialLadder,
    exportBackupJSON,
    exportLogsCSV,
    importBackupJSON,
  } = useStillwater();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pasteOpen, setPasteOpen] = useState(false);
  const [pastedJson, setPastedJson] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const inventory = [
    { label: 'Focus days', count: Object.keys(oneThingByDate).length },
    { label: 'Feelings', count: feelingLogs.length },
    { label: 'Brain dump', count: brainDumpItems.length },
    { label: 'Hourly logs', count: hourlyLogs.length },
    { label: 'CBT entries', count: cbtEntries.length },
    { label: 'Check-ins', count: checkins.length },
    { label: 'Saved tools', count: savedStrategies.length },
    { label: 'Cortisol days', count: Object.keys(cortisolChecklistState).length },
    { label: 'Experiments', count: socialExperiments.length },
    { label: 'Ladder steps', count: socialLadder.length },
  ];

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const result = importBackupJSON(content);
      setFeedback(result);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handlePasteRestore = () => {
    if (!pastedJson.trim()) {
      setFeedback({ ok: false, message: 'Paste a Stillwater JSON backup first.' });
      return;
    }
    const result = importBackupJSON(pastedJson);
    setFeedback(result);
    if (result.ok) {
      setPastedJson('');
    }
  };

  return (
    <section className="space-y-5 rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-subtle text-sage">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-main">
            Data Vault (100% Local Backup &amp; Restore)
          </h2>
          <p className="mt-0.5 text-sm text-muted">
            Everything stays strictly on your device. Compatible with Stillwater v1 and v2 `.json`
            backups.
          </p>
        </div>
      </div>

      {/* Saved Inventory */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {inventory.map((item) => (
          <div key={item.label} className="rounded-xl border border-line bg-app/50 px-3 py-2.5">
            <div className="tabular-nums text-lg font-semibold text-main">{item.count}</div>
            <div className="text-[11px] text-muted">{item.label}</div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={exportBackupJSON}
          className="inline-flex items-center gap-2 rounded-xl bg-sage px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download .json Backup</span>
        </button>

        <button
          type="button"
          onClick={exportLogsCSV}
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-medium text-main transition-colors hover:bg-subtle"
        >
          <FileSpreadsheet className="h-4 w-4 text-sage" aria-hidden="true" />
          <span>Export .csv Logs</span>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-xl border border-sage/40 bg-subtle px-4 py-2.5 text-sm font-medium text-sage transition-colors hover:bg-subtle-hover"
        >
          <Upload className="h-4 w-4" aria-hidden="true" />
          <span>Restore .json Backup</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => setPasteOpen((o) => !o)}
          className="inline-flex items-center rounded-xl border border-line px-3.5 py-2.5 text-xs font-medium text-muted transition-colors hover:bg-subtle hover:text-main"
        >
          {pasteOpen ? 'Hide Paste Box' : 'Paste JSON Backup'}
        </button>
      </div>

      {pasteOpen && (
        <div className="space-y-2.5 rounded-2xl border border-line bg-app/50 p-4">
          <label htmlFor="paste-json" className="block text-xs font-medium text-muted">
            Paste exported Stillwater JSON backup contents
          </label>
          <textarea
            id="paste-json"
            rows={5}
            value={pastedJson}
            onChange={(e) => setPastedJson(e.target.value)}
            placeholder='{"oneThingByDate":{...},"feelingLogs":[...]}'
            className="w-full rounded-xl border border-line bg-card p-3 font-mono text-xs text-main focus:border-sage focus:outline-none"
          />
          <button
            type="button"
            onClick={handlePasteRestore}
            className="rounded-xl bg-sage px-4 py-2 text-xs font-medium text-white hover:bg-sage-hover"
          >
            Validate &amp; Restore JSON
          </button>
        </div>
      )}

      {feedback && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
            feedback.ok
              ? 'border-sage/30 bg-subtle text-sage'
              : 'border-terracotta/30 bg-terracotta-soft text-terracotta'
          }`}
        >
          {feedback.message}
        </div>
      )}
    </section>
  );
}
