export type Locale = "fr" | "ar";

type Step = {
  title: string;
  description: string;
};

type Course = Step & {
  status: string;
};

type Translation = {
  brand: string;
  brandTagline: string;
  safetyNotice: string;
  nav: {
    navigation: string;
    home: string;
    academy: string;
    homecare: string;
    about: string;
    login: string;
    signup: string;
    menuOpen: string;
    menuClose: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    academyCta: string;
    homecareCta: string;
    visualLabel: string;
    visualTitle: string;
    visualCaption: string;
    academyLabel: string;
    homecareLabel: string;
    pulseLabel: string;
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    academyTitle: string;
    academyDescription: string;
    academyFeatures: string[];
    academyCta: string;
    academyNote: string;
    homecareTitle: string;
    homecareDescription: string;
    homecareFeatures: string[];
    homecareCta: string;
    homecareNote: string;
    academyLabel: string;
    homecareLabel: string;
  };
  benefits: {
    eyebrow: string;
    title: string;
    description: string;
    items: Step[];
  };
  journey: {
    eyebrow: string;
    title: string;
    description: string;
    academyTitle: string;
    homecareTitle: string;
    futureLabel: string;
    academySteps: Step[];
    homecareSteps: Step[];
  };
  finalCta: {
    eyebrow: string;
    title: string;
    description: string;
    academyCta: string;
    homecareCta: string;
  };
  footer: {
    description: string;
    explore: string;
    platform: string;
    contact: string;
    contactPlaceholder: string;
    privacy: string;
    privacyPlaceholder: string;
    terms: string;
    termsPlaceholder: string;
    copyright: string;
    backToTop: string;
  };
  academyPage: {
    eyebrow: string;
    title: string;
    description: string;
    modulesLabel: string;
    modulesTitle: string;
    modulesDescription: string;
    courses: Course[];
    roleDistinction: string;
    progressTitle: string;
    progressValue: string;
    progressDescription: string;
    progressNote: string;
    accountCta: string;
  };
  homecarePage: {
    eyebrow: string;
    title: string;
    description: string;
    searchTitle: string;
    serviceLabel: string;
    servicePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    searchButton: string;
    searchNote: string;
    emptyTitle: string;
    emptyDescription: string;
    noResults: string;
    roleDistinction: string;
    scopeNotice: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    description: string;
    missionTitle: string;
    missionDescription: string;
    objectivesTitle: string;
    objectives: string[];
    safetyTitle: string;
    safetyDescription: string;
    principles: string[];
  };
  loginPage: {
    eyebrow: string;
    title: string;
    description: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    submit: string;
    registerPrompt: string;
    registerLink: string;
    demoNote: string;
    requiredFields: string;
    invalidEmail: string;
    submittedMessage: string;
  };
  registerPage: {
    eyebrow: string;
    title: string;
    description: string;
    accountTypeLabel: string;
    patientType: string;
    patientDescription: string;
    professionalType: string;
    professionalDescription: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    submit: string;
    loginPrompt: string;
    loginLink: string;
    demoNote: string;
    requiredFields: string;
    invalidEmail: string;
    submittedMessage: string;
  };
};

