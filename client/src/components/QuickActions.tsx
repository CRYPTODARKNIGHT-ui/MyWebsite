import { Button } from "@/components/ui/button";
import { ArrowLeftRight, Send, Download, Plus } from "lucide-react";

interface QuickActionsProps {
  onTransfer?: () => void;
  onSend?: () => void;
  onDeposit?: () => void;
  onPayBill?: () => void;
}

export default function QuickActions({ onTransfer, onSend, onDeposit, onPayBill }: QuickActionsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <Button
        variant="outline"
        className="h-auto flex-col gap-2 p-4"
        onClick={onTransfer}
        data-testid="button-transfer"
      >
        <ArrowLeftRight className="w-5 h-5" />
        <span className="text-sm">Transfer</span>
      </Button>
      <Button
        variant="outline"
        className="h-auto flex-col gap-2 p-4"
        onClick={onSend}
        data-testid="button-send"
      >
        <Send className="w-5 h-5" />
        <span className="text-sm">Send Money</span>
      </Button>
      <Button
        variant="outline"
        className="h-auto flex-col gap-2 p-4"
        onClick={onDeposit}
        data-testid="button-deposit"
      >
        <Download className="w-5 h-5" />
        <span className="text-sm">Deposit</span>
      </Button>
      <Button
        variant="outline"
        className="h-auto flex-col gap-2 p-4"
        onClick={onPayBill}
        data-testid="button-pay-bill"
      >
        <Plus className="w-5 h-5" />
        <span className="text-sm">Pay Bill</span>
      </Button>
    </div>
  );
}
