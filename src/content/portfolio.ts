export type Locale = "tr" | "en";
export const interfaceContent = {
  tr: {
    menu: "Menüyü aç",
    close: "Menüyü kapat",
    pause: "Animasyonu duraklat",
    play: "Animasyonu oynat",
  },
  en: {
    menu: "Open menu",
    close: "Close menu",
    pause: "Pause animation",
    play: "Play animation",
  },
} as const;
export const projectCategories = [
  { id: "all", tr: "Tümü", en: "All" },
  { id: "web", tr: "Web uygulamaları", en: "Web apps" },
  { id: "commerce", tr: "E-ticaret", en: "E-commerce" },
  { id: "tools", tr: "Geliştirici araçları", en: "Developer tools" },
] as const;
export type Project = {
  name: string;
  category: "web" | "commerce" | "tools";
  type: string;
  description: string;
  details: string[];
  stack: string[];
  visual: "atlas" | "forma" | "orbit";
  url?: string;
  githubUrl?: string;
  demoUrl?: string;
};

// Replace this object with your own details. Keep missing destinations undefined.
export const profile = {
  name: "Umut Kamanoğlu",
  initials: "uk",
  email: "hello@umut.example",
  github: "https://github.com/umutkamanoglu",
  linkedin: undefined as string | undefined,
  cv: { tr: "/cv/umut-demo-tr.pdf", en: "/cv/umut-demo-en.pdf" },
};

