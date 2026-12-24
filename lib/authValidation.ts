export type AuthValidationError = "requiredFields" | "invalidEmail";

export function classifyAuthInput(input: {
  type: string;
  validity: { valueMissing: boolean };
  checkValidity(): boolean;
}): AuthValidationError | null {
  if (input.checkValidity()) {
    return null;
  }
  return input.type === "email" && !input.validity.valueMissing
    ? "invalidEmail"
    : "requiredFields";
}

export function validateAuthForm(form: HTMLFormElement): {
  error: AuthValidationError;
  fieldId: string;
} | null {
  const invalidInput = Array.from(form.elements).find(
    (element): element is HTMLInputElement =>
      element instanceof HTMLInputElement && !element.checkValidity(),
  );

  if (!invalidInput) {
    return null;
  }

  invalidInput.focus();
  return {
    error: classifyAuthInput(invalidInput) ?? "requiredFields",
    fieldId: invalidInput.id,
  };
}
