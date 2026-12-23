import { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import type { CalculationHistoryItem, Operator } from '../types/calculator';
import {
  calculatorReducer,
  createInitialCalculatorState,
  formatDisplayValue,
} from '../utils/calculatorEngine';

const HISTORY_STORAGE_KEY = 'dio-react-calculator-history-v1';

function loadStoredHistory(): CalculationHistoryItem[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is CalculationHistoryItem =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as CalculationHistoryItem).id === 'string' &&
        typeof (item as CalculationHistoryItem).expression === 'string' &&
        typeof (item as CalculationHistoryItem).result === 'string' &&
        typeof (item as CalculationHistoryItem).timestamp === 'number'
    );
  } catch {
    return [];
  }
}

export function useCalculator() {
  const [state, dispatch] = useReducer(
    calculatorReducer,
    undefined,
    () => createInitialCalculatorState(loadStoredHistory())
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(state.history));
    } catch {
      // Ignora falhas de cota ou modo privado sem interromper o cálculo
    }
  }, [state.history]);

  const inputDigit = useCallback((digit: string) => {
    dispatch({ type: 'INPUT_DIGIT', digit });
  }, []);

  const inputDecimal = useCallback(() => {
    dispatch({ type: 'INPUT_DECIMAL' });
  }, []);

  const chooseOperator = useCallback((operator: Operator) => {
    dispatch({ type: 'CHOOSE_OPERATOR', operator });
  }, []);

  const evaluate = useCallback(() => {
    dispatch({ type: 'EVALUATE' });
  }, []);

  const clearAll = useCallback(() => {
    dispatch({ type: 'CLEAR_ALL' });
  }, []);

  const deleteLast = useCallback(() => {
    dispatch({ type: 'DELETE_LAST' });
  }, []);

  const percentage = useCallback(() => {
    dispatch({ type: 'PERCENTAGE' });
  }, []);

  const toggleSign = useCallback(() => {
    dispatch({ type: 'TOGGLE_SIGN' });
  }, []);

  const applyHistoryValue = useCallback((value: string) => {
    dispatch({ type: 'APPLY_HISTORY_VALUE', value });
  }, []);

  const clearHistory = useCallback(() => {
    dispatch({ type: 'CLEAR_HISTORY' });
  }, []);

  const copyDisplayValue = useCallback(async () => {
    if (state.error !== null) return;
    try {
      await navigator.clipboard.writeText(state.currentValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }, [state.currentValue, state.error]);

  const formattedDisplay = useMemo(
    () => formatDisplayValue(state.currentValue),
    [state.currentValue]
  );

  const isErrorState = state.error !== null;
  const activeOperator = state.waitingForOperand ? state.operator : null;
  const hasClearableInput =
    state.currentValue !== '0' ||
    state.previousValue !== null ||
    state.expression !== '' ||
    state.error !== null;

  return {
    rawValue: state.currentValue,
    displayValue: formattedDisplay,
    expression: state.expression,
    activeOperator,
    error: state.error,
    isErrorState,
    hasClearableInput,
    history: state.history,
    copied,
    inputDigit,
    inputDecimal,
    chooseOperator,
    evaluate,
    clearAll,
    deleteLast,
    percentage,
    toggleSign,
    applyHistoryValue,
    clearHistory,
    copyDisplayValue,
  };
}
