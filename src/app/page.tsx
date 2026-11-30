const profile = {
  name: "Samuel Bonnet",
  title: "Développeur Full-Stack Junior",
  summary:
    "Étudiant en troisième année de BUT Informatique, spécialisé en développement web et applicatif. Expérience en développement Full-Stack, conception d'API, tests automatisés et maintenance d'applications web.",
  objective:
    "À la recherche d'une alternance ou d'un stage à compter de mars 2027, pour une durée de 12 semaines minimum.",
  location: "Lille, France",
  email: "s.bonnet230906@gmail.com",
  phone: "06 37 39 49 56",
  links: [
    { label: "GitHub", value: "Samuel-BONNET", href: "https://github.com/Samuel-BONNET" },
    { label: "Portfolio", value: "portfolio.bsoul.site", href: "https://portfolio.bsoul.site" },
    {
      label: "LinkedIn",
      value: "samuel-bonnet1",
      href: "https://www.linkedin.com/in/samuel-bonnet1/",
    },
  ],
};

const highlights = [
  { value: "~150", label: "tests E2E créés" },
  { value: "2027", label: "fin du BUT à Lens" },
  { value: "12 sem.", label: "stage / alternance" },
];

const experiences = [
  {
    role: "Stage — DEDALUS",
    period: "13 avril 2026 — 31 juillet 2026",
    details: [
      "Mise en place de l'automatisation des tests (Cypress / Nuxt.js) : création from scratch d'une suite de ~150 tests E2E couvrant l'ensemble des rôles, de l'utilisateur à l'administrateur.",
      "Sécurisation de la qualité : non-régression garantie lors des montées de version et détection précoce des anomalies de conception, remontées directement aux développeurs pendant le cycle de développement.",
    ],
  },
  {
    role: "Bénévolat — Club d'informatique",
    period: "2023 — 2024",
    details: [
      "Assistance technique auprès des utilisateurs sur des problématiques logicielles et matérielles.",
      "Diagnostic de problèmes et accompagnement dans leur résolution.",
    ],
  },
];

const projects = [
  {
    name: "Application web temps réel",
    description:
      "Architecture temps réel et gestion des rôles : synchronisation d'état en direct et système multi-rooms (plusieurs tables simultanées), testé et validé en réseau local et en ligne.",
    tech: "Rust · Leptos · WebSockets",
    href: "https://github.com/Samuel-BONNET",
    linkLabel: "Code source sur GitHub",
  },
  {
    name: "Serveur personnel — Homelab",
    description:
      "Conception d'un homelab multitâche : serveur Linux (Debian) hébergeant des services conteneurisés via Docker et le stockage de données à long terme (HDD externe, Samba).",
    extra:
      "Durcissement : gestion des accès réseau local/distant, limitation des tentatives de connexion, journalisation et tunnels sécurisés anti-brut force.",
    tech: "Debian · Docker · Samba",
  },
];

const skillGroups = [
  { label: "Backend", values: ["Rust", "Java", "Spring Boot", "Python", "PHP"] },
  { label: "Frontend", values: ["Vue.js", "React", "Nuxt.js", "Leptos"] },
  { label: "API & communication", values: ["REST", "WebSockets"] },
  { label: "Bases de données", values: ["PostgreSQL", "MySQL", "MongoDB"] },
  { label: "Tests", values: ["Unitaires", "E2E", "Fonctionnels", "Acceptation"] },
  { label: "Outils & environnement", values: ["Git", "CI/CD", "Docker", "Linux (Debian, Arch)"] },
];

const education = [
  {
    degree: "BUT Informatique",
    school: "IUT de Lens — Développement web et applicatif",
    period: "2024 — 2027",
  },
  {
    degree: "Baccalauréat général",
    school: "Mention bien — Mathématiques et Numérique (NSI)",
    period: "2024",
  },
];

