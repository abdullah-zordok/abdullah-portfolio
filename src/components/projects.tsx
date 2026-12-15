import { projects, type ProjectPlaceholder } from '@/data/portfolio';
import { Tactile } from './ui/tactile';
import { Icon } from './ui/icon';

const coverIcon = { workspace: 'arrow-up-right', mobile: 'layers', code: 'code' } as const;

function ProjectCover({ cover }: { cover: ProjectPlaceholder['cover'] }) {
  return <div className={`project-cover cover-${cover}`}>
    <div className="mock-window" aria-hidden="true">
      <div className="window-bar"><i /><i /><i /></div>
      <div className="mock-layout">
        <div className="mock-sidebar" />
        <div className="mock-content">
          <div className="mock-blue"><Icon name={coverIcon[cover]} /></div>
          <div className="mock-lines"><i /><i /><i /></div>
        </div>
      </div>
    </div>
    <span className="cover-label">Cover placeholder</span>
  </div>;
}

export function Projects() {
  return <section id="projects" className="section container">
    <div className="section-heading" data-reveal>
      <h2>Selected <span>work.</span></h2>
      <p>Project placeholders</p>
    </div>
    <div className="project-grid">
      {projects.map(project =>
        <Tactile key={project.id} kind="card" className={project.featured ? 'featured' : ''}>
          <article className="project-card" data-reveal>
            <ProjectCover cover={project.cover} />
            <div className="project-copy">
              <span className="muted">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags"><span>Technology placeholder</span></div>
              <button className="pending" disabled>Project link pending <Icon name="arrow-up-right" /></button>
            </div>
          </article>
        </Tactile>
      )}
    </div>
  </section>;
}
