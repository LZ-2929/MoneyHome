export const formatDateFull = (dateStr: string | null): string => {
  if (!dateStr) {
    return ""; // Return empty string if dateStr is null or undefined
  }

  const date = new Date(dateStr);

  // Check if the date is valid
  if (isNaN(date.getTime())) {
    return ""; // Return empty string if the date is invalid
  }

  return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
};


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