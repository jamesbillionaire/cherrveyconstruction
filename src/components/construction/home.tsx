import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HomeHero } from "./home-hero";
import { Credentials, Photo, ProjectCta, ProjectTile, TextLink } from "./shared";
import { families, photos } from "@/lib/construction";
import { getFeaturedProjects } from "@/lib/projects";

export function ConstructionHome() {
  return (
    <main id="main" className="cs-site">
      <HomeHero />
      <Credentials />
      <section className="cs-section cs-wrap">
        <div className="cs-section-head">
          <div>
            <p className="cs-eyebrow">What we do</p>
            <h2>Construction services</h2>
          </div>
          <TextLink href="/services">All services</TextLink>
        </div>
        <div className="cs-grid">
          {families.map((item, i) => (
            <Link key={item.id} href={"/services#" + item.id} className="cs-family cs-night">
              <Photo photo={item.photo} />
              <span>0{i + 1}</span>
              <ArrowUpRight />
              <div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="cs-feature cs-night">
        <Photo photo={photos.plans} />
        <div className="cs-wrap">
          <div>
            <p className="cs-eyebrow">About Cherrvey</p>
            <h2>
              Local knowledge.
              <br />
              On-site supervision.
            </h2>
            <p>
              Based in El Salvador City, Misamis Oriental, we coordinate the trades, materials and
              inspections your project needs. You work with one team from the first site visit through
              turnover.
            </p>
            <TextLink href="/about">About our company</TextLink>
          </div>
        </div>
      </section>
      <section className="cs-section cs-wrap">
        <div className="cs-section-head">
          <div>
            <p className="cs-eyebrow">Public sector experience</p>
            <h2>Selected projects</h2>
          </div>
          <TextLink href="/projects">All projects</TextLink>
        </div>
        <div className="cs-grid">
          {getFeaturedProjects().map((project) => (
            <ProjectTile project={project} key={project.slug} />
          ))}
        </div>
      </section>
      <ProjectCta />
    </main>
  );
}
