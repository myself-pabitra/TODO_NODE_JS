import { PRIORITY_CONFIG, STATUS_CONFIG, PRIORITY_ORDER, STATUS_ORDER } from '../utils/priorityUtils';

describe('priorityUtils', () => {
  test('PRIORITY_CONFIG has all three levels', () => {
    expect(PRIORITY_CONFIG).toHaveProperty('low');
    expect(PRIORITY_CONFIG).toHaveProperty('medium');
    expect(PRIORITY_CONFIG).toHaveProperty('high');
  });

  test('each priority has label, badgeClass, dotClass, borderClass', () => {
    ['low', 'medium', 'high'].forEach((key) => {
      const config = PRIORITY_CONFIG[key];
      expect(config.label).toBeTruthy();
      expect(config.badgeClass).toBeTruthy();
      expect(config.dotClass).toBeTruthy();
      expect(config.borderClass).toBeTruthy();
    });
  });

  test('STATUS_CONFIG has all three statuses', () => {
    expect(STATUS_CONFIG).toHaveProperty('pending');
    expect(STATUS_CONFIG).toHaveProperty('in-progress');
    expect(STATUS_CONFIG).toHaveProperty('completed');
  });

  test('PRIORITY_ORDER ranks high < medium < low', () => {
    expect(PRIORITY_ORDER.high).toBeLessThan(PRIORITY_ORDER.medium);
    expect(PRIORITY_ORDER.medium).toBeLessThan(PRIORITY_ORDER.low);
  });

  test('STATUS_ORDER ranks in-progress first', () => {
    expect(STATUS_ORDER['in-progress']).toBeLessThan(STATUS_ORDER.pending);
    expect(STATUS_ORDER.pending).toBeLessThan(STATUS_ORDER.completed);
  });
});
