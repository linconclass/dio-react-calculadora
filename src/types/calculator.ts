export type Operator = '+' | '-' | '*' | '/';

export type ButtonVariant = 'digit' | 'utility' | 'operator' | 'equals';

export interface CalculationHistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export interface CalculatorState {
  currentValue: string;
  previousValue: string | null;
  operator: Operator | null;
  expression: string;
  waitingForOperand: boolean;
  justEvaluated: boolean;
  lastOperator: Operator | null;
  lastOperand: string | null;
  error: string | null;
  history: CalculationHistoryItem[];
}

export type CalculatorAction =
  | { type: 'INPUT_DIGIT'; digit: string }
  | { type: 'INPUT_DECIMAL' }
  | { type: 'CHOOSE_OPERATOR'; operator: Operator }
  | { type: 'EVALUATE' }
  | { type: 'CLEAR_ALL' }
  | { type: 'DELETE_LAST' }
  | { type: 'PERCENTAGE' }
  | { type: 'TOGGLE_SIGN' }
  | { type: 'APPLY_HISTORY_VALUE'; value: string }
  | { type: 'CLEAR_HISTORY' };

export type CalculationResult =
  | { ok: true; value: string }
  | { ok: false; error: string };
