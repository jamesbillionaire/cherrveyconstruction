import { InnerHero, ProjectCta, ProjectTile } from "@/components/construction/shared";
import { photos } from "@/lib/construction";
import { projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Government Projects",
  description:
    "Review CHERRVEY’s scope of work for the Civil Service Commission, Philippine Ports Authority, DTI and EMB in Mindanao.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main id="main" className="cs-site">
      <InnerHero
        label="Projects"
        title="Our projects"
        description="Government office upgrades and port facility maintenance in Cagayan de Oro and Pagadian."
        photo={photos.cranes}
      />
      <section className="cs-section cs-wrap">
        <div className="cs-section-head">
          <div>
            <p className="cs-eyebrow">Project portfolio</p>
            <h2>Public sector work</h2>
          </div>
          <p className="cs-note">
            Photos illustrate the type of work. Each project lists the client, location and scope.
          </p>
        </div>
        <div className="cs-grid cs-portfolio">
          {projects.map((project) => (
            <ProjectTile key={project.slug} project={project} />
          ))}
        </div>
      </section>
      <ProjectCta />
    </main>
  );
}
