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

export default function LoginPage() {
  const locale = useLocale();
  const t = translations[locale].loginPage;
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
    <main className="auth-page page-container">
      <section className="auth-intro">
        <PageIntro description={t.description} eyebrow={t.eyebrow} title={t.title} />
        <span aria-hidden="true" className="auth-art"><Icon name="heart" /></span>
      </section>
      <Card as="section" aria-label={t.title} className="auth-card">
        <form className="auth-form" noValidate onSubmit={handleSubmit}>
          <FormField autoComplete="email" id="login-email" label={t.emailLabel} name="email" placeholder={t.emailPlaceholder} required type="email" error={fieldError("login-email")} />
          <FormField autoComplete="current-password" id="login-password" label={t.passwordLabel} name="password" placeholder={t.passwordPlaceholder} required type="password" error={fieldError("login-password")} />
          <Button size="large" type="submit">{t.submit}<Icon name="arrow" /></Button>
          {submitted && <p aria-live="polite" className="form-status">{t.submittedMessage}</p>}
        </form>
        <p className="auth-switch">{t.registerPrompt} <Link href="/register">{t.registerLink}</Link></p>
        <p className="demo-note">{t.demoNote}</p>
      </Card>
    </main>
  );
}
