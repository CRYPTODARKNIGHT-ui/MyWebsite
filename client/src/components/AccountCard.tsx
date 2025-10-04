import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AccountCardProps {
  accountName: string;
  accountNumber: string;
  balance: number;
  accountType: "checking" | "savings" | "credit";
}

export default function AccountCard({ accountName, accountNumber, balance, accountType }: AccountCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  const getAccountTypeColor = () => {
    switch (accountType) {
      case "checking": return "default";
      case "savings": return "secondary";
      case "credit": return "outline";
    }
  };

  return (
    <Card className="hover-elevate cursor-pointer">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <h3 className="text-sm font-medium text-muted-foreground">{accountName}</h3>
        <Badge variant={getAccountTypeColor()} className="capitalize">
          {accountType}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          <p className="text-3xl font-mono font-bold">{formatCurrency(balance)}</p>
          <p className="text-xs font-mono text-muted-foreground">{accountNumber}</p>
        </div>
      </CardContent>
    </Card>
  );
}
