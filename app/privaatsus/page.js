export const metadata = {
  title: "Privaatsus | Caffeine",
  description: "Reitan Convenience Estonia AS privacy information and data processing principles.",
};

const privacySections = [
  {
    title: "Sissejuhatus",
    content:
      "Reitan Convenience Estonia AS processes personal data to provide retail and cafe services under GDPR and Estonian data protection law.",
  },
  {
    title: "Andmekaitsespetsialist",
    content:
      "Data protection contact: Fondia Eesti OU, Rotermanni 14, Tallinn 10111, email dpo.reitanconvenience@fondia.com.",
  },
  {
    title: "Andmete kogumine",
    content:
      "Most sales do not require storing personal data. Identity checks are used only where legally required, such as age-restricted goods and certain service transactions.",
  },
  {
    title: "Videosalvestus ja klienditugi",
    content:
      "Stores and offices use video surveillance without audio for safety and compliance. Support calls may be recorded for service quality and proof of transactions.",
  },
  {
    title: "Lojaalsusprogramm",
    content:
      "App loyalty membership may use basic identifiers (name, date of birth, email, phone) and purchase history to deliver account functions and relevant offers.",
  },
  {
    title: "Andmesubjekti oigused",
    content:
      "You can request access, correction, deletion, restriction, objection, and transfer of your personal data. Contact klienditugi@reitanconvenience.ee.",
  },
  {
    title: "Turvalisus",
    content:
      "Reitan uses technical and organizational safeguards including role-based access, secure network controls, staff training, and regular security updates.",
  },
  {
    title: "Kaebused ja jarelevalve",
    content:
      "If needed, you may contact the appointed DPO, the Estonian Data Protection Inspectorate, or the court to protect your privacy rights.",
  },
];

export default function PrivaatsusPage() {
  return (
    <main className="menu-page">
      <section className="menu-hero info-hero">
        <div className="menu-hero-glow" />
        <p className="label">Privacy</p>
        <h1>Privaatsusteave</h1>
        <p>
          This page is the redesigned privacy overview for Reitan Convenience Estonia AS and Caffeine. It summarizes key
          principles from the official privacy notice.
        </p>
      </section>

      <section className="info-sections-grid">
        {privacySections.map((section) => (
          <article key={section.title} className="glass-card info-section-card">
            <h2>{section.title}</h2>
            <p>{section.content}</p>
          </article>
        ))}
      </section>

      <section className="glass-card company-card">
        <h2>Kontakt</h2>
        <a href="mailto:klienditugi@reitanconvenience.ee">klienditugi@reitanconvenience.ee</a>
        <p>
          Reitan Convenience Estonia AS, registrikood: 10406134, Harju maakond, Tallinn, Lootsa 1a, 11415.
        </p>
      </section>
    </main>
  );
}
