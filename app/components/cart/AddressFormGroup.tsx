import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { useState } from 'react';

interface AddressFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  apartment?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface AddressFormGroupProps {
  title: string;
  data: AddressFormData;
  onChange: (data: AddressFormData) => void;
  showBillingOption?: boolean;
}

export function AddressFormGroup({
  title,
  data,
  onChange,
  showBillingOption = false,
}: AddressFormGroupProps) {
  const [sameAsShipping, setSameAsShipping] = useState(false);

  const handleChange = (field: keyof AddressFormData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">{title}</h3>

      {showBillingOption && (
        <div className="flex items-center gap-2">
          <Checkbox
            id="sameAsShipping"
            checked={sameAsShipping}
            onCheckedChange={(checked) => setSameAsShipping(checked as boolean)}
          />
          <Label htmlFor="sameAsShipping" className="cursor-pointer">
            Misma dirección de envío
          </Label>
        </div>
      )}

      {(!showBillingOption || !sameAsShipping) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName">Nombre</Label>
            <Input
              id="firstName"
              value={data.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              className="bg-white"
            />
          </div>
          <div>
            <Label htmlFor="lastName">Apellido</Label>
            <Input
              id="lastName"
              value={data.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              className="bg-white"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="email">Correo Electrónico</Label>
            <Input
              id="email"
              type="email"
              value={data.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="bg-white"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="phone">Teléfono</Label>
            <Input
              id="phone"
              type="tel"
              value={data.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="bg-white"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="address">Dirección</Label>
            <Input
              id="address"
              value={data.address}
              onChange={(e) => handleChange('address', e.target.value)}
              className="bg-white"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="apartment">Apartamento, suite, etc. (opcional)</Label>
            <Input
              id="apartment"
              value={data.apartment || ''}
              onChange={(e) => handleChange('apartment', e.target.value)}
              className="bg-white"
            />
          </div>
          <div>
            <Label htmlFor="city">Ciudad</Label>
            <Input
              id="city"
              value={data.city}
              onChange={(e) => handleChange('city', e.target.value)}
              className="bg-white"
            />
          </div>
          <div>
            <Label htmlFor="state">Estado / Provincia</Label>
            <Input
              id="state"
              value={data.state}
              onChange={(e) => handleChange('state', e.target.value)}
              className="bg-white"
            />
          </div>
          <div>
            <Label htmlFor="zipCode">Código Postal</Label>
            <Input
              id="zipCode"
              value={data.zipCode}
              onChange={(e) => handleChange('zipCode', e.target.value)}
              className="bg-white"
            />
          </div>
          <div>
            <Label htmlFor="country">País</Label>
            <Input
              id="country"
              value={data.country}
              onChange={(e) => handleChange('country', e.target.value)}
              className="bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
}
