export const config = {
    hero: {
        role: "Software engineer working with data and AI",
        summary: "I build data pipelines, full-stack apps and AI tools. Right now I'm a data engineer at Amay LLC in Pensacola, Florida, building the AWS data platform for a multi-location hospitality business. Outside work I make developer tools for AI agents and write about keeping them safe.",
    },
    writing: [
        { title: "Read-Only First: Guardrails for Autonomous AI Agents", note: "Five rules that let an agent run unattended without wrecking your data.", url: "https://medium.com/@testing.debugging111/read-only-first-guardrails-for-autonomous-ai-agents-abfd3b0d9f0c" },
        { title: "You Can't Stop a Web Page From Giving Your Agent Orders. Make Them Harmless.", note: "On prompt injection, and limiting what a fooled agent can do.", url: "https://medium.com/@testing.debugging111/you-cant-stop-a-web-page-from-giving-your-agent-orders-make-them-harmless-292780661030" },
        { title: "Building AI-Powered Applications: A Comprehensive Guide for Developers", note: "Putting an AI feature together, from the backend to the interface.", url: "https://medium.com/@testing.debugging111/building-ai-powered-applications-a-comprehensive-guide-for-developers-d7e5352c5477" }
    ],
    // Put the PDF in public/ and its path here (e.g. "/resume.pdf") to turn on the Resume link.
    resume: "",
    techStack: [
        { group: "Languages", items: [
            { name: "Python", url: "https://python.org" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
            { name: "TypeScript", url: "https://typescriptlang.org" },
            { name: "C", url: "https://en.cppreference.com/w/c" },
            { name: "C++", url: "https://isocpp.org" },
            { name: "Kotlin", url: "https://kotlinlang.org" },
            { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "Bash", url: "https://www.gnu.org/software/bash/" }
        ] },
        { group: "Frameworks", items: [
            { name: "React", url: "https://react.dev" },
            { name: "Next.js", url: "https://nextjs.org" },
            { name: "Bootstrap", url: "https://getbootstrap.com" },
            { name: "Tailwind", url: "https://tailwindcss.com" },
            { name: "Node.js", url: "https://nodejs.org" },
            { name: "Django", url: "https://djangoproject.com" },
            { name: "Flask", url: "https://flask.palletsprojects.com" },
            { name: "FastAPI", url: "https://fastapi.tiangolo.com" },
            { name: "TensorFlow", url: "https://tensorflow.org" },
            { name: "PyTorch", url: "https://pytorch.org" },
            { name: "Scikit-learn", url: "https://scikit-learn.org" },
            { name: "OpenCV", url: "https://opencv.org" },
            { name: "NumPy", url: "https://numpy.org" },
            { name: "Pandas", url: "https://pandas.pydata.org" },
            { name: "Hugging Face", url: "https://huggingface.co" }
        ] },
        { group: "Data and cloud", items: [
            { name: "MySQL", url: "https://mysql.com" },
            { name: "PostgreSQL", url: "https://postgresql.org" },
            { name: "MongoDB", url: "https://mongodb.com" },
            { name: "Firebase", url: "https://firebase.google.com" },
            { name: "Redis", url: "https://redis.io" },
            { name: "Docker", url: "https://docker.com" },
            { name: "Azure", url: "https://azure.microsoft.com" },
            { name: "AWS", url: "https://aws.amazon.com" },
            { name: "Vercel", url: "https://vercel.com" }
        ] },
        { group: "Tools", items: [
            { name: "Git", url: "https://git-scm.com" },
            { name: "GitHub", url: "https://github.com" },
            { name: "Linux", url: "https://linux.org" },
            { name: "VS Code", url: "https://code.visualstudio.com" },
            { name: "Jupyter", url: "https://jupyter.org" },
            { name: "Figma", url: "https://figma.com" },
            { name: "Postman", url: "https://postman.com" },
            { name: "Photoshop", url: "https://adobe.com/products/photoshop" },
            { name: "MS Office", url: "https://www.microsoft.com/microsoft-365" }
        ] }
    ],
    developer: {
        name: "Amit Gupta",
        fullName: "Amit Gupta",
        title: "Software Engineer | Data, Cloud & AI",
        description: "Software Engineer building scalable data platforms, cloud applications, and AI-enabled systems using Python, SQL, React, FastAPI, and AWS."
    },
    social: {
        github: "amitgupta0220",
        email: "amitgupta0220@outlook.com",
        location: "Pensacola, Florida",
    },
    about: {
        title: "About Me",
        description: "I’m a software engineer working across data engineering, cloud infrastructure, full-stack development, and applied AI. I build reliable data pipelines, scalable applications, and intelligent tools using Python, SQL, React, FastAPI, and AWS. I enjoy turning complex business problems into practical systems that are easy to use, monitor, and scale."
    },
    experiences: [
        {
            position: "M.S. Computer Science",
            company: "University of Texas at Arlington",
            period: "2022-2024",
            location: "Arlington, Texas",
            description: "Completed a Master of Science in Computer Science with a 3.7 GPA and a focus on software engineering, data systems, cloud computing, and machine learning.",
            responsibilities: [
                "Studied advanced software engineering, database systems, and cloud computing",
                "Built full-stack, data-focused, and machine-learning academic projects",
                "Applied Python, Java, SQL, and modern web technologies across coursework",
                "Completed the degree in May 2024 with a 3.7 GPA"
            ],
            technologies: ["Computer Science", "Software Engineering", "Databases", "Cloud Computing", "Machine Learning"]
        },

        {
            position: "Software Engineer",
            company: "Center for Innovation in Health Informatics",
            period: "Jul 24-May 25",
            location: "",
            description: "Developing accessible healthcare applications, cloud-hosted media workflows, APIs, and deployment infrastructure.",
            responsibilities: [
                "Rebuilt React and Vite interfaces using reusable WCAG-aligned components",
                "Developed an imaging workspace that streamed cloud-hosted slides from Amazon S3",
                "Integrated application workflows with APIs and LLM-backed services to support faster case review",
                "Containerized services and automated deployments using Docker, Terraform, and GitHub Actions"
            ],
            technologies: ["React", "Vite", "TypeScript", "AWS S3", "Docker", "Terraform", "GitHub Actions", "REST APIs"]
        },
        {
            position: "AI & Data Engineer",
            company: "Cornucopia AI",
            period: "May 25-July 25",
            location: "",
            description: "Building AI-enabled inventory, scheduling, and business workflow tools using modern full-stack and agentic application frameworks.",
            responsibilities: [
                "Built LLM-powered inventory and scheduling tools using FastAPI, LangChain, LangGraph, and MERN",
                "Developed reusable APIs and application workflows for AI-assisted business operations",
                "Integrated third-party CRM data using Python preprocessing and schema mappings",
                "Centralized validated operational records in Amazon RDS"
            ],
            technologies: ["Python", "FastAPI", "LangChain", "LangGraph", "React", "Node.js", "MongoDB", "Amazon RDS"]
        },
        {
            position: "Data Engineer",
            company: "Amay LLC",
            period: "Jun 25-Present",
            location: "Pensacola, Florida",
            description: "Building AWS-based data infrastructure and analytics systems for multi-location hospitality operations.",
            responsibilities: [
                "Built an Amazon S3 landing layer for more than 1M daily records from 15+ operational and business systems",
                "Developed Python and SQL pipelines with validation checks to standardize data and resolve duplicate or mismatched records",
                "Loaded trusted datasets into Amazon RDS for reporting and downstream analysis",
                "Delivered Power BI and QuickSight dashboards that reduced weekly operations review time by 60%"
            ],
            technologies: ["Python", "SQL", "AWS S3", "Amazon RDS", "Step Functions", "CloudWatch", "Power BI", "QuickSight"]
        }

    ],
    projects: [
        {
            id: 8,
            title: "D'RUH",
            category: "Developer Tools / AI Agents",
            technologies: "JavaScript, Node.js, Claude Code plugins and hooks, HTML, CSS",
            image: "/images/druh-portfolio-cover.webp",
            description: "A Claude Code plugin that shows what Claude is doing to your project, in plain words. It adds a small team of agents and a local dashboard to follow each step, answer permission requests, stop a run and change the look. Built with Claude as co-author.",
            problem: "When Claude Code works on your project, it is hard to follow what it did and why.",
            built: "A plugin that adds a small team of agents and a dashboard on your own computer. You follow each step in plain words, answer permission requests, stop a run and change the look.",
            result: "Version 0.1.0, early. Built with Claude as co-author. The code is not public yet.",
            shot: "/images/shots/druh.webp",
            alt: "The D'RUH dashboard showing which part of a project is being changed and each step in a sentence",
            shot2: "/images/shots/druh-asking.webp",
            shot2Alt: "A permission request with Yes and No",
            link: ""
        },
        {
            id: 1,
            title: "K-12 Analytics",
            category: "Education Data / Analytics Engineering",
            technologies: "Python, Streamlit, Pandas, DuckDB, PyArrow, Plotly, Pydantic, Pytest, Ollama",
            image: "/images/k12.webp",
            description: "A dashboard that transforms six public education datasets into clear, interactive insights on enrollment, attendance, graduation, economic opportunity, districts, and schools.",
            problem: "Public school data for one region arrives as six Excel and CSV files that don't share a shape.",
            built: "A tested pipeline that turns them into six Parquet tables and a read-only DuckDB database, with a Streamlit dashboard on top. An optional local model only plans a query; Python does every calculation.",
            result: "Covers 14 districts and 105 schools.",
            shot: "/images/shots/k12.webp",
            alt: "Executive overview page with enrollment, attendance and absence figures",
            shot2: "",
            shot2Alt: "",
            link: "https://k12-analytics.streamlit.app/"
        },
        {
            id: 2,
            title: "Researchify",
            category: "AI / Document Intelligence",
            technologies: "React, Flask, Python, LangChain, ChromaDB, TailwindCSS",
            image: "/images/researchify-portfolio-cover.webp",
            description: "An AI-powered document intelligence platform that lets users upload PDFs, generate summaries, retrieve relevant information through semantic search, and chat with their documents.",
            problem: "Finding one thing in a long paper means reading all of it.",
            built: "Upload a PDF and get summaries of its text, tables and images, search it by meaning with ChromaDB, and ask it questions in a chat.",
            result: "",
            shot: "/images/shots/researchify.webp",
            alt: "Researchify home page listing upload, summaries and chat",
            shot2: "",
            shot2Alt: "",
            link: "https://github.com/amitgupta0220/Reseachify"
        },
        {
            id: 3,
            title: "Natural Language to SQL",
            category: "Applied AI",
            technologies: "Python, Flask, OpenAI API, MySQL, Pandas",
            image: "/images/natural-language-to-sql-portfolio.webp",
            description: "An AI-powered application that converts plain-English questions into executable SQL, runs queries against MySQL databases, displays structured results, and supports CSV export.",
            problem: "People who don't write SQL still have questions for their database.",
            built: "A Flask app that reads the schema, asks OpenAI to write the query, runs it on MySQL and shows both the SQL and the rows, with CSV export.",
            result: "",
            shot: "/images/shots/sql.webp",
            alt: "A plain English question, the SQL written for it and the result table",
            shot2: "",
            shot2Alt: "",
            link: "https://github.com/amitgupta0220/Natural_language_to_SQL"
        },
        {
            id: 4,
            title: "Royal Peacock Painting",
            category: "Frontend / Business Website",
            technologies: "React, TypeScript, Vite, Responsive CSS, Vercel",
            image: "/images/royal-peacock-portfolio-cover.webp",
            description: "A responsive marketing website for a premium painting company, featuring service pages, project galleries, customer trust signals, and conversion-focused estimate workflows.",
            problem: "A painting company in Dallas-Fort Worth needed a website that brings in estimate requests.",
            built: "A single page in React and TypeScript with services, gallery, reviews, service areas and an estimate form. All its text lives in one data file.",
            result: "Live at royalpeacockpainting.com.",
            shot: "/images/shots/royal-peacock.webp",
            alt: "Royal Peacock Painting home page",
            shot2: "",
            shot2Alt: "",
            link: "https://royalpeacockpainting.com"
        }
        ,
        {
            id: 5,
            title: "DRISHYAM",
            category: "Computer Vision / Assistive AI",
            technologies: "Python, OpenCV, TensorFlow, MobileNet, Tkinter, LabelImg",
            image: "/images/drishyam-portfolio-cover.webp",
            description: "An assistive computer-vision prototype that captures webcam or video frames, detects visual cues, and supports communication workflows for deaf and speech-impaired users.",
            problem: "",
            built: "",
            result: "",
            shot: "",
            alt: "",
            shot2: "",
            shot2Alt: "",
            link: "https://github.com/amitgupta0220/DRISHYAM"
        }
        ,
        {
            id: 6,
            title: "Bira",
            category: "Data Engineering / Analytics",
            technologies: "Python, FastAPI, PostgreSQL, Next.js, OCR, Docker, Power BI",
            image: "/images/bira-portfolio-cover.webp",
            description: "A hotel PDF intelligence platform that classifies scanned reports, extracts operational data, detects duplicates and outliers, and publishes trusted analytics through a web dashboard.",
            problem: "Hotel teams have revenue and occupancy figures locked inside PDF reports.",
            built: "A pipeline that classifies scanned reports, extracts the figures, checks duplicates and outliers, and stores clean records in Postgres, with a FastAPI service and a Next.js dashboard. Unknown layouts are set aside for review.",
            result: "Handles five report types, shown with sanitized sample data.",
            shot: "/images/bira-portfolio-cover.webp",
            alt: "Illustration of the Bira dashboard",
            shot2: "",
            shot2Alt: "",
            link: "https://github.com/amitgupta0220/Bira"
        }
        ,
        {
            id: 7,
            title: "2Dto3D",
            category: "Deep Learning / 3D Web",
            technologies: "React, Three.js, Flask, PyTorch, Pix2Vox, ShapeNet",
            image: "/images/2d-to-3d-portfolio-cover.webp",
            description: "A full-stack deep-learning application that converts uploaded 2D images into downloadable 3D models and renders them in an interactive browser-based viewer.",
            problem: "",
            built: "",
            result: "",
            shot: "",
            alt: "",
            shot2: "",
            shot2Alt: "",
            link: "https://github.com/amitgupta0220/2Dto3D"
        }

    ],
    contact: {
        email: "amitgupta0220@outlook.com",
        github: "https://github.com/amitgupta0220",
        linkedin: "https://www.linkedin.com/in/amit-gupta-0220/",
        instagram: "https://www.instagram.com/amitgupta0220/",
        medium: "https://medium.com/@testing.debugging111",
        twitter: "",
        facebook: ""
    },
    skills: {
        develop: {
            title: "DATA, CLOUD & AI",
            description: "Building scalable data platforms & intelligent systems",
            details: "Developing reliable data pipelines, cloud-backed analytics platforms, and AI-enabled applications using Python, SQL, AWS, FastAPI, LangChain, LangGraph, and modern data-engineering tools.",
            tools: ["Python", "SQL", "Pandas", "PySpark", "AWS", "Snowflake", "Airflow", "Kafka", "LangChain", "LangGraph", "FastAPI", "Machine Learning"]
        },
        design: {
            title: "FULL-STACK",
            description: "Modern web development & dependable applications",
            details: "Building responsive web applications, REST APIs, backend services, and deployment workflows using React, TypeScript, Node.js, FastAPI, PostgreSQL, Docker, Terraform, and CI/CD.",
            tools: ["React", "TypeScript", "Node.js", "FastAPI", "PostgreSQL", "MongoDB", "TailwindCSS", "REST APIs", "Docker", "Terraform", "GitHub Actions"]
        }
    }
};
export type Project = (typeof config.projects)[number];
