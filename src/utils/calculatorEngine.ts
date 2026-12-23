import type {
  CalculationHistoryItem,
  CalculationResult,
  CalculatorAction,
  CalculatorState,
  Operator,
} from '../types/calculator';

export const MAX_INPUT_DIGITS = 15;
export const MAX_HISTORY_ITEMS = 25;

export const OPERATOR_SYMBOLS: Record<Operator, string> = {
  '+': '+',
  '-': '−',
  '*': '×',
  '/': '÷',
};

export function getOperatorSymbol(operator: Operator): string {
  return OPERATOR_SYMBOLS[operator];
}

function getDecimalPlaces(value: number): number {
  const str = value.toString().toLowerCase();
  if (str.includes('e')) {
    const [mantissa, exponentStr] = str.split('e');
    const exponent = Number(exponentStr);
    const mantissaDecimals = mantissa.includes('.') ? mantissa.split('.')[1].length : 0;
    return Math.max(0, mantissaDecimals - exponent);
  }
  const dotIndex = str.indexOf('.');
  return dotIndex === -1 ? 0 : str.length - dotIndex - 1;
}

/**
 * Normaliza o resultado numérico para eliminar ruídos clássicos de ponto flutuante
 * IEEE-754 (ex.: 0.1 + 0.2 -> 0.3) e tratar overflow/underflow.
 */
export function normalizeNumericResult(value: number): CalculationResult {
  if (!Number.isFinite(value) || Number.isNaN(value)) {
    return { ok: false, error: 'Resultado fora do limite' };
  }

  if (Object.is(value, -0) || value === 0) {
    return { ok: true, value: '0' };
  }

  const abs = Math.abs(value);

  // Para valores extremamente grandes ou próximos de zero, usar notação científica limpa
  if (abs >= 1e12 || abs < 1e-9) {
    const scientific = value.toExponential(6).replace(/\.?0+e/, 'e');
    return { ok: true, value: scientific };
  }

  // Arredondamento para 12 dígitos significativos remove ruído binário mantendo alta precisão
  const cleaned = Number(value.toPrecision(12));
  return { ok: true, value: Object.is(cleaned, -0) ? '0' : String(cleaned) };
}

/**
 * Executa operações binárias com escala decimal exata para +, -, * quando seguro,
 * garantindo que expressões como 0.1 + 0.2 e 1.005 * 100 sejam exatas.
 */
export function computeBinaryOperation(
  leftRaw: string,
  rightRaw: string,
  operator: Operator
): CalculationResult {
  const left = Number(leftRaw);
  const right = Number(rightRaw);

  if (Number.isNaN(left) || Number.isNaN(right)) {
    return { ok: false, error: 'Entrada inválida' };
  }

  if (operator === '/' && right === 0) {
    return { ok: false, error: 'Divisão por zero' };
  }

  let rawResult: number;

  if (operator === '+' || operator === '-') {
    const maxDecimals = Math.max(getDecimalPlaces(left), getDecimalPlaces(right));
    const scale = 10 ** maxDecimals;
    const canScaleSafely =
      maxDecimals <= 12 &&
      Number.isFinite(scale) &&
      Math.abs(left * scale) < Number.MAX_SAFE_INTEGER / 2 &&
      Math.abs(right * scale) < Number.MAX_SAFE_INTEGER / 2;

    if (canScaleSafely) {
      const scaledLeft = Math.round(left * scale);
      const scaledRight = Math.round(right * scale);
      rawResult =
        operator === '+'
          ? (scaledLeft + scaledRight) / scale
          : (scaledLeft - scaledRight) / scale;
    } else {
      rawResult = operator === '+' ? left + right : left - right;
    }
  } else if (operator === '*') {
    const decLeft = getDecimalPlaces(left);
    const decRight = getDecimalPlaces(right);
    const scaleLeft = 10 ** decLeft;
    const scaleRight = 10 ** decRight;
    const intLeft = Math.round(left * scaleLeft);
    const intRight = Math.round(right * scaleRight);
    const totalScale = scaleLeft * scaleRight;

    const canScaleSafely =
      decLeft + decRight <= 12 &&
      Number.isSafeInteger(intLeft) &&
      Number.isSafeInteger(intRight) &&
      Number.isSafeInteger(intLeft * intRight) &&
      Number.isFinite(totalScale);

    rawResult = canScaleSafely ? (intLeft * intRight) / totalScale : left * right;
  } else {
    rawResult = left / right;
  }

  return normalizeNumericResult(rawResult);
}

/**
 * Formata um valor numérico bruto para exibição no visor usando espaço fino (\u2009)
 * como separador de milhar (padrão ISO 80000-1), preservando o ponto decimal (.)
 * sem ambiguidade visual e mantendo zeros à direita durante a digitação.
 */
