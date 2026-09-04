type TextTab<T extends string> = {
  id: T;
  label: string;
};

type TextTabsProps<T extends string> = {
  options: readonly TextTab<T>[];
  value: T;
  onChange: (id: T) => void;
  ariaLabel: string;
};

export function TextTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: TextTabsProps<T>) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-3" role="tablist" aria-label={ariaLabel}>
      {options.map((option) => {
        const selected = value === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(option.id)}
            className={`border-b pb-1 text-xs tracking-[0.16em] uppercase transition-colors ${
              selected
                ? "border-ink text-ink"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
