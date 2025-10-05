import { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TransferDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function TransferDialog({ open, onOpenChange }: TransferDialogProps) {
  const [fromAccount, setFromAccount] = useState("");
  const [toAccount, setToAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  // 💰 Mock account balances
  const accountBalances = {
    checking: 350_686.0,
    savings: 720_531.0,
  };

  // 🔍 Dynamically filter "To Account" options (can’t send to same)
  const toAccountOptions = useMemo(() => {
    const allOptions = [
      { value: "checking", label: "Primary Checking (****0647)" },
      { value: "savings", label: "High Yield Savings (****7472)" },
      { value: "external", label: "External Bank Account (ACH / Wire)" },
    ];
    return allOptions.filter((option) => option.value !== fromAccount);
  }, [fromAccount]);

  // 💡 Real-time validation with comma & decimal formatting
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/,/g, ""); // remove commas
    if (rawValue === "") {
      setAmount("");
      setError("");
      return;
    }

    // Only allow valid numeric inputs (with optional decimal)
    if (!/^\d*\.?\d{0,2}$/.test(rawValue)) {
      return; // prevent invalid characters
    }

    const numericValue = parseFloat(rawValue);

    if (isNaN(numericValue)) {
      setAmount("");
      setError("");
      return;
    }

    // Format with commas while keeping decimals
    const parts = rawValue.split(".");
    const formatted =
      parts.length > 1
        ? `${new Intl.NumberFormat("en-US").format(parseInt(parts[0] || "0"))}.${parts[1]}`
        : new Intl.NumberFormat("en-US").format(parseInt(parts[0] || "0"));

    setAmount(formatted);

    // Validate balance in real time
    if (fromAccount && fromAccount !== "external") {
      const balance = accountBalances[fromAccount];
      if (numericValue > balance) {
        setError("Insufficient funds for this transfer.");
      } else {
        setError("");
      }
    } else {
      setError("");
    }
  };

  const handleTransfer = () => {
    const amt = parseFloat(amount.replace(/,/g, ""));
    if (!fromAccount || !toAccount || !amount) {
      setError("Please fill out all fields.");
      return;
    }

    if (fromAccount === toAccount) {
      setError("You cannot send money to the same account.");
      return;
    }

    if (fromAccount !== "external" && amt > accountBalances[fromAccount]) {
      setError("Insufficient funds for this transfer.");
      return;
    }

    if (amt <= 0) {
      setError("Enter a valid amount.");
      return;
    }

    console.log("✅ Transfer initiated:", {
      from: fromAccount,
      to: toAccount,
      amount: amt,
    });

    // Reset and close dialog
    setError("");
    setFromAccount("");
    setToAccount("");
    setAmount("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-testid="dialog-transfer">
        <DialogHeader>
          <DialogTitle>Transfer Money</DialogTitle>
          <DialogDescription>
            Transfer funds between your accounts or send to an external bank.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* From Account */}
          <div className="space-y-2">
            <Label htmlFor="from-account">From Account</Label>
            <Select
              value={fromAccount}
              onValueChange={(val) => {
                setFromAccount(val);
                setToAccount("");
                setError("");
              }}
            >
              <SelectTrigger id="from-account" data-testid="select-from-account">
                <SelectValue placeholder="Select account" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="checking">
                  Primary Checking (****0647) — ${accountBalances.checking.toLocaleString()}
                </SelectItem>
                <SelectItem value="savings">
                  High Yield Savings (****7472) — ${accountBalances.savings.toLocaleString()}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* To Account */}
          <div className="space-y-2">
            <Label htmlFor="to-account">To Account</Label>
            <Select
              value={toAccount}
              onValueChange={(val) => {
                setToAccount(val);
                setError("");
              }}
            >
              <SelectTrigger id="to-account" data-testid="select-to-account">
                <SelectValue placeholder="Select destination" />
              </SelectTrigger>
              <SelectContent>
                {toAccountOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Amount Input */}
          <div className="space-y-2">
            <Label htmlFor="amount">Amount (USD)</Label>
            <Input
              id="amount"
              type="text"
              placeholder="0.00"
              value={amount}
              onChange={handleAmountChange}
              data-testid="input-amount"
            />
            {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            data-testid="button-cancel"
          >
            Cancel
          </Button>
          <Button
            onClick={handleTransfer}
            data-testid="button-confirm-transfer"
            disabled={!!error || !amount || !fromAccount || !toAccount}
          >
            Transfer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
