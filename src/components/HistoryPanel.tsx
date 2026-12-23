import { Trash2 } from 'lucide-react';
import type { CalculationHistoryItem } from '../types/calculator';
import { formatDisplayValue } from '../utils/calculatorEngine';

interface HistoryPanelProps {
  items: CalculationHistoryItem[];
  onSelectResult: (value: string) => void;
  onClearHistory: () => void;
}

function formatTime(timestamp: number): string {
  return new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp));
}

export function HistoryPanel({
  items,
  onSelectResult,
  onClearHistory,
}: HistoryPanelProps) {
  return (
    <aside
      aria-label="Histórico recente de operações"
      className="flex w-full flex-col rounded-2xl border border-[#232834] bg-[#13161C] p-5 lg:w-[320px]"
    >
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#232834] pb-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">Histórico recente</h2>
          <p className="mt-0.5 text-xs text-slate-400">
            {items.length === 0
              ? 'Nenhuma operação registrada'
              : `${items.length} ${items.length === 1 ? 'operação' : 'operações'} · clique para reutilizar`}
          </p>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={onClearHistory}
            aria-label="Limpar histórico de operações"
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:bg-[#1F2533] hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap shrink-0"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Limpar</span>
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <p className="text-sm text-slate-400">
            Os resultados calculados com <span className="font-mono text-slate-200">=</span>{' '}
            aparecerão aqui.
          </p>
        </div>
      ) : (
        <ul className="flex max-h-[360px] flex-col divide-y divide-[#1E232E] overflow-y-auto pr-1 lg:max-h-[430px]">
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelectResult(item.result)}
                aria-label={`Usar resultado ${item.result} da expressão ${item.expression}`}
                className="group flex w-full flex-col items-end gap-1 rounded-lg px-2.5 py-3 text-right transition-colors hover:bg-[#1B202B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <div className="flex w-full items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-mono tabular-nums text-slate-500">
                    {formatTime(item.timestamp)}
                  </span>
                  <span className="truncate font-mono tabular-nums">
                    {item.expression} =
                  </span>
                </div>
                <span className="font-mono text-lg font-semibold tabular-nums text-slate-100 transition-colors group-hover:text-amber-300">
                  {formatDisplayValue(item.result)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
