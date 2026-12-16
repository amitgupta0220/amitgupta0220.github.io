import { useEffect, useRef } from "react";
import "./styles/TechStackNew.css";

interface TechItem {
  name: string;
  icon: string; // symbol id in /images/tech-sprite.svg
  url: string;
}

// All tech stack items with their icons and official URLs
// Perfect inverted pyramid: 12 -> 10 -> 8 -> 6 -> 4 -> 2
const techStack: TechItem[][] = [
  // Row 1 - 12 items (largest)
  [
    { name: "Python", icon: "t-python", url: "https://python.org" },
    { name: "JavaScript", icon: "t-javascript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "TypeScript", icon: "t-typescript", url: "https://typescriptlang.org" },
    { name: "C", icon: "t-c", url: "https://en.cppreference.com/w/c" },
    { name: "C++", icon: "t-cpp", url: "https://isocpp.org" },
    { name: "Kotlin", icon: "t-kotlin", url: "https://kotlinlang.org" },
    { name: "HTML", icon: "t-html", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    { name: "CSS", icon: "t-css", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    { name: "Bash", icon: "t-bash", url: "https://www.gnu.org/software/bash/" },
    { name: "React", icon: "t-react", url: "https://react.dev" },
    { name: "Next.js", icon: "t-nextjs", url: "https://nextjs.org" },
    { name: "Bootstrap", icon: "t-bootstrap", url: "https://getbootstrap.com" },
  ],
  // Row 2 - 10 items
  [
    { name: "Node.js", icon: "t-nodejs", url: "https://nodejs.org" },
    { name: "Django", icon: "t-django", url: "https://djangoproject.com" },
    { name: "Flask", icon: "t-flask", url: "https://flask.palletsprojects.com" },
    { name: "FastAPI", icon: "t-fastapi", url: "https://fastapi.tiangolo.com" },
    { name: "TensorFlow", icon: "t-tensorflow", url: "https://tensorflow.org" },
    { name: "PyTorch", icon: "t-pytorch", url: "https://pytorch.org" },
    { name: "Scikit-learn", icon: "t-scikit-learn", url: "https://scikit-learn.org" },
    { name: "OpenCV", icon: "t-opencv", url: "https://opencv.org" },
    { name: "NumPy", icon: "t-numpy", url: "https://numpy.org" },
    { name: "Tailwind", icon: "t-tailwind", url: "https://tailwindcss.com" },
  ],
  // Row 3 - 8 items
  [
    { name: "Pandas", icon: "t-pandas", url: "https://pandas.pydata.org" },
    { name: "MySQL", icon: "t-mysql", url: "https://mysql.com" },
    { name: "PostgreSQL", icon: "t-postgresql", url: "https://postgresql.org" },
    { name: "MongoDB", icon: "t-mongodb", url: "https://mongodb.com" },
    { name: "Firebase", icon: "t-firebase", url: "https://firebase.google.com" },
    { name: "Redis", icon: "t-redis", url: "https://redis.io" },
    { name: "Docker", icon: "t-docker", url: "https://docker.com" },
    { name: "Azure", icon: "t-azure", url: "https://azure.microsoft.com" },
  ],
  // Row 4 - 6 items
  [
    { name: "Git", icon: "t-git", url: "https://git-scm.com" },
    { name: "GitHub", icon: "t-github", url: "https://github.com" },
    { name: "Linux", icon: "t-linux", url: "https://linux.org" },
    { name: "AWS", icon: "t-aws", url: "https://aws.amazon.com" },
    { name: "VS Code", icon: "t-vs-code", url: "https://code.visualstudio.com" },
    { name: "Vercel", icon: "t-vercel", url: "https://vercel.com" },
  ],
  // Row 5 - 4 items
  [
    { name: "Jupyter", icon: "t-jupyter", url: "https://jupyter.org" },
    { name: "Figma", icon: "t-figma", url: "https://figma.com" },
    { name: "Postman", icon: "t-postman", url: "https://postman.com" },
    { name: "Photoshop", icon: "t-photoshop", url: "https://adobe.com/products/photoshop" },
  ],
  // Row 6 - 2 items (tip of pyramid)
  [
    { name: "Hugging Face", icon: "t-hugging-face", url: "https://huggingface.co" },
    { name: "MS Office", icon: "t-ms-office", url: "https://www.microsoft.com/microsoft-365" },
  ],
];

const TechStackNew = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Only fetch and play the background video once the section is near the viewport.
  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        if (!video.getAttribute("src")) video.src = "/video/video.webm";
        video.play().catch(() => {});
        observer.disconnect();
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="techstack-new" ref={rootRef}>
      {/* Video Background */}
      <div className="techstack-video-container">
        <video
          ref={videoRef}
          preload="none"
          loop
          muted
          playsInline
          className="techstack-video"
        />
        {/* Dark Overlay */}
        <div className="techstack-overlay"></div>
      </div>

      {/* Content */}
      <div className="techstack-content">
        <h2>Tech Stack</h2>
        
        <div className="techstack-pyramid">
          {techStack.map((row, rowIndex) => (
            <div key={rowIndex} className="techstack-row">
              {row.map((tech, techIndex) => (
                <a
                  key={techIndex}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="techstack-item"
                  title={tech.name}
                  data-cursor="disable"
                >
                  <svg role="img" aria-label={tech.name}>
                    <use href={"/images/tech-sprite.svg#" + tech.icon} />
                  </svg>
                  <span>{tech.name}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStackNew;
