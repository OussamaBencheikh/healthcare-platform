"use client";

import Icon from "@/components/Icon";
import Card from "@/components/ui/Card";
import PageIntro from "@/components/pages/PageIntro";
import { useLocale } from "@/lib/useLocale";
import { translations } from "@/lib/translations";

export default function AboutPage() {
  const locale = useLocale();
  const t = translations[locale].aboutPage;

  return (
    <main className="inside-page page-container">
      <PageIntro description={t.description} eyebrow={t.eyebrow} title={t.title} />
      <section className="about-grid">
        <Card className="about-card about-mission">
          <span className="about-icon"><Icon name="heart" /></span>
          <h2 className="eyebrow">{t.missionTitle}</h2>
          <p>{t.missionDescription}</p>
        </Card>
        <Card className="about-card">
          <span className="about-icon about-icon-blue"><Icon name="layers" /></span>
          <h2>{t.objectivesTitle}</h2>
          <ul className="principle-list">
            {t.objectives.map((objective) => (
              <li key={objective}><Icon name="check" /><span>{objective}</span></li>
            ))}
          </ul>
        </Card>
      </section>
      <Card as="section" className="safety-panel">
        <div className="safety-heading">
          <span className="about-icon about-icon-safety"><Icon name="heart" /></span>
          <div>
            <p className="eyebrow">{t.safetyTitle}</p>
            <h2>{t.safetyDescription}</h2>
          </div>
        </div>
        <ul className="principle-list safety-list">
          {t.principles.map((principle) => (
            <li key={principle}><Icon name="check" /><span>{principle}</span></li>
          ))}
        </ul>
      </Card>
    </main>
  );
}
