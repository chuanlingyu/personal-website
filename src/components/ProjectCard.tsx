import type { Project } from '../data/portfolio'
import { Icon } from './Icon'

export function ProjectCard({ project }: { project: Project }) {
  const featured = project.id === 'city-skyline'
  const showDataset = project.id === 'grade-predictor'

  return (
    <article
      id={project.id}
      tabIndex={-1}
      className={`fieldnotes-chapter ${featured ? 'chapter-featured' : 'chapter-compact'}`}
      aria-labelledby={`${project.id}-title`}
    >
      <span className="chapter-number" aria-hidden="true">{project.number}</span>
      <div className="chapter-body">
        <div className="chapter-meta">
          <p>{project.organization} <span aria-hidden="true">/</span> {project.role}</p>
          <p>{project.period}{project.ongoing && <span className="chapter-status">In progress</span>}</p>
        </div>
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        <p className="chapter-summary">{project.summary}</p>
        <div className="chapter-contribution">
          <h4>My contribution</h4>
          <p>{project.contribution}</p>
        </div>
        {showDataset && (
          <div className="chapter-result">
            <p className="chapter-result-label">Dataset size</p>
            <p className="chapter-metric">≈76,000</p>
            <p className="chapter-dataset">Historical UIUC course records in the overall dataset.</p>
          </div>
        )}
        {project.scope && <p className="project-scope"><span>{project.ongoing ? 'Current scope' : 'Scope'}</span>{project.scope}</p>}
        <div className="chapter-links">
          <ul className="chapter-technologies" aria-label={`${project.title} technologies and focus`}>
            {project.technologies.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
          {project.codeUrl && (
            <a className="text-link" href={project.codeUrl} target="_blank" rel="noopener noreferrer">
              View code for {project.title} <Icon name="github" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
        <details className="project-details">
          <summary aria-label={`${project.title}: project notes`}>
            {showDataset ? 'Methods & project notes' : 'Project notes'} <Icon name="plus" />
          </summary>
          <div className="details-content">
            {project.details.map(detail => <div key={detail.label}><h4>{detail.label}</h4><p>{detail.text}</p></div>)}
          </div>
        </details>
      </div>
    </article>
  )
}
