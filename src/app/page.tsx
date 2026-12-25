import type { CSSProperties } from "react";
import { ArrowUpRight, ExternalLink, FileDown, Mail, MapPin, MessageCircle } from "lucide-react";
import { Github, Instagram, Linkedin } from "@/components/BrandIcons";
import { ButtonLink } from "@/components/ButtonLink";
import { ConstellationScene } from "@/components/ConstellationScene";
import { ContactForm } from "@/components/ContactForm";
import { FocusSchematic } from "@/components/FocusSchematic";
import { Nav } from "@/components/Nav";
import { PointerGlow } from "@/components/PointerGlow";
import { Portrait } from "@/components/Portrait";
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

const skillTags = profile.tagline.split(" · ");
const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const order = (i: number) => ({ "--i": i }) as CSSProperties;

function Hero() {
  return (
    <section id="top" className="pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="grid gap-14 md:grid-cols-[minmax(0,1fr)_260px] md:items-center md:gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
        <div className="hero-in">
          <div className="flex flex-wrap gap-2">
            <span className="stat-pill">
              <span className="status-pulse size-1.5 rounded-full bg-signal-green" />
              Available
            </span>
            <span className="stat-pill">{profile.location}</span>
            <span className="stat-pill text-signal-amber">{profile.statusKeywords}</span>
            <span className="stat-pill text-signal-cyan">Embedded · Edge AI · UAV</span>
          </div>

          <p style={order(1)} className="mt-9 font-mono text-sm text-signal-cyan">
            Embedded Software Engineer
          </p>
          <h1
            style={order(2)}
            className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[clamp(2.9rem,7.5vw,5.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-white"
          >
            <span>{profile.name}</span>
            <span
              lang="zh-Hant"
              className="font-han text-[0.5em] font-medium tracking-normal text-signal-amber"
            >
              {profile.chineseName}
            </span>
          </h1>
          <p
            style={order(3)}
            className="mt-5 text-lg font-medium text-balance text-slate-200 md:text-xl"
          >
            {profile.title}
          </p>
          <p
            style={order(4)}
            className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-slate-400"
          >
            {profile.about}
          </p>

          <div style={order(5)} className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={profile.linkedin} icon={Linkedin} variant="primary" external>
              LinkedIn
            </ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`} icon={Mail}>
              Email
            </ButtonLink>
            <ButtonLink href={profile.github} icon={Github} external>
              GitHub
            </ButtonLink>
          </div>

          <ul style={order(6)} className="mt-8 flex flex-wrap gap-2">
            {skillTags.map((tag) => (
              <li key={tag} className="chip">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-in px-3">
          <div style={order(3)}>
            <Portrait />
          </div>
        </div>
      </div>

      <div className="panel reveal mt-20 grid divide-y divide-industrial-600/70 md:grid-cols-[1.3fr_1fr_1fr] md:divide-x md:divide-y-0">
        <div className="p-6">
          <p className="info-label text-signal-green">Current Role</p>
          <p className="mt-3 text-lg font-semibold text-white">{profile.currentRole.title}</p>
          <a href={profile.currentRole.labUrl} {...external} className="text-link text-sm">
            {profile.currentRole.lab}
            <ExternalLink size={12} aria-hidden />
          </a>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">{profile.currentRole.org}</p>
          <p className="mt-2 font-mono text-xs text-slate-400">
            Dir. {profile.currentRole.director}
          </p>
        </div>
        <div className="p-6">
          <p className="info-label">Graduate Program</p>
          <p className="mt-3 leading-relaxed text-slate-200">{profile.education.current}</p>
        </div>
        <div className="p-6">
          <p className="info-label">Undergraduate</p>
          <p className="mt-3 leading-relaxed text-slate-200">{profile.education.degree}</p>
        </div>
      </div>
    </section>
  );
}

function FocusAreas() {
  return (
    <section id="systems" className="pb-24 md:pb-32">
      <SectionHeader
        label="Core Domains"
        title="Technical Focus Areas"
        subtitle="Production embedded systems — field-deployable autonomy, edge compute, and industrial analytics."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {focusAreas.map((area) => (
          <article
            key={area.id}
            className="panel reveal grid items-center gap-6 p-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
          >
            <FocusSchematic name={area.icon} />
            <div>
              <h3 className="text-xl font-semibold text-balance text-white">{area.label}</h3>
              <p className="mt-3 font-mono text-xs leading-relaxed text-signal-amber">
                {area.detail}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="pb-24 md:pb-32">
      <SectionHeader
        label="Career"
        title="Professional Experience"
        subtitle="Embedded systems, UAV research, energy engineering, and technical leadership across Taiwan and India."
      />
      <div className="rail relative">
        <div
          className="absolute inset-y-2 left-[5px] w-0.5 bg-industrial-600 md:left-[205px]"
          aria-hidden
        >
          <div className="rail-fill size-full bg-linear-to-b from-signal-cyan to-signal-amber" />
        </div>
        <ol>
          {experience.map((job, i) => (
            <li
              key={`${job.role}-${job.org}-${job.period}`}
              className="relative pb-12 pl-9 last:pb-0 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-x-16 md:pl-0"
            >
              <span
                aria-hidden
                className={`absolute top-1.5 left-0 size-3 rotate-45 border-2 md:left-[200px] ${
                  i === 0
                    ? "border-signal-green bg-signal-green"
                    : "border-signal-cyan bg-industrial-950"
                }`}
              />
              <div className="reveal mb-3 md:mb-0 md:text-right">
                <p
                  className={`font-mono text-sm ${i === 0 ? "text-signal-green" : "text-slate-200"}`}
                >
                  {job.period}
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs text-slate-400 md:justify-end">
                  <MapPin size={12} className="shrink-0" aria-hidden />
                  {job.location}
                </p>
              </div>
              <div className="reveal">
                <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                <p className="mt-1 text-signal-cyan">{job.org}</p>
                <p className="mt-2 font-mono text-xs text-signal-amber">{job.type}</p>
                <ul className="mt-4 max-w-2xl space-y-2">
                  {job.highlights.map((h) => (
                    <li key={h} className="leading-relaxed text-pretty text-slate-300">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="pb-24 md:pb-32">
      <SectionHeader
        label="Portfolio"
        title="Engineering Projects"
        subtitle="Systems engineered for real-world constraints — latency, fault tolerance, and deployable outcomes."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p, i) => {
          const featured = i === 0;
          return (
            <article
              key={p.name}
              className={`panel reveal flex flex-col p-6 ${
                featured ? "border-signal-amber/30 md:col-span-2 md:p-10" : ""
              }`}
            >
              <p className="font-mono text-xs text-slate-400">{p.period}</p>
              <h3
                className={`mt-3 font-semibold text-balance text-white ${
                  featured ? "max-w-3xl text-2xl tracking-tight md:text-4xl" : "text-xl leading-snug"
                }`}
              >
                {p.name}
              </h3>
              <p
                className={`mt-4 flex-1 leading-relaxed text-pretty text-slate-400 ${
                  featured ? "max-w-3xl md:text-lg" : "text-[15px]"
                }`}
              >
                {p.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
              {(p.link || p.github) && (
                <div className="mt-5 flex flex-wrap gap-5">
                  {p.link && (
                    <a href={p.link} {...external} className="text-link text-sm">
                      Live demo <ExternalLink size={13} aria-hidden />
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} {...external} className="text-link text-sm text-slate-300">
                      GitHub <Github size={13} />
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="stack" className="pb-24 md:pb-32">
      <SectionHeader
        label="Toolchain"
        title="Skills & Technologies"
        subtitle="Full-stack embedded toolchain — from firmware and simulation to ML pipelines and analytics."
      />
      <dl className="panel divide-y divide-industrial-600/60 px-6">
        {Object.entries(techStack).map(([category, items]) => (
          <div
            key={category}
            className="reveal grid gap-3 py-5 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8"
          >
            <dt className="pt-1 font-mono text-sm text-signal-amber">{category}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Repositories() {
  return (
    <section id="github" className="pb-24 md:pb-32">
      <SectionHeader
        label="Open Source"
        title="Engineering Repositories"
        subtitle={`GitHub @${profile.github.split("/").pop()} — selected work.`}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {githubRepos.map((repo) => (
          <a
            key={repo.name}
            href={`${profile.github}/${repo.name}`}
            {...external}
            className="panel reveal group flex items-start justify-between gap-4 p-5"
          >
            <span className="min-w-0">
              <span className="block font-mono text-sm break-words text-signal-cyan transition-colors group-hover:text-white">
                {repo.name}
              </span>
              <span className="mt-1.5 block text-sm leading-relaxed text-slate-400">
                {repo.desc}
              </span>
            </span>
            <ArrowUpRight
              size={18}
              aria-hidden
              className="shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-amber"
            />
          </a>
        ))}
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section id="credentials" className="pb-24 md:pb-32">
      <SectionHeader
        label="Recognition"
        title="Credentials & Achievements"
        subtitle="Certifications, publications, awards, and language proficiency."
      />

      <h3 className="mb-4 text-lg font-semibold text-white">Publications</h3>
      {publications.map((pub) => (
        <a
          key={pub.title}
          href={pub.link}
          {...external}
          className="panel reveal group block p-6 md:p-8"
        >
          <span className="block max-w-3xl text-xl leading-snug font-medium text-balance text-white md:text-2xl">
            {pub.title}
          </span>
          <span className="mt-3 block text-slate-400">{pub.note}</span>
          <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-sm text-signal-cyan group-hover:text-white">
            {pub.venue} <ExternalLink size={13} aria-hidden />
          </span>
        </a>
      ))}

      <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-12">
        <div>
          <h3 className="mb-2 text-lg font-semibold text-white">Certifications</h3>
          <ul className="divide-y divide-industrial-600/60">
            {certifications.map((c) => {
              const details = (
                <span className="min-w-0">
                  <span className="block font-medium text-slate-200 transition-colors group-hover:text-signal-cyan">
                    {c.name}
                  </span>
                  <span className="mt-1 block font-mono text-xs text-slate-400">
                    {c.issuer} · {c.year}
                  </span>
                </span>
              );
              return (
                <li key={c.name}>
                  {c.link ? (
                    <a
                      href={c.link}
                      {...external}
                      aria-label={`View ${c.name} certificate`}
                      className="group flex items-start justify-between gap-5 py-4"
                    >
                      {details}
                      <span className="mt-1 inline-flex shrink-0 items-center gap-1 font-mono text-xs text-signal-cyan">
                        View <ExternalLink size={12} aria-hidden />
                      </span>
                    </a>
                  ) : (
                    <div className="py-4">{details}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h3 className="mb-2 text-lg font-semibold text-white">Achievements & Awards</h3>
          <ul className="divide-y divide-industrial-600/60">
            {awards.map((a) => (
              <li
                key={`${a.event}-${a.year}`}
                className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 py-4"
              >
                <span className="pt-0.5 font-mono text-sm text-signal-amber">{a.year}</span>
                <span>
                  <span className="block font-medium text-slate-200">{a.event}</span>
                  <span className="mt-1 block text-sm text-slate-400">{a.title}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className="mt-14 mb-4 text-lg font-semibold text-white">Languages</h3>
      <ul className="grid gap-3 sm:grid-cols-3">
        {languages.map((l) => (
          <li key={l.lang} className="panel p-5">
            <span className="block font-medium text-white">{l.lang}</span>
            <span className="mt-1 block text-sm text-slate-400">{l.level}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="pb-24 md:pb-32">
      <div className="panel grid lg:grid-cols-2">
        <div className="flex flex-col items-start border-b border-industrial-600/70 p-6 md:p-10 lg:border-r lg:border-b-0">
          <span className="section-label">collaborate</span>
          <h2 className="mt-6 text-4xl font-bold tracking-tight text-balance text-white md:text-5xl">
            {profile.contactHeadline}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-pretty text-slate-400">
            {profile.contactSubline}
          </p>
          <div className="mt-auto flex flex-wrap gap-3 pt-9">
            <ButtonLink href={profile.resume} icon={FileDown} variant="accent" external>
              Resume
            </ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`} icon={Mail}>
              Email Me
            </ButtonLink>
            <ButtonLink
              href={`https://wa.me/${profile.whatsapp.replace("+", "")}`}
              icon={MessageCircle}
              variant="whatsapp"
              external
            >
              WhatsApp
            </ButtonLink>
            <ButtonLink href={profile.linkedin} icon={Linkedin} external>
              LinkedIn
            </ButtonLink>
            <ButtonLink href={profile.github} icon={Github} external>
              GitHub
            </ButtonLink>
            <ButtonLink href={profile.instagram} icon={Instagram} external>
              Instagram
            </ButtonLink>
          </div>
        </div>

        <div id="message" className="p-6 md:p-10">
          <span className="section-label">Message</span>
          <h2 className="mt-6 text-2xl font-bold tracking-tight text-white md:text-3xl">
            Send a Message
          </h2>
          <p className="mt-3 leading-relaxed text-pretty text-slate-400">
            Recruiters and collaborators — share project details, role opportunities, or partnership
            ideas.
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <div className="backdrop pointer-events-none fixed inset-0" aria-hidden />
      <ConstellationScene />
      <PointerGlow />
      <Nav />

      <main className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <Hero />
        <FocusAreas />
        <Experience />
        <Projects />
        <Skills />
        <Repositories />
        <Credentials />
        <Contact />
      </main>

      <footer className="relative mx-auto max-w-6xl px-5 pb-10 sm:px-6">
        <div className="flex flex-col gap-2 border-t border-industrial-600/60 pt-8 font-mono text-xs text-slate-400 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.chineseName}
          </p>
          <p>Embedded Systems · Edge AI · Autonomous Robotics</p>
        </div>
      </footer>
    </>
  );
}
