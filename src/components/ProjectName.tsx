import type { Project } from "../config";

// The project's name, linked when the project has a public address.
const ProjectName = ({ project }: { project: Project }) =>
  project.link ? (
    <a className="stretched" href={project.link} target="_blank" rel="noopener noreferrer">
      {project.title} <span aria-hidden="true">↗</span>
    </a>
  ) : (
    <>{project.title}</>
  );

export default ProjectName;
