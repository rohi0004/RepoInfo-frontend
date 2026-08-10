import type { ReactNode } from "react";
import { Label } from "@/components/ui/Label";

interface FormFieldProps {
  label?: string;
  htmlFor?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}

export function FormField({ label, htmlFor, hint, required, children }: FormFieldProps) {
  return (
    <div className="w-full">
      {label && (
        <Label htmlFor={htmlFor}>
          {label}
          {required && <span className="ml-0.5 text-danger">*</span>}
        </Label>
      )}
      {children}
      {hint && <p className="mt-1.5 text-xs text-text-tertiary">{hint}</p>}
    </div>
  );
}
