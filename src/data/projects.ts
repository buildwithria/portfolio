export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  poster: string;
  images: string[];
  tags: string[];
  year: string;
  type: string;
  url?: string;
}

export const projects: Project[] = [
  {
    slug: "a-higher-thought",
    title: "A Higher Thought",
    description: "Website development for A Higher Thought — a clean, modern web presence built to communicate the brand's vision with clarity and purpose.",
    longDescription: "A Higher Thought needed a digital presence that matched the depth and clarity of their brand. We designed and developed a focused, minimal website that guides visitors through their story, values, and offerings — built for performance and built to last.",
    poster: "/wp-content/uploads/2021/10/ahigherthought.com-poster.jpg",
    images: [
      "/wp-content/uploads/2021/10/ahigherthought.com-poster.jpg",
      "/wp-content/uploads/2021/03/ahigherthought-web-ui.jpg",
    ],
    tags: ["Web Development", "UI Design"],
    year: "2021",
    type: "Website",
    url: "https://ahigherthought.com",
  },
  {
    slug: "ai-lab-granada",
    title: "AI Lab Granada",
    description: "A professional website for AI Lab Granada, designed to showcase their research, team, and AI-driven initiatives to a global audience.",
    longDescription: "AI Lab Granada is a research-driven organisation pushing the boundaries of artificial intelligence. We built a professional, content-rich website that communicates their work clearly — structured for credibility and designed to attract collaborators and talent.",
    poster: "/wp-content/uploads/2021/11/ailabgranada.com-poster.jpg",
    images: [
      "/wp-content/uploads/2021/11/ailabgranada.com-poster.jpg",
      "/wp-content/uploads/2021/11/ailabgranada-home-full.jpg",
    ],
    tags: ["Web Development", "AI"],
    year: "2021",
    type: "Website",
    url: "https://www.aigranada.es",
  },
  {
    slug: "all-the-roads-of-chittagong",
    title: "All the Roads of Chittagong",
    description: "A visually rich digital project documenting the roads and urban landscape of Chittagong through immersive design and storytelling.",
    longDescription: "A documentary digital experience exploring the roads, people, and urban texture of Chittagong. The project blends photography, typography, and layout to create an immersive narrative — designed to feel like a journey through the city itself.",
    poster: "/wp-content/uploads/2021/11/all-the-roads-of-chittagong-cover.jpg",
    images: [
      "/wp-content/uploads/2021/11/all-the-roads-of-chittagong-cover.jpg",
      "/wp-content/uploads/2021/03/all-the-roads-of-chittagong-1920x2748.jpg",
    ],
    tags: ["Digital Experience", "UI Design"],
    year: "2021",
    type: "Digital Experience",
  },
  {
    slug: "flight-local",
    title: "Flight Local",
    description: "A travel platform connecting local experiences with flight discovery — designed for seamless browsing and booking of local adventures.",
    longDescription: "Flight Local bridges the gap between flight search and local discovery. We designed a platform that makes it easy to find flights and immediately connect with local experiences at the destination — clean UI, fast flows, and a focus on conversion.",
    poster: "/wp-content/uploads/2021/11/flighlocal-cover-image.jpg",
    images: [
      "/wp-content/uploads/2021/11/flighlocal-cover-image.jpg",
    ],
    tags: ["Web App", "Travel"],
    year: "2021",
    type: "Web Application",
    url: "https://www.flightlocal.com",
  },
  {
    slug: "kananaskis-nordic-spa-website",
    title: "Kananaskis Nordic Spa",
    description: "A premium website for Kananaskis Nordic Spa, capturing the serene mountain atmosphere and guiding visitors through an elegant booking experience.",
    longDescription: "Kananaskis Nordic Spa is a world-class wellness destination in the Canadian Rockies. We built a premium website that captures the stillness and luxury of the experience — from the visual language to the booking flow, every detail reflects the brand's quality.",
    poster: "/wp-content/uploads/2021/10/kananaskis-nordic-spa-poster.jpg",
    images: [
      "/wp-content/uploads/2021/10/kananaskis-nordic-spa-poster.jpg",
    ],
    tags: ["Web Design", "Hospitality"],
    year: "2021",
    type: "Website",
    url: "https://kananaskisnordicspa.com",
  },
  {
    slug: "khora-urban-thinkers",
    title: "Khora Urban Thinkers",
    description: "Website for Khora Urban Thinkers, an urban design consultancy — built to reflect their forward-thinking approach to city planning and architecture.",
    longDescription: "Khora Urban Thinkers needed a website as bold and considered as their work. We designed a site that communicates their expertise in urban planning and architecture — structured around their projects, methodology, and team, with a visual identity that commands attention.",
    poster: "/wp-content/uploads/2021/10/khora-urban-thinkers-poster-r.jpg",
    images: [
      "/wp-content/uploads/2021/10/khora-urban-thinkers-poster-r.jpg",
      "/wp-content/uploads/2021/10/khora-website-screenshot-ui-1435x9999.jpg",
    ],
    tags: ["Web Development", "Architecture"],
    year: "2021",
    type: "Website",
    url: "https://khoraurbanthinkers.es",
  },
  {
    slug: "tapy",
    title: "Tapy — Download. Connect. Unlock.",
    description: "Website development for Tapy.co, a smart NFC business card platform. Clean, conversion-focused design built to drive downloads and signups.",
    longDescription: "Tapy is a smart NFC-powered business card platform. We built a conversion-focused marketing website that communicates the product's value instantly — clean layout, strong CTAs, and a design that makes the technology feel approachable and desirable.",
    poster: "/wp-content/uploads/2021/10/tapy-co-poster.jpg",
    images: [
      "/wp-content/uploads/2021/10/tapy-co-poster.jpg",
      "/wp-content/uploads/2021/10/tapy.co-web-screeshot-ui.jpg",
    ],
    tags: ["Web Development", "SaaS"],
    year: "2021",
    type: "Website",
    url: "https://tapy.co",
  },
  {
    slug: "tryotel-cross-platform-travel-app",
    title: "Tryotel — Cross Platform App",
    description: "A cross-platform mobile app for Tryotel, enabling travellers to discover, compare, and book hotels with a smooth and intuitive interface.",
    longDescription: "Tryotel's cross-platform app needed to work flawlessly on both iOS and Android while delivering a premium travel booking experience. We designed the full app UI — from search and discovery to booking confirmation — with a focus on speed and ease of use.",
    poster: "/wp-content/uploads/2021/07/tryotel_ios_mockup-1920x1200.jpg",
    images: [
      "/wp-content/uploads/2021/07/tryotel_ios_mockup-1920x1200.jpg",
      "/wp-content/uploads/2021/10/tryotel-app-full.jpg",
    ],
    tags: ["Mobile App", "Travel"],
    year: "2021",
    type: "Mobile Application",
    url: "https://tryo.tel/app",
  },
  {
    slug: "tryotel-web-b2c",
    title: "Tryotel Web B2C",
    description: "The consumer-facing web platform for Tryotel — a full B2C travel booking experience designed for speed, clarity, and high conversion.",
    longDescription: "The Tryotel B2C web platform is the primary booking surface for consumers. We designed and built the full experience — hotel search, filtering, detail pages, and checkout — optimised for conversion and built to handle scale.",
    poster: "/wp-content/uploads/2021/11/tryotel-b2c-cover.jpg",
    images: [
      "/wp-content/uploads/2021/11/tryotel-b2c-cover.jpg",
      "/wp-content/uploads/2021/11/tryotel-web-journey.jpg",
    ],
    tags: ["Web App", "Travel", "B2C"],
    year: "2021",
    type: "Web Application",
    url: "https://tryotel.com",
  },
  {
    slug: "walkerip",
    title: "WalkerIP",
    description: "A professional website for WalkerIP, an intellectual property firm — built to establish credibility and guide clients through their services with ease.",
    longDescription: "WalkerIP is an intellectual property firm that needed a website reflecting their expertise and professionalism. We built a structured, authoritative site that clearly communicates their services, team, and process — designed to convert visitors into clients.",
    poster: "/wp-content/uploads/2021/10/walkerip-com-poster.jpg",
    images: [
      "/wp-content/uploads/2021/10/walkerip-com-poster.jpg",
      "/wp-content/uploads/2021/10/walkerip.com-web-ui.jpg",
      "/wp-content/uploads/2021/10/walkerip.com-web-experience.jpg",
      "/wp-content/uploads/2021/10/walkerip.com-web-contact.jpg",
    ],
    tags: ["Web Development", "Legal"],
    year: "2021",
    type: "Website",
    url: "https://walkerip.com.au",
  },
];
