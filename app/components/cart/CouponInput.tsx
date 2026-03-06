import { Tag } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { useState } from 'react';

interface CouponInputProps {
  onApply: (code: string) => void;
  appliedCode?: string;
}

export function CouponInput({ onApply, appliedCode }: CouponInputProps) {
  const [code, setCode] = useState('');
  const [isApplied, setIsApplied] = useState(!!appliedCode);

  const handleApply = () => {
    if (code.trim()) {
      onApply(code);
      setIsApplied(true);
    }
  };

  return (
    <div className="border border-border rounded-lg p-4">
      <div className="flex items-center gap-2 mb-3">
        <Tag className="h-4 w-4 text-cta" />
        <span className="font-medium">¿Tienes un código de cupón?</span>
      </div>
      <div className="flex gap-2">
        <Input
          placeholder="Ingresa el código de cupón"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          disabled={isApplied}
          className="bg-white"
        />
        <Button
          variant={isApplied ? 'secondary' : 'outline'}
          onClick={handleApply}
          disabled={!code.trim() || isApplied}
        >
          {isApplied ? 'Aplicado' : 'Aplicar'}
        </Button>
      </div>
      {isApplied && (
        <div className="mt-2 text-sm text-success">¡Código de cupón aplicado exitosamente!</div>
      )}
    </div>
  );
}