export const translations: Record<Locale, Translation> = {
  fr: {
    brand: "CareLink Santé",
    brandTagline: "La santé, en lien",
    safetyNotice:
      "CareLink Santé n’est pas un service d’urgence et ne fournit ni diagnostic ni traitement. En cas d’urgence, contactez les services d’urgence locaux.",
    nav: {
      navigation: "Navigation principale",
      home: "Accueil",
      academy: "Academy",
      homecare: "HomeCare",
      about: "À propos",
      login: "Connexion",
      signup: "Inscription",
      menuOpen: "Ouvrir le menu",
      menuClose: "Fermer le menu",
      language: "Langue du site",
    },
    hero: {
      eyebrow: "La santé avance ensemble",
      headline: "La santé et la formation, réunies sur une seule plateforme.",
      description:
        "CareLink Santé rassemble un espace de formation pour les apprenants du soin et un projet de services de santé à domicile, pensé pour rapprocher les familles et les professionnels.",
      academyCta: "Découvrir Academy",
      homecareCta: "Trouver un professionnel",
      visualLabel: "Une plateforme, deux espaces",
      visualTitle: "Apprendre. Prendre soin.",
      visualCaption: "Des parcours pensés autour de l'humain.",
      academyLabel: "Formation santé",
      homecareLabel: "Soins à domicile",
      pulseLabel: "Le soin au cœur de chaque parcours",
    },
    services: {
      eyebrow: "Nos deux espaces",
      title: "Deux façons de faire avancer la santé.",
      description:
        "Des outils pour apprendre les métiers du soin et une vision responsable des services à domicile.",
      academyTitle: "Academy",
      academyDescription:
        "Un espace pédagogique dédié aux élèves aides-soignants et aux personnes qui souhaitent approfondir leurs connaissances en santé.",
      academyFeatures: [
        "Formation aide-soignant",
        "Modules et cours structurés",
        "Anatomie et physiologie",
        "QCM et évaluations",
        "Apprentissage interactif",
        "Assistant pédagogique IA envisagé",
      ],
      academyCta: "Découvrir Academy",
      academyNote: "Un parcours conçu pour apprendre à son rythme.",
      homecareTitle: "HomeCare",
      homecareDescription:
        "Un projet de mise en relation pour aider les patients et leurs proches à trouver des services de soins à domicile adaptés.",
      homecareFeatures: [
        "Recherche de professionnels",
        "Services de soins à domicile",
        "Présentation des profils",
        "Informations sur les qualifications",
        "Demandes de rendez-vous envisagées",
      ],
      homecareCta: "Explorer HomeCare",
      homecareNote:
        "Les profils et demandes de rendez-vous ne sont pas encore disponibles.",
      academyLabel: "Apprendre",
      homecareLabel: "Être accompagné",
    },
    benefits: {
      eyebrow: "Pourquoi CareLink",
      title: "Une expérience pensée pour inspirer confiance.",
      description:
        "Une approche claire, accessible et centrée sur les besoins des apprenants, des patients et de leurs proches.",
      items: [
        {
          title: "Un apprentissage accessible",
          description:
            "Des contenus pensés pour accompagner les apprenants, où qu'ils en soient dans leur parcours.",
        },
        {
          title: "Des ressources structurées",
          description:
            "Des notions pédagogiques organisées pour faciliter la compréhension et la pratique.",
        },
        {
          title: "Une mise en relation responsable",
          description:
            "Une plateforme conçue pour faciliter le contact avec des professionnels qualifiés, dans le respect du cadre applicable.",
        },
      ],
    },
    journey: {
      eyebrow: "Comment ça fonctionne",
      title: "Des parcours simples, à construire ensemble.",
      description:
        "Les étapes ci-dessous présentent la vision des services. Les parcours HomeCare et les demandes de rendez-vous restent à développer.",
      academyTitle: "Parcours Academy",
      homecareTitle: "Parcours HomeCare",
      futureLabel: "Parcours indicatif",
      academySteps: [
        {
          title: "Créer un compte",
          description: "Rejoindre son espace d'apprentissage.",
        },
        {
          title: "Choisir un module",
          description: "Sélectionner un sujet adapté à ses objectifs.",
        },
        {
          title: "Étudier et pratiquer",
          description: "Avancer avec des cours et des exercices.",
        },
        {
          title: "Suivre sa progression",
          description: "Retrouver les étapes de son parcours.",
        },
      ],
      homecareSteps: [
        {
          title: "Rechercher un professionnel",
          description: "Explorer les services proposés dans sa zone.",
        },
        {
          title: "Consulter les profils",
          description: "Découvrir les informations et qualifications indiquées.",
        },
        {
          title: "Choisir un service",
          description: "Identifier le type d'accompagnement recherché.",
        },
        {
          title: "Envoyer une demande",
          description: "Transmettre une demande de service, lorsque disponible.",
        },
      ],
    },
    finalCta: {
      eyebrow: "La suite se construit avec vous",
      title: "Faisons grandir une santé plus proche et plus accessible.",
      description:
        "Explorez les espaces CareLink Santé et découvrez la vision d'une plateforme au service de l'apprentissage et du soin.",
      academyCta: "Explorer Academy",
      homecareCta: "Découvrir HomeCare",
    },
    footer: {
      description:
        "Une plateforme en devenir, dédiée à la formation en santé et aux services de soins à domicile.",
      explore: "Explorer",
      platform: "La plateforme",
      contact: "Contact",
      contactPlaceholder: "Informations de contact",
      privacy: "Politique de confidentialité",
      privacyPlaceholder: "Consulter",
      terms: "Conditions d'utilisation",
      termsPlaceholder: "Consulter",
      copyright: "© 2026 CareLink Santé. Tous droits réservés.",
      backToTop: "Retour en haut",
    },
    academyPage: {
      eyebrow: "CareLink Academy",
      title: "Apprenez les fondamentaux du soin, pas à pas.",
      description:
        "Un espace d’apprentissage en préparation pour les élèves aides-soignants et les apprenants en santé.",
      modulesLabel: "Programme pédagogique",
      modulesTitle: "Des modules pour structurer votre apprentissage.",
      modulesDescription:
        "Les thèmes ci-dessous présentent le contenu envisagé pour l’Academy. Les cours et évaluations interactifs ne sont pas encore disponibles.",
      courses: [
        {
          title: "Fondamentaux des soins",
          description:
            "Des notions d’introduction pour accompagner un parcours de formation en santé.",
          status: "Module à venir",
        },
        {
          title: "Anatomie et physiologie",
          description:
            "Un espace prévu pour étudier les grandes notions du corps humain.",
          status: "Module à venir",
        },
        {
          title: "QCM et entraînement",
          description:
            "Des exercices d’auto-évaluation envisagés pour réviser les notions étudiées.",
          status: "Évaluations à venir",
        },
      ],
      roleDistinction:
        "Le métier d’aide-soignant et celui d’infirmier diplômé sont distincts : leurs formations et champs d’exercice ne sont pas interchangeables.",
      progressTitle: "Votre progression",
      progressValue: "À venir",
      progressDescription:
        "Retrouvez ici vos modules suivis et votre avancement lorsque l’espace apprenant sera disponible.",
      progressNote: "Aucune progression n’est enregistrée pour le moment.",
      accountCta: "Créer un compte",
    },
    homecarePage: {
      eyebrow: "CareLink HomeCare",
      title: "Un espace pour rechercher des soins à domicile.",
      description:
        "HomeCare est un projet de mise en relation destiné aux patients et à leurs proches. La recherche et les demandes ne sont pas encore activées.",
      searchTitle: "Que recherchez-vous ?",
      serviceLabel: "Professionnel ou service",
      servicePlaceholder: "Ex. : type de soin recherché",
      locationLabel: "Ville ou code postal",
      locationPlaceholder: "Saisir une ville",
      searchButton: "Rechercher",
      searchNote:
        "Aucun professionnel ni service n’est actuellement répertorié sur la plateforme.",
      emptyTitle: "La recherche HomeCare arrive bientôt.",
      emptyDescription:
        "Lorsque le service sera disponible, vous pourrez consulter les informations de profils et les services proposés. Aucune qualification n’est annoncée comme vérifiée.",
      noResults:
        "La recherche n’est pas encore disponible. Aucune donnée n’a été envoyée.",
      roleDistinction:
        "Aide-soignant et infirmier diplômé sont des professions distinctes, avec des formations et des champs d’exercice différents.",
      scopeNotice:
        "Tout service présenté devra respecter le champ d’exercice autorisé à la personne concernée. Aucun profil n’est affiché ici.",
    },
    aboutPage: {
      eyebrow: "À propos de CareLink Santé",
      title: "Relier l’apprentissage, les patients et les professionnels.",
      description:
        "CareLink Santé développe une vision de plateforme qui associe l’éducation en santé et l’accès à des services de soins à domicile.",
      missionTitle: "Notre mission",
      missionDescription:
        "Concevoir un espace utile et accessible pour soutenir l’apprentissage des métiers du soin et faciliter, à terme, la recherche de services adaptés à domicile.",
      objectivesTitle: "Nos objectifs",
      objectives: [
        "Rendre les ressources de formation en santé plus accessibles.",
        "Organiser des contenus pédagogiques pour accompagner les apprenants.",
        "Préparer un parcours de mise en relation clair pour les patients et leurs proches.",
      ],
      safetyTitle: "Des principes de sécurité clairs",
      safetyDescription:
        "La santé demande de la transparence et du respect du cadre applicable. CareLink Santé ne remplace pas un professionnel de santé ni les services d’urgence.",
      principles: [
        "Ne pas présenter une qualification comme vérifiée sans contrôle effectif.",
        "Présenter les services et leurs limites de façon compréhensible.",
        "Développer les parcours HomeCare dans le respect des règles locales applicables.",
      ],
    },
    loginPage: {
      eyebrow: "Espace CareLink",
      title: "Connexion",
      description:
        "L’espace de connexion est une maquette visuelle. L’authentification n’est pas encore activée.",
      emailLabel: "Adresse e-mail",
      emailPlaceholder: "vous@exemple.fr",
      passwordLabel: "Mot de passe",
      passwordPlaceholder: "Saisir votre mot de passe",
      submit: "Se connecter",
      registerPrompt: "Vous découvrez CareLink Santé ?",
      registerLink: "Créer un compte",
      demoNote:
        "Maquette uniquement : aucune connexion n’a lieu et aucune donnée n’est transmise.",
      requiredFields: "Veuillez vérifier les champs obligatoires.",
      invalidEmail: "Veuillez saisir une adresse e-mail valide.",
      submittedMessage:
        "L’authentification n’est pas encore disponible. Aucune donnée n’a été envoyée.",
    },
    registerPage: {
      eyebrow: "Rejoindre CareLink",
      title: "Créer un compte",
      description:
        "Cette maquette présente les types de comptes envisagés. L’inscription n’est pas encore activée.",
      accountTypeLabel: "Quel espace vous correspond ?",
      patientType: "Patient ou famille",
      patientDescription: "Pour découvrir les services de soins à domicile.",
      professionalType: "Professionnel de santé",
      professionalDescription:
        "Pour envisager la présentation de services professionnels.",
      nameLabel: "Nom complet",
      namePlaceholder: "Votre nom",
      emailLabel: "Adresse e-mail",
      emailPlaceholder: "vous@exemple.fr",
      passwordLabel: "Mot de passe",
      passwordPlaceholder: "Choisir un mot de passe",
      submit: "Continuer",
      loginPrompt: "Vous avez déjà un compte ?",
      loginLink: "Connexion",
      demoNote:
        "Maquette uniquement : aucun compte n’est créé et aucune donnée n’est transmise.",
      requiredFields: "Veuillez vérifier les champs obligatoires.",
      invalidEmail: "Veuillez saisir une adresse e-mail valide.",
      submittedMessage:
        "L’inscription n’est pas encore disponible. Aucune donnée n’a été envoyée.",
    },
  },
  ar: {
    brand: "كيرلينك سانتي",
    brandTagline: "الصحة تجمعنا",
    safetyNotice:
      "كيرلينك سانتي ليست خدمة للطوارئ ولا تقدم تشخيصاً أو علاجاً. في حالة الطوارئ، اتصل بخدمات الطوارئ المحلية.",
    nav: {
      navigation: "التنقل الرئيسي",
      home: "الرئيسية",
      academy: "الأكاديمية",
      homecare: "الرعاية المنزلية",
      about: "من نحن",
      login: "تسجيل الدخول",
      signup: "إنشاء حساب",
      menuOpen: "فتح القائمة",
      menuClose: "إغلاق القائمة",
      language: "لغة الموقع",
    },
    hero: {
      eyebrow: "الصحة تتقدم بتعاوننا",
      headline: "التكوين الصحي والخدمات الصحية المنزلية، في منصة واحدة.",
      description:
        "تجمع كيرلينك سانتي بين فضاء للتكوين موجه للمتعلمين في مجال الرعاية ومشروع للخدمات الصحية المنزلية، يهدف إلى تقريب العائلات من المهنيين.",
      academyCta: "اكتشف الأكاديمية",
      homecareCta: "ابحث عن مهني",
      visualLabel: "منصة واحدة، فضاءان",
      visualTitle: "نتعلم. نعتني.",
      visualCaption: "مسارات تتمحور حول الإنسان.",
      academyLabel: "التكوين الصحي",
      homecareLabel: "الرعاية المنزلية",
      pulseLabel: "الرعاية في قلب كل مسار",
    },
    services: {
      eyebrow: "فضاءانا",
      title: "طريقتان للمساهمة في تطوير الصحة.",
      description:
        "أدوات لتعلم مهن الرعاية ورؤية مسؤولة للخدمات الصحية المنزلية.",
      academyTitle: "الأكاديمية",
      academyDescription:
        "فضاء تعليمي مخصص لطلبة مساعدي التمريض ولكل من يرغب في تعميق معارفه الصحية.",
      academyFeatures: [
        "التكوين في مجال مساعد التمريض",
        "وحدات ودروس منظمة",
        "علم التشريح ووظائف الأعضاء",
        "أسئلة متعددة الخيارات وتقييمات",
        "تعلم تفاعلي",
        "مساعد تعليمي بالذكاء الاصطناعي ضمن الرؤية المستقبلية",
      ],
      academyCta: "اكتشف الأكاديمية",
      academyNote: "مسار تعليمي يتيح التعلم بالوتيرة المناسبة.",
      homecareTitle: "الرعاية المنزلية",
      homecareDescription:
        "مشروع للربط بين المرضى وأسرهم ومهنيي الرعاية، لتسهيل الوصول إلى خدمات منزلية مناسبة.",
      homecareFeatures: [
        "البحث عن مهنيي الرعاية",
        "خدمات الرعاية الصحية المنزلية",
        "عرض الملفات المهنية",
        "معلومات حول المؤهلات",
        "طلبات المواعيد ضمن الرؤية المستقبلية",
      ],
      homecareCta: "استكشف الرعاية المنزلية",
      homecareNote:
        "الملفات المهنية وطلبات المواعيد غير متاحة بعد.",
      academyLabel: "التعلم",
      homecareLabel: "الحصول على الرعاية",
    },
    benefits: {
      eyebrow: "لماذا كيرلينك",
      title: "تجربة مصممة لتعزيز الثقة.",
      description:
        "نهج واضح ومتاح يركز على احتياجات المتعلمين والمرضى وأسرهم.",
      items: [
        {
          title: "تعلم متاح للجميع",
          description:
            "محتوى يواكب المتعلمين أينما كانوا في مسارهم الدراسي.",
        },
        {
          title: "موارد تعليمية منظمة",
          description:
            "مفاهيم تعليمية مرتبة لتسهيل الفهم والتطبيق.",
        },
        {
          title: "ربط مهني مسؤول",
          description:
            "منصة مصممة لتسهيل التواصل مع مهنيي الرعاية المؤهلين، مع احترام الأطر المعمول بها.",
        },
      ],
    },
    journey: {
      eyebrow: "كيف تعمل المنصة",
      title: "مسارات بسيطة نبنيها معاً.",
      description:
        "تعرض الخطوات التالية رؤية الخدمات المستقبلية. مسارات الرعاية المنزلية وطلبات المواعيد ما زالت قيد التطوير.",
      academyTitle: "مسار الأكاديمية",
      homecareTitle: "مسار الرعاية المنزلية",
      futureLabel: "مسار مقترح",
      academySteps: [
        {
          title: "إنشاء حساب",
          description: "الانضمام إلى فضاء التعلم الخاص.",
        },
        {
          title: "اختيار وحدة تعليمية",
          description: "اختيار موضوع يناسب الأهداف التعليمية.",
        },
        {
          title: "الدراسة والتطبيق",
          description: "التقدم من خلال الدروس والتمارين.",
        },
        {
          title: "متابعة التقدم",
          description: "الاطلاع على مراحل المسار التعليمي.",
        },
      ],
      homecareSteps: [
        {
          title: "البحث عن مهني",
          description: "استكشاف الخدمات المتاحة في المنطقة.",
        },
        {
          title: "الاطلاع على الملفات",
          description: "التعرف على المعلومات والمؤهلات المعروضة.",
        },
        {
          title: "اختيار الخدمة",
          description: "تحديد نوع الرعاية المطلوبة.",
        },
        {
          title: "إرسال طلب",
          description: "إرسال طلب خدمة عند توفر هذه الميزة.",
        },
      ],
    },
    finalCta: {
      eyebrow: "المستقبل نبنيه معاً",
      title: "لنجعل الرعاية الصحية أقرب وأسهل وصولاً.",
      description:
        "استكشف فضاءات كيرلينك سانتي وتعرف على رؤية منصة تدعم التعلم والرعاية الصحية.",
      academyCta: "استكشف الأكاديمية",
      homecareCta: "اكتشف الرعاية المنزلية",
    },
    footer: {
      description:
        "منصة قيد التطوير، مخصصة للتكوين الصحي وخدمات الرعاية الصحية المنزلية.",
      explore: "استكشف",
      platform: "المنصة",
      contact: "التواصل",
      contactPlaceholder: "معلومات التواصل",
      privacy: "سياسة الخصوصية",
      privacyPlaceholder: "عرض",
      terms: "شروط الاستخدام",
      termsPlaceholder: "عرض",
      copyright: "© 2026 كيرلينك سانتي. جميع الحقوق محفوظة.",
      backToTop: "العودة إلى الأعلى",
    },
    academyPage: {
      eyebrow: "أكاديمية كيرلينك",
      title: "تعلم أساسيات الرعاية خطوة بخطوة.",
      description:
        "فضاء تعليمي قيد الإعداد لطلبة مساعدي التمريض والمتعلمين في المجال الصحي.",
      modulesLabel: "البرنامج التعليمي",
      modulesTitle: "وحدات تساعد على تنظيم التعلم.",
      modulesDescription:
        "تعرض المواضيع التالية محتوى الأكاديمية المقترح. الدروس والاختبارات التفاعلية غير متاحة بعد.",
      courses: [
        {
          title: "أساسيات الرعاية",
          description:
            "مفاهيم تمهيدية لدعم مسار التكوين في المجال الصحي.",
          status: "وحدة قادمة",
        },
        {
          title: "علم التشريح ووظائف الأعضاء",
          description:
            "فضاء مخصص لدراسة المفاهيم الأساسية لجسم الإنسان.",
          status: "وحدة قادمة",
        },
        {
          title: "أسئلة وتدريب",
          description:
            "تمارين تقييم ذاتي مقترحة لمراجعة المواضيع المدروسة.",
          status: "التقييمات قريباً",
        },
      ],
      roleDistinction:
        "مهنة مساعد التمريض تختلف عن مهنة الممرض الحاصل على دبلوم؛ فالتكوين ومجال الممارسة ليسا متماثلين.",
      progressTitle: "تقدمك الدراسي",
      progressValue: "قريباً",
      progressDescription:
        "ستجد هنا الوحدات التي تابعتها ومدى تقدمك عند توفر فضاء المتعلم.",
      progressNote: "لا يوجد تقدم مسجل حالياً.",
      accountCta: "إنشاء حساب",
    },
    homecarePage: {
      eyebrow: "كيرلينك للرعاية المنزلية",
      title: "فضاء للبحث عن خدمات الرعاية المنزلية.",
      description:
        "الرعاية المنزلية مشروع للربط بين المرضى وأسرهم. البحث وإرسال الطلبات غير متاحين بعد.",
      searchTitle: "ما الخدمة التي تبحث عنها؟",
      serviceLabel: "المهني أو الخدمة",
      servicePlaceholder: "مثال: نوع الرعاية المطلوبة",
      locationLabel: "المدينة أو الرمز البريدي",
      locationPlaceholder: "أدخل اسم المدينة",
      searchButton: "بحث",
      searchNote:
        "لا يوجد حالياً أي مهني أو خدمة مسجلة على المنصة.",
      emptyTitle: "البحث في الرعاية المنزلية قريباً.",
      emptyDescription:
        "عند توفر الخدمة، ستتمكن من الاطلاع على معلومات الملفات والخدمات. لا نعلن عن أي مؤهلات باعتبارها موثقة.",
      noResults:
        "ميزة البحث غير متاحة بعد. لم يتم إرسال أي بيانات.",
      roleDistinction:
        "مساعد التمريض والممرض الحاصل على دبلوم مهنتان مختلفتان، ولكل منهما تكوين ومجال ممارسة خاص.",
      scopeNotice:
        "يجب أن تلتزم أي خدمة تُعرض بمجال الممارسة المسموح به لكل مهني. لا تُعرض حالياً أي ملفات مهنية.",
    },
    aboutPage: {
      eyebrow: "عن كيرلينك سانتي",
      title: "ربط التعلم والمرضى ومهنيي الرعاية.",
      description:
        "تعمل كيرلينك سانتي على تطوير رؤية لمنصة تجمع التكوين الصحي وإمكانية الوصول إلى خدمات الرعاية المنزلية.",
      missionTitle: "رسالتنا",
      missionDescription:
        "تصميم فضاء مفيد ومتاح لدعم تعلم مهن الرعاية، وتسهيل البحث مستقبلاً عن خدمات منزلية مناسبة.",
      objectivesTitle: "أهدافنا",
      objectives: [
        "جعل موارد التكوين الصحي أكثر سهولة في الوصول.",
        "تنظيم المحتوى التعليمي لمواكبة المتعلمين.",
        "إعداد مسار واضح للربط بين المرضى وأسرهم ومقدمي الخدمات.",
      ],
      safetyTitle: "مبادئ واضحة للسلامة",
      safetyDescription:
        "يتطلب المجال الصحي الشفافية واحترام الأطر المعمول بها. لا تحل كيرلينك سانتي محل مهنيي الصحة أو خدمات الطوارئ.",
      principles: [
        "عدم تقديم أي مؤهل على أنه موثق دون إجراء تحقق فعلي.",
        "عرض الخدمات وحدودها بطريقة واضحة ومفهومة.",
        "تطوير مسارات الرعاية المنزلية مع مراعاة القوانين المحلية المعمول بها.",
      ],
    },
    loginPage: {
      eyebrow: "فضاء كيرلينك",
      title: "تسجيل الدخول",
      description:
        "واجهة تسجيل الدخول نموذج بصري فقط. خدمة التحقق من الحساب غير مفعلة بعد.",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "you@example.com",
      passwordLabel: "كلمة المرور",
      passwordPlaceholder: "أدخل كلمة المرور",
      submit: "تسجيل الدخول",
      registerPrompt: "جديد في كيرلينك سانتي؟",
      registerLink: "إنشاء حساب",
      demoNote:
        "واجهة تجريبية فقط: لن يتم تسجيل الدخول ولن يتم إرسال أي بيانات.",
      requiredFields: "يرجى التحقق من الحقول المطلوبة.",
      invalidEmail: "يرجى إدخال بريد إلكتروني صالح.",
      submittedMessage:
        "تسجيل الدخول غير متاح بعد. لم يتم إرسال أي بيانات.",
    },
    registerPage: {
      eyebrow: "انضم إلى كيرلينك",
      title: "إنشاء حساب",
      description:
        "تعرض هذه الواجهة أنواع الحسابات المقترحة. التسجيل غير متاح بعد.",
      accountTypeLabel: "أي فضاء يناسبك؟",
      patientType: "مريض أو أحد أفراد الأسرة",
      patientDescription: "لاكتشاف خدمات الرعاية الصحية المنزلية.",
      professionalType: "مهني صحي",
      professionalDescription: "للتعريف بالخدمات المهنية مستقبلاً.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "اسمك",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "you@example.com",
      passwordLabel: "كلمة المرور",
      passwordPlaceholder: "اختر كلمة مرور",
      submit: "متابعة",
      loginPrompt: "لديك حساب بالفعل؟",
      loginLink: "تسجيل الدخول",
      demoNote:
        "واجهة تجريبية فقط: لن يتم إنشاء حساب ولن يتم إرسال أي بيانات.",
      requiredFields: "يرجى التحقق من الحقول المطلوبة.",
      invalidEmail: "يرجى إدخال بريد إلكتروني صالح.",
      submittedMessage:
        "التسجيل غير متاح بعد. لم يتم إرسال أي بيانات.",
    },
  },
};
