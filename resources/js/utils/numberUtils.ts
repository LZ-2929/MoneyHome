export const formatNumber = (x: number, decimalPoint: number = 8): string => {
  if (isNaN(x)) return "0"; // In case the input is not a valid number

  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimalPoint,
    maximumFractionDigits: decimalPoint,
  }).format(x);
};

// Remove commas and trim
export const stripMoneyFormat = (value: string): string => {
  if (!value) return '';
  return value.replace(/,/g, '').trim();
};

export const formatMoney = (value: string): string => {
  if (!value) return '';

  // Remove commas
  const cleaned = value.replace(/,/g, '');

  // Allow only digits + dot
  if (!/^\d*\.?\d*$/.test(cleaned)) {
    return cleaned.slice(0, -1);
  }

  const [intPart, decimalPart] = cleaned.split('.');

  // Format integer part only
  const formattedInt = intPart
    ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    : '';

  // Preserve typing state:
  if (cleaned.endsWith('.')) {
    return formattedInt + '.';
  }

  return decimalPart !== undefined
    ? `${formattedInt}.${decimalPart}`
    : formattedInt;
};