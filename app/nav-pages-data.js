import { blogPosts } from "./blog-data";

export const navPages = {
  kestlikkus: {
    title: "Kestlikkus",
    subtitle: "Value-led change, climate action, and better product choices.",
    heroImage: "https://caffeine.ee/wp-content/uploads/2023/10/Picture3.webp",
    summary:
      "Reitan Convenience and Caffeine are reshaping daily retail through science-based sustainability goals across people, products, and climate.",
    stats: [
      { label: "Countries", value: "7" },
      { label: "Stores and Cafes", value: "2000+" },
      { label: "Employees", value: "12000+" },
    ],
    sections: [
      {
        heading: "Value-based changes",
        body: "We take responsibility for inclusion, equality, and social wellbeing by empowering our teams and acting as a responsible community member.",
        bullets: [
          "Team capability building for sustainability",
          "Long-term diversity and inclusion efforts",
          "Community partnerships with measurable outcomes",
        ],
      },
      {
        heading: "Products",
        body: "We continuously adapt our assortment to support healthier daily choices while reducing product-level risk across the supply chain.",
        bullets: [
          "Planetary-health inspired assortment updates",
          "More selective sourcing for high-risk ingredients",
          "Animal welfare improvements in procurement",
        ],
      },
      {
        heading: "Climate",
        body: "Climate is our largest long-term operational challenge, so we actively reduce emissions, packaging impact, and food waste.",
        bullets: [
          "Annual carbon reduction trajectory",
          "Reusable cup system expansion",
          "Single-use plastic reduction targets",
        ],
      },
    ],
  },
  "coffee-plus": {
    title: "Coffee Plus",
    subtitle: "Functional coffee and matcha menu with modern add-ins.",
    heroImage: "https://caffeine.ee/wp-content/uploads/2026/03/hero_bg-1.png",
    summary:
      "Coffee Plus combines organic coffee and matcha with functional ingredients, crafted for people who want more from their daily ritual.",
    stats: [
      { label: "Functional drinks", value: "5" },
      { label: "Menu focus", value: "Coffee + Matcha" },
      { label: "Core profile", value: "Daily wellness" },
    ],
    products: [
      {
        name: "Lovilaka latte",
        notes: "Maple syrup, pecan, cocoa",
        blend: "Coffee with lion's mane and oat drink",
      },
      {
        name: "Kollageeni matcha",
        notes: "Creamy, green tea, smooth",
        blend: "Daily Spoon matcha with marine collagen",
      },
      {
        name: "Proteiini jaalatte",
        notes: "Strawberry-forward",
        blend: "Iced coffee with plant protein and oat drink",
      },
      {
        name: "Acai latte",
        notes: "Almond, cherry, caramel",
        blend: "Coffee with acai berry powder",
      },
      {
        name: "Korditsepsi latte",
        notes: "Hazelnut, milk chocolate, date",
        blend: "Coffee with cordyceps and oat drink",
      },
    ],
  },
  mahekohv: {
    title: "Mahekohv",
    subtitle: "Organic coffee commitment across sourcing and roasting.",
    heroImage: "https://caffeine.ee/wp-content/uploads/2022/06/Coffee-plantation-web.jpg",
    summary:
      "Since 2022, Caffeine has served only organic coffee across its cafes, backed by EU organic standards and responsible growing practices.",
    stats: [
      { label: "Organic since", value: "2022" },
      { label: "Certification", value: "EU Organic" },
      { label: "Roastery", value: "Vilnius" },
    ],
    sections: [
      {
        heading: "Why organic",
        body: "Organic farming supports soil health, biodiversity, and cleaner inputs while reducing harmful impact from conventional agriculture.",
        bullets: [
          "No GMO cultivation",
          "No ionizing radiation",
          "Strict limits and controls on inputs",
        ],
      },
      {
        heading: "How coffee is grown",
        body: "Coffee grows in climate-sensitive regions and often takes 3-5 years to bear fruit, making long-term farming resilience essential.",
        bullets: [
          "Tropical growing conditions",
          "Long harvest cycles and manual picking",
          "Major livelihood source in developing regions",
        ],
      },
      {
        heading: "What it means for guests",
        body: "Every cup in our cafes is brewed from organic beans, so quality and sustainability are built into every daily coffee choice.",
        bullets: [
          "Consistent sourcing standards",
          "Traceable quality expectations",
          "Cleaner coffee choices every day",
        ],
      },
    ],
  },
  blogi: {
    title: "Blogi",
    subtitle: "News, events, and stories from the Caffeine community.",
    heroImage: "https://caffeine.ee/wp-content/uploads/2025/06/SEB-3.jpg",
    summary: "Browse the latest campaigns, cafe launches, people stories, and behind-the-scenes updates.",
    posts: blogPosts,
  },
  app: {
    title: "App",
    subtitle: "Loyalty, convenience, and daily rewards in one place.",
    heroImage: "https://caffeine.ee/wp-content/uploads/2021/09/iPhone12-Mockup_Straight-copy.png",
    summary:
      "With the Caffeine app, every coffee purchase returns 10% as bonus balance you can use on drinks, food, and more.",
    stats: [
      { label: "Bonus back", value: "10%" },
      { label: "Platforms", value: "iOS + Android" },
      { label: "Primary use", value: "Loyalty wallet" },
    ],
    ctas: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=lt.lemonlabs.android.coffeeinn.ee" },
      { label: "App Store", href: "https://apps.apple.com/ee/app/caffeine-ee/id1484664080" },
    ],
  },
  karjaar: {
    title: "Karjaar",
    subtitle: "Flexible schedules, coffee training, and team growth.",
    heroImage: "https://caffeine.ee/wp-content/uploads/2022/01/Esileht_baristad.png",
    summary:
      "Caffeine is built by people who care about craft and service. Join a team where you can grow your barista skills and career path.",
    stats: [
      { label: "Shift model", value: "Flexible" },
      { label: "Learning track", value: "Barista growth" },
      { label: "Culture", value: "Community-first" },
    ],
    sections: [
      {
        heading: "Why join",
        body: "You will work with a supportive team, learn modern coffee workflows, and build service confidence quickly.",
        bullets: [
          "On-the-job coffee training",
          "Flexible student-friendly scheduling",
          "Clear progression opportunities",
        ],
      },
      {
        heading: "Roles we hire",
        body: "From first-time baristas to experienced shift leaders, we hire people who love quality and teamwork.",
        bullets: ["Barista", "Shift lead", "Cafe support roles"],
      },
    ],
  },
  b2b: {
    title: "B2B",
    subtitle: "Corporate coffee, digital coupons, and event-ready catering.",
    heroImage: "https://caffeine.ee/wp-content/uploads/2024/05/CF-kupong-mock-1.png",
    summary:
      "Business solutions for teams, partners, and clients: digital QR coupons, curated food options, and smooth planning support.",
    stats: [
      { label: "Primary service", value: "Digital coupons" },
      { label: "Lead time", value: "7 workdays" },
      { label: "Use cases", value: "Teams, events, gifting" },
    ],
    sections: [
      {
        heading: "Digital coupons",
        body: "Send practical QR-based gifts that can be redeemed for drinks and food across Caffeine cafes.",
        bullets: [
          "Fast distribution to employees or clients",
          "Sustainable alternative to paper vouchers",
          "Flexible redemption experience",
        ],
      },
      {
        heading: "Event food solutions",
        body: "Use our menu assortment for team sessions, launches, and client events with coordinated pre-order flow.",
        bullets: ["Savory and sweet menu options", "Custom request handling", "Reliable order planning"],
      },
    ],
  },
  kohvikud: {
    title: "Kohvikud",
    subtitle: "Find your nearest Caffeine cafe in Tallinn and Tartu.",
    heroImage: "https://caffeine.ee/wp-content/uploads/2024/11/DSC_3527-1-scaled.jpg",
    summary: "Explore cafe locations, opening windows, and neighborhood highlights for your next coffee stop.",
    cafes: [
      {
        name: "Lennujaama kohvik",
        address: "Tartu mnt 101, Tallinn",
        hours: "Open by flight schedule",
        mapQuery: "Tartu mnt 101 Tallinn Estonia",
      },
      {
        name: "Solarise kohvik",
        address: "Estonia pst 9, Tallinn",
        hours: "Mon-Sat 8-21, Sun 9-20",
        mapQuery: "Estonia pst 9 Tallinn Estonia",
      },
      {
        name: "Nunne kohvik",
        address: "Nunne 17, Tallinn",
        hours: "Mon-Sun 8-20",
        mapQuery: "Nunne 17 Tallinn Estonia",
      },
      {
        name: "Kristiine kohvik",
        address: "Endla 45, Tallinn",
        hours: "Mon-Fri 8-21, Sat 9-21, Sun 10-19",
        mapQuery: "Endla 45 Tallinn Estonia",
      },
      {
        name: "Ravala kohvik",
        address: "Ravala pst 4, Tallinn",
        hours: "Mon-Fri 8-19, Sat-Sun 10-18",
        mapQuery: "Ravala puiestee 4 Tallinn Estonia",
      },
      {
        name: "Viru keskuse kohvik",
        address: "Viru valjak 4/6, Tallinn",
        hours: "Mon-Sat 9-21, Sun 9-19",
        mapQuery: "Viru valjak 4 6 Tallinn Estonia",
      },
      {
        name: "Tatari tanava kohvik",
        address: "Tatari 9, Tallinn",
        hours: "Mon-Fri 7-21, Sat-Sun 9-20",
        mapQuery: "Tatari 9 Tallinn Estonia",
      },
      {
        name: "Harju tanava kohvik",
        address: "Harju 3, Tallinn",
        hours: "Mon-Thu 7:30-22, Fri-Sat 7:30-22:30, Sun 7:30-22",
        mapQuery: "Harju 3 Tallinn Estonia",
      },
    ],
  },
};

export const navRouteMap = [
  { label: "Kestlikkus", href: "/kestlikkus" },
  { label: "Coffee Plus", href: "/coffee-plus" },
  { label: "Menu", href: "/menu" },
  { label: "Mahekohv", href: "/mahekohv" },
  { label: "Blogi", href: "/blogi" },
  { label: "App", href: "/app" },
  { label: "Karjaar", href: "/karjaar" },
  { label: "B2B", href: "/b2b" },
];
