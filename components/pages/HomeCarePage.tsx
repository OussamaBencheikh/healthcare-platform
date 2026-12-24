"use client";

import { useState, type FormEvent } from "react";
import Icon from "@/components/Icon";
import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import PageIntro from "@/components/pages/PageIntro";
import { useLocale } from "@/lib/useLocale";
import { translations } from "@/lib/translations";

export default function HomeCarePage() {
  const locale = useLocale();
  const t = translations[locale].homecarePage;
  const [submitted, setSubmitted] = useState(false);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="inside-page page-container">
      <PageIntro description={t.description} eyebrow={t.eyebrow} title={t.title} />
      <Card as="section" aria-labelledby="homecare-search-title" className="search-panel">
        <div className="search-panel-heading">
          <span className="search-panel-icon"><Icon name="homecare" /></span>
          <h2 id="homecare-search-title">{t.searchTitle}</h2>
        </div>
        <form className="care-search-form" onSubmit={handleSearch}>
          <FormField id="homecare-service" label={t.serviceLabel} name="service" placeholder={t.servicePlaceholder} type="search" />
          <FormField autoComplete="postal-code" id="homecare-location" label={t.locationLabel} name="location" placeholder={t.locationPlaceholder} type="search" />
          <Button size="large" type="submit"><Icon name="target" />{t.searchButton}</Button>
        </form>
        <p className="search-note">{t.searchNote}</p>
        <p className="scope-note">{t.scopeNotice}</p>
        <p className="role-distinction">{t.roleDistinction}</p>
        {submitted && <p aria-live="polite" className="form-status">{t.noResults}</p>}
      </Card>
      <Card as="section" className="empty-search-state">
        <span aria-hidden="true" className="empty-state-icon"><Icon name="people" /></span>
        <h2>{t.emptyTitle}</h2>
        <p>{t.emptyDescription}</p>
      </Card>
    </main>
  );
}
