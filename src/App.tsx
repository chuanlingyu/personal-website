import { useState } from 'react'
import { Header } from './components/Header'
import { Icon } from './components/Icon'
import { ProjectCard } from './components/ProjectCard'
import { interests, profile, projects } from './data/portfolio'

const filters = ['All work', 'Applied ML', 'Software'] as const
type Filter = typeof filters[number]

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className="section-label"><span>{number}</span>{children}</p>
}

export default function App() {
  const [filter, setFilter] = useState<Filter>('All work')
  const visibleProjects = projects.filter(project => filter === 'All work' || project.category === filter)

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header />
      <main id="main-content">
        <section id="home" className="fieldnotes-intro container" aria-labelledby="intro-title">
          <p className="fieldnotes-kicker">Software &amp; applied machine learning</p>
          <h1 id="intro-title">Chuanling Yu <span>Computer Science + Philosophy at UIUC</span></h1>
          <p className="fieldnotes-description">
            My foundation is in Python, data preparation, and model evaluation.
            I’m also pursuing a minor in Statistics.
          </p>
          <div className="fieldnotes-intro-footer">
            <p className="fieldnotes-availability">Seeking Summer 2027 software engineering and ML/AI internships and undergraduate research opportunities.</p>
            <div className="fieldnotes-actions">
              <a className="text-link" href="#work">Selected work <Icon name="arrow" /></a>
              <a className="text-link" href={profile.resume} download="Chuanling-Yu-Resume.pdf">Download résumé <Icon name="download" /></a>
            </div>
          </div>
        </section>

        <section id="work" className="container fieldnotes-work" aria-labelledby="work-title">
          <div className="fieldnotes-work-heading">
            <h2 id="work-title">Selected work</h2>
            <p>Team projects, my contributions, and what comes next.</p>
          </div>
          <div className="project-toolbar">
            <div className="filters" role="group" aria-label="Filter projects">
              {filters.map(item => (
                <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
                  {item}<span>{item === 'All work' ? projects.length : projects.filter(project => project.category === item).length}</span>
                </button>
              ))}
            </div>
            <p className="result-count" role="status" aria-live="polite">{visibleProjects.length} projects</p>
          </div>
          <div className="work-layout">
            <nav className="project-contents" aria-label="Project contents">
              <p className="contents-label">In this selection</p>
              <ol>{visibleProjects.map(project => (
                <li key={project.id}><a href={`#${project.id}`}><span className="contents-number" aria-hidden="true">{project.number}</span><span>{project.title}</span></a></li>
              ))}</ol>
            </nav>
            <div className="project-grid">{visibleProjects.map(project => <ProjectCard key={project.id} project={project} />)}</div>
          </div>
        </section>

        <section id="about" className="container support-section" aria-labelledby="about-title">
          <div className="section-margin"><SectionLabel number="02">Background</SectionLabel><h2 id="about-title">About</h2></div>
          <div className="about-copy">
            <p>I’m a UIUC undergraduate studying Computer Science + Philosophy, with a minor in Statistics, graduating in May 2028.</p>
            <p>My strongest project experience is in Python, data preparation, and model evaluation. Through team projects, I’m developing my skills in C++, APIs, frontend and backend development, and computer vision.</p>
            <div className="skills-row">
              <div><h3>Foundation</h3><p>Python · pandas · scikit-learn<br />Data preparation · Model evaluation</p></div>
              <div><h3>Currently developing</h3><p>C++ · React · TypeScript · FastAPI<br />Computer vision · ONNX Runtime</p></div>
            </div>
          </div>
        </section>

        <section id="interests" className="container support-section" aria-labelledby="interests-title">
          <div className="section-margin"><SectionLabel number="03">Looking ahead</SectionLabel><h2 id="interests-title">Research interests</h2></div>
          <div className="interests-copy">
            <p className="section-introduction">I’m seeking undergraduate research opportunities to learn the process, from reading papers and framing questions to experiments and evaluation.</p>
            <div className="interest-list">{interests.map(interest => (
              <article className="interest-item" key={interest.number}>
                <h3>{interest.title}</h3><p>{interest.text}</p>
              </article>
            ))}</div>
          </div>
        </section>

        <section id="contact" className="container support-section contact-section" aria-labelledby="contact-title">
          <div className="section-margin"><SectionLabel number="04">Get in touch</SectionLabel><h2 id="contact-title">Contact</h2></div>
          <div className="contact-copy">
            <p>For internship and undergraduate research opportunities, email me or download my résumé.</p>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<Icon name="arrow" /></a>
            <div className="contact-links">
              <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="github" />GitHub<span className="sr-only"> (opens in a new tab)</span></a>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" />LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
              <a className="text-link" href={profile.resume} download="Chuanling-Yu-Resume.pdf"><Icon name="download" />Download résumé</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="container site-footer">
        <a className="footer-signature" href="#home">Chuanling Yu</a>
        <p>UIUC · Class of 2028</p>
        <a className="back-to-top" href="#home">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </>
  )
}
