import { Minus, Plus } from 'lucide-react';
import { Button } from '../ui/button';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function QuantityStepper({ value, onChange, min = 1, max = 99, size = 'md' }: QuantityStepperProps) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  const inputSizeClasses = {
    sm: 'h-8 w-12 text-sm',
    md: 'h-10 w-14',
    lg: 'h-12 w-16 text-lg',
  };

  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="icon"
        className={sizeClasses[size]}
        onClick={handleDecrement}
        disabled={value <= min}
      >
        <Minus className="h-4 w-4" />
      </Button>
      <input
        type="number"
        value={value}
        onChange={(e) => {
          const newValue = parseInt(e.target.value) || min;
          if (newValue >= min && newValue <= max) {
            onChange(newValue);
          }
        }}
        className={`${inputSizeClasses[size]} text-center border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring`}
        min={min}
        max={max}
      />
      <Button
        variant="outline"
        size="icon"
        className={sizeClasses[size]}
        onClick={handleIncrement}
        disabled={value >= max}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}
