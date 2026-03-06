import { Check } from 'lucide-react';

interface CheckoutStep {
  id: string;
  label: string;
  description?: string;
}

interface CheckoutStepperProps {
  steps: CheckoutStep[];
  currentStep: number;
}

export function CheckoutStepper({ steps, currentStep }: CheckoutStepperProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between relative">
        {/* Progress Line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-border -z-10">
          <div
            className="h-full bg-cta transition-all duration-300"
            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
          />
        </div>

        {/* Steps */}
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <div key={step.id} className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors mb-2 bg-white ${
                  isCompleted
                    ? 'border-cta bg-cta text-cta-foreground'
                    : isCurrent
                    ? 'border-cta text-cta'
                    : 'border-border text-muted-foreground'
                }`}
              >
                {isCompleted ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span className="text-sm font-semibold">{index + 1}</span>
                )}
              </div>
              <div className="text-center hidden sm:block">
                <div
                  className={`text-sm font-medium ${
                    isCompleted || isCurrent ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {step.label}
                </div>
                {step.description && (
                  <div className="text-xs text-muted-foreground mt-1">{step.description}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Step Labels */}
      <div className="sm:hidden mt-4 text-center">
        <div className="text-sm font-medium">{steps[currentStep].label}</div>
        {steps[currentStep].description && (
          <div className="text-xs text-muted-foreground mt-1">
            {steps[currentStep].description}
          </div>
        )}
      </div>
    </div>
  );
}
