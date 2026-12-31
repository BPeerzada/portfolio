import { BASE } from "@/lib/base";

type Badge = { file: string; name: string; partner: string; alt: string; url?: string };

// Each url is the badge's public Accredible page. It opens without signing in.
const BADGES: Badge[] = [
  {
    file: "gca-querying-data-intel.png",
    url: "https://www.credential.net/87b26fbc-a659-44f2-86b6-5419ca7410cf",
    name: "Querying Data (SQL)",
    partner: "With Intel",
    alt: "Global Career Accelerator badge: Querying Data, using SQL to pull data from large datasets with Intel",
  },
  {
    file: "gca-python-data-grammy.png",
    url: "https://www.credential.net/9db5f020-570c-4a27-9d73-9f4934b9198b",
    name: "Python & Data",
    partner: "With Recording Academy",
    alt: "Global Career Accelerator badge: Python and Data, using Python to analyze data with the Recording Academy GRAMMY Awards",
  },
  {
    file: "gca-ai-skills-openai.png",
    url: "https://www.credential.net/80ec3a13-3239-4efd-810b-6885f536613f",
    name: "AI Professional Skills",
    partner: "With OpenAI",
    alt: "Global Career Accelerator badge: AI Professional Skills, applying AI to real-world projects with OpenAI",
  },
  {
    file: "gca-intercultural-unesco.png",
    url: "https://www.credential.net/3d532c89-e782-42b1-ba80-dc1ec168a680",
    name: "Intercultural Skills",
    partner: "With UNESCO",
    alt: "Global Career Accelerator badge: Intercultural Skills, collaborating with a diverse and global team with UNESCO",
  },
];

export function CredentialBadges() {
  return (
    <div className="badge-section">
      <h3 className="badge-heading">Global Career Accelerator badges</h3>
      <ul className="badge-grid">
        {BADGES.map((b) => {
          const body = (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${BASE}/badges/${b.file}`} alt={b.alt} width={124} height={124} loading="lazy" />
              <b>{b.name}</b>
              <span>{b.partner}</span>
              {b.url ? <span className="badge-verify">Verify badge</span> : null}
            </>
          );
          return (
            <li key={b.file}>
              {b.url ? (
                <a className="badge-card" href={b.url} target="_blank" rel="noopener noreferrer">
                  {body}
                </a>
              ) : (
                <div className="badge-card">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
