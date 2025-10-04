import QuickActions from '../QuickActions';

export default function QuickActionsExample() {
  return (
    <QuickActions
      onTransfer={() => console.log('Transfer clicked')}
      onSend={() => console.log('Send clicked')}
      onDeposit={() => console.log('Deposit clicked')}
      onPayBill={() => console.log('Pay Bill clicked')}
    />
  );
}
