"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { useLocale } from "@/lib/useLocale";
import { translations, type Locale } from "@/lib/translations";

function Hero({ locale }: { locale: Locale }) {
  const t = translations[locale].hero;

  return (
    <section className="hero-section" id="accueil">
      <div className="hero-inner page-container">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            {t.eyebrow}
          </p>
          <h1>{t.headline}</h1>
          <p className="hero-description">{t.description}</p>
          <div className="hero-actions">
            <ButtonLink href="/academy" size="large">
              {t.academyCta}
              <Icon name="arrow" />
            </ButtonLink>
            <ButtonLink href="/homecare" size="large" variant="secondary">
              {t.homecareCta}
            </ButtonLink>
          </div>
          <div className="hero-assurance">
            <span aria-hidden="true" className="assurance-icon">
              <Icon name="heart" />
            </span>
            <span>{t.pulseLabel}</span>
          </div>
        </div>

        <div aria-label={t.visualLabel} className="hero-art" role="img">
          <div aria-hidden="true" className="art-orbit orbit-one" />
          <div aria-hidden="true" className="art-orbit orbit-two" />
          <div aria-hidden="true" className="art-orbit orbit-three" />
          <div aria-hidden="true" className="art-cross">
            <span />
            <span />
          </div>
          <div className="art-panel">
            <div className="art-panel-top">
              <span className="art-symbol">
                <Icon name="heart" />
              </span>
              <span className="art-panel-label">{t.visualLabel}</span>
              <span aria-hidden="true" className="art-panel-dot" />
            </div>
            <div className="art-pulse">
              <svg
                aria-hidden="true"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 440 124"
              >
                <path
                  d="M0 67h75l22-1 18-34 25 73 25-51 18 13h68l21-1 19-32 25 65 23-45 17 13h84"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                />
              </svg>
              <span>{t.visualTitle}</span>
            </div>
            <div className="art-panel-bottom">
              <span className="art-category">
                <Icon name="academy" />
                {t.academyLabel}
              </span>
              <span className="art-category">
                <Icon name="homecare" />
                {t.homecareLabel}
              </span>
            </div>
          </div>
          <div aria-hidden="true" className="floating-badge badge-book">
            <Icon name="academy" />
          </div>
          <div aria-hidden="true" className="floating-badge badge-home">
            <Icon name="homecare" />
          </div>
          <div className="art-caption">
            <span className="caption-mark">
              <Icon name="spark" />
            </span>
            <span>{t.visualCaption}</span>
          </div>
        </div>
      </div>
      <a aria-label={translations[locale].nav.academy} className="hero-scroll" href="#academy">
        <span />
      </a>
    </section>
  );
}

function ServiceCard({
  type,
  title,
  description,
  features,
  cta,
  note,
  label,
  featured = false,
}: {
  type: "academy" | "homecare";
  title: string;
  description: string;
  features: string[];
  cta: string;
  note: string;
  label: string;
  featured?: boolean;
}) {
  return (
    <Card
      className={`service-card service-${type}${featured ? " is-featured" : ""}`}
      id={type}
    >
      <div className="service-card-top">
        <span className={`service-icon service-icon-${type}`}>
          <Icon name={type} />
        </span>
        <span className="service-label">{label}</span>
      </div>
      <h3>{title}</h3>
      <p className="service-description">{description}</p>
      <ul className="feature-list">
        {features.map((feature) => (
          <li key={feature}>
            <span aria-hidden="true" className="feature-check">
              <Icon name="check" />
            </span>
            {feature}
          </li>
        ))}
      </ul>
      <div className="service-card-footer">
        <Link className="text-link" href={type === "academy" ? "/academy" : "/homecare"}>
          {cta}
          <Icon name="arrow" />
        </Link>
        <p>{note}</p>
      </div>
      {featured && <span aria-hidden="true" className="service-decoration" />}
    </Card>
  );
}

function Services({ locale }: { locale: Locale }) {
  const t = translations[locale].services;

  return (
    <section className="services-section section-pad" id="services">
      <div className="page-container">
        <div className="section-heading">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>
          <p>{t.description}</p>
        </div>
        <div className="services-grid">
          <ServiceCard
            cta={t.academyCta}
            description={t.academyDescription}
            features={t.academyFeatures}
            label={t.academyLabel}
            note={t.academyNote}
            title={t.academyTitle}
            type="academy"
          />
          <ServiceCard
            cta={t.homecareCta}
            description={t.homecareDescription}
            features={t.homecareFeatures}
            label={t.homecareLabel}
            note={t.homecareNote}
            title={t.homecareTitle}
            type="homecare"
            featured
          />
        </div>
      </div>
    </section>
  );
}

function Benefits({ locale }: { locale: Locale }) {
  const t = translations[locale].benefits;
  const icons = ["spark", "layers", "people"] as const;

  return (
    <section className="benefits-section section-pad" id="about">
      <div className="page-container">
        <div className="section-heading section-heading-centered">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>
          <p>{t.description}</p>
        </div>
        <div className="benefits-grid">
          {t.items.map((item, index) => (
            <Card className="benefit-card" key={item.title}>
              <span className={`benefit-icon benefit-icon-${index + 1}`}>
                <Icon name={icons[index]} />
              </span>
              <span className="benefit-number">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function JourneyCard({
  title,
  steps,
  type,
  label,
}: {
  title: string;
  steps: { title: string; description: string }[];
  type: "academy" | "homecare";
  label: string;
}) {
  return (
    <Card className={`journey-card journey-${type}`}>
      <div className="journey-card-heading">
        <span className={`journey-icon journey-icon-${type}`}>
          <Icon name={type} />
        </span>
        <div>
          <h3>{title}</h3>
          <span>{label}</span>
        </div>
      </div>
      <ol className="journey-steps">
        {steps.map((step, index) => (
          <li key={step.title}>
            <span aria-hidden="true" className="journey-step-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  );
}

function HowItWorks({ locale }: { locale: Locale }) {
  const t = translations[locale].journey;

  return (
    <section className="journey-section section-pad" id="how-it-works">
      <div className="page-container">
        <div className="section-heading">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>
          <p>{t.description}</p>
        </div>
        <div className="journey-grid">
          <JourneyCard
            label={t.futureLabel}
            steps={t.academySteps}
            title={t.academyTitle}
            type="academy"
          />
          <JourneyCard
            label={t.futureLabel}
            steps={t.homecareSteps}
            title={t.homecareTitle}
            type="homecare"
          />
        </div>
      </div>
    </section>
  );
}

function FinalCta({ locale }: { locale: Locale }) {
  const t = translations[locale].finalCta;

  return (
    <section className="final-cta-section" id="final-cta">
      <div className="final-cta-pattern" aria-hidden="true" />
      <div className="final-cta-inner page-container">
        <div className="final-cta-copy">
          <p className="eyebrow eyebrow-light">{t.eyebrow}</p>
          <h2>{t.title}</h2>
          <p>{t.description}</p>
        </div>
        <div className="final-cta-actions">
          <ButtonLink href="/academy" size="large" variant="light">
            {t.academyCta}
            <Icon name="arrow" />
          </ButtonLink>
          <ButtonLink href="/homecare" size="large" variant="outline-light">
            {t.homecareCta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export default function CareLinkHome() {
  const locale = useLocale();
  return (
    <main>
      <Hero locale={locale} />
      <Services locale={locale} />
      <Benefits locale={locale} />
      <HowItWorks locale={locale} />
      <FinalCta locale={locale} />
    </main>
  );
}
