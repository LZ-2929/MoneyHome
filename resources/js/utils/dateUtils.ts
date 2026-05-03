export const formatDateFull = (
  dateStr: string | null,
  timezone: string
): string => {
  if (!dateStr) return "";

  const normalized = dateStr.includes('Z')
    ? dateStr
    : dateStr.replace(' ', 'T') + 'Z';

  const date = new Date(normalized);
  if (isNaN(date.getTime())) return "";

  const parts = date.toLocaleString('en-GB', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const [d, t] = parts.split(', ');
  const [day, month, year] = d.split('/');

  return `${year}-${month}-${day} ${t}`;
};


// export const formatDateShort = (
//   dateStr: string | null,
//   timezone: string = 'Asia/Singapore'
// ): string => {
//   if (!dateStr) return "";

//   const date = new Date(
//     dateStr.includes('Z') ? dateStr : dateStr.replace(' ', 'T') + 'Z'
//   );

//   if (isNaN(date.getTime())) return "";

//   const parts = date.toLocaleDateString('en-GB', {
//     timeZone: timezone,
//     year: 'numeric',
//     month: '2-digit',
//     day: '2-digit',
//   });

//   const [day, month, year] = parts.split('/');

//   return `${year}-${month}-${day}`;
// };

// export const formatDateFull = (dateStr: string | null): string => {
//   if (!dateStr) {
//     return ""; // Return empty string if dateStr is null or undefined
//   }

//   const date = new Date(dateStr);

//   // Check if the date is valid
//   if (isNaN(date.getTime())) {
//     return ""; // Return empty string if the date is invalid
//   }

//   return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
// };


export const formatDateShort = (dateStr: string | null): string => {
  if (!dateStr) {
    return ""; // Return empty string if dateStr is null or undefined
  }

  const date = new Date(dateStr);

  // Check if the date is valid
  if (isNaN(date.getTime())) {
    return ""; // Return empty string if the date is invalid
  }

  return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
};