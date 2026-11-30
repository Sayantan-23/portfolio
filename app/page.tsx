import Link from "next/link";
import {
  Header,
  Footer,
  Mounts,
  Arrow,
  SectionLabel,
} from "@/components/shell";
import { Skills } from "@/components/skills";
import { Approach } from "@/components/approach";
import { profile } from "@/lib/profile";
export default function Home() {
  return (
    <div className="site-wrap">
      <Header />
      <main id="main">
        <section
          className="bench-frame home-bench"
          aria-label="An introduction to Sayantan"
        >
          <Mounts />
          <div className="bench-topline">
            <span>SG / AN INTRODUCTION</span>
            <span>SIGNAL BENCH — VOL. 01</span>
          </div>
          <div className="bench-grid">
            <div className="hero-person">
              <span className="eyebrow">SOFTWARE ENGINEER</span>
              <h1>
                <span className="name-line">
                  <span>Sayantan</span>
                </span>
                <span className="name-line">
                  <span>
                    Ghosh<span className="name-period">.</span>
                  </span>
                </span>
              </h1>
              <p className="hero-description">
                I build interfaces and the systems behind them, with a curiosity
                for how the pieces fit and a care for how they feel to use.
              </p>
              <div className="personal-signature">
                <span /> A practice in building
                <br />& understanding.
              </div>
              <div className="hero-actions">
                <span className="mono micro">TAKE A CLOSER LOOK</span>
                <Link className="button primary" href="/work">
                  View my work <Arrow />
                </Link>
                <a className="text-link" href="#about">
                  A little about me <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <div className="bench-practice">
              <div className="display-label">
                <span>THE ENGINEER / THE APPROACH</span>
                <span>HELLO, WORLD.</span>
              </div>
              <Approach />
              <div className="under-display">
                <span>THE DETAILS ARE PART OF THE PRODUCT.</span>
                <span>FROM THE SCREEN TO THE SYSTEM.</span>
              </div>
              <div className="bench-lower">
                <Link className="work-invitation" href="/work">
                  <div className="mono micro">
                    <span>THE NEXT CHAPTER</span>
                    <span>01</span>
                  </div>
                  <strong>
                    Selected work <Arrow />
                  </strong>
                  <p>Projects, decisions, and things learned.</p>
                </Link>
                <div className="practice-note">
                  <span className="mono micro">A WORKING PHILOSOPHY</span>
                  <h3>
                    Good software starts
                    <br />
                    with good questions.
                  </h3>
                  <p>
                    Understand the problem. Connect the pieces.
                    <br />
                    Keep refining the details.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bench-bottomline">
            <span>PERSON / PRACTICE / EXPLORATION</span>
            <span>
              BUILT WITH INTENTION <span aria-hidden="true">＋</span>
            </span>
          </div>
        </section>
        <div className="below-bench">
          <span>THERE’S A LITTLE MORE TO THE STORY.</span>
          <a href="#about">
            SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
          </a>
        </div>
        <section className="about-section" id="about">
          <SectionLabel number="01">THE PERSON BEHIND THE WORK</SectionLabel>
          <div className="about-grid">
            <h2>
              Curious about
              <br />
              how it <em>all connects.</em>
            </h2>
            <div className="about-copy">
              <p>
                I’m Sayantan, a software engineer based in {profile.location}.
                I lead a team at Weloin and build web and mobile applications,
                from user experience and interfaces to the APIs behind them.
              </p>
              <p>
                I enjoy thinking through what people need at each step and
                turning that into clear, useful experiences. Alongside hands-on
                development, I distribute work across the team, manage deadlines,
                and help teammates move features through to release. My personal
                projects give me room to explore problems of my own and keep
                learning.
              </p>
              <div className="about-details">
                <div className="about-location">
                  <span className="mono micro">BASED IN</span>
                  <span>{profile.location}</span>
                </div>
                <div className="about-socials">
                  <a
                    className="text-link"
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub <Arrow />
                  </a>
                  <a
                    className="text-link"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn <Arrow />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Skills />
        <section
          className="experience-section"
          id="experience"
          aria-labelledby="experience-title"
        >
          <SectionLabel number="03">EXPERIENCE / THE PRACTICE</SectionLabel>
          <div className="experience-intro">
            <h2 id="experience-title">
              Built in practice.
              <br />
              <em>Refined along the way.</em>
            </h2>
            <p>
              From writing the first interface to supporting a release —
              experience across the life of an application.
            </p>
          </div>
          <article className="experience-record">
            <div className="experience-period">
              <span className="mono micro">01 / PROFESSIONAL EXPERIENCE</span>
              <p>
                <time dateTime={profile.experience.start}>
                  {profile.experience.startLabel}
                </time>
                <span aria-hidden="true"> — </span>
                {profile.experience.endLabel}
              </p>
            </div>
            <div className="experience-content">
              <h3>{profile.experience.role}</h3>
              <p className="experience-employer">
                {profile.experience.employer}
              </p>
              <p className="experience-summary">{profile.experience.summary}</p>
              <dl className="experience-responsibilities">
                {profile.experience.responsibilities.map(
                  ([label, detail], index) => (
                    <div key={label}>
                      <dt>
                        <span className="mono micro">0{index + 1}</span>
                        {label}
                      </dt>
                      <dd>{detail}</dd>
                    </div>
                  ),
                )}
              </dl>
            </div>
          </article>
          <div
            className="education-strip"
            role="group"
            aria-labelledby="education-title"
          >
            <h3 id="education-title">
              <span className="mono micro">THE FOUNDATION</span>Education
            </h3>
            {profile.education.map((education) => (
              <div key={education.degree}>
                <span className="education-years mono micro">
                  {education.years}
                </span>
                <h4>{education.degree}</h4>
                <p>
                  {education.institution}
                  <span>{education.result}</span>
                </p>
              </div>
            ))}
          </div>
        </section>
        <section className="contact-section" id="contact">
          <SectionLabel number="04">KEEP THE CONVERSATION GOING</SectionLabel>
          <div>
            <h2>
              Have something
              <br />
              <em>in mind?</em>
            </h2>
            <a href={`mailto:${profile.email}`} className="contact-link">
              Let’s talk <Arrow />
            </a>
          </div>
          <p>
            Questions, ideas, or a simple hello.
            <br />
            {profile.email}
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
