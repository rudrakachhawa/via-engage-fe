import * as React from "react";

export interface SwitchProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    { checked = false, onCheckedChange, disabled = false, className = "", ...props },
    ref
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      e.preventDefault();
      if (disabled) return;
      onCheckedChange?.(!checked);
    };

    return (
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        ref={ref}
        onClick={handleClick}
        className={`
          relative inline-flex h-6 w-11 shrink-0 items-center rounded-full
          border transition-colors duration-200 ease-out
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink
          ${checked ? "border-success bg-success" : "border-border-strong bg-paper-sunken"}
          ${disabled ? "cursor-not-allowed opacity-50" : ""}
          ${className}
        `}
        {...props}
      >
        <span
          className={`
            pointer-events-none inline-block h-[18px] w-[18px] rounded-full bg-white
            shadow-[0_1px_3px_rgba(15,22,49,0.3)] transition-transform duration-200 ease-[var(--ease-out)]
            ${checked ? "translate-x-[22px]" : "translate-x-[2px]"}
          `}
        />
        <span className="sr-only">{props["aria-label"] ?? "Toggle"}</span>
      </button>
    );
  }
);

Switch.displayName = "Switch";
