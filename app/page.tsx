import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { about, aiProcess, tools, experience, profile, projects, sections, socials, ticker } from "./content";
import { CopyEmail } from "./components/CopyEmail";
import { Cursor } from "./components/Cursor";
import { FeaturedProjects } from "./components/FeaturedProjects";
import { Header } from "./components/Header";
import { Icon } from "./components/Icons";
import { ProcessScroller } from "./components/ProcessScroller";
import { RotatingRole } from "./components/RotatingRole";
import { Toolkit } from "./components/Toolkit";
import { Portrait } from "./components/Visual";

const external = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noreferrer" } : {});

function ArrowButton({ href, children, small }: { href: string; children: ReactNode; small?: boolean }) {
  return (
    <a href={href} {...external(href)} className={`button arrow-button${small ? " small" : ""}`}>
      {children}<span className="arrow-circle"><Icon name="arrow" /></span>
    </a>
  );
}

function Avatar() {
  return (
    <div className="avatar">
      <i /><i /><i />
      <div><Portrait src={profile.avatar} alt={profile.name} sizes="180px" /></div>
    </div>
  );
}

function Socials() {
  return (
    <div className="socials">
      {socials.map((s) => <a key={s.icon} href={s.href} {...external(s.href)} aria-label={s.label}><Icon name={s.icon} stroke={1.2} /></a>)}
    </div>
  );
}

/** Endless row. The second copy exists only to make the loop seamless. */
function Marquee({ children, className = "", reverse, seconds = 30 }: { children: ReactNode; className?: string; reverse?: boolean; seconds?: number }) {
  return (
    <div className={`marquee ${className}`}>
      <div className="marquee-track" style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? "reverse" : "normal" }}>
        <div>{children}</div>
        <div aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}

function Ticker() {
  return (
    <Marquee className="ticker">
      {ticker.map((t) => <span key={t.rest} className="ticker-item"><span><b>{t.lead} /</b> {t.rest}</span><Icon name="star" /></span>)}
    </Marquee>
  );
}

function SectionTitle({ title, text }: { title: string; text: string }) {
  return (
    <div className="section-title">
      <svg className="petals" viewBox="0 0 600 600" fill="none" stroke="currentColor" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => <path key={i} d="M300 290Q150 180 220 0 400 100 300 290Z" transform={`rotate(${i * 60} 300 300)`} />)}
      </svg>
      <div className="reveal">
        <h2><Icon name="right" stroke={2.2} />{title}</h2>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main">
        <section id="top" className="hero">
          <svg className="hero-lines" viewBox="0 0 1440 870" preserveAspectRatio="none" fill="none" stroke="#fff" aria-hidden="true">
            {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-60 + i * 112} 900Q${330 + i * 88} ${430 - i * 6} ${560 + i * 66} -40`} strokeWidth={2 + i * 0.6} />)}
          </svg>
          <div className="profile">
            <Avatar />
            <div><strong>{profile.name}</strong><p>{profile.role}</p><Socials /></div>
          </div>
          <div className="hero-copy">
            <p className="status">{profile.status}</p>
            <h1>
              <span>Hiii, I&apos;m {profile.firstName}!</span>
              <span className="role-line">a <RotatingRole roles={profile.rotatingRoles} /></span>
              {profile.location && <span>From {profile.location}.</span>}
            </h1>
            <p className="tagline">{profile.tagline}</p>
            <ArrowButton href={profile.resumeUrl}>View My Resume</ArrowButton>
          </div>
        </section>
        <Ticker />

        <section id="projects">
          <SectionTitle {...sections.projects} />
          <FeaturedProjects projects={projects} />
        </section>

        <section id="experience">
          <SectionTitle {...sections.experience} />
          <ol className="stack">
            {experience.map((job, i) => (
              <li key={job.company} className="job" style={{ "--tilt": `${[-2, 0, 2][i % 3]}deg`, "--i": i } as CSSProperties}>
                <div className="job-text">
                  <header>
                    <h3>{job.company}</h3>
                    {job.current && <span className="job-now">Currently working</span>}
                  </header>
                  <p className="job-role">{job.role}</p>
                  <p className="job-headline">{job.headline}</p>
                  <ul className="job-points">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  {job.tools && <ul className="job-tools" aria-label="Tools used">{job.tools.map((t) => <li key={t}>{t}</li>)}</ul>}
                </div>
                {job.images?.length ? (
                  <div className="job-images">
                    {job.images.map((shot) => shot.image && <div key={shot.image}><Image src={shot.image} alt={shot.alt} fill sizes="(max-width: 809px) 50vw, 340px" /></div>)}
                  </div>
                ) : (
                  <div className="job-art" aria-hidden="true">
                    <b>{String(experience.length - i).padStart(2, "0")}</b>
                    <ul>{job.highlights.map((word) => <li key={word}>{word}</li>)}</ul>
                  </div>
                )}
              </li>
            ))}
          </ol>
          <Toolkit tools={tools} />
        </section>

        <section id="about">
          <SectionTitle {...sections.about} />
          <ProcessScroller {...aiProcess} />
          <div className="about">
            <div>
              <h3>{about.intro}</h3>
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <ArrowButton href={profile.resumeUrl}>View My Resume</ArrowButton>
            </div>
            <div className="portrait reveal"><Portrait src={profile.portrait} alt={profile.name} sizes="(max-width: 809px) 100vw, 45vw" /></div>
          </div>
        </section>
        <Ticker />
      </main>

      <footer>
        <div className="footer-row"><p className="status">Open to new opportunities</p><a href="#top" className="to-top">Back to top <span><Icon name="up" /></span></a></div>
        <div className="footer-row contact">
          <svg className="footer-lines" viewBox="0 0 692 219" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M0 110h690M316 0v219M690 0v55M690 110v109M120 0q196 0 196 55t196 55q178 0 178-55M0 125q40-15 130-15 186 0 186 55t196 54" />
          </svg>
          <div className="profile"><Avatar /><div><strong>Feel free to reach out!</strong><p>I’m just a message away.</p>
            <address className="contact-lines">
              <a href={`tel:+91${profile.phone}`}>+91 {profile.phone}</a>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </address><Socials /></div></div>
          <CopyEmail email={profile.email} />
        </div>
        <div className="footer-row"><span className="brand"><Image src="/logo.webp" alt={`${profile.name} logo`} width={60} height={60} /></span><small>{profile.name} Portfolio © {profile.copyrightYear}</small></div>
      </footer>
      <Cursor />
    </>
  );
}
