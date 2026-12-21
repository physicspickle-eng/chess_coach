type ToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
};

/** Interruptor acessível (role="switch") para preferências. */
export function Toggle({ checked, onChange, label, description, disabled = false }: ToggleProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink">{label}</p>
        {description && <p className="mt-0.5 text-xs text-ink-muted">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-info/70 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-45 ${
          checked ? 'border-positive/40 bg-positive/25' : 'border-line bg-surface-3'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-ink shadow transition-transform duration-150 ${
            checked ? 'translate-x-[22px]' : 'translate-x-[3px]'
          }`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
