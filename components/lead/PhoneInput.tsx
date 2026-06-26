"use client";

import { Input } from "@/components/ui/input";

export function PhoneInput({
  id,
  value,
  onChange,
  onBlur,
  required,
  invalid,
  describedBy,
}: {
  id?: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  required?: boolean;
  invalid?: boolean;
  describedBy?: string;
}) {
  return (
    <div className="flex gap-2">
      <span className="inline-flex items-center rounded-md border border-input px-3 text-sm text-muted-ink">
        +1
      </span>
      <Input
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        required={required}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        placeholder="Phone number"
        aria-label="Phone number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
      />
    </div>
  );
}
