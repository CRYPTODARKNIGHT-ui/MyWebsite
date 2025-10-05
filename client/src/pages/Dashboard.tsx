import { useState } from "react";
import AccountCard from "@/components/AccountCard";
import TransactionList from "@/components/TransactionList";
import QuickActions from "@/components/QuickActions";
import TransferDialog from "@/components/TransferDialog";
import SpendingChart from "@/components/SpendingChart";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Bell, LogOut } from "lucide-react";

export default function Dashboard() {
  const [transferDialogOpen, setTransferDialogOpen] = useState(false);

  const mockAccounts = [
    {
      accountName: "Primary Checking",
      accountNumber: "****0647",
      balance: 350686.00,
      accountType: "checking" as const,
    },
    {
      accountName: "High Yield Savings",
      accountNumber: "****7472",
      balance: 720531.00, // ✅ updated from 12834.50 to 720,531.00
      accountType: "savings" as const,
    },
    {
      accountName: "Premium Credit",
      accountNumber: "****9012",
      balance: -842.15,
      accountType: "credit" as const,
    },
  ];

  const mockTransactions = [
    { id: "1", description: "Grocery Store", amount: 87.42, date: "Oct 3, 2025", type: "debit" as const, category: "Food" },
    { id: "2", description: "Salary Deposit", amount: 3500.00, date: "Oct 1, 2025", type: "credit" as const, category: "Income" },
    { id: "3", description: "Online Shopping", amount: 124.99, date: "Sep 30, 2025", type: "debit" as const, category: "Shopping" },
    { id: "4", description: "Coffee Shop", amount: 5.75, date: "Sep 29, 2025", type: "debit" as const, category: "Food" },
    { id: "5", description: "Gas Station", amount: 45.00, date: "Sep 28, 2025", type: "debit" as const, category: "Retail" },
  ];

  const mockSpendingData = [
    { month: "June", amount: 1245.50 },
    { month: "July", amount: 1567.80 },
    { month: "August", amount: 1123.40 },
    { month: "September", amount: 1789.20 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold">Banking</h1>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" data-testid="button-notifications">
              <Bell className="w-5 h-5" />
            </Button>
            <ThemeToggle />
            <Button variant="ghost" size="icon" data-testid="button-logout">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-semibold mb-4">Your Accounts</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mockAccounts.map((account) => (
                <AccountCard key={account.accountNumber} {...account} />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <QuickActions
              onTransfer={() => setTransferDialogOpen(true)}
              onSend={() => console.log('Send money clicked')}
              onDeposit={() => console.log('Deposit clicked')}
              onPayBill={() => console.log('Pay bill clicked')}
            />
          </section>

          <div className="grid gap-6 lg:grid-cols-2">
            <TransactionList transactions={mockTransactions} />
            <SpendingChart data={mockSpendingData} />
          </div>
        </div>
      </main>

      <TransferDialog open={transferDialogOpen} onOpenChange={setTransferDialogOpen} />
    </div>
  );
}
