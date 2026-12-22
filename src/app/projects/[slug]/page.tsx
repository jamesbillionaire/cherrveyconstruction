import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { notFound } from "next/navigation";
import { Photo, ProjectCta, ProjectTile, TextLink } from "@/components/construction/shared";
import { projectPhotos, projectTitles } from "@/lib/construction";
import { getProject, getRelatedProjects, PROJECT_SLUGS } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project)
    return pageMetadata({
      title: "Project",
      description: "CHERRVEY project portfolio.",
      path: "/projects",
    });
  return pageMetadata({
    title: project.seoTitle,
    description: project.seoDescription,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const related = getRelatedProjects(project.slug, 2);
  return (
    <main id="main" className="cs-site">
      <section className="cs-job cs-night">
        <div className="cs-wrap">
          <div>
            <Link className="cs-back" href="/projects">
              <ArrowLeft /> All projects
            </Link>
            <p className="cs-eyebrow">{project.clientShort}</p>
            <h1>{projectTitles[project.slug]}</h1>
            <p>{project.summary}</p>
          </div>
          <Photo photo={projectPhotos[project.slug]} project priority />
        </div>
      </section>
      <section className="cs-section cs-wrap cs-scope">
        <div>
          <h2>Scope of work</h2>
          <ul>
            {project.scope.map((item) => (
              <li key={item}>
                <Check aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          {project.delivery.length > 0 && (
            <>
              <h3>Testing and turnover</h3>
              <ul>
                {project.delivery.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </>
          )}
          <TextLink href={project.serviceHref}>Related services</TextLink>
        </div>
        <aside>
          <h2>Project details</h2>
          <dl>
            <div>
              <dt>Client</dt>
              <dd>{project.client}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{project.location}</dd>
            </div>
            <div>
              <dt>Contract year</dt>
              <dd>{project.year}</dd>
            </div>
            {project.reference && (
              <div>
                <dt>Reference</dt>
                <dd>{project.reference}</dd>
              </div>
            )}
          </dl>
        </aside>
      </section>
      <section className="cs-section cs-paper">
        <div className="cs-wrap">
          <div className="cs-section-head">
            <h2>More projects</h2>
            <TextLink href="/projects">All projects</TextLink>
          </div>
          <div className="cs-grid cs-pair">
            {related.map((p) => (
              <ProjectTile project={p} key={p.slug} />
            ))}
          </div>
        </div>
      </section>
      <ProjectCta />
    </main>
  );
}
