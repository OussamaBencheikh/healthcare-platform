import type { InputHTMLAttributes } from "react";

type FormFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id: string;
  label: string;
  error?: string;
};

export default function FormField({
  id,
  label,
  error,
  ...inputProps
}: FormFieldProps) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <label htmlFor={id}>
      <span>{label}</span>
      <input
        aria-describedby={errorId}
        aria-invalid={error ? "true" : undefined}
        id={id}
        {...inputProps}
      />
      {error && (
        <span className="form-field-error" id={errorId} role="alert">
          {error}
        </span>
      )}
    </label>
  );
}
