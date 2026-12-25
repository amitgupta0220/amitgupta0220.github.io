import { Link } from "react-router-dom";
import ProjectName from "../components/ProjectName";
import { config } from "../config";

const MyWorks = () => (
  <main className="works">
    <Link to="/" className="back-button">
      ← Back to Home
    </Link>
    <h1>All works</h1>
    <p className="dim">A collection of all my projects and creations</p>
    <div className="works-grid">
      {config.projects.map((project) => (
        <article className="project card" key={project.id}>
          <img src={project.image} alt="" width="700" height="700" loading="lazy" />
          <h2>
            <ProjectName project={project} />
          </h2>
          <p className="tech">{project.category}</p>
          <p>{project.description}</p>
          <p className="dim">{project.technologies}</p>
          {!project.link && <p className="dim">Code not public yet.</p>}
        </article>
      ))}
    </div>
  </main>
);

export default MyWorks;
