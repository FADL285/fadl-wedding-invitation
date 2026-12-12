const cairo = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Africa/Cairo' });

export function anniversary(now) {
  const date = cairo.format(now);
  const year = Number(date.slice(0, 4));
  const today = date.slice(5);
  const days = (Date.parse(date) - Date.UTC(2026, 5, 1)) / 86400000;
  return {
    days: Math.max(0, days),
    next: today < '06-01' ? year : year + 1,
    years: today === '06-01' && days > 0 ? year - 2026 : 0,
  };
}
