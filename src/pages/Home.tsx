// The home page. All text and lists come from src/config.ts.
// Author: Amit Gupta. Co-author: Claude.
import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import ProjectName from "../components/ProjectName";
import { config, type Project } from "../config";

const host = (url: string) => new URL(url).hostname;

// A project with room to show itself: picture, problem, what was built, outcome.
const Showcase = ({ project }: { project: Project }) => (
  <article className="showcase">
    <div className="showcase-head">
      <h3>{project.title}</h3>
      <p className="tech">{project.category}</p>
    </div>
    <img className="shot" src={project.shot} alt={project.alt} loading="lazy" />
    <dl>
      <div>
        <dt>The problem</dt>
        <dd>{project.problem}</dd>
      </div>
      <div>
        <dt>What I built</dt>
        <dd>{project.built}</dd>
      </div>
      {project.result && (
        <div>
          <dt>Where it stands</dt>
          <dd>{project.result}</dd>
        </div>
      )}
    </dl>
    {project.shot2 && (
      <img className="shot small" src={project.shot2} alt="A permission request with Yes and No" loading="lazy" />
    )}
    <p className="dim">{project.technologies}</p>
    {project.link && (
      <p>
        <a href={project.link} target="_blank" rel="noopener noreferrer">
          {host(project.link) === "github.com" ? `${project.title} code on GitHub` : `Open ${project.title}`} ↗
        </a>
      </p>
    )}
  </article>
);

const Home = () => {
  const { developer, hero, skills, experiences, projects, writing, techStack, contact, social } = config;
  const main = projects.filter((project) => project.problem);
  const earlier = projects.filter((project) => !project.problem);
  const socials = [
    ["GitHub", contact.github],
    ["LinkedIn", contact.linkedin],
    ["Medium", contact.medium],
    ["Instagram", contact.instagram],
  ];

  return (
    <>
      <Nav />
      <main className="flow">
        <header className="hero">
          <div className="hero-text">
            <h1>{developer.fullName}</h1>
            <p className="role">{hero.role}</p>
            <p>{hero.summary}</p>
            <div className="actions">
              <a href="#work">See my projects</a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                Hire me
              </a>
              <a href={`mailto:${contact.email}`}>Email me</a>
              <Link to="/play">Play chess with me</Link>
            </div>
          </div>
          <img src="/images/mypicnbg.webp" alt={developer.fullName} width="760" height="948" />
        </header>

        <section id="work">
          <h2 className="stop">Projects</h2>
          {main.map((project) => (
            <Showcase key={project.id} project={project} />
          ))}
          <h2>Earlier work</h2>
          {earlier.map((project) => (
            <article className="project row" key={project.id}>
              <img src={project.image} alt="" width="700" height="700" loading="lazy" />
              <h3>
                <ProjectName project={project} />
              </h3>
              <p className="dim">{project.description}</p>
              <p className="tech">{project.technologies}</p>
            </article>
          ))}
          <p className="more">
            <Link to="/myworks">See all works</Link>
          </p>
        </section>

        <section id="career">
          <h2 className="stop">Where I've worked and studied</h2>
          {experiences.map((job) => (
            <article className="job" key={`${job.company} ${job.position}`}>
              <p className="dim">{job.period.replace("Present", "now")}</p>
              <div>
                <h3>{job.position}</h3>
                <p className="dim">{job.company}</p>
              </div>
              <ul className="did">
                {job.responsibilities.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section id="writing">
          <h2 className="stop">Writing</h2>
          {writing.map((post) => (
            <article className="post project" key={post.url}>
              <h3>
                <a className="stretched" href={post.url} target="_blank" rel="noopener noreferrer">
                  {post.title} ↗
                </a>
              </h3>
              <p className="dim">{post.note}</p>
            </article>
          ))}
        </section>

        <section id="stack">
          <h2 className="stop">What I work with</h2>
          <div className="skills">
            {[skills.develop, skills.design].map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul className="inline">
                  {group.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="stack">
            {techStack.map(({ group, items }) => (
              <div key={group}>
                <h3>{group}</h3>
                <ul className="inline">
                  {items.map((item) => (
                    <li key={item.name}>
                      <a href={item.url} target="_blank" rel="noopener noreferrer">
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <footer id="contact">
          <h2>Get in touch</h2>
          <a className="mail" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <div className="foot">
            <div className="actions">
              {socials.map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              ))}
            </div>
            <span className="dim">{social.location}</span>
          </div>
        </footer>
      </main>
    </>
  );
};

export default Home;
