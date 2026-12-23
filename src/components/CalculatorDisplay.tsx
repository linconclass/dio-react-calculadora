import { AlertTriangle, Check, Copy } from 'lucide-react';

interface CalculatorDisplayProps {
  expression: string;
  displayValue: string;
  error: string | null;
  copied: boolean;
  onCopy: () => void;
}

function getDisplayFontSizeClass(text: string): string {
  const length = text.length;
  if (length <= 10) return 'text-4xl sm:text-[2.75rem]';
  if (length <= 14) return 'text-3xl sm:text-4xl';
  if (length <= 18) return 'text-2xl sm:text-3xl';
  return 'text-xl sm:text-2xl';
}

export function CalculatorDisplay({
  expression,
  displayValue,
  error,
  copied,
  onCopy,
}: CalculatorDisplayProps) {
  const fontSizeClass = getDisplayFontSizeClass(displayValue);

  return (
    <section
      aria-label="Visor da calculadora"
      className="rounded-xl border border-[#232834] bg-[#0D1015] px-4 py-4 sm:px-5 sm:py-5"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onCopy}
          disabled={error !== null}
          aria-label={copied ? 'Valor copiado' : 'Copiar valor do visor'}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-slate-400 transition-colors hover:bg-[#1A1F2B] hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-400">Copiado</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copiar</span>
            </>
          )}
        </button>

        <div
          aria-label="Expressão atual"
          className="min-h-[1.25rem] flex-1 overflow-x-auto text-right font-mono text-sm tabular-nums text-slate-400 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {expression || '\u00A0'}
        </div>
      </div>

      {error ? (
        <div
          role="alert"
          aria-live="assertive"
          className="flex min-h-[3.75rem] flex-col items-end justify-center gap-1 text-right"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xl font-semibold text-rose-400 sm:text-2xl">
            <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
          <p className="text-xs text-slate-400">
            Pressione AC ou digite um número para continuar
          </p>
        </div>
      ) : (
        <div
          aria-live="polite"
          aria-atomic="true"
          className="flex min-h-[3.75rem] items-end justify-end overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <output
            aria-label="Resultado"
            className={`block w-full text-right font-mono font-semibold leading-none tracking-tight text-slate-50 tabular-nums transition-[font-size] duration-150 ${fontSizeClass}`}
          >
            {displayValue}
          </output>
        </div>
      )}
    </section>
  );
}
