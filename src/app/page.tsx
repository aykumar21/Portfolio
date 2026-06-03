import {
  ArrowUpRight,
  Battery,
  Bot,
  Cpu,
  ExternalLink,
  Github,
  LineChart,
  Linkedin,
  Mail,
  MapPin,
  Radio,
} from "lucide-react";
import { Nav } from "@/components/Nav";
import { SectionHeader } from "@/components/SectionHeader";
import {
  awards,
  certifications,
  experience,
  focusAreas,
  githubRepos,
  languages,
  profile,
  projects,
  publications,
  techStack,
} from "@/data/portfolio";

const iconMap = {
  drone: Radio,
  cpu: Cpu,
  battery: Battery,
  chart: LineChart,
} as const;

function StatusBar() {
  return (
    <div className="flex flex-wrap gap-4 font-mono text-[10px] uppercase tracking-widest text-slate-500">
      <span className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-signal-green status-pulse" />
        Systems Online
      </span>
      <span>LOC: {profile.location}</span>
      <span>EXP: {profile.experienceYears}</span>
      <span>DOMAIN: Edge AI · UAV · EV</span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="fixed inset-0 bg-grid bg-grid pointer-events-none opacity-60" />
      <Nav />

      <main className="relative mx-auto max-w-6xl px-6 pb-24 pt-28">
        {/* Hero */}
        <section className="mb-24 min-h-[70vh] flex flex-col justify-center">
          <StatusBar />
          <h1 className="mt-8 text-5xl font-bold tracking-tight text-white md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 font-mono text-lg text-signal-cyan md:text-xl">
            {profile.title}
          </p>
          <p className="mt-4 max-w-3xl text-lg text-slate-400">{profile.tagline}</p>
          <p className="mt-6 max-w-3xl leading-relaxed text-slate-300">{profile.about}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-signal-cyan/40 bg-signal-cyan/10 px-5 py-2.5 font-mono text-sm text-signal-cyan transition hover:bg-signal-cyan/20"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-industrial-600 px-5 py-2.5 font-mono text-sm text-slate-300 transition hover:border-signal-amber/50 hover:text-signal-amber"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded bg-signal-amber px-5 py-2.5 font-mono text-sm font-medium text-industrial-950 transition hover:bg-amber-400"
            >
              <Mail size={16} /> Contact
            </a>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <div className="blueprint-border rounded-lg bg-industrial-900/80 p-4">
              <p className="font-mono text-[10px] uppercase text-slate-500">Current Program</p>
              <p className="mt-1 text-sm text-slate-200">{profile.education.current}</p>
            </div>
            <div className="blueprint-border rounded-lg bg-industrial-900/80 p-4">
              <p className="font-mono text-[10px] uppercase text-slate-500">Undergraduate</p>
              <p className="mt-1 text-sm text-slate-200">{profile.education.degree}</p>
            </div>
          </div>
        </section>

        {/* Focus / Systems */}
        <section className="mb-24">
          <SectionHeader
            id="systems"
            label="operational_domains"
            title="Industrial Focus Areas"
            subtitle="Production systems engineering—field-deployable autonomy, edge compute, and industrial analytics."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {focusAreas.map((area) => {
              const Icon = iconMap[area.icon as keyof typeof iconMap] ?? Bot;
              return (
                <article
                  key={area.id}
                  className="group blueprint-border rounded-xl bg-industrial-900/60 p-6 transition hover:border-signal-cyan/40"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className="rounded border border-signal-cyan/30 bg-signal-cyan/10 p-2 text-signal-cyan">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{area.label}</h3>
                  </div>
                  <p className="font-mono text-xs text-signal-amber">{area.detail}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Experience */}
        <section className="mb-24">
          <SectionHeader
            id="experience"
            label="deployment_history"
            title="Professional Experience"
            subtitle="Hands-on delivery across Taiwan UAV labs, NIT Delhi energy systems, and IEEE technical leadership."
          />
          <div className="space-y-6">
            {experience.map((job, i) => (
              <article
                key={`${job.role}-${i}`}
                className="blueprint-border relative rounded-xl bg-industrial-900/50 p-6 pl-8 md:p-8"
              >
                <div className="absolute left-0 top-0 h-full w-1 rounded-l-xl bg-gradient-to-b from-signal-cyan to-signal-amber" />
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-signal-amber">
                      {job.type}
                    </span>
                    <h3 className="mt-1 text-xl font-semibold text-white">{job.role}</h3>
                    <p className="text-signal-cyan">{job.org}</p>
                  </div>
                  <div className="text-right font-mono text-xs text-slate-500">
                    <p>{job.period}</p>
                    <p className="flex items-center justify-end gap-1 mt-1">
                      <MapPin size={12} /> {job.location}
                    </p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-sm text-slate-300">
                      <span className="text-signal-cyan shrink-0">▸</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mb-24">
          <SectionHeader
            id="projects"
            label="build_log"
            title="Engineering Projects"
            subtitle="Systems built for real-world constraints—latency, fault tolerance, grid stability, and fleet analytics."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <article
                key={p.name}
                className="blueprint-border flex flex-col rounded-xl bg-industrial-800/40 p-6"
              >
                <div className="flex justify-between gap-2">
                  <h3 className="font-semibold text-white leading-snug">{p.name}</h3>
                  <span className="shrink-0 font-mono text-[10px] text-slate-500">{p.period}</span>
                </div>
                <p className="mt-3 flex-1 text-sm text-slate-400">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-industrial-600 px-2 py-0.5 font-mono text-[10px] text-slate-400"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-24">
          <SectionHeader
            id="stack"
            label="toolchain"
            title="Technical Stack"
            subtitle="Industrial toolchain for robotics, edge AI, EV simulation, and analytics."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(techStack).map(([category, items]) => (
              <div key={category} className="blueprint-border rounded-xl p-5">
                <h3 className="font-mono text-xs uppercase tracking-widest text-signal-amber mb-4">
                  {category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="rounded bg-industrial-700/50 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* GitHub */}
        <section className="mb-24">
          <SectionHeader
            id="github"
            label="repositories"
            title="Open Engineering Work"
            subtitle={`@${profile.github.split("/").pop()} — selected repositories.`}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {githubRepos.map((repo) => (
              <a
                key={repo.name}
                href={`${profile.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="blueprint-border group rounded-lg p-4 transition hover:border-signal-cyan/50"
              >
                <p className="font-mono text-sm text-signal-cyan group-hover:text-white flex items-center gap-1">
                  {repo.name}
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition" />
                </p>
                <p className="mt-1 text-xs text-slate-500">{repo.desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Credentials */}
        <section className="mb-24">
          <SectionHeader
            id="credentials"
            label="compliance_and_certs"
            title="Credentials & Recognition"
          />
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs uppercase text-slate-500 mb-4">Certifications</h3>
              <ul className="space-y-3">
                {certifications.map((c) => (
                  <li
                    key={c.name}
                    className="flex justify-between gap-4 border-b border-industrial-700/50 pb-3 text-sm"
                  >
                    <span className="text-slate-200">{c.name}</span>
                    <span className="shrink-0 font-mono text-xs text-slate-500">
                      {c.issuer} · {c.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase text-slate-500 mb-4">Publications</h3>
              {publications.map((pub) => (
                <a
                  key={pub.title}
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block blueprint-border rounded-lg p-4 mb-4 hover:border-signal-cyan/40"
                >
                  <p className="text-sm text-white leading-snug">{pub.title}</p>
                  <p className="mt-2 text-xs text-slate-500">{pub.note}</p>
                  <span className="mt-2 inline-flex items-center gap-1 font-mono text-xs text-signal-cyan">
                    {pub.venue} <ExternalLink size={12} />
                  </span>
                </a>
              ))}
              <h3 className="font-mono text-xs uppercase text-slate-500 mb-4 mt-8">Awards</h3>
              <ul className="space-y-2">
                {awards.map((a) => (
                  <li key={a.title} className="text-sm text-slate-300">
                    <span className="text-signal-amber font-mono text-xs mr-2">{a.year}</span>
                    {a.title}
                  </li>
                ))}
              </ul>
              <h3 className="font-mono text-xs uppercase text-slate-500 mb-4 mt-8">Languages</h3>
              <ul className="flex flex-wrap gap-3">
                {languages.map((l) => (
                  <li
                    key={l.lang}
                    className="rounded border border-industrial-600 px-3 py-1 text-xs"
                  >
                    <span className="text-white">{l.lang}</span>
                    <span className="text-slate-500 ml-2">— {l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24">
          <div className="blueprint-border rounded-2xl bg-gradient-to-br from-industrial-800 to-industrial-900 p-8 md:p-12 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-signal-amber">
              {`// initiate_contact`}
            </p>
            <h2 className="mt-4 text-3xl font-bold text-white">Let&apos;s Build Systems That Ship</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Open to roles and collaborations in edge AI, autonomous UAVs, robotics integration,
              EV/BMS engineering, and industrial data platforms.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-signal-cyan px-6 py-3 font-mono text-sm font-medium text-industrial-950 hover:bg-cyan-400"
              >
                <Linkedin size={18} /> Connect on LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-slate-600 px-6 py-3 font-mono text-sm text-slate-200 hover:border-signal-amber hover:text-signal-amber"
              >
                <Github size={18} /> View GitHub
              </a>
            </div>
          </div>
        </section>

        <footer className="mt-16 border-t border-industrial-700/50 pt-8 text-center font-mono text-[10px] uppercase tracking-widest text-slate-600">
          <p>© {new Date().getFullYear()} {profile.name} · Edge AI · Autonomous Systems · Industrial Analytics</p>
        </footer>
      </main>
    </>
  );
}
