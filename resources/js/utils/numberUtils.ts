export const formatNumber = (x: number, decimalPoint: number = 8): string => {
  if (isNaN(x)) return "0"; // In case the input is not a valid number

  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimalPoint,
    maximumFractionDigits: decimalPoint,
  }).format(x);
};