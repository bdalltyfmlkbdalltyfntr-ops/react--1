export default function AuthInput({
  id,
  name,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  icon: Icon,
  rightLabel,
  rightAddon,
  disabled = false,
  autoComplete,
}) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {(label || rightLabel) && (
        <div className="flex items-center justify-between">
          {label && (
            <label
              htmlFor={id || name}
              className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary"
            >
              {label}
            </label>
          )}
          {rightLabel}
        </div>
      )}

      <div className="relative flex items-center">
        {Icon && (
          <Icon
            size={16}
            className="absolute left-3.5 text-text-muted pointer-events-none"
          />
        )}

        <input
          id={id || name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          autoComplete={autoComplete}
          className={`w-full bg-surface-input text-text-primary placeholder:text-text-muted text-sm border border-border-subtle rounded-input py-2.5 pr-3.5 ${
            Icon ? "pl-10" : "pl-3.5"
          } ${
            rightAddon ? "pr-24" : ""
          } focus:outline-none focus:border-border-strong disabled:opacity-70 disabled:cursor-not-allowed transition-colors`}
        />

        {rightAddon && (
          <div className="absolute right-2.5 flex items-center">{rightAddon}</div>
        )}
      </div>
    </div>
  );
}