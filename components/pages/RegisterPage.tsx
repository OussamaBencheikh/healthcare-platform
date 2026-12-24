"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { Button } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import FormField from "@/components/ui/FormField";
import PageIntro from "@/components/pages/PageIntro";
import { useLocale } from "@/lib/useLocale";
import { translations } from "@/lib/translations";
import {
  validateAuthForm,
  type AuthValidationError,
} from "@/lib/authValidation";

export default function RegisterPage() {
  const locale = useLocale();
  const t = translations[locale].registerPage;
  const [accountType, setAccountType] = useState<"patient" | "professional">("patient");
  const [submitted, setSubmitted] = useState(false);
  const [validation, setValidation] = useState<{
    error: AuthValidationError;
    fieldId: string;
  } | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(false);
    const result = validateAuthForm(event.currentTarget);
    setValidation(result);
    if (!result) setSubmitted(true);
  }

  const fieldError = (fieldId: string) =>
    validation?.fieldId === fieldId ? t[validation.error] : undefined;

  return (
    <main className="auth-page register-page page-container">
      <section className="auth-intro">
        <PageIntro description={t.description} eyebrow={t.eyebrow} title={t.title} />
        <span aria-hidden="true" className="auth-art"><Icon name="people" /></span>
      </section>
      <Card as="section" aria-label={t.title} className="auth-card">
        <form className="auth-form" noValidate onSubmit={handleSubmit}>
          <fieldset className="account-type-fieldset">
            <legend>{t.accountTypeLabel}</legend>
            <div className="account-type-options">
              <button aria-pressed={accountType === "patient"} className={`account-type-option${accountType === "patient" ? " is-selected" : ""}`} onClick={() => setAccountType("patient")} type="button">
                <span>{t.patientType}</span><small>{t.patientDescription}</small>
              </button>
              <button aria-pressed={accountType === "professional"} className={`account-type-option${accountType === "professional" ? " is-selected" : ""}`} onClick={() => setAccountType("professional")} type="button">
                <span>{t.professionalType}</span><small>{t.professionalDescription}</small>
              </button>
            </div>
          </fieldset>
          <FormField autoComplete="name" id="register-name" label={t.nameLabel} name="name" placeholder={t.namePlaceholder} required type="text" error={fieldError("register-name")} />
          <FormField autoComplete="email" id="register-email" label={t.emailLabel} name="email" placeholder={t.emailPlaceholder} required type="email" error={fieldError("register-email")} />
          <FormField autoComplete="new-password" id="register-password" label={t.passwordLabel} name="password" placeholder={t.passwordPlaceholder} required type="password" error={fieldError("register-password")} />
          <Button size="large" type="submit">{t.submit}<Icon name="arrow" /></Button>
          {submitted && <p aria-live="polite" className="form-status">{t.submittedMessage}</p>}
        </form>
        <p className="auth-switch">{t.loginPrompt} <Link href="/login">{t.loginLink}</Link></p>
        <p className="demo-note">{t.demoNote}</p>
      </Card>
    </main>
  );
}
