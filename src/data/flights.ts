// Basit local uçuş verisi
export type Flight = {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  price: number;
  airline: string;
};

export const flights: Flight[] = [
  {
    id: 'TK1001',
    from: 'İstanbul',
    to: 'Ankara',
    date: '2025-08-10',
    time: '08:00',
    price: 1200,
    airline: 'Türk Hava Yolları',
  },
  {
    id: 'PC2002',
    from: 'İzmir',
    to: 'Antalya',
    date: '2025-08-11',
    time: '14:30',
    price: 950,
    airline: 'Pegasus',
  },
  {
    id: 'AN3003',
    from: 'Ankara',
    to: 'Trabzon',
    date: '2025-08-12',
    time: '19:45',
    price: 1100,
    airline: 'AnadoluJet',
  },
];
