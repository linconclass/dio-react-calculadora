import { History, Keyboard } from 'lucide-react';
import { useState } from 'react';
import { CalculatorDisplay } from './components/CalculatorDisplay';
import { CalculatorKeypad } from './components/CalculatorKeypad';
import { HistoryPanel } from './components/HistoryPanel';
import { KeyboardShortcutsBar } from './components/KeyboardShortcutsBar';
import { useCalculator } from './hooks/useCalculator';
import { useKeyboardCalculator } from './hooks/useKeyboardCalculator';

export default function App() {
  const [isHistoryOpen, setIsHistoryOpen] = useState(true);
  const [showShortcuts, setShowShortcuts] = useState(false);

  const calculator = useCalculator();

  const pressedKey = useKeyboardCalculator({
    inputDigit: calculator.inputDigit,
    inputDecimal: calculator.inputDecimal,
    chooseOperator: calculator.chooseOperator,
    evaluate: calculator.evaluate,
    clearAll: calculator.clearAll,
    deleteLast: calculator.deleteLast,
    percentage: calculator.percentage,
  });

  return (
    <div className="flex min-h-dvh flex-col bg-[#0B0D11] text-slate-100">
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-12">
        {/* Cabeçalho funcional */}
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#1E232E] pb-4">
          <div className="flex items-baseline gap-3">
            <h1 className="text-xl font-semibold tracking-tight text-slate-50 whitespace-nowrap">
              Calculadora
            </h1>
            <span className="text-xs text-slate-400 whitespace-nowrap">
              Desafio React DIO
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowShortcuts((prev) => !prev)}
              aria-expanded={showShortcuts}
              aria-label="Alternar exibição de atalhos de teclado"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap shrink-0 ${
                showShortcuts
                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                  : 'border-[#232834] bg-[#13161C] text-slate-300 hover:bg-[#1B202B] hover:text-slate-100'
              }`}
            >
              <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Atalhos</span>
            </button>

            <button
              type="button"
              onClick={() => setIsHistoryOpen((prev) => !prev)}
              aria-expanded={isHistoryOpen}
              aria-label="Alternar painel de histórico recente"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap shrink-0 ${
                isHistoryOpen
                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                  : 'border-[#232834] bg-[#13161C] text-slate-300 hover:bg-[#1B202B] hover:text-slate-100'
              }`}
            >
              <History className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Histórico
                {calculator.history.length > 0 ? ` (${calculator.history.length})` : ''}
              </span>
            </button>
          </div>
        </header>

        {/* Área principal centralizada */}
        <main className="flex flex-col items-center gap-5">
          <div className="flex w-full flex-col items-center justify-center gap-5 lg:flex-row lg:items-stretch">
            <section
              aria-label="Calculadora principal"
              className="flex w-full max-w-[392px] flex-col gap-4 rounded-2xl border border-[#232834] bg-[#13161C] p-4 sm:p-5"
            >
              <CalculatorDisplay
                expression={calculator.expression}
                displayValue={calculator.displayValue}
                error={calculator.error}
                copied={calculator.copied}
                onCopy={calculator.copyDisplayValue}
              />

              <CalculatorKeypad
                activeOperator={calculator.activeOperator}
                pressedKey={pressedKey}
                isErrorState={calculator.isErrorState}
                hasClearableInput={calculator.hasClearableInput}
                onDigit={calculator.inputDigit}
                onDecimal={calculator.inputDecimal}
                onOperator={calculator.chooseOperator}
                onEvaluate={calculator.evaluate}
                onClearAll={calculator.clearAll}
                onDeleteLast={calculator.deleteLast}
                onPercentage={calculator.percentage}
                onToggleSign={calculator.toggleSign}
              />
            </section>

            {isHistoryOpen && (
              <HistoryPanel
                items={calculator.history}
                onSelectResult={calculator.applyHistoryValue}
                onClearHistory={calculator.clearHistory}
              />
            )}
          </div>

          <div className="w-full max-w-[732px]">
            <KeyboardShortcutsBar visible={showShortcuts} />
          </div>
        </main>

        {/* Rodapé discreto */}
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#1E232E] pt-4 text-xs text-slate-500">
          <span>Precisão decimal segura · Suporte completo a teclado físico</span>
          <span>Trilha React · DIO</span>
        </footer>
      </div>
    </div>
  );
}
