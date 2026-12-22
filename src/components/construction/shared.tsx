import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  MapPin,
  ShieldCheck,
  CalendarDays,
  Landmark,
} from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/lib/company";
import { projectPhotos, projectTitles, type SitePhoto } from "@/lib/construction";
import { projectPath, type Project } from "@/lib/projects";

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="cs-link">
      {children}
      <ArrowRight />
    </Link>
  );
}

export function Photo({
  photo,
  className = "",
  priority = false,
  project = false,
}: {
  photo: SitePhoto;
  className?: string;
  priority?: boolean;
  project?: boolean;
}) {
  return (
    <figure className={"cs-photo " + className}>
      <Image
        src={photo.src}
        alt={photo.alt + " (illustrative photo)"}
        fill
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
      {project && <figcaption>Illustrative photo</figcaption>}
    </figure>
  );
}

export function InnerHero({
  title,
  label,
  description,
  photo,
}: {
  title: string;
  label: string;
  description: string;
  photo: SitePhoto;
}) {
  return (
    <section className="cs-inner cs-night">
      <Photo photo={photo} className="cs-inner-image" priority />
      <div className="cs-wrap">
        <nav className="cs-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight />
          <span aria-current="page">{label}</span>
        </nav>
        <h1>
          {title}
          <span className="cs-stop">.</span>
        </h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

export function Credentials() {
  const facts = [
    { icon: ShieldCheck, heading: "PCAB License", value: "No. " + site.pcabNumber },
    { icon: CalendarDays, heading: "Established", value: site.foundedYear },
    { icon: MapPin, heading: "Head office", value: site.address.province },
    { icon: Landmark, heading: "Clients", value: "Public & private" },
  ];
  return (
    <div className="cs-facts">
      <dl className="cs-wrap">
        {facts.map(({ icon: Icon, heading, value }) => (
          <div key={heading}>
            <dt>
              <Icon aria-hidden="true" />
              {heading}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ProjectTile({ project }: { project: Project }) {
  return (
    <article className="cs-project">
      <Link href={projectPath(project.slug)}>
        <Photo photo={projectPhotos[project.slug]} project />
        <div className="cs-project-body">
          <p>{project.clientShort}</p>
          <h3>{projectTitles[project.slug]}</h3>
          <div>
            <MapPin aria-hidden="true" />
            {project.city}
            <span> / </span>
            {project.year}
            <ArrowUpRight aria-hidden="true" />
          </div>
        </div>
      </Link>
    </article>
  );
}

export function ProjectCta() {
  return (
    <section className="cs-cta cs-night">
      <div className="cs-wrap">
        <div>
          <h2>Let’s discuss your project.</h2>
          <p>Share your plans, site location and target schedule.</p>
        </div>
        <Link href="/contact" className="cs-btn">
          Contact our team <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
