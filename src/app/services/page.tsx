import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { InnerHero, Photo, ProjectCta } from "@/components/construction/shared";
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
          {services.map((s, i) => (
            <section id={s.id} key={s.id} className="cs-service">
              <Photo photo={s.photo} priority={i === 0} />
              <div>
                <span className="cs-num">0{i + 1}</span>
                <h2>{s.title}</h2>
                <p>
                  {s.summary} {s.detail}
                </p>
                <Link className="cs-link" href={"/contact?service=" + s.id + "#inquiry"}>
                  Request a quote <ArrowUpRight />
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>
      <ProjectCta />
    </main>
  );
}
