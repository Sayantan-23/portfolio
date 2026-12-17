import { profile } from "@/lib/profile";
import { ContactForm } from "./contact-form";

// Always on the night background, in both themes.
export function SiteFooter() {
  return (
    <footer className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <p className="label mono" aria-hidden="true">
          <span className="glyph sh qtl" />
          Contact
        </p>
        <h2 className="closing" id="contact-title">
          <span className="cl">Bring the idea,</span>
          <span className="cl in">
            I’ll fit the{" "}
            <span className="pieces" aria-hidden="true">
              <span className="pc sh qbr" />
              <span className="pc sh ring" />
              <span className="pc sh qtl" />
            </span>
          </span>
          <span className="cl in2">
            <em>pieces</em> together<span className="sq" aria-hidden="true" />
          </span>
        </h2>
        <div className="reach">
          <div className="direct">
            <div>
              <p className="mono dim">Write directly</p>
              <a className="mail" href={`mailto:${profile.email}`}>
                {profile.email} <span aria-hidden="true">↗</span>
              </a>
            </div>
            <ul className="elsewhere">
              <li>
                <a href={profile.github}>
                  <span className="sh qtr" aria-hidden="true" />
                  GitHub<span className="arr" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a href={profile.linkedin}>
                  <span className="sh disc" aria-hidden="true" />
                  LinkedIn<span className="arr" aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
          <ContactForm email={profile.email} />
        </div>
        <div className="foot mono">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
