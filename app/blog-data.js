export const blogPosts = [
  {
    slug: "seb-koostoo",
    title: "Caffeine ja SEB koostoo",
    category: "Uudised",
    date: "June 2, 2025",
    author: "Indrek Lass",
    image: "https://caffeine.ee/wp-content/uploads/2025/06/SEB-3-1080x675.jpg",
    excerpt: "A long-term collaboration focused on financial confidence and organic coffee culture.",
    content: [
      "SEB and Caffeine started a long-term collaboration where financial awareness meets organic coffee culture.",
      "Caffeine is the first cafe chain in the Baltics serving only organic coffee, while SEB promotes responsible and sustainable everyday choices.",
      "With any SEB card, guests receive discount benefits in Caffeine cafes across Estonia, including stronger value when bringing a reusable thermos.",
      "The offer period runs through 31.12.2026, combining better coffee moments with smarter spending habits.",
    ],
  },
  {
    slug: "ookohvik",
    title: "Ookohvik tuleb taas",
    category: "Uritused",
    date: "Feb 6, 2025",
    author: "Caffeine Team",
    image: "https://caffeine.ee/wp-content/uploads/2025/02/Caffeine_ookohvik_DJ_Laura_FB_event_cover_1920x1005px.png",
    excerpt: "Our night cafe event returns with live music, coffee rituals, and community energy.",
    content: [
      "The second OOkohvik event takes place at Harju Caffeine on 14.02, bringing the late-night cafe concept back to the city.",
      "Guests can enjoy music by DJ Laura Kriska, signature coffee drinks, cocktails, and coffee-based cocktails in a social after-hours format.",
      "The event runs from 21:00 to 00:00 and is designed to blend Caffeine's community atmosphere with nightlife energy.",
    ],
  },
  {
    slug: "uus-kohvik",
    title: "Avame uue kohviku",
    category: "Uritused",
    date: "Dec 17, 2024",
    author: "Caffeine Team",
    image: "https://caffeine.ee/wp-content/uploads/2024/09/IMG_3675-1.png",
    excerpt: "We are opening a new cozy cafe location in Tallinn's old town edge.",
    content: [
      "Caffeine is opening a brand-new cafe near Tallinn old town, positioned as a warm city stop between Balti Jaam, Kalamaja, and central routes.",
      "The space is designed as a small urban oasis where guests can enjoy organic coffee and curated food selections throughout the day.",
      "Opening starts on 20.12 with a launch event, inviting the community to discover the new location first-hand.",
    ],
  },
  {
    slug: "meie-latte-art-staar-mirjam",
    title: "Meie latte art staar Mirjam",
    category: "Uudised",
    date: "Apr 27, 2023",
    author: "Triinu Tahe",
    image: "https://caffeine.ee/wp-content/uploads/2023/04/Untitled-1-1-400x250.jpg",
    excerpt: "Meet one of our standout baristas and her journey through craft and competition.",
    content: [
      "At Tallinn Coffee Festival, Caffeine barista Mirjam shared her path from early curiosity to becoming a strong latte art competitor.",
      "She describes latte art as a daily practice built through repetition, experimentation, and confidence under pressure.",
      "Mirjam highlights that visual presentation matters, but it must always support excellent coffee quality and balanced flavor.",
      "Her story reflects Caffeine's wider barista culture: skill growth, mentorship, and passion for meaningful coffee moments.",
    ],
  },
];

export function getBlogPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug) || null;
}
