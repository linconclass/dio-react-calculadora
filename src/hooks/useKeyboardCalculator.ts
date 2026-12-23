import { useEffect, useRef, useState } from 'react';
import type { Operator } from '../types/calculator';

interface UseKeyboardCalculatorParams {
  inputDigit: (digit: string) => void;
  inputDecimal: () => void;
  chooseOperator: (operator: Operator) => void;
  evaluate: () => void;
  clearAll: () => void;
  deleteLast: () => void;
  percentage: () => void;
}

const KEY_FEEDBACK_MS = 140;

export function useKeyboardCalculator({
  inputDigit,
  inputDecimal,
  chooseOperator,
  evaluate,
  clearAll,
  deleteLast,
  percentage,
}: UseKeyboardCalculatorParams): string | null {
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const triggerKeyFeedback = (keyId: string) => {
      setPressedKey(keyId);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setPressedKey(null);
      }, KEY_FEEDBACK_MS);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      // Preserva atalhos do navegador/sistema (Ctrl+C, Cmd+R, etc.)
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      const { key } = event;

      if (key >= '0' && key <= '9') {
        event.preventDefault();
        inputDigit(key);
        triggerKeyFeedback(key);
        return;
      }

      if (key === '.' || key === ',') {
        event.preventDefault();
        inputDecimal();
        triggerKeyFeedback('.');
        return;
      }

      if (key === '+' || key === '-' || key === '*' || key === '/') {
        event.preventDefault();
        chooseOperator(key);
        triggerKeyFeedback(key);
        return;
      }

      if (key === '%') {
        event.preventDefault();
        percentage();
        triggerKeyFeedback('%');
        return;
      }

      if (key === 'Enter' || key === '=') {
        event.preventDefault();
        evaluate();
        triggerKeyFeedback('=');
        return;
      }

      if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
        triggerKeyFeedback('DEL');
        return;
      }

      if (key === 'Escape' || key === 'Delete') {
        event.preventDefault();
        clearAll();
        triggerKeyFeedback('AC');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, [
    inputDigit,
    inputDecimal,
    chooseOperator,
    evaluate,
    clearAll,
    deleteLast,
    percentage,
  ]);

  return pressedKey;
}
