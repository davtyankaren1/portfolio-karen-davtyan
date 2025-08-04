import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      // Name translations
      fullName: "Karen Davtyan",

      // Navigation
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",

      // Hero Section
      fullStackDeveloper: "Full Stack Developer",
      yearsExperience: "5+ Years Experience",
      location: "Nizhny Novgorod, Russia",
      downloadCV: "Download CV",
      viewLinkedIn: "View LinkedIn",

      // About Section (now in hero)
      aboutMe: "About Me",
      aboutDescription:
        "Passionate Full Stack Developer with 4+ years of experience creating modern web applications",
      personalInfo: "Personal Info",
      born: "Born",
      email: "Email",
      telegram: "Telegram",
      education: "Education",
      university: "University",
      degree: "Degree",
      years: "Years",
      languages: "Languages",
      native: "Native",
      advanced: "Advanced",
      proficient: "Proficient",
      universityName: "Yerevan State University",
      degreeName: "Computer Science & Applied Mathematics",
      bornDate: "November 18, 1997",

      // Skills Section
      technicalSkills: "Technical Skills",
      skillsDescription:
        "Comprehensive expertise in modern web development technologies and frameworks",
      frontendTechnologies: "Frontend Technologies",
      stylingUI: "Styling & UI",
      backendDatabase: "Backend & Database",
      toolsLibraries: "Tools & Libraries",

      // Experience Section
      workExperience: "Work Experience",
      experienceDescription:
        "4+ years of professional development experience across various industries",
      freelanceDeveloper: "Freelance Full Stack Developer",
      selfEmployed: "Self-Employed",
      present: "Present",
      remote: "Remote",
      office: "Office work",
      fullStackDeveloperTitle: "Full Stack Developer",
      frontendDeveloperTitle: "Front-end Developer",

      // Freelance Experience
      freelanceDesc1:
        "Developed complete e-commerce solution for Epicerie Caravane - multilingual grocery platform in 3 languages",
      freelanceDesc2:
        "Built full-stack solution including website, cart, registration, authentication, password recovery, account management, favorites, and admin panel",
      freelanceDesc3:
        "Integrated Google Maps API and SystemPay for delivery and payment processing",
      freelanceDesc4:
        "Created catering website in Strasbourg with cart functionality and order processing",
      freelanceDesc5:
        "Developed Telegram bot integration for contact forms and order processing",
      freelanceDesc6:
        "Worked on DeFi startup platform with real-time watchlists, tables, and cryptocurrency calculator",

      // Cretrix Experience
      cretrixDesc1:
        "Developed data analysis and reporting platform with focus on visualization and interactive charts",
      cretrixDesc2:
        "Created and optimized visualizations using D3.js for complex data representation",
      cretrixDesc3:
        "Built server-side solutions with Node.js and Express, integrated with MySQL database",
      cretrixDesc4:
        "Implemented authentication systems with 2FA and external API integrations (Google, Facebook)",
      cretrixDesc5:
        "Collaborated with backend developers and conducted API testing with Postman",
      cretrixDesc6:
        "Participated in daily reporting in English and code reviews",

      // Aimit Experience
      aimítDesc1:
        "Developed medical appointment booking platform with advanced scheduling features",
      aimítDesc2:
        "Built scientific research and experiments platform with data visualization",
      aimítDesc3: "Created corporate website for technology consulting company",
      aimítDesc4:
        "Developed online store aggregator allowing brand and store creation for different countries",
      aimítDesc5:
        "Built business process management platform including tasks, payroll, warehouse, and delivery",
      aimítDesc6:
        "Implemented responsive designs and performance optimizations",

      // Projects Section
      featuredProjects: "Featured Projects",
      projectsDescription:
        "Showcase of recent projects demonstrating full-stack development expertise",
      liveDemo: "Live Demo",
      viewCode: "View Code",
      demo: "Demo",
      code: "Code",

      // Project Descriptions
      epicerieDesc:
        "Complete e-commerce solution for multilingual grocery platform with cart, authentication, admin panel, and payment integration.",
      cateringDesc:
        "Catering website with cart functionality, order processing, and Telegram bot integration for automated order management.",
      defiDesc:
        "Real-time cryptocurrency platform with watchlists, trading tables, calculator, and Web3 integration for DeFi protocols.",
      analyticsDesc:
        "Advanced reporting and data visualization platform with interactive charts and real-time analytics.",
      medicalDesc:
        "Healthcare platform for booking medical appointments with advanced scheduling and patient management features.",
      guesthouseDesc:
        "Guest house booking website with modern design, image galleries using Swiper, SEO optimization, and React.js admin panel for management.",
      guesthouseTitle: "Aygetnak Guest House",

      // Contact Section
      getInTouch: "Get In Touch",
      contactDescription:
        "Ready to work together? Let's discuss your next project",
      availableFor: "Available for:",
      fullStackDev: "Full-stack web development",
      reactProjects: "React.js & Next.js projects",
      ecommerceSolutions: "E-commerce solutions",
      apiDevelopment: "API development & integration",
      consulting: "Consulting & code reviews",
      visit: "Visit"
    }
  },
  ru: {
    translation: {
      // Name translations
      fullName: "Карен Давтян",

      // Navigation
      about: "Обо мне",
      skills: "Навыки",
      experience: "Опыт",
      projects: "Проекты",
      contact: "Контакты",

      // Hero Section
      fullStackDeveloper: "Front-end Разработчик",
      yearsExperience: "Опыт более 5 лет",
      location: "Нижний Новгород, Россия",
      downloadCV: "Скачать резюме",
      viewLinkedIn: "Посмотреть LinkedIn",

      // About Section (now in hero)
      aboutMe: "Обо мне",
      aboutDescription:
        "Увлеченный Front-end разработчик с опытом более 4 лет создания современных веб-приложений",
      personalInfo: "Личная информация",
      born: "Дата рождения",
      email: "Электронная почта",
      telegram: "Телеграм",
      education: "Образование",
      university: "Университет",
      degree: "Специальность",
      years: "Годы",
      languages: "Языки",
      native: "Родной",
      advanced: "Продвинутый",
      proficient: "Свободный",
      universityName: "Ереванский Государственный Университет",
      degreeName: "Информатика и прикладная математика",
      bornDate: "18 ноября 1997",

      // Skills Section
      technicalSkills: "Технические навыки",
      skillsDescription:
        "Комплексная экспертиза в современных технологиях веб-разработки и фреймворках",
      frontendTechnologies: "Frontend технологии",
      stylingUI: "Стилизация и UI",
      backendDatabase: "Backend и базы данных",
      toolsLibraries: "Инструменты и библиотеки",

      // Experience Section
      workExperience: "Опыт работы",
      experienceDescription:
        "Более 5 лет профессионального опыта разработки в различных отраслях",
      freelanceDeveloper: "Фриланс Full Stack разработчик",
      selfEmployed: "Самозанятый",
      present: "настоящее время",
      remote: "Удаленно",
      office: "Работа в офисе",
      fullStackDeveloperTitle: "Full Stack разработчик",
      frontendDeveloperTitle: "Front-end разработчик",

      // Freelance Experience
      freelanceDesc1:
        "Разработал полное решение для e-commerce Epicerie Caravane — многоязычной платформы для продуктового магазина на трёх языках",
      freelanceDesc2:
        "Создал полнофункциональное решение, включая сайт, корзину, регистрацию, авторизацию, восстановление пароля, управление аккаунтом, избранное и админ-панель",
      freelanceDesc3:
        "Интегрировал Google Maps API и SystemPay для доставки и оплаты",
      freelanceDesc4:
        "Создал сайт для кейтеринга в Страсбурге с функционалом корзины и обработкой заказов",
      freelanceDesc5:
        "Разработал интеграцию с Telegram-ботом для контактных форм и обработки заказов",
      freelanceDesc6:
        "Работал над платформой DeFi стартапа с списками наблюдения в реальном времени, таблицами и калькулятором криптовалют",

      // Cretrix Experience
      cretrixDesc1:
        "Разработка платформы для анализа данных и создания отчетов с акцентом на визуализацию и интерактивные диаграммы",
      cretrixDesc2:
        "Создание и оптимизация визуализаций с использованием D3.js для сложного представления данных",
      cretrixDesc3:
        "Разработка серверных решений на Node.js и Express с интеграцией базы данных MySQL",
      cretrixDesc4:
        "Внедрение систем аутентификации с 2FA и интеграция с внешними API (Google, Facebook)",
      cretrixDesc5:
        "Сотрудничество с backend-разработчиками и тестирование API с помощью Postman",
      cretrixDesc6:
        "Участие в ежедневной отчетности на английском языке и код-ревью",

      // Aimit Experience
      aimítDesc1:
        "Разработка платформы для записи на прием в медицинские учреждения с расширенными функциями планирования",
      aimítDesc2:
        "Создание платформы для научных исследований и экспериментов с визуализацией данных",
      aimítDesc3:
        "Создание корпоративного сайта для технологической консалтинговой компании",
      aimítDesc4:
        "Разработка агрегатора онлайн-магазинов, позволяющего создавать бренды и магазины для разных стран",
      aimítDesc5:
        "Создание платформы для управления бизнес-процессами, включая задачи, зарплату, склад и доставку",
      aimítDesc6:
        "Внедрение адаптивного дизайна и оптимизация производительности",

      // Projects Section
      featuredProjects: "Избранные проекты",
      projectsDescription:
        "Демонстрация последних проектов, показывающих экспертизу в full-stack разработке",
      liveDemo: "Демо",
      viewCode: "Посмотреть код",
      demo: "Демо",
      code: "Код",

      // Project Descriptions
      epicerieDesc:
        "Полное решение для e-commerce многоязычной платформы продуктового магазина с корзиной, аутентификацией, админ-панелью и интеграцией платежей.",
      cateringDesc:
        "Сайт кейтеринга с функционалом корзины, обработкой заказов и интеграцией Telegram-бота для автоматизированного управления заказами.",
      defiDesc:
        "Платформа криптовалют в реальном времени со списками наблюдения, торговыми таблицами, калькулятором и интеграцией Web3 для DeFi протоколов.",
      analyticsDesc:
        "Продвинутая платформа отчетности и визуализации данных с интерактивными диаграммами и аналитикой в реальном времени.",
      medicalDesc:
        "Платформа здравоохранения для записи на медицинские приемы с расширенными функциями планирования и управления пациентами.",
      guesthouseDesc:
        "Сайт бронирования гостевого дома с современным дизайном, галереями изображений на Swiper, SEO-оптимизацией и админ-панелью на React.js.",
      guesthouseTitle: "Гостевой дом Айгетнак",

      // Contact Section
      getInTouch: "Связаться со мной",
      contactDescription:
        "Готовы работать вместе? Давайте обсудим ваш следующий проект",
      availableFor: "Доступен для:",
      fullStackDev: "Full-stack веб-разработка",
      reactProjects: "Проекты на React.js и Next.js",
      ecommerceSolutions: "E-commerce решения",
      apiDevelopment: "Разработка и интеграция API",
      consulting: "Консультации и код-ревью",
      visit: "Посетить"
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "ru", // Default language is Russian
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
