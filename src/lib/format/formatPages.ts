/** Polish plural form for page count: "1 strona", "3 strony", "5 stron". */
export function formatPages(pages: number): string {
  if (pages === 1) return '1 strona'
  const lastDigit = pages % 10
  const lastTwo = pages % 100
  const few = lastDigit >= 2 && lastDigit <= 4 && (lastTwo < 12 || lastTwo > 14)
  return `${pages} ${few ? 'strony' : 'stron'}`
}
