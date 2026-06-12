export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};

export const formatCurrency = (value: number, currency: string = '$'): string => {
  return `${currency}${value.toFixed(2)}`;
};

export const formatPercent = (value: number): string => {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
};

export const formatDate = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const generateMockChartData = (days: number = 30) => {
  const data = [];
  let value = 10000;
  for (let i = 0; i < days; i++) {
    const change = (Math.random() - 0.48) * 500;
    value += change;
    data.push({
      date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000)
        .toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        .split(' ')
        .join(' '),
      value: Math.max(value, 5000),
    });
  }
  return data;
};
