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


export const formatMoney = (
  value: string | number,
  decimals?: number
): string => {

  if (value === null || value === undefined || value === '') {
    return '';
  }

  // always convert to string
  let cleaned = String(value).replace(/,/g, '');

  // Allow only digits + dot
  if (!/^\d*\.?\d*$/.test(cleaned)) {
    cleaned = cleaned.slice(0, -1);
  }

  let [intPart = '', decimalPart] = cleaned.split('.');

  // apply decimal limit only if provided
  if (decimalPart !== undefined && decimals !== undefined) {
    decimalPart = decimalPart.slice(0, decimals);
  }

  // Format integer part
  const formattedInt = intPart
    ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    : '';

  // preserve typing state
  if (cleaned.endsWith('.')) {
    return formattedInt + '.';
  }

  return decimalPart !== undefined
    ? `${formattedInt}.${decimalPart}`
    : formattedInt;
};