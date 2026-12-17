import { profile } from "@/lib/profile";
import { SectionHeading, SectionLabel } from "@/components/site/section-heading";

const areaShapes = ["qbr", "arch", "qtl", "qbl"];

// On the night band; hovering a row floods it blue as a quarter-circle from its shape.
export function Toolkit() {
  return (
    <section className="band night section" id="toolkit" aria-labelledby="tk-title">
      <div className="wrap">
        <SectionLabel shape="qbl">Toolkit</SectionLabel>
        <div className="head">
          <SectionHeading id="tk-title" lead="From screen" before="to " word="ship" />
          <p className="reveal">{profile.toolkit.intro}</p>
        </div>
        <ol className="kit">
          {profile.toolkit.areas.map((area, i) => (
            <li className="kit-row" key={area.name}>
              <span className={`kit-sh sh ${areaShapes[i]}`} aria-hidden="true" />
              <div>
                <p className="kit-n mono">{String(i + 1).padStart(2, "0")}</p>
                <h3>{area.name}</h3>
                <p className="kit-sub">{area.line}</p>
              </div>
              <ul className="tools">
                {area.tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