export const content = {
  tr: {
    title: "Umut Kamanoğlu — Fullstack Geliştirici",
    description:
      "Umut Kamanoğlu’nun fullstack yazılım geliştirme portfolyosu. Web uygulamaları, arayüzler ve servisler.",
    nav: ["Projelerim", "Hakkımda", "İletişim"],
    skip: "İçeriğe geç",
    menu: "Menüyü aç",
    close: "Menüyü kapat",
    role: "Fullstack geliştirici",
    heroLine: "React, TypeScript, Node.js ve GitHub.",
    intro:
      "Arayüzden veri katmanına, web’in her iki tarafında çalışıyorum. Kullanması kolay, geliştirmesi sürdürülebilir ürünler inşa ediyorum.",
    projectsCta: "Projelerimi gör",
    cvCta: "CV’yi indir",
    scroll: "Devamını gör",
    pause: "Animasyonu duraklat",
    play: "Animasyonu oynat",
    sculpture:
      "Parlak metal yüzeyli klasik heykel büstü",
    backToTop: "En üste çık",
    aboutParagraphs: [
      "Bir web ürününü yalnızca ekranda görünen kısmıyla düşünmüyorum. Arayüzün nasıl hissettirdiği, bir isteğin sunucuda nasıl işlendiği ve verinin nasıl saklandığı aynı deneyimin parçaları.",
      "Çalışmaya problemi ve kullanıcı ihtiyacını anlamakla başlıyorum. Sonra küçük, anlaşılır parçalar kuruyor; arayüzü, servisleri ve veri akışını birlikte geliştiriyorum. Kodun bir sonraki geliştirmeye de alan bırakmasını önemsiyorum.",
    ],
    capabilities: [
      {
        title: "Arayüz",
        text: "Bileşen sistemleri, erişilebilir etkileşimler ve farklı ekranlara uyum sağlayan web deneyimleri.",
      },
      {
        title: "Servisler",
        text: "İş mantığını açıkça ifade eden API’ler, kontrollü veri akışı ve anlaşılır hata durumları.",
      },
      {
        title: "Veri ve altyapı",
        text: "İhtiyaca uygun veri modelleri, sürdürülebilir geliştirme ortamları ve takip edilebilir dağıtımlar.",
      },
    ],
    processTitle: "Nasıl çalışıyorum",
    processIntro: "Her adım, bir sonrakini daha anlaşılır kılmalı.",
    process: [
      {
        title: "Anlama",
        text: "Problemi, kullanıcıyı ve çözümün sınırlarını netleştirme.",
      },
      {
        title: "Geliştirme",
        text: "Arayüzü ve arkasındaki sistemi küçük adımlarla kurma.",
      },
      {
        title: "Doğrulama",
        text: "Davranışı, erişilebilirliği ve performansı birlikte kontrol etme.",
      },
    ],
    projectsTitle: "Seçili projeler",
    projectFiltersLabel: "Proje kategorileri",
    projectCount: "proje gösteriliyor",
    projectDetails: "Proje detayı",
    projectOpen: "Detayları incele",
    projectClose: "Proje detaylarını kapat",
    projectTechnologies: "Kullanılan teknolojiler",
    projectDemo: "Canlı demo",
    projectSoon: "Yakında",
    projectMockLinks: "Bu proje örnek bir çalışmadır. Proje bağlantıları yakında eklenecek.",
    projectsIntro: "Arayüz, sistem ve aralarındaki her şey.",
    demo: "Örnek proje",
    demoNote: "Bu projeler tasarım için hazırlanmış örnek çalışmalardır.",
    projectLink: "Projeyi aç",
    projectRole: "Tasarım ve fullstack geliştirme",
    projects: [
      {
        name: "Atlas",
        category: "web",
        details: [
          "Görevlerin durumunu takip etmek, proje notlarını düzenlemek ve ekip kararlarını tek yerde toplamak için tasarlanan örnek bir çalışma alanı.",
          "Deneyim; proje listesi, görev görünümü ve etkinlik geçmişi etrafında kurgulandı. Bu konsept, bir ekip ürününün arayüz ve veri akışına nasıl yaklaşabileceğimi gösteriyor.",
        ],
        githubUrl: undefined,
        demoUrl: undefined,
        type: "Çalışma alanı",
        description:
          "Projeleri, görevleri ve ekip kararlarını aynı çalışma alanında bir araya getiren bir ürün konsepti.",
        stack: ["Next.js", "TypeScript", "PostgreSQL"],
        visual: "atlas",
      },
      {
        name: "Forma",
        category: "commerce",
        details: [
          "Koleksiyon keşfinden ürün detayına ve sepete uzanan bir mağaza konsepti. Ürün görselleri, anlaşılır bilgi hiyerarşisi ve kısa bir satın alma akışı tasarımın merkezinde.",
          "Katalog, ürün seçenekleri ve ödeme adımları örnek içerikle ele alındı. Bu çalışma gerçek bir mağaza veya ödeme entegrasyonu değil, bir e-ticaret deneyimi taslağıdır.",
        ],
        githubUrl: undefined,
        demoUrl: undefined,
        type: "Dijital mağaza",
        description:
          "Ürün keşfinden siparişe kadar sadeleştirilmiş bir alışveriş deneyimi konsepti.",
        stack: ["React", "Node.js", "Stripe"],
        visual: "forma",
      },
      {
        name: "Orbit",
        category: "tools",
        details: [
          "Servisleri, istekleri ve dağıtımları aynı görünümde takip etmeyi amaçlayan bir geliştirici paneli konsepti.",
          "Gösterilen metrikler ve servis durumları örnek veridir. Odak; sistem durumunu anlaşılır kılan grafikler, tutarlı durum göstergeleri ve hızlı okunabilen bir arayüzdür.",
        ],
        githubUrl: undefined,
        demoUrl: undefined,
        type: "Geliştirici aracı",
        description:
          "Servis sağlığını, istekleri ve dağıtımları tek bakışta gösteren bir izleme arayüzü konsepti.",
        stack: ["TypeScript", "NestJS", "Redis"],
        visual: "orbit",
      },
    ] as Project[],
    aboutTitle: "Hakkımda",
    aboutLead: "Arayüzden veri katmanına.",
    aboutText:
      "Bir fikri kullanılabilir bir ürüne dönüştürme sürecini seviyorum. Arayüzün küçük ayrıntılarıyla da verinin doğru yere ulaşmasıyla da ilgileniyorum. Yaklaşımım, problemi anlamak ve anlaşılır çözümler üretmek üzerine kurulu.",
    aboutNote:
      "Tanıtım metni ve aşağıdaki teknoloji listesi örnektir. Kendi deneyiminle güncellenebilir.",
    skillsTitle: "Çalışma alanlarım",
    experienceTitle: "Örnek deneyim",
    experienceText: "Fullstack geliştirme",
    experienceDetail: "Web arayüzleri, API tasarımı ve veri katmanı",
    groups: ["Frontend", "Backend", "Altyapı ve araçlar"],
    contactTitle: "Bir sonraki projeyi konuşalım.",
    contactText:
      "Bir ekip, bir ürün veya çözülmeyi bekleyen bir problem. Tanışmak için bir e-posta yeterli.",
    emailCta: "E-posta yaz",
    sampleContact: "Örnek iletişim bilgileri ve CV",
    linkedin: "LinkedIn · yakında",
    footer: "Fullstack geliştirici",
    demoCv: "Örnek CV",
  },
  en: {
    title: "Umut Kamanoğlu — Fullstack Developer",
    description:
      "Umut Kamanoğlu’s fullstack development portfolio. Web applications, interfaces and services.",
    nav: ["My projects", "About", "Contact"],
    skip: "Skip to content",
    menu: "Open menu",
    close: "Close menu",
    role: "Fullstack developer",
    heroLine: "React, TypeScript, Node.js and GitHub.",
    intro:
      "I work on both sides of the web, from the interface to the data layer. Building products that are easy to use and maintain.",
    projectsCta: "View projects",
    cvCta: "Download CV",
    scroll: "Keep exploring",
    pause: "Pause animation",
    play: "Play animation",
    sculpture:
      "A classical sculpture bust with a polished metallic finish",
    backToTop: "Back to top",
    aboutParagraphs: [
      "I think about a web product beyond what appears on screen. How an interface feels, how a request moves through the server, and how data is stored are all parts of the same experience.",
      "I start by understanding the problem and the people using the product. Then I build small, understandable pieces, developing the interface, services, and data flow together. I care about leaving room for the next change.",
    ],
    capabilities: [
      {
        title: "Interface",
        text: "Component systems, accessible interactions, and web experiences that adapt to different screens.",
      },
      {
        title: "Services",
        text: "APIs that express business logic clearly, deliberate data flow, and understandable error states.",
      },
      {
        title: "Data & infrastructure",
        text: "Data models suited to the problem, maintainable development environments, and traceable deployments.",
      },
    ],
    processTitle: "How I work",
    processIntro: "Each step should make the next one easier to understand.",
    process: [
      {
        title: "Understand",
        text: "Clarify the problem, the people, and the boundaries of the solution.",
      },
      {
        title: "Build",
        text: "Develop the interface and the system behind it in small steps.",
      },
      {
        title: "Verify",
        text: "Check behavior, accessibility, and performance together.",
      },
    ],
    projectsTitle: "Selected projects",
    projectFiltersLabel: "Project categories",
    projectCount: "projects shown",
    projectDetails: "Project details",
    projectOpen: "View details",
    projectClose: "Close project details",
    projectTechnologies: "Technologies",
    projectDemo: "Live demo",
    projectSoon: "Coming soon",
    projectMockLinks: "This project is an illustrative concept. Project links will be added soon.",
    projectsIntro: "Interfaces, systems, and everything in between.",
    demo: "Concept project",
    demoNote:
      "These projects are illustrative concepts created for this portfolio design.",
    projectLink: "Open project",
    projectRole: "Design and fullstack development",
    projects: [
      {
        name: "Atlas",
        category: "web",
        details: [
          "A workspace concept for tracking tasks, organizing project notes, and keeping team decisions together.",
          "The experience is organized around project lists, task views, and activity history. It illustrates how I might approach the interface and data flow of a team product.",
        ],
        githubUrl: undefined,
        demoUrl: undefined,
        type: "Workspace",
        description:
          "A product concept bringing projects, tasks, and team decisions into one focused workspace.",
        stack: ["Next.js", "TypeScript", "PostgreSQL"],
        visual: "atlas",
      },
      {
        name: "Forma",
        category: "commerce",
        details: [
          "A storefront concept spanning collection discovery, product details, and the shopping cart. Product imagery, a clear information hierarchy, and a short purchase flow guide the design.",
          "The catalog, product options, and checkout steps use sample content. This is an e-commerce experience draft, rather than a live store or payment integration.",
        ],
        githubUrl: undefined,
        demoUrl: undefined,
        type: "Digital storefront",
        description:
          "A shopping experience concept with a considered path from product discovery to checkout.",
        stack: ["React", "Node.js", "Stripe"],
        visual: "forma",
      },
      {
        name: "Orbit",
        category: "tools",
        details: [
          "A developer dashboard concept for viewing services, requests, and deployments in one place.",
          "Metrics and service states are sample data. The focus is on readable charts, consistent status indicators, and an interface that makes system health easier to understand.",
        ],
        githubUrl: undefined,
        demoUrl: undefined,
        type: "Developer tool",
        description:
          "A monitoring interface concept for a clear view of service health, requests, and deployments.",
        stack: ["TypeScript", "NestJS", "Redis"],
        visual: "orbit",
      },
    ] as Project[],
    aboutTitle: "About me",
    aboutLead: "From interface to data layer.",
    aboutText:
      "I enjoy turning an idea into something people can use. I care about the small details in an interface and the way data moves behind it. My approach starts with understanding the problem and building a solution that is easy to follow.",
    aboutNote:
      "This introduction and the technology list below are sample content, ready to be replaced with your experience.",
    skillsTitle: "Where I work",
    experienceTitle: "Sample experience",
    experienceText: "Fullstack development",
    experienceDetail: "Web interfaces, API design, and the data layer",
    groups: ["Frontend", "Backend", "Infrastructure & tools"],
    contactTitle: "Let’s talk about your next project.",
    contactText:
      "A team, a product, or a problem waiting to be solved. An email is a good place to start.",
    emailCta: "Write an email",
    sampleContact: "Sample contact details and CV",
    linkedin: "LinkedIn · coming soon",
    footer: "Fullstack developer",
    demoCv: "Sample CV",
  },
} as const;

export const skills = [
  ["React", "Next.js", "TypeScript", "CSS"],
  ["Node.js", "NestJS", "PostgreSQL", "REST API"],
  ["Git", "Docker", "Redis", "CI/CD"],
];
