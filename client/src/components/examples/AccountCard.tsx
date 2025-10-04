import AccountCard from '../AccountCard';

export default function AccountCardExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <AccountCard
        accountName="Primary Checking"
        accountNumber="****1234"
        balance={5247.82}
        accountType="checking"
      />
      <AccountCard
        accountName="High Yield Savings"
        accountNumber="****5678"
        balance={12834.50}
        accountType="savings"
      />
      <AccountCard
        accountName="Premium Credit"
        accountNumber="****9012"
        balance={-842.15}
        accountType="credit"
      />
    </div>
  );
}
