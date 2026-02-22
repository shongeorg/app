export interface SiteConfig {
  language: string;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface HeroConfig {
  brandLeft: string;
  brandRight: string;
  tagline: string;
  badge: string;
  since: string;
  email: string;
  heroImage: string;
  heroImageAlt: string;
  scrollText: string;
  copyrightText: string;
  navLinks: NavLink[];
  socialLinks: SocialLink[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface AboutConfig {
  label: string;
  headline: string;
  description: string;
  bottomText: string;
  galleryImages: GalleryImage[];
  stats: StatItem[];
}

export interface Exhibition {
  id: number;
  title: string;
  image: string;
  date: string;
}

export interface ExhibitionsConfig {
  label: string;
  headline: string;
  ctaText: string;
  exhibitions: Exhibition[];
}

export interface Collection {
  id: number;
  title: string;
  year: string;
  description: string;
  image: string;
}

export interface CollectionsConfig {
  label: string;
  headline: string;
  ctaText: string;
  collections: Collection[];
}

export interface TestimonialsConfig {
  quote: string;
  authorName: string;
  authorTitle: string;
  authorImage: string;
}

export interface InfoCard {
  icon: string;
  title: string;
  content: string;
}

export interface VisitConfig {
  label: string;
  headline: string;
  description: string;
  ctaText: string;
  infoCards: InfoCard[];
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  marqueeText: string;
  brandName: string;
  brandDescription: string;
  socialLinks: SocialLink[];
  quickLinks: FooterLink[];
  quickLinksTitle: string;
  contactTitle: string;
  contactItems: string[];
  bottomLinks: FooterLink[];
}

export const siteConfig: SiteConfig = {
  language: "uk",
  title: "MODO — Креативна Дизайн Студія",
  description:
    "MODO — провідна креативна агенція, що створює вражаючі цифрові досвіди, брендинг та інноваційні дизайн-рішення для компаній по всьому світу.",
};

export const heroConfig: HeroConfig = {
  brandLeft: "MODO",
  brandRight: "STUDIO",
  tagline: "Створюємо цифрове мистецтво, що надихає",
  badge: "Київ, Україна",
  since: "З 2018",
  email: "hello@modo.studio",
  heroImage: "/images/hero.png",
  heroImageAlt: "Абстрактна 3D композиція — символ креативності MODO",
  scrollText: "Прокрутіть вниз",
  copyrightText: "© 2024 MODO Studio",
  navLinks: [
    { label: "Про нас", href: "#about" },
    { label: "Проєкти", href: "#exhibitions" },
    { label: "Послуги", href: "#collections" },
    { label: "Контакти", href: "#visit" },
  ],
  socialLinks: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Behance", href: "https://behance.net" },
    { label: "Dribbble", href: "https://dribbble.com" },
  ],
};

export const aboutConfig: AboutConfig = {
  label: "Засновано 2018",
  headline: "Ми перетворюємо ідеї на візуальні шедеври",
  description:
    "MODO Studio — це команда пристрасних дизайнерів, розробників та стратегів, які вірять у силу креативності. Ми поєднуємо мистецтво та технології, створюючи унікальні бренди та цифрові досвіди, що залишають незабутнє враження.",
  bottomText:
    "Наша філософія проста: кожен проєкт — це можливість створити щось надзвичайне. Від концепції до реалізації — ми супроводжуємо наших клієнтів на кожному етапі шляху.",
  galleryImages: [
    {
      src: "/images/gallery-1.jpg",
      alt: "Наш творчий простір",
      label: "Студія",
    },
    {
      src: "/images/gallery-2.jpg",
      alt: "Процес створення",
      label: "Творчість",
    },
    { src: "/images/gallery-3.jpg", alt: "Діджитал арт", label: "Мистецтво" },
    { src: "/images/gallery-4.jpg", alt: "Команда в роботі", label: "Команда" },
    { src: "/images/gallery-5.jpg", alt: "3D скульптура", label: "Дизайн" },
    {
      src: "/images/gallery-6.jpg",
      alt: "Брендинг матеріали",
      label: "Брендинг",
    },
  ],
  stats: [
    { value: "250+", label: "Завершених проєктів" },
    { value: "48", label: "Міжнародних нагород" },
    { value: "12", label: "Країн-клієнтів" },
    { value: "6", label: "Років досвіду" },
  ],
};

export const exhibitionsConfig: ExhibitionsConfig = {
  label: "Наші роботи",
  headline: "Обрані проєкти",
  ctaText: "Детальніше",
  exhibitions: [
    {
      id: 1,
      title: "Neon Futures: Digital Expo",
      image: "/images/exhibition-1.jpg",
      date: "Брендинг / 2024",
    },
    {
      id: 2,
      title: "Kinetic Energy Showcase",
      image: "/images/exhibition-2.jpg",
      date: "Motion Design / 2024",
    },
    {
      id: 3,
      title: "Digital Identity Series",
      image: "/images/exhibition-3.jpg",
      date: "UI/UX Design / 2023",
    },
    {
      id: 4,
      title: "Architectural Visions",
      image: "/images/exhibition-4.jpg",
      date: "3D Візуалізація / 2023",
    },
  ],
};

export const collectionsConfig: CollectionsConfig = {
  label: "Послуги",
  headline: "Напрямки роботи",
  ctaText: "Замовити",
  collections: [
    {
      id: 1,
      title: "Брендинг та Айдентика",
      year: "01",
      description:
        "Створюємо унікальні бренди, що запам'ятовуються. Логотипи, гайдлайни, упаковка та повна візуальна система для вашого бізнесу.",
      image: "/images/collection-1.jpg",
    },
    {
      id: 2,
      title: "Веб-дизайн та Розробка",
      year: "02",
      description:
        "Дизайн та розробка сучасних веб-сайтів, лендінгів та веб-додатків. Фокус на користувацькому досвіді та конверсії.",
      image: "/images/collection-2.jpg",
    },
    {
      id: 3,
      title: "Motion Design",
      year: "03",
      description:
        "Анімація, відеопродакшн та моушн-графіка для соціальних мереж, реклами та презентацій. Рух, що захоплює.",
      image: "/images/collection-3.jpg",
    },
    {
      id: 4,
      title: "3D та Імерсивні досвіди",
      year: "04",
      description:
        "3D візуалізація, віртуальна реальність та інтерактивні інсталяції. Перенесіть вашу аудиторію в нові виміри.",
      image: "/images/collection-4.jpg",
    },
  ],
};

export const testimonialsConfig: TestimonialsConfig = {
  quote:
    "Співпраця з MODO перевершила всі наші очікування. Їхній креативний підхід та увага до деталей перетворили наш бренд на щось справді особливе. Рекомендую всім, хто шукає не просто дизайн, а мистецтво.",
  authorName: "Олена Ковальчук",
  authorTitle: "CEO, Aurum Noir",
  authorImage: "/images/testimonial-author.jpg",
};

export const visitConfig: VisitConfig = {
  label: "Контакти",
  headline: "Давайте створимо<br />щось неймовірне",
  description:
    "Готові розпочати новий проєкт? Зв'яжіться з нами, і ми обговоримо, як можемо допомогти вашому бренду вирости.",
  ctaText: "Зв'язатися",
  infoCards: [
    {
      icon: "MapPin",
      title: "Адреса",
      content: "вул. Хрещатик, 15<br />Київ, 01001, Україна",
    },
    {
      icon: "Clock",
      title: "Години роботи",
      content: "Пн-Пт: 9:00 — 19:00<br />Сб: 10:00 — 16:00",
    },
    {
      icon: "Calendar",
      title: "Консультація",
      content: "Безкоштовна<br />30-хвилинна зустріч",
    },
    {
      icon: "Ticket",
      title: "Проєкти",
      content: "Від 2 тижнів<br />Терміни обговорюються",
    },
  ],
};

export const footerConfig: FooterConfig = {
  marqueeText:
    "КРЕАТИВНІСТЬ • ІННОВАЦІЇ • ДИЗАЙН • МИСТЕЦТВО • ТЕХНОЛОГІЇ • БРЕНДИНГ •",
  brandName: "MODO",
  brandDescription:
    "Креативна дизайн-студія, що створює цифрові досвіди та бренди, які надихають та вражають.",
  socialLinks: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Twitter", href: "https://twitter.com" },
    { label: "Linkedin", href: "https://linkedin.com" },
    { label: "Behance", href: "https://behance.net" },
  ],
  quickLinks: [
    { label: "Про нас", href: "#about" },
    { label: "Проєкти", href: "#exhibitions" },
    { label: "Послуги", href: "#collections" },
    { label: "Контакти", href: "#visit" },
  ],
  quickLinksTitle: "Навігація",
  contactTitle: "Контакти",
  contactItems: ["hello@modo.studio", "+38 (044) 123-45-67", "Київ, Україна"],
  bottomLinks: [
    { label: "Політика конфіденційності", href: "#" },
    { label: "Умови використання", href: "#" },
  ],
};
