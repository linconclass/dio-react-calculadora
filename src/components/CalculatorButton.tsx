import type { ReactNode } from 'react';
import type { ButtonVariant } from '../types/calculator';

interface CalculatorButtonProps {
  label: ReactNode;
  ariaLabel: string;
  onClick: () => void;
  variant?: ButtonVariant;
  isActive?: boolean;
  isPressed?: boolean;
  disabled?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  digit:
    'bg-[#1B202B] text-slate-100 border-[#282F3E] hover:bg-[#232A38] active:bg-[#2B3344]',
  utility:
    'bg-[#161A23] text-slate-300 border-[#252B38] hover:bg-[#1F2533] hover:text-slate-100 active:bg-[#272E3F]',
  operator:
    'bg-[#1F2430] text-amber-400 border-[#2D3445] hover:bg-[#282F3F] hover:text-amber-300 active:bg-[#313A4D]',
  equals:
    'bg-amber-500 text-[#0B0D11] border-amber-400 hover:bg-amber-400 active:bg-amber-300 font-semibold',
};

export function CalculatorButton({
  label,
  ariaLabel,
  onClick,
  variant = 'digit',
  isActive = false,
  isPressed = false,
  disabled = false,
  className = '',
}: CalculatorButtonProps) {
  const activeOperatorClasses =
    isActive && variant === 'operator'
      ? 'bg-amber-500/20 border-amber-400/70 text-amber-300'
      : '';

  const pressedClasses = isPressed ? 'scale-[0.96] brightness-110' : '';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-pressed={variant === 'operator' ? isActive : undefined}
      className={`flex h-14 w-full select-none items-center justify-center rounded-lg border font-mono text-lg font-medium tabular-nums transition-[transform,background-color,border-color,color,opacity] duration-100 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#13161C] disabled:cursor-not-allowed disabled:opacity-40 sm:h-[60px] sm:text-xl ${VARIANT_CLASSES[variant]} ${activeOperatorClasses} ${pressedClasses} ${className}`}
    >
      {label}
    </button>
  );
}