export function formatDisplayValue(raw: string): string {
  if (!raw) return '0';
  if (raw.includes('e') || raw.includes('E')) {
    return raw.replace('e+', 'e+').replace('e-', 'e−');
  }

  const isNegative = raw.startsWith('-');
  const unsigned = isNegative ? raw.slice(1) : raw;
  const hasDot = unsigned.includes('.');
  const [integerPart, decimalPart] = unsigned.split('.');

  const groupedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009');
  const signPrefix = isNegative ? '−' : '';

  if (hasDot) {
    return `${signPrefix}${groupedInteger}.${decimalPart ?? ''}`;
  }

  return `${signPrefix}${groupedInteger}`;
}

function countDigits(raw: string): number {
  return raw.replace(/[^0-9]/g, '').length;
}

function createHistoryEntry(expression: string, result: string): CalculationHistoryItem {
  const uniqueSuffix = Math.random().toString(36).slice(2, 8);
  return {
    id: `${Date.now()}-${uniqueSuffix}`,
    expression,
    result,
    timestamp: Date.now(),
  };
}

export function createInitialCalculatorState(
  initialHistory: CalculationHistoryItem[] = []
): CalculatorState {
  return {
    currentValue: '0',
    previousValue: null,
    operator: null,
    expression: '',
    waitingForOperand: false,
    justEvaluated: false,
    lastOperator: null,
    lastOperand: null,
    error: null,
    history: initialHistory,
  };
}

