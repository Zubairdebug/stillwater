import { useRef, useState, type ChangeEvent } from 'react';
import { Download, FileSpreadsheet, Upload } from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';
import { Panel } from '../ui/kit';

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
    <Panel title="Data vault" sub="Everything stays on this device, so a backup is the only copy. Works with Stillwater v1 and v2 files.">
      <dl className="grid grid-cols-2 gap-x-7 gap-y-5 sm:grid-cols-5">
        {inventory.map((item) => (
          <div key={item.label} className="flex flex-col-reverse justify-end border-t border-line pt-3">
            <dt className="text-sm text-soft">{item.label}</dt>
            <dd className="serif text-[34px] leading-tight tracking-[-0.03em] [font-variant-numeric:lining-nums]">{item.count}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-9 flex flex-wrap gap-2.5">
        <button type="button" className="btn btn-ink" onClick={exportBackupJSON}>
          <Download aria-hidden="true" />
          <span>Download backup</span>
        </button>
        <button type="button" className="btn btn-glass" onClick={() => fileInputRef.current?.click()}>
          <Upload aria-hidden="true" />
          <span>Restore from file</span>
        </button>
        <button type="button" className="btn btn-glass" onClick={exportLogsCSV}>
          <FileSpreadsheet aria-hidden="true" />
          <span>Export CSV</span>
        </button>
        <button type="button" className="btn btn-glass" aria-expanded={pasteOpen} onClick={() => setPasteOpen((o) => !o)}>
          Paste a backup
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          aria-label="Backup file"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {pasteOpen && (
        <div className="mt-7">
          <label htmlFor="paste-json" className="label">
            Backup contents (JSON). Restoring replaces what is saved here.
          </label>
          <textarea
            id="paste-json"
            rows={5}
            value={pastedJson}
            onChange={(e) => setPastedJson(e.target.value)}
            className="field font-mono !text-sm"
          />
          <button type="button" className="btn btn-ink mt-3" onClick={handlePasteRestore}>
            Check and restore
          </button>
        </div>
      )}

      {feedback && (
        <p role="status" className={`mt-6 ${feedback.ok ? '' : 'text-care'}`}>
          {feedback.message}
        </p>
      )}
    </Panel>
  );
}
