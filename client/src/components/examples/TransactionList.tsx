import TransactionList from '../TransactionList';

export default function TransactionListExample() {
  const mockTransactions = [
    { id: "1", description: "Grocery Store", amount: 87.42, date: "Oct 3, 2025", type: "debit" as const, category: "Food" },
    { id: "2", description: "Salary Deposit", amount: 3500.00, date: "Oct 1, 2025", type: "credit" as const, category: "Income" },
    { id: "3", description: "Online Shopping", amount: 124.99, date: "Sep 30, 2025", type: "debit" as const, category: "Shopping" },
    { id: "4", description: "Coffee Shop", amount: 5.75, date: "Sep 29, 2025", type: "debit" as const, category: "Food" },
  ];

  return <TransactionList transactions={mockTransactions} />;
}
