import { profile } from "@/lib/profile";
import { SectionHeading, SectionLabel } from "@/components/site/section-heading";

// On the tone band; the outlined abbreviations fill with ink on scroll.
export function Education() {
  return (
    <section className="band tone section" aria-labelledby="edu-title">
      <div className="wrap">
        <SectionLabel shape="qtr">Education</SectionLabel>
        <div className="edu">
          <div className="head">
            <SectionHeading id="edu-title" lead="Where I" word="studied" />
          </div>
          <ol className="rows">
            {profile.education.map((item) => (
              <li className="row" key={item.short}>
                <span className="num" aria-hidden="true">{item.short}</span>
                <div>
                  <h3>{item.degree}</h3>
                  <p className="row-sub">{item.institution}</p>
                </div>
                <p className="row-side mono">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
