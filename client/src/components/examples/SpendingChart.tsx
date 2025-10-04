import SpendingChart from '../SpendingChart';

export default function SpendingChartExample() {
  const mockData = [
    { month: "June", amount: 1245.50 },
    { month: "July", amount: 1567.80 },
    { month: "August", amount: 1123.40 },
    { month: "September", amount: 1789.20 },
  ];

  return <SpendingChart data={mockData} />;
}
