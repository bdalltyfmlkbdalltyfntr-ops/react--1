import { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";

export default function PasswordInput({
  id,
  name = "password",
  label = "PASSWORD",
  placeholder = "At least 8 characters",
  value,
  onChange,
  onBlur,
  rightLabel,
  autoComplete = "current-password",
}) {
  const [showPassword, setShowPassword] = useState(false);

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
        <Lock
          size={16}
          className="absolute left-3.5 text-text-muted pointer-events-none"
        />

        <input
          id={id || name}
          name={name}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete}
          className="w-full bg-surface-input text-text-primary placeholder:text-text-muted text-sm border border-border-subtle rounded-input py-2.5 pl-10 pr-10 focus:outline-none focus:border-border-strong transition-colors"
        />

        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          className="absolute right-3 text-text-muted hover:text-text-primary transition-colors cursor-pointer"
        >
          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );
}