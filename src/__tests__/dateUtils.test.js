import {
  formatDate,
  formatDateTime,
  isOverdue,
  deadlineLabel,
  nowISO,
  toInputDatetimeLocal,
} from '../utils/dateUtils';

describe('dateUtils', () => {
  test('nowISO returns a valid ISO string', () => {
    const iso = nowISO();
    expect(new Date(iso).toISOString()).toBe(iso);
  });

  test('formatDate returns formatted date for valid input', () => {
    const result = formatDate('2025-06-15T10:00:00Z');
    expect(result).toContain('Jun');
    expect(result).toContain('15');
    expect(result).toContain('2025');
  });

  test('formatDate returns null for null input', () => {
    expect(formatDate(null)).toBeNull();
  });

  test('formatDateTime returns formatted datetime', () => {
    const result = formatDateTime('2025-06-15T10:30:00Z');
    expect(result).toBeTruthy();
    expect(typeof result).toBe('string');
  });

  test('isOverdue returns false for completed tasks', () => {
    expect(isOverdue('2020-01-01T00:00:00Z', 'completed')).toBe(false);
  });

  test('isOverdue returns true for past deadline and non-completed status', () => {
    expect(isOverdue('2020-01-01T00:00:00Z', 'pending')).toBe(true);
  });

  test('isOverdue returns false when no deadline', () => {
    expect(isOverdue(null, 'pending')).toBe(false);
  });

  test('deadlineLabel returns null for null input', () => {
    expect(deadlineLabel(null)).toBeNull();
  });

  test('deadlineLabel returns overdue label for past dates', () => {
    const result = deadlineLabel('2020-01-01T00:00:00Z');
    expect(result).toContain('Overdue');
  });

  test('toInputDatetimeLocal returns empty string for null', () => {
    expect(toInputDatetimeLocal(null)).toBe('');
  });

  test('toInputDatetimeLocal returns formatted string for valid date', () => {
    const result = toInputDatetimeLocal('2025-06-15T10:30:00Z');
    expect(result).toMatch(/2025-06-\d{2}T\d{2}:\d{2}/);
  });
});
