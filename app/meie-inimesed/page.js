export const metadata = {
  title: "Meie inimesed | Caffeine",
  description: "Meet the Caffeine Estonia core team and contact people.",
};

const teamMembers = [
  {
    name: "Katrily Purga",
    role: "Arijuht",
    email: "katrily.purga@reitanconvenience.ee",
    image: "https://caffeine.ee/wp-content/uploads/2026/04/Katrily_500x500_1.png",
  },
  {
    name: "Marilin Kotsar",
    role: "Muugitoe spetsialist",
    email: "marilin.kotsar@reitanconvenience.ee",
    image: "https://caffeine.ee/wp-content/uploads/2022/08/Marilin.png",
  },
  {
    name: "Liis Umbleja",
    role: "Kliendikogemuse- ja kvaliteedispetsialist",
    email: "liis.umbleja@reitanconvenience.ee",
    image: "https://caffeine.ee/wp-content/uploads/2023/11/Liis_500x500.png",
  },
  {
    name: "Evely Vihermets",
    role: "Personalispetsialist",
    email: "evely.vihermets@reitanconvenience.ee",
    image: "https://caffeine.ee/wp-content/uploads/2023/11/Evely_500x500.png",
  },
];

export default function MeieInimesedPage() {
  return (
    <main className="menu-page">
      <section className="menu-hero info-hero">
        <div className="menu-hero-glow" />
        <p className="label">Team</p>
        <h1>Meie inimesed</h1>
        <p>
          Caffeine Estonia is powered by people who care deeply about quality, service, and the day-to-day cafe experience.
          Reach out directly to the right person below.
        </p>
      </section>

      <section className="team-grid">
        {teamMembers.map((member) => (
          <article key={member.email} className="glass-card team-card">
            <div className="team-avatar-wrap">
              <img className="team-avatar" src={member.image} alt={member.name} loading="lazy" />
            </div>
            <h2>{member.name}</h2>
            <p>{member.role}</p>
            <a href={`mailto:${member.email}`}>{member.email}</a>
          </article>
        ))}
      </section>

      <section className="glass-card company-card">
        <h2>Caffeine turundus</h2>
        <a href="mailto:turundus@reitanconvenience.ee">turundus@reitanconvenience.ee</a>
        <p>
          Reitan Convenience Estonia AS, registrikood: 10406134, KMKR: EE100173455, Harju maakond, Tallinn, Lootsa 1a,
          11415.
        </p>
      </section>
    </main>
  );
}
