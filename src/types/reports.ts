export interface ReportTx {
  id: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  raw_text: string;
  occurred_at: string;
  runningBalance?: number;
}

export const SEED_DATA: ReportTx[] = [
  { id: '1', raw_text: 'Beli mangga', category: 'food.fruit', type: 'expense', amount: 35000, occurred_at: new Date().toISOString() },
  { id: '2', raw_text: 'Beli semangka', category: 'food.fruit', type: 'expense', amount: 15000, occurred_at: new Date().toISOString() },
  { id: '3', raw_text: 'Beli bakso', category: 'food.noodles', type: 'expense', amount: 5000, occurred_at: new Date().toISOString() },
  { id: '4', raw_text: 'Jajan bakpao', category: 'food.snack', type: 'expense', amount: 25000, occurred_at: new Date().toISOString() },
  { id: '5', raw_text: 'Dapat uang dari ibu', category: 'social.family', type: 'income', amount: 200000, occurred_at: new Date().toISOString() },
  { id: '6', raw_text: 'Makan sate', category: 'food.dinner', type: 'expense', amount: 50000, occurred_at: new Date().toISOString() },
  { id: '7', raw_text: 'Dapat uang dari kakak', category: 'social.family', type: 'income', amount: 300000, occurred_at: new Date().toISOString() },
  { id: '8', raw_text: 'Jajan bakso lagi (ceban)', category: 'food.noodles', type: 'expense', amount: 10000, occurred_at: new Date().toISOString() },
];
