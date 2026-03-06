import { Customer } from '../../data/mockData';
import { Card } from '../ui/card';
import { Mail, ShoppingBag, DollarSign, Calendar } from 'lucide-react';

interface CustomerCardProps {
  customer: Customer;
}

export function CustomerCard({ customer }: CustomerCardProps) {
  return (
    <Card className="p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold text-lg">
          {customer.name
            .split(' ')
            .map((n) => n[0])
            .join('')}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-lg">{customer.name}</h3>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Mail className="h-3 w-3" />
            {customer.email}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
        <div>
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <ShoppingBag className="h-4 w-4" />
            <span className="text-xs">Total Pedidos</span>
          </div>
          <div className="font-semibold">{customer.totalOrders}</div>
        </div>
        <div>
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <DollarSign className="h-4 w-4" />
            <span className="text-xs">Total Gastado</span>
          </div>
          <div className="font-semibold">${customer.totalSpent.toFixed(2)}</div>
        </div>
        <div className="col-span-2">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <Calendar className="h-4 w-4" />
            <span className="text-xs">Miembro desde</span>
          </div>
          <div className="text-sm">{new Date(customer.joinDate).toLocaleDateString()}</div>
        </div>
      </div>
    </Card>
  );
}
