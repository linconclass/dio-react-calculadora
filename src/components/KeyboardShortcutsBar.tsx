interface KeyboardShortcutsBarProps {
  visible: boolean;
}

const SHORTCUTS = [
  { keys: '0–9', action: 'Dígitos' },
  { keys: '. ou ,', action: 'Decimal' },
  { keys: '+ − * /', action: 'Operações' },
  { keys: 'Enter', action: 'Calcular' },
  { keys: 'Backspace', action: 'Apagar' },
  { keys: 'Esc', action: 'Limpar tudo' },
];

export function KeyboardShortcutsBar({ visible }: KeyboardShortcutsBarProps) {
  if (!visible) return null;

  return (
    <section
      aria-label="Atalhos de teclado disponíveis"
      className="w-full rounded-xl border border-[#232834] bg-[#13161C] px-4 py-3.5"
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs sm:grid-cols-3">
        {SHORTCUTS.map((item) => (
          <div key={item.keys} className="flex items-center justify-between gap-2">
            <span className="text-slate-400">{item.action}</span>
            <kbd className="font-mono font-medium text-slate-200 tabular-nums">
              {item.keys}
            </kbd>
          </div>
        ))}
      </div>
    </section>
  );
}
