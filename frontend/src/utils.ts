export function formatTwoDigits(num: number): string {
  return String(Math.floor(num)).padStart(2, '0');
}

export function formatDate(date: Date): string {
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return date.toLocaleString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
