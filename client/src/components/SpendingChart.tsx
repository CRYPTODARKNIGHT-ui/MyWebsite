import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

interface SpendingData {
  month: string;
  amount: number;
}

interface SpendingChartProps {
  data: SpendingData[];
}

export default function SpendingChart({ data }: SpendingChartProps) {
  const maxAmount = Math.max(...data.map(d => d.amount));
  const total = data.reduce((sum, d) => sum + d.amount, 0);
  const average = total / data.length;
  const lastMonth = data[data.length - 1]?.amount || 0;
  const trend = lastMonth > average ? "up" : "down";
  const trendPercentage = Math.abs(((lastMonth - average) / average) * 100).toFixed(1);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-base">Spending Overview</CardTitle>
        <div className="flex items-center gap-1">
          {trend === "up" ? (
            <TrendingUp className="w-4 h-4 text-destructive" />
          ) : (
            <TrendingDown className="w-4 h-4 text-chart-2" />
          )}
          <span className={`text-sm font-medium ${trend === "up" ? "text-destructive" : "text-chart-2"}`}>
            {trendPercentage}%
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.map((item) => (
            <div key={item.month} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{item.month}</span>
                <span className="font-mono font-medium">${item.amount.toFixed(2)}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${(item.amount / maxAmount) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
