import { Delete } from 'lucide-react';
import type { Operator } from '../types/calculator';
import { CalculatorButton } from './CalculatorButton';

interface CalculatorKeypadProps {
  activeOperator: Operator | null;
  pressedKey: string | null;
  isErrorState: boolean;
  hasClearableInput: boolean;
  onDigit: (digit: string) => void;
  onDecimal: () => void;
  onOperator: (operator: Operator) => void;
  onEvaluate: () => void;
  onClearAll: () => void;
  onDeleteLast: () => void;
  onPercentage: () => void;
  onToggleSign: () => void;
}

export function CalculatorKeypad({
  activeOperator,
  pressedKey,
  isErrorState,
  hasClearableInput,
  onDigit,
  onDecimal,
  onOperator,
  onEvaluate,
  onClearAll,
  onDeleteLast,
  onPercentage,
  onToggleSign,
}: CalculatorKeypadProps) {
  return (
    <div
      role="group"
      aria-label="Teclado numérico e operações"
      className="grid grid-cols-4 gap-2.5"
    >
      {/* Linha 1: Ações de controle e divisão */}
      <CalculatorButton
        label={hasClearableInput ? 'AC' : 'C'}
        ariaLabel="Limpar tudo"
        variant="utility"
        onClick={onClearAll}
        isPressed={pressedKey === 'AC'}
        className="text-rose-300 hover:text-rose-200"
      />
      <CalculatorButton
        label={
          <span className="inline-flex items-center gap-1 text-sm font-semibold tracking-tight">
            <Delete className="h-4 w-4" aria-hidden="true" />
            <span>DEL</span>
          </span>
        }
        ariaLabel="Apagar último dígito"
        variant="utility"
        onClick={onDeleteLast}
        isPressed={pressedKey === 'DEL'}
      />
      <CalculatorButton
        label="%"
        ariaLabel="Porcentagem"
        variant="utility"
        onClick={onPercentage}
        isPressed={pressedKey === '%'}
        disabled={isErrorState}
      />
      <CalculatorButton
        label="÷"
        ariaLabel="Dividir"
        variant="operator"
        onClick={() => onOperator('/')}
        isActive={activeOperator === '/'}
        isPressed={pressedKey === '/'}
        disabled={isErrorState}
      />

      {/* Linha 2: 7 8 9 × */}
      <CalculatorButton
        label="7"
        ariaLabel="Dígito 7"
        onClick={() => onDigit('7')}
        isPressed={pressedKey === '7'}
      />
      <CalculatorButton
        label="8"
        ariaLabel="Dígito 8"
        onClick={() => onDigit('8')}
        isPressed={pressedKey === '8'}
      />
      <CalculatorButton
        label="9"
        ariaLabel="Dígito 9"
        onClick={() => onDigit('9')}
        isPressed={pressedKey === '9'}
      />
      <CalculatorButton
        label="×"
        ariaLabel="Multiplicar"
        variant="operator"
        onClick={() => onOperator('*')}
        isActive={activeOperator === '*'}
        isPressed={pressedKey === '*'}
        disabled={isErrorState}
      />

      {/* Linha 3: 4 5 6 − */}
      <CalculatorButton
        label="4"
        ariaLabel="Dígito 4"
        onClick={() => onDigit('4')}
        isPressed={pressedKey === '4'}
      />
      <CalculatorButton
        label="5"
        ariaLabel="Dígito 5"
        onClick={() => onDigit('5')}
        isPressed={pressedKey === '5'}
      />
      <CalculatorButton
        label="6"
        ariaLabel="Dígito 6"
        onClick={() => onDigit('6')}
        isPressed={pressedKey === '6'}
      />
      <CalculatorButton
        label="−"
        ariaLabel="Subtrair"
        variant="operator"
        onClick={() => onOperator('-')}
        isActive={activeOperator === '-'}
        isPressed={pressedKey === '-'}
        disabled={isErrorState}
      />

      {/* Linha 4: 1 2 3 + */}
      <CalculatorButton
        label="1"
        ariaLabel="Dígito 1"
        onClick={() => onDigit('1')}
        isPressed={pressedKey === '1'}
      />
      <CalculatorButton
        label="2"
        ariaLabel="Dígito 2"
        onClick={() => onDigit('2')}
        isPressed={pressedKey === '2'}
      />
      <CalculatorButton
        label="3"
        ariaLabel="Dígito 3"
        onClick={() => onDigit('3')}
        isPressed={pressedKey === '3'}
      />
      <CalculatorButton
        label="+"
        ariaLabel="Somar"
        variant="operator"
        onClick={() => onOperator('+')}
        isActive={activeOperator === '+'}
        isPressed={pressedKey === '+'}
        disabled={isErrorState}
      />

      {/* Linha 5: ± 0 . = */}
      <CalculatorButton
        label="±"
        ariaLabel="Inverter sinal"
        variant="utility"
        onClick={onToggleSign}
        disabled={isErrorState}
      />
      <CalculatorButton
        label="0"
        ariaLabel="Dígito 0"
        onClick={() => onDigit('0')}
        isPressed={pressedKey === '0'}
      />
      <CalculatorButton
        label="."
        ariaLabel="Ponto decimal"
        onClick={onDecimal}
        isPressed={pressedKey === '.'}
      />
      <CalculatorButton
        label="="
        ariaLabel="Calcular resultado"
        variant="equals"
        onClick={onEvaluate}
        isPressed={pressedKey === '='}
        disabled={isErrorState}
      />
    </div>
  );
}
