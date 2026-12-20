import type { StillwaterBackup } from '../store/types';

function escapeCsvCell(value: unknown): string {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function rowToCsv(cells: unknown[]): string {
  return cells.map(escapeCsvCell).join(',');
}

export function serializeLogsToCSV(backup: StillwaterBackup): string {
  const lines: string[] = [
    rowToCsv(['Section', 'Date / Timestamp', 'Primary Detail', 'Score / Intensity', 'Secondary Detail', 'Notes / Outcome']),
  ];

  for (const c of backup.checkins) {
    lines.push(
      rowToCsv([
        'Daily Check-in',
        c.label,
        `Mood ${c.mood}/5`,
        `Anxiety ${c.anxiety}/5 | Energy ${c.energy}/5`,
        c.habits.join('; '),
        '',
      ]),
    );
  }

  for (const f of backup.feelingLogs) {
    lines.push(
      rowToCsv([
        'Feeling Log',
        f.timestamp,
        `${f.core} > ${f.secondary} > ${f.tertiary}`,
        `${f.intensity}/5`,
        '',
        f.note,
      ]),
    );
  }

  for (const h of backup.hourlyLogs) {
    lines.push(
      rowToCsv([
        'Hourly Log',
        `${h.date} ${h.hour}`,
        h.activity || h.stuckTask,
        `Mood ${h.mood}/5 | Fog ${h.fog}/5`,
        h.blockers.join('; '),
        h.microStep ? `Micro-step: ${h.microStep}` : '',
      ]),
    );
  }

  for (const e of backup.cbtEntries) {
    lines.push(
      rowToCsv([
        'CBT Reframe',
        e.date,
        e.situation,
        e.distortions.join('; '),
        e.thought,
        `Balanced: ${e.balanced} | Evidence: ${e.evidence}`,
      ]),
    );
  }

  for (const s of backup.socialExperiments) {
    lines.push(
      rowToCsv([
        'Social Experiment',
        s.date,
        s.situation,
        `Predicted ${s.predAnx} -> Actual ${s.actAnx}`,
        `Dropped: ${s.dropped}`,
        `Prediction: ${s.prediction} | Reality: ${s.reality}`,
      ]),
    );
  }

  for (const b of backup.brainDumpItems) {
    lines.push(
      rowToCsv([
        'Brain Dump',
        '',
        b.cat,
        b.done ? 'Done' : 'Open',
        b.text,
        '',
      ]),
    );
  }

  return lines.join('\r\n');
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
