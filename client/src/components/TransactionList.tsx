import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownLeft, ArrowUpRight, CreditCard, Store, Coffee, ShoppingBag } from "lucide-react";

interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  type: "debit" | "credit";
  category: string;
}

interface TransactionListProps {
  transactions: Transaction[];
}

export default function TransactionList({ transactions }: TransactionListProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(amount));
  };

  const getIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "retail": return <Store className="w-4 h-4" />;
      case "food": return <Coffee className="w-4 h-4" />;
      case "shopping": return <ShoppingBag className="w-4 h-4" />;
      default: return <CreditCard className="w-4 h-4" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-3 rounded-md hover-elevate"
            data-testid={`transaction-${transaction.id}`}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-muted">
                {getIcon(transaction.category)}
              </div>
              <div>
                <p className="text-sm font-medium">{transaction.description}</p>
                <p className="text-xs text-muted-foreground">{transaction.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <p className={`text-sm font-mono font-semibold ${transaction.type === 'credit' ? 'text-chart-2' : 'text-foreground'}`}>
                {transaction.type === 'credit' ? '+' : '-'}{formatCurrency(transaction.amount)}
              </p>
              {transaction.type === 'credit' ? (
                <ArrowDownLeft className="w-4 h-4 text-chart-2" />
              ) : (
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