const languages = [
  { name: "Français", level: "Langue maternelle" },
  { name: "Anglais", level: "B2" },
  { name: "Espagnol", level: "B1" },
];

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-border pt-5" aria-labelledby={title}>
      <h2
        id={title}
        className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent"
      >
        <span className="h-2 w-2 rounded-sm bg-accent" aria-hidden="true" />
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-bg px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <article className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_18px_45px_-25px_rgba(29,78,216,0.55)]">
          <header className="hero px-6 py-8 text-white sm:px-10 sm:py-10">
            <div className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-light">
                  CV · Développement web
                </p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  {profile.name}
                </h1>
                <p className="mt-1 text-lg text-accent-light">{profile.title}</p>
                <p className="mt-5 inline-flex rounded-full border border-white/30 bg-white/10 px-3 py-1 text-sm font-medium">
                  Stage / Alternance — mars 2027
                </p>
              </div>
              <ul className="space-y-2 text-sm sm:text-right">
                <li>{profile.location}</li>
                <li>
                  <a className="text-white" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a className="text-white" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                    {profile.phone}
                  </a>
                </li>
                {profile.links.map((link) => (
                  <li key={link.label}>
                    <a
                      className="text-white"
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label} · {link.value}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </header>

          <div className="px-6 py-8 sm:px-10 sm:py-10">
            <section className="mb-8 rounded-lg border border-border bg-accent-soft p-5" aria-labelledby="contexte">
              <h2
                id="contexte"
                className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-accent"
              >
                Contexte
              </h2>
              <p className="text-sm text-text">{profile.summary}</p>
              <p className="mt-2 text-sm text-muted">{profile.objective}</p>
              <dl className="mt-5 grid gap-3 border-t border-border pt-4 sm:grid-cols-3">
                {highlights.map((item) => (
                  <div key={item.label} className="flex items-baseline gap-2">
                    <dt className="text-xl font-bold text-accent">{item.value}</dt>
                    <dd className="text-xs text-muted">{item.label}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
              <div className="space-y-8">
                <Section title="Expérience professionnelle">
                  <ul className="space-y-6">
                    {experiences.map((exp) => (
                      <li key={exp.role} className="border-l-2 border-accent pl-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <h3 className="font-semibold text-text">{exp.role}</h3>
                          <p className="text-xs font-medium text-accent">{exp.period}</p>
                        </div>
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                          {exp.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </Section>

                <Section title="Réalisations">
                  <ul className="space-y-5">
                    {projects.map((project) => (
                      <li key={project.name}>
                        <h3 className="font-semibold text-text">{project.name}</h3>
                        <p className="mt-1 text-sm text-muted">{project.description}</p>
                        {"extra" in project && project.extra && (
                          <p className="mt-1 text-sm text-muted">{project.extra}</p>
                        )}
                        <p className="mt-2 text-xs font-medium text-accent">{project.tech}</p>
                        {"href" in project && project.href && (
                          <a
                            className="mt-1 inline-block text-xs underline underline-offset-4"
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {project.linkLabel}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </Section>
              </div>

              <div className="space-y-8">
                <Section title="Compétences">
                  <dl className="space-y-3">
                    {skillGroups.map((group) => (
                      <div key={group.label}>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-accent">
                          {group.label}
                        </dt>
                        <dd className="mt-1 flex flex-wrap gap-1.5">
                          {group.values.map((value) => (
                            <span
                              key={value}
                              className="rounded border border-border bg-accent-soft px-2 py-0.5 text-xs text-text"
                            >
                              {value}
                            </span>
                          ))}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </Section>

                <Section title="Formation">
                  <ul className="space-y-4">
                    {education.map((item) => (
                      <li key={item.degree}>
                        <h3 className="font-semibold text-text">{item.degree}</h3>
                        <p className="text-sm text-muted">{item.school}</p>
                        <p className="text-xs font-medium text-accent">{item.period}</p>
                      </li>
                    ))}
                  </ul>
                </Section>

                <Section title="Langues">
                  <ul className="space-y-2 text-sm">
                    {languages.map((lang) => (
                      <li key={lang.name} className="flex justify-between gap-3">
                        <span className="font-medium text-text">{lang.name}</span>
                        <span className="text-muted">{lang.level}</span>
                      </li>
                    ))}
                  </ul>
                </Section>

                <Section title="Sobriété numérique">
                  <ul className="list-disc space-y-1 pl-5 text-sm text-muted">
                    <li>Une seule requête : HTML et CSS en ligne.</li>
                    <li>Zéro JavaScript, zéro image et zéro police externe.</li>
                    <li>Polices système et rendu 100 % statique.</li>
                  </ul>
                </Section>
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
