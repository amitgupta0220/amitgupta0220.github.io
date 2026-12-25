// The home page. All text and lists come from src/config.ts.
// Author: Amit Gupta. Co-author: Claude.
import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import ProjectName from "../components/ProjectName";
import { config } from "../config";

const Home = () => {
  const { developer, hero, about, skills, experiences, projects, techStack, contact, social } = config;
  const [first, ...rest] = projects;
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
            <h1>
              {developer.fullName}
              <br />
              <em>{hero.line}</em>
            </h1>
            <p>{hero.summary}</p>
            <div className="actions">
              <a href="#work">See the work</a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                Hire me
              </a>
              <Link to="/play">Play chess with me</Link>
            </div>
          </div>
          <img src="/images/mypicnbg.webp" alt={developer.fullName} width="760" height="948" />
        </header>

        <section id="about">
          <p className="about">{about.description}</p>
          <div className="skills">
            {[skills.develop, skills.design].map((group) => (
              <div key={group.title}>
                <h2>{group.title}</h2>
                <p className="lead">{group.description}</p>
                <p>{group.details}</p>
                <ul className="inline">
                  {group.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="career">
          <h2 className="stop">Where I've been</h2>
          {experiences.map((job) => (
            <article className="job" key={`${job.company} ${job.position}`}>
              <p className="dim">{job.period.replace("Present", "now")}</p>
              <div>
                <h3>{job.position}</h3>
                <p className="dim">{job.company}</p>
              </div>
              <p>{job.description}</p>
            </article>
          ))}
        </section>

        <section id="work">
          <h2 className="stop">Things I've made</h2>
          <article className="project feature">
            <img src={first.image} alt="" width="700" height="700" />
            <div>
              <h3>
                <ProjectName project={first} />
              </h3>
              <p>{first.description}</p>
              <p className="dim">{first.technologies}</p>
              {!first.link && <p className="dim">Code not public yet.</p>}
            </div>
          </article>
          {rest.map((project) => (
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

        <section id="stack">
          <h2>What I build with</h2>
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
          <h2>Say hello.</h2>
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
