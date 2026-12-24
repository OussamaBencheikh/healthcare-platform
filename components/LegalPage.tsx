"use client";

import { useLocale } from "@/lib/useLocale";

export function PrivacyPage() {
  const locale = useLocale();
  const isArabic = locale === "ar";

  return (
    <main className="inside-page page-container">
      <header className="inside-page-intro">
        <p className="eyebrow">
          {isArabic ? "الخصوصية" : "Confidentialité"}
        </p>
        <h1>
          {isArabic ? "سياسة الخصوصية" : "Politique de confidentialité"}
        </h1>
        <p>
          {isArabic
            ? "هذه الصفحة توضح حدود المعاينة الحالية للمنصة. لم يتم تفعيل جمع بيانات المرضى أو إنشاء حسابات أو تخزين ملفات صحية بعد."
            : "Cette page décrit les limites actuelles de la démonstration. Aucun compte, dossier patient ou document médical réel n'est collecté à ce stade."}
        </p>
      </header>
      <section className="safety-panel" aria-label={isArabic ? "البيانات" : "Traitement des données"}>
        <h2>{isArabic ? "البيانات الواردة حالياً" : "Données actuellement traitées"}</h2>
        <p>
          {isArabic
            ? "يُحفظ في المتصفح تفضيل اللغة فقط."
            : "Seule la préférence de langue est enregistrée dans le navigateur."}
        </p>
      </section>
    </main>
  );
}

export function TermsPage() {
  const locale = useLocale();
  const isArabic = locale === "ar";

  return (
    <main className="inside-page page-container">
      <header className="inside-page-intro">
        <p className="eyebrow">
          {isArabic ? "الشروط" : "Conditions"}
        </p>
        <h1>
          {isArabic ? "شروط الاستخدام" : "Conditions d'utilisation"}
        </h1>
        <p>
          {isArabic
            ? "واجهة CareLink Santé الحالية نموذجية ولا تقدم تشخيصاً ولا علاجاً ولا خدمات طوارئ."
            : "L'interface actuelle de CareLink Santé est une démonstration. Elle ne fournit ni diagnostic, ni traitement, ni service d'urgence."}
        </p>
      </header>
    </main>
  );
}

export function ContactPage() {
  const locale = useLocale();
  const isArabic = locale === "ar";

  return (
    <main className="inside-page page-container">
      <header className="inside-page-intro">
        <p className="eyebrow">{isArabic ? "التواصل" : "Contact"}</p>
        <h1>{isArabic ? "معلومات التواصل" : "Informations de contact"}</h1>
        <p>
          {isArabic
            ? "معلومات التواصل الرسمية ستضاف بعد اعتماد القنوات المؤسسية."
            : "Les coordonnées officielles seront publiées après validation des canaux institutionnels."}
        </p>
      </header>
      <section className="safety-panel">
        <p>
          {isArabic
            ? "في حالة الطوارئ، اتصل بخدمات الطوارئ المحلية."
            : "En cas d'urgence, contactez les services d'urgence locaux."}
        </p>
      </section>
    </main>
  );
}
