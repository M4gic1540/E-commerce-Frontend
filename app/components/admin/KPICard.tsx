import { Card } from '../ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
  format?: 'number' | 'currency' | 'percentage';
}

export function KPICard({ title, value, change, icon, format = 'number' }: KPICardProps) {
  const formatValue = (val: string | number) => {
    if (format === 'currency') {
      return `$${typeof val === 'number' ? val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : val}`;
    }
    if (format === 'percentage') {
      return `${val}%`;
    }
    return typeof val === 'number' ? val.toLocaleString() : val;
  };

  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="text-sm text-muted-foreground">{title}</div>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </div>
      <div className="text-3xl font-semibold mb-2">{formatValue(value)}</div>
      {change !== undefined && (
        <div className="flex items-center gap-1 text-sm">
          {isPositive && (
            <>
              <TrendingUp className="h-4 w-4 text-success" />
              <span className="text-success">+{change.toFixed(1)}%</span>
            </>
          )}
          {isNegative && (
            <>
              <TrendingDown className="h-4 w-4 text-error" />
              <span className="text-error">{change.toFixed(1)}%</span>
            </>
          )}
          {!isPositive && !isNegative && (
            <span className="text-muted-foreground">0%</span>
          )}
          <span className="text-muted-foreground ml-1">vs periodo anterior</span>
        </div>
      )}
    </Card>
  );
}
