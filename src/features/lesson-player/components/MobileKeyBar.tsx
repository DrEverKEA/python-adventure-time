interface KeyItem {
  label: string;
  insert: string;
  ariaLabel: string;
}

const PYTHON_KEYS: KeyItem[] = [
  { label: "Tab", insert: "    ", ariaLabel: "Insert 4 spaces" },
  { label: ":", insert: ":", ariaLabel: "Insert colon" },
  { label: "(", insert: "(", ariaLabel: "Insert opening parenthesis" },
  { label: ")", insert: ")", ariaLabel: "Insert closing parenthesis" },
  { label: "[", insert: "[", ariaLabel: "Insert opening bracket" },
  { label: "]", insert: "]", ariaLabel: "Insert closing bracket" },
  { label: '"', insert: '"', ariaLabel: "Insert double quote" },
  { label: "=", insert: "=", ariaLabel: "Insert equals sign" },
  { label: "_", insert: "_", ariaLabel: "Insert underscore" },
];

interface MobileKeyBarProps {
  onInsert: (text: string) => void;
}

export function MobileKeyBar({ onInsert }: MobileKeyBarProps) {
  return (
    <div
      role="toolbar"
      aria-label="Python quick keys"
      className="flex gap-1.5 overflow-x-auto border-t border-slate-800 bg-slate-900/90 px-2.5 py-2"
    >
      {PYTHON_KEYS.map((key) => (
        <button
          key={key.label}
          type="button"
          aria-label={key.ariaLabel}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onInsert(key.insert)}
          className="shrink-0 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 font-mono text-xs font-semibold text-slate-200 active:scale-95 active:bg-indigo-600 active:text-white hover:border-slate-500"
        >
          {key.label}
        </button>
      ))}
    </div>
  );
}
