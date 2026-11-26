


export const formatCurrency = (amount: number) => Intl.NumberFormat('en-US', {
  currency: 'NGN',
  style: 'currency'
}).format(amount)


export function formatFileSize(bytes: number, decimals = 2) {
  if (bytes === 0) return '0 Bytes';

  const k = 1024; // Use 1000 for decimal-based sizing (macOS/Linux standard)
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

  // Determine the correct unit index
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  // Format the numerical part using local numbering format
  const formattedNumber = new Intl.NumberFormat(navigator.language, {
    maximumFractionDigits: dm,
    minimumFractionDigits: dm
  }).format(bytes / Math.pow(k, i));

  return `${formattedNumber} ${sizes[i]}`;
}


export const formatDate = (date: Date) => Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(date)

export const encodeEmail = (email: string): string => {
  const normalized = email.trim().toLowerCase();
  const bytes = new TextEncoder().encode(normalized);
  const binString = Array.from(bytes, (byte) => String.fromCodePoint(byte)).join("");
  
  return btoa(binString)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
};
