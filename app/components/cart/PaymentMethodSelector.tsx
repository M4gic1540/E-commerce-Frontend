import { CreditCard, Smartphone } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';

interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
}

interface PaymentMethodSelectorProps {
  selected: string;
  onSelect: (methodId: string) => void;
}

export function PaymentMethodSelector({ selected, onSelect }: PaymentMethodSelectorProps) {
  const methods: PaymentMethod[] = [
    {
      id: 'card',
      name: 'Tarjeta de Crédito/Débito',
      description: 'Paga de forma segura con tu tarjeta',
      icon: <CreditCard className="h-4 w-4" />,
    },
    {
      id: 'paypal',
      name: 'PayPal',
      description: 'Pagos rápidos y seguros',
      icon: <Smartphone className="h-4 w-4" />,
    },
  ];

  return (
    <div>
      <h3 className="font-medium mb-4">Método de Pago</h3>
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
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
