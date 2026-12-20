/**
 * Always format YYYY-MM-DD in the user's LOCAL calendar timezone
 * rather than UTC (toISOString), so entries logged after midnight
 * stay anchored to today's snapshot and checklists.
 */
export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getCurrentHourSlot(date: Date = new Date()): string {
  const hour = String(date.getHours()).padStart(2, '0');
  return `${hour}:00`;
}

export function formatReadableDate(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function formatTimestamp(value: string): string {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function isSameLocalDate(timestampOrDate: string, targetYMD: string): boolean {
  if (!timestampOrDate) return false;
  if (/^\d{4}-\d{2}-\d{2}$/.test(timestampOrDate)) {
    return timestampOrDate === targetYMD;
  }
  const d = new Date(timestampOrDate);
  if (Number.isNaN(d.getTime())) {
    return timestampOrDate.startsWith(targetYMD);
  }
  return getLocalDateString(d) === targetYMD;
}

export function generateId(prefix = 'sw'): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export const HOUR_SLOTS: string[] = Array.from({ length: 24 }, (_, i) => {
  return `${String(i).padStart(2, '0')}:00`;
});
