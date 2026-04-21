export interface Transaction {
  id: string;
  amount: number;
  date: string;
  description?: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string; // YYYY-MM-DD
  history: Transaction[];
}
