import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { InnerHero, ProjectCta } from "@/components/construction/shared";
import { services, photos } from "@/lib/construction";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Construction Services",
  description:
    "Explore building and civil works, renovations, office fit-outs, structured cabling, data rooms and CCTV installation across Mindanao.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main" className="cs-site">
      <InnerHero
        title="Our services"
        label="Services"
        description="General construction, renovations and building systems, coordinated by one contractor."
        photo={photos.concrete}
      />
      <div className="cs-wrap cs-services">
        <nav aria-label="Jump to a service">
          <p className="cs-eyebrow">On this page</p>
          {services.map((s, i) => (
            <a href={"#" + s.id} key={s.id}>
              <span>0{i + 1}</span>
              {s.nav}
              <ArrowDown />
            </a>
          ))}
        </nav>
        <div>
          {services.map(({ id, title, detail, icon: Icon }) => (
            <section id={id} key={id} className="cs-service">
              <span className="cs-service-symbol" aria-hidden="true">
                <Icon />
              </span>
              <h2>{title}</h2>
              <p>{detail}</p>
              <Link className="cs-link" href={"/contact?service=" + id + "#inquiry"}>
                Request a quote <ArrowUpRight aria-hidden="true" />
              </Link>
            </section>
          ))}
        </div>
      </div>
      <ProjectCta />
    </main>
  );
}
