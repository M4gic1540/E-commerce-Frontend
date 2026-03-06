import { Truck, Package, CreditCard } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';

interface ShippingMethod {
  id: string;
  name: string;
  description: string;
  cost: number;
  estimatedDays: string;
  icon: React.ReactNode;
}

interface ShippingMethodSelectorProps {
  selected: string;
  onSelect: (methodId: string) => void;
  freeShippingThreshold?: number;
  subtotal?: number;
}

export function ShippingMethodSelector({
  selected,
  onSelect,
  freeShippingThreshold = 50,
  subtotal = 0,
}: ShippingMethodSelectorProps) {
  const methods: ShippingMethod[] = [
    {
      id: 'standard',
      name: 'Envío Estándar',
      description: '5-7 días hábiles',
      cost: subtotal >= freeShippingThreshold ? 0 : 9.99,
      estimatedDays: '5-7',
      icon: <Truck className="h-4 w-4" />,
    },
    {
      id: 'express',
      name: 'Envío Express',
      description: '2-3 días hábiles',
      cost: 14.99,
      estimatedDays: '2-3',
      icon: <Package className="h-4 w-4" />,
    },
  ];

  return (
    <div>
      <h3 className="font-medium mb-4">Método de Envío</h3>
      <RadioGroup value={selected} onValueChange={onSelect}>
        <div className="space-y-3">
          {methods.map((method) => (
            <div
              key={method.id}
              className="flex items-start gap-3 p-4 border border-border rounded-lg hover:border-cta transition-colors"
            >
              <RadioGroupItem value={method.id} id={method.id} className="mt-1" />
              <Label htmlFor={method.id} className="flex-1 cursor-pointer">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-cta">{method.icon}</span>
                  <span className="font-medium">{method.name}</span>
                </div>
                <div className="text-sm text-muted-foreground">{method.description}</div>
              </Label>
              <div className="font-medium">
                {method.cost === 0 ? (
                  <span className="text-success">GRATIS</span>
                ) : (
                  `$${method.cost.toFixed(2)}`
                )}
              </div>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