export function calculatorReducer(
  state: CalculatorState,
  action: CalculatorAction
): CalculatorState {
  switch (action.type) {
    case 'CLEAR_ALL': {
      return createInitialCalculatorState(state.history);
    }

    case 'CLEAR_HISTORY': {
      return {
        ...state,
        history: [],
      };
    }

    case 'INPUT_DIGIT': {
      const { digit } = action;

      // Ao iniciar nova entrada após erro ou avaliação final, começar um novo cálculo limpo
      if (state.error !== null || state.justEvaluated) {
        return {
          ...createInitialCalculatorState(state.history),
          currentValue: digit,
        };
      }

      if (state.waitingForOperand) {
        return {
          ...state,
          currentValue: digit,
          waitingForOperand: false,
        };
      }

      if (countDigits(state.currentValue) >= MAX_INPUT_DIGITS) {
        return state;
      }

      if (state.currentValue === '0') {
        return {
          ...state,
          currentValue: digit,
        };
      }

      if (state.currentValue === '-0') {
        return {
          ...state,
          currentValue: `-${digit}`,
        };
      }

      return {
        ...state,
        currentValue: state.currentValue + digit,
      };
    }

    case 'INPUT_DECIMAL': {
      if (state.error !== null || state.justEvaluated) {
        return {
          ...createInitialCalculatorState(state.history),
          currentValue: '0.',
        };
      }

      if (state.waitingForOperand) {
        return {
          ...state,
          currentValue: '0.',
          waitingForOperand: false,
        };
      }

      if (state.currentValue.includes('.') || state.currentValue.includes('e')) {
        return state;
      }

      return {
        ...state,
        currentValue: `${state.currentValue}.`,
      };
    }

    case 'CHOOSE_OPERATOR': {
      // Bloqueia cálculos enquanto estiver em estado de erro
      if (state.error !== null) {
        return state;
      }

      const { operator } = action;
      const symbol = getOperatorSymbol(operator);

      // Substituição limpa de operador antes da digitação do segundo número
      if (state.waitingForOperand && state.previousValue !== null) {
        return {
          ...state,
          operator,
          expression: `${formatDisplayValue(state.previousValue)} ${symbol}`,
        };
      }

      // Operação encadeada: resolve a operação pendente antes de aplicar o novo operador
      if (state.previousValue !== null && state.operator !== null && !state.justEvaluated) {
        const computed = computeBinaryOperation(
          state.previousValue,
          state.currentValue,
          state.operator
        );

        if (!computed.ok) {
          const failedExpr = `${formatDisplayValue(state.previousValue)} ${getOperatorSymbol(state.operator)} ${formatDisplayValue(state.currentValue)}`;
          return {
            ...createInitialCalculatorState(state.history),
            expression: failedExpr,
            error: computed.error,
          };
        }

        return {
          ...state,
          currentValue: computed.value,
          previousValue: computed.value,
          operator,
          expression: `${formatDisplayValue(computed.value)} ${symbol}`,
          waitingForOperand: true,
          justEvaluated: false,
        };
      }

      // Remove ponto final solto (ex.: "12." -> "12") ao confirmar operador
      const sanitizedValue = state.currentValue.endsWith('.')
        ? state.currentValue.slice(0, -1)
        : state.currentValue;

      return {
        ...state,
        currentValue: sanitizedValue,
        previousValue: sanitizedValue,
        operator,
        expression: `${formatDisplayValue(sanitizedValue)} ${symbol}`,
        waitingForOperand: true,
        justEvaluated: false,
      };
    }

    case 'EVALUATE': {
      if (state.error !== null) {
        return state;
      }

      // Caso 1: Operação pendente normal (previousValue [operator] currentValue)
      if (state.previousValue !== null && state.operator !== null) {
        const rightOperand = state.currentValue.endsWith('.')
          ? state.currentValue.slice(0, -1)
          : state.currentValue;

        const computed = computeBinaryOperation(
          state.previousValue,
          rightOperand,
          state.operator
        );

        const formattedExpression = `${formatDisplayValue(state.previousValue)} ${getOperatorSymbol(state.operator)} ${formatDisplayValue(rightOperand)}`;

        if (!computed.ok) {
          return {
            ...createInitialCalculatorState(state.history),
            expression: formattedExpression,
            error: computed.error,
          };
        }

        const newItem = createHistoryEntry(formattedExpression, computed.value);
        const updatedHistory = [newItem, ...state.history].slice(0, MAX_HISTORY_ITEMS);

        return {
          ...state,
          currentValue: computed.value,
          previousValue: null,
          operator: null,
          expression: `${formattedExpression} =`,
          waitingForOperand: false,
          justEvaluated: true,
          lastOperator: state.operator,
          lastOperand: rightOperand,
          error: null,
          history: updatedHistory,
        };
      }

      // Caso 2: Pressionar "=" novamente repete a última operação sobre o resultado atual
      if (state.justEvaluated && state.lastOperator !== null && state.lastOperand !== null) {
        const computed = computeBinaryOperation(
          state.currentValue,
          state.lastOperand,
          state.lastOperator
        );

        const formattedExpression = `${formatDisplayValue(state.currentValue)} ${getOperatorSymbol(state.lastOperator)} ${formatDisplayValue(state.lastOperand)}`;

        if (!computed.ok) {
          return {
            ...createInitialCalculatorState(state.history),
            expression: formattedExpression,
            error: computed.error,
          };
        }

        const newItem = createHistoryEntry(formattedExpression, computed.value);
        const updatedHistory = [newItem, ...state.history].slice(0, MAX_HISTORY_ITEMS);

        return {
          ...state,
          currentValue: computed.value,
          expression: `${formattedExpression} =`,
          justEvaluated: true,
          history: updatedHistory,
        };
      }

      return state;
    }

    case 'DELETE_LAST': {
      if (state.error !== null) {
        return createInitialCalculatorState(state.history);
      }

      if (state.waitingForOperand) {
        return state;
      }

      // Em notação científica ou após resultado com expressão antiga, permite editar o número limpo
      if (state.currentValue.includes('e') || state.currentValue.includes('E')) {
        return {
          ...state,
          currentValue: '0',
          expression: state.justEvaluated ? '' : state.expression,
          justEvaluated: false,
        };
      }

      const nextValue = state.currentValue.slice(0, -1);
      const normalized =
        nextValue === '' || nextValue === '-' || nextValue === '-0' ? '0' : nextValue;

      return {
        ...state,
        currentValue: normalized,
        expression: state.justEvaluated ? '' : state.expression,
        justEvaluated: false,
      };
    }

    case 'PERCENTAGE': {
      if (state.error !== null) {
        return state;
      }

      const currentNum = Number(state.currentValue);
      if (Number.isNaN(currentNum)) {
        return state;
      }

      // Em soma/subtração com operando anterior (ex.: 200 + 10%), calcula 10% de 200 (= 20)
      let computed: CalculationResult;
      if (
        state.previousValue !== null &&
        (state.operator === '+' || state.operator === '-') &&
        !state.waitingForOperand
      ) {
        const base = Number(state.previousValue);
        const percentOfBase = computeBinaryOperation(
          String(base),
          String(currentNum),
          '*'
        );
        if (!percentOfBase.ok) {
          return {
            ...createInitialCalculatorState(state.history),
            error: percentOfBase.error,
          };
        }
        computed = computeBinaryOperation(percentOfBase.value, '100', '/');
      } else {
        computed = computeBinaryOperation(state.currentValue, '100', '/');
      }

      if (!computed.ok) {
        return {
          ...createInitialCalculatorState(state.history),
          error: computed.error,
        };
      }

      return {
        ...state,
        currentValue: computed.value,
        waitingForOperand: false,
        justEvaluated: false,
      };
    }

    case 'TOGGLE_SIGN': {
      if (state.error !== null) {
        return state;
      }

      if (state.currentValue === '0' || state.currentValue === '0.') {
        return state;
      }

      const toggled = state.currentValue.startsWith('-')
        ? state.currentValue.slice(1)
        : `-${state.currentValue}`;

      return {
        ...state,
        currentValue: toggled,
        waitingForOperand: false,
        justEvaluated: false,
      };
    }

    case 'APPLY_HISTORY_VALUE': {
      const { value } = action;
      if (state.error !== null || state.justEvaluated) {
        return {
          ...createInitialCalculatorState(state.history),
          currentValue: value,
        };
      }

      return {
        ...state,
        currentValue: value,
        waitingForOperand: false,
      };
    }

    default:
      return state;
  }
}
