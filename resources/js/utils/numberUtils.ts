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

  let cleaned = String(value).replace(/,/g, '');

  // ✅ FIX: remove invalid chars instead of slicing
  cleaned = cleaned.replace(/[^\d.]/g, '');

  let [intPart = '', decimalPart = ''] = cleaned.split('.');

  if (decimals !== undefined) {
    decimalPart = decimalPart.slice(0, decimals).padEnd(decimals, '0');
  }

  const formattedInt = intPart
    ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    : '0';

  return decimals !== undefined
    ? `${formattedInt}.${decimalPart}`
    : formattedInt;
};

// export const formatMoney = (
//   value: string | number,
//   decimals?: number
// ): string => {

//   if (value === null || value === undefined || value === '') {
//     return '';
//   }

//   let cleaned = String(value).replace(/,/g, '');

//   if (!/^\d*\.?\d*$/.test(cleaned)) {
//     cleaned = cleaned.slice(0, -1);
//   }

//   let [intPart = '', decimalPart = ''] = cleaned.split('.');

//   // limit decimals
//   if (decimals !== undefined) {
//     decimalPart = decimalPart.slice(0, decimals);

//     // 🔥 ADD THIS (pad zero)
//     decimalPart = decimalPart.padEnd(decimals, '0');
//   }

//   const formattedInt = intPart
//     ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
//     : '';

//   return decimals !== undefined
//     ? `${formattedInt}.${decimalPart}`
//     : formattedInt;
// };


export const formatMoneyInput = (value: any): string => {
  let clean = String(value ?? '').replace(/,/g, '');

  // allow only digits and dot
  clean = clean.replace(/[^\d.]/g, '');

  // allow only ONE dot
  const parts = clean.split('.');
  const intPartRaw = parts[0] || '0';

  // ⚠️ important: keep trailing dot when typing "100."
  const hasTrailingDot = clean.endsWith('.');

  const decimalPart =
    parts.length > 1 ? parts.slice(1).join('').slice(0, 2) : null;

  const intPart = Number(intPartRaw).toLocaleString('en-US');

  if (hasTrailingDot) {
    return `${intPart}.`;
  }

  return decimalPart !== null
    ? `${intPart}.${decimalPart}`
    : intPart;
};


export const formatRateInput = (value: any): string => {
  let clean = String(value ?? '');

  // allow only digits and dot
  clean = clean.replace(/[^\d.]/g, '');

  // allow only ONE dot
  const parts = clean.split('.');
  const intPart = parts[0] || '0';

  const hasTrailingDot = clean.endsWith('.');

  const decimalPart =
    parts.length > 1 ? parts.slice(1).join('').slice(0, 10) : null;

  if (hasTrailingDot) {
    return `${intPart}.`;
  }

  return decimalPart !== null
    ? `${intPart}.${decimalPart}`
    : intPart;
};