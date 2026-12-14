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

export function mockApiCall(): Promise<{ data: { id: number; name: string; age: number } }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: { id: 1, name: "Alice", age: 30 } });
      // reject(new Error("500 Internal Server Error"));
    }, 2000);
  });
}

export function truncateText(text: string, maxLength: number = 80): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trimEnd() + '...';
}