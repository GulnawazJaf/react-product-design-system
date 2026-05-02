import * as React from "react";
import { cn } from "../../utils/cn";

export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  hint?: string;
  label: string;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  ({ className, error, hint, id, label, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const message = error ?? hint;

    return (
      <div className="grid gap-1.5">
        <label className="text-sm font-medium text-slate-900" htmlFor={inputId}>
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? descriptionId : undefined}
          className={cn(
            "h-10 rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10",
            error && "border-red-600 focus:border-red-600 focus:ring-red-600/10",
            className
          )}
          {...props}
        />
        {message ? (
          <p id={descriptionId} className={cn("text-sm text-slate-500", error && "text-red-600")}>
            {message}
          </p>
        ) : null}
      </div>
    );
  }
);

TextField.displayName = "TextField";

