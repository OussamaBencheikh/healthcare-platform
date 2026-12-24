"use client";

import Icon from "@/components/Icon";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import PageIntro from "@/components/pages/PageIntro";
import { useLocale } from "@/lib/useLocale";
import { translations } from "@/lib/translations";

export default function AcademyPage() {
  const locale = useLocale();
  const t = translations[locale].academyPage;
  const icons = ["academy", "layers", "target"] as const;

  return (
    <main className="inside-page page-container">
      <PageIntro description={t.description} eyebrow={t.eyebrow} title={t.title} />
      <section aria-labelledby="academy-modules-title" className="inside-section">
        <div className="section-heading">
          <p className="eyebrow">{t.modulesLabel}</p>
          <h2 id="academy-modules-title">{t.modulesTitle}</h2>
          <p>{t.modulesDescription}</p>
        </div>
        <div className="learning-grid">
          {t.courses.map((course, index) => (
            <Card className="learning-card" key={course.title}>
              <span className={`learning-icon learning-icon-${index + 1}`}>
                <Icon name={icons[index]} />
              </span>
              <span className="learning-status">{course.status}</span>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
            </Card>
          ))}
        </div>
        <p className="role-distinction">{t.roleDistinction}</p>
      </section>
      <section aria-labelledby="progress-title" className="progress-panel">
        <div className="progress-copy">
          <p className="eyebrow">{t.progressTitle}</p>
          <h2 id="progress-title">{t.progressValue}</h2>
          <p>{t.progressDescription}</p>
          <span className="progress-note">{t.progressNote}</span>
        </div>
        <div aria-hidden="true" className="progress-visual">
          <span className="progress-ring"><span>—</span></span>
          <span className="progress-lines"><span /><span /><span /></span>
        </div>
        <ButtonLink href="/register">
          {t.accountCta}
          <Icon name="arrow" />
        </ButtonLink>
      </section>
    </main>
  );
}
