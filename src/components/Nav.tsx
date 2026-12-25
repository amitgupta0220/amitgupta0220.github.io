import { config } from "../config";

const Nav = () => (
  <nav className="nav" aria-label="Main">
    <a className="nav-name" href="/">
      {config.developer.name}
    </a>
    <div className="nav-links">
      <a href="#work">Projects</a>
      <a href="#career">Experience</a>
      <a href="#writing">Writing</a>
      <a href="#contact">Contact</a>
      {config.resume ? (
        <a className="accent" href={config.resume} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
      ) : (
        <span className="nav-off" title="Resume not added yet">
          Resume
        </span>
      )}
    </div>
  </nav>
);

export default Nav;
