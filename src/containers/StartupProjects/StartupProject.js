import React, {useContext} from "react";
import "./StartupProjects.scss";
import {bigProjects, featuredWork} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function StartupProject() {
  const {isDark} = useContext(StyleContext);
  if (!bigProjects.display) return null;
  const archive = bigProjects.projects.filter(p => (p.footerLink || []).some(l => l.url));
  return (
    <section className="main selected-work" id="projects" aria-labelledby="work-title">
      <h2 className="experience-heading" id="work-title">Selected engineering work</h2>
      <p className={isDark ? "dark-mode project-subtitle" : "subTitle project-subtitle"}>
        Three examples of product delivery, system design and integration ownership.
      </p>
      <div className="case-grid">
        {featuredWork.map(project => (
          <article className={"case-card" + (isDark ? " dark-mode" : "")} key={project.id}>
            <p className="case-company">{project.company}</p>
            <h3>{project.title}</h3>
            <p className="case-result">{project.result}</p>
            <p className="case-stack">{project.stack}</p>
            <p>{project.problem}</p>
            <details className="case-detail">
              <summary>Explore the work <span className="sr-only">at {project.company}</span></summary>
              <h4>My contribution</h4><p>{project.contribution}</p>
              <h4>Engineering approach</h4><p>{project.engineering}</p>
              <h4>Outcome</h4><p>{project.outcome}</p>
            </details>
          </article>
        ))}
      </div>
      <details className="work-archive">
        <summary>More projects and artifacts</summary>
        <ul className="archive-list">
          {archive.map(project => (
            <li key={project.projectName}>
              <h3>{project.projectName}</h3>
              <div>{project.footerLink.filter(l => l.url).map(link => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={"view-project-button" + (isDark ? " dark-mode" : "")}
                >
                  {link.name === "Artifacts" ? "View project" : link.name} →
                  <span className="sr-only"> — {project.projectName} (opens in a new tab)</span>
                </a>
              ))}</div>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
