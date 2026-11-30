import type { Analysis } from '@/types/analysis'

/** Valid sample analysis used by tests and Storybook stories. */
export const analysisFixture: Analysis = {
  document: {
    fileName: 'umowa-dostawy-2024.pdf',
    pages: 4,
    language: 'pl',
    type: 'umowa',
    title: 'Umowa dostawy sprzętu komputerowego',
    date: '2024-03-15',
  },
  summary:
    'Umowa dotyczy dostawy 25 laptopów dla działu IT. Dostawca zobowiązuje się do realizacji zamówienia w ciągu 30 dni. Łączna wartość umowy wynosi 125 000 PLN brutto. Gwarancja obejmuje 36 miesięcy od daty odbioru.',
  keyPoints: [
    'Dostawa 25 laptopów w ciągu 30 dni',
    'Wartość umowy: 125 000 PLN brutto',
    'Gwarancja 36 miesięcy',
    'Kara umowna 0,5% za każdy dzień opóźnienia',
  ],
  entities: {
    organizations: ['TechSerwis Sp. z o.o.', 'Miejski Zakład Usług S.A.'],
    people: ['Anna Nowak', 'Piotr Wiśniewski'],
    amounts: [
      { value: 125000, currency: 'PLN', context: 'Łączna wartość umowy brutto' },
      { value: 625, currency: 'PLN', context: 'Kara umowna za dzień opóźnienia' },
    ],
    dates: [
      { date: '2024-03-15', context: 'Data zawarcia umowy' },
      { date: '2024-04-14', context: 'Termin realizacji dostawy' },
    ],
  },
  keywords: ['umowa dostawy', 'laptopy', 'gwarancja', 'kara umowna'],
}
