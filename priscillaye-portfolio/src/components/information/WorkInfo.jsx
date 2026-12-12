import "./MyWork.scss";

const projectList = [
  {
    title: "Glowly",
    description:
      "A skincare app that uses OCR to scan ingredient labels and explain what’s in each product. Heading to the App Store!",
    logo: "/images/glowly.webp",
    tech: ["SwiftUI", "AVFoundation", "Vision OCR", "Python", "Supabase"],
  },
  {
    title: "Those Who 24",
    description:
      "A real-time multiplayer math game with about 900 users. Features include a friends system, a university leaderboard, and daily puzzles",
    logo: "/images/those-who-24.webp",
    tech: ["SwiftUI", "Supabase Realtime", "PostgreSQL"],
    links: [
      { label: "App Store", url: "https://apps.apple.com/us/app/thosewho24/id6763481920" },
    ],
  },
  {
    title: "Signal Scout",
    description:
      "An autonomous crypto research agent that pays for data with USDC micropayments and logs on-chain receipts. It checks its own answers for faithfulness with RAG. Built for The Synthesis hackathon. Top 5 Student Projects",
    logo: "/images/signal-scout.webp",
    tech: ["AI Agents", "RAG Evaluation", "USDC Micropayments", "On-chain Receipts"],
    links: [
      { label: "Website", url: "https://synthesis-gamma.vercel.app/" },
      { label: "GitHub", url: "https://github.com/ScriptKitKat/synthesis" },
    ],
  },
  {
    title: "Cisco CX Engineering",
    description:
      "A multi-agent LLM validation pipeline with LangSmith evals, and a document copilot on FastAPI, Postgres, and Claude on Bedrock that cut tokens by 76%. I also cut NAC-to-CLI mapping latency by 99.7%, from 166s to 0.57s",
    logo: "/images/cisco.webp",
    tech: ["Multi-agent Systems", "LangSmith Evals", "FastAPI", "PostgreSQL", "Claude on Amazon Bedrock"],
  },
];

const MyWork = () => (
  <section className="projects-section">
    <h2 className="projects-header">My Work</h2>
    <div className="projects-list">
      {projectList.map(({ title, description, logo, tech, links }) => (
        <article key={title} className="project-card">
          <img src={logo} alt="" className="project-logo" />
          <div className="project-info">
            <h3>{title}</h3>
            <p>{description}</p>
            <ul className="project-tech">
              {tech.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {links && (
              <div className="project-links">
                {links.map(({ label, url }) => (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label={`${title} ${label}`}
                  >
                    {label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default MyWork;
