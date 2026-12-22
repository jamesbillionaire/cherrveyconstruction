import { Credentials, InnerHero, Photo, ProjectCta, TextLink } from "@/components/construction/shared";
import { site, values, mission, vision } from "@/lib/company";
import { photos, workSteps } from "@/lib/construction";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About CHERRVEY",
  description:
    "Meet the general contractor based in El Salvador City, Misamis Oriental. Learn how CHERRVEY plans, supervises and turns over construction projects.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main" className="cs-site">
      <InnerHero
        title="About Cherrvey"
        label="About Us"
        description="A general contractor based in Misamis Oriental, serving public and private clients across Mindanao."
        photo={photos.plans}
      />
      <Credentials />
      <section className="cs-section cs-wrap cs-story">
        <Photo photo={photos.crew} />
        <div>
          <p className="cs-eyebrow">Our company</p>
          <h2>Rooted in Mindanao</h2>
          <p>
            {site.founder} founded CHERRVEY Construction Services in {site.foundedYear}. From our office
            in El Salvador City, we manage building and civil works, renovations and technical
            installations.
          </p>
          <p>
            Our public sector work includes maintenance at the Port of Cagayan de Oro and upgrades to
            government offices in Cagayan de Oro and Pagadian.
          </p>
          <TextLink href="/projects">Explore our projects</TextLink>
        </div>
      </section>
      <section className="cs-process cs-night cs-section">
        <div className="cs-wrap">
          <p className="cs-eyebrow">How we work</p>
          <h2>From site review to turnover</h2>
          <ol>
            {workSteps.map((step, i) => (
              <li key={step.title}>
                <span>0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="cs-section cs-wrap cs-purpose">
        <div>
          {[mission, vision].map((item) => (
            <div key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
        <div>
          <p className="cs-eyebrow">Our values</p>
          <h2>PLOWING</h2>
          <div className="cs-values">
            {values.map((v) => (
              <details key={v.letter}>
                <summary>{v.title}</summary>
                <p>{v.body}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ProjectCta />
    </main>
  );
}
