import "./portfolio.css"

const GH = "https://github.com/Mohamed2007Sarhan"
const PROFTPD_ISSUE = "https://github.com/proftpd/proftpd/issues/2497"
const PROFTPD_COMMIT = "https://github.com/proftpd/proftpd/commit/aab3f559e1e19e786e3897f8812835af222667a7"

const projects = [
  {
    name: "Marge-LLM",
    what: "Merges AI models with 9 mathematical merge methods. Picks a strategy automatically, compares the source models, verifies the result and lets you chat with the merged model.",
    stack: ["Python", "LLMs"],
  },
  {
    name: "NeuroScalpel",
    what: "Real-time, precise edits to LLM weights. Targets hallucinations, limits forgetting with LyapLock, and supports orthogonal abliteration.",
    stack: ["Python", "LLM internals"],
  },
  {
    name: "VulnIntel",
    what: "Autonomous vulnerability research platform. Watches vulnerability feeds, collects exploit intelligence, drafts proof-of-concept code and builds detection rules.",
    stack: ["Python", "Security"],
  },
  {
    name: "CLA-Library",
    what: "A full Python implementation of the CLA paradigm. Modular, with no hardcoded responses: all output comes from the model backend you plug in.",
    stack: ["Python", "AI"],
    extra: { label: "Read the CLA book (PDF)", href: "/CLA_Book_1.pdf" },
  },
  {
    name: "chimera-hanybot",
    what: "Docker-ready network honeypot and active-defense system. Detects intruders, monitors them, sets traps and scans back.",
    stack: ["Python", "Docker", "Network security"],
  },
  {
    name: "LLM-Abliteration-Suite",
    what: "Toolkit for changing LLM behavior by editing internal weights.",
    stack: ["Python", "LLM internals"],
  },
  {
    name: "CRYPTOA",
    what: "Autonomous crypto trading platform with a desktop GUI and AI-driven decisions.",
    stack: ["Python", "Crypto", "Desktop"],
    tagline: "Blockchain / crypto",
  },
]

export default function HomePage() {
  return (
    <div className="pf">
      <nav aria-label="Primary">
        <div className="wrap">
          <b>Mohamed Sarhan</b>
          <ul>
            <li><a href="#security">Security research</a></li>
            <li><a href="#recognition">Recognition</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <main>
        <header className="wrap" style={{ padding: "84px 24px 72px" }}>
          <div className="reveal">
            <p className="eyebrow">Software engineer · Blockchain · Security research</p>
            <h1>Mohamed Sarhan</h1>
            <p className="role">I build software and find vulnerabilities in code people rely on.</p>
            <p className="lede">
              Software engineer working in Python, C and TypeScript, with a focus on blockchain tooling,
              AI systems and security. My bug reports have been fixed in ProFTPD, a server used across the internet.
            </p>
            <div className="btns">
              <a className="btn p" href="#contact">Get in touch</a>
              <a className="btn s" href={GH}>GitHub profile</a>
              <a className="btn s" href="#security">See the security work</a>
            </div>
          </div>
          <div className="proof">
            <a href={PROFTPD_ISSUE}>
              <small>ProFTPD issue #2497</small>
              <span>Authentication bypass, reported and fixed</span>
            </a>
            <a href={PROFTPD_COMMIT}>
              <small>ProFTPD commit aab3f55</small>
              <span>mod_copy policy checks, credited upstream</span>
            </a>
            <a href="#projects">
              <small>Open source</small>
              <span>LLM, security and crypto tools on GitHub</span>
            </a>
          </div>
        </header>

        <section id="security" className="alt">
          <div className="wrap">
            <p className="eyebrow">Security research</p>
            <h2>Vulnerabilities reported to ProFTPD</h2>
            <p className="sub">
              ProFTPD is a widely deployed open-source FTP server. Both items below are public and
              credit me by name in the maintainers' own words.
            </p>
            <div className="grid g2">
              <article className="card">
                <div className="label">Authentication bypass · Nov 21, 2026</div>
                <h3>Authentication could succeed when a backend module hit an error</h3>
                <p>
                  Some authentication modules return a positive error value on failure, and the core Auth API
                  read any positive value as success. Under specific error conditions in mod_sql, mod_ldap and
                  mod_auth_pam this let a login through. The fix hardens the Auth API and audits the modules.
                </p>
                <div className="meta">
                  <span className="tag">ProFTPD</span><span className="tag">C</span><span className="tag">Auth API</span>
                  <a className="link" href={PROFTPD_ISSUE}>Issue #2497 →</a>
                </div>
              </article>
              <article className="card">
                <div className="label">mod_copy · Nov 30, 2026</div>
                <h3>Recursive copy did not check every path against &lt;Limit&gt; policies</h3>
                <p>
                  I pointed out additional edge cases where mod_copy could miss access policies on source and
                  destination paths. The upstream fix checks each path and adds 553 lines of tests.
                </p>
                <div className="meta">
                  <span className="tag">ProFTPD</span><span className="tag">C</span><span className="tag">mod_copy</span>
                  <a className="link" href={PROFTPD_COMMIT}>Commit aab3f55 →</a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="recognition">
          <div className="wrap">
            <p className="eyebrow">Recognition</p>
            <h2>Certificates</h2>
            <p className="sub">Both certificates relate to the ProFTPD reports above. Click an image to view it full size.</p>
            <div className="grid g2">
              <figure className="cert">
                <a href="/images/cert-auth-bypass.jpg">
                  <img src="/images/cert-auth-bypass.jpg" width={1280} height={853} loading="lazy"
                    alt="Certificate of Appreciation for the ProFTPD authentication bypass report, issue 2497" />
                </a>
                <figcaption>Certificate of Appreciation: ProFTPD authentication bypass, issue #2497.</figcaption>
              </figure>
              <figure className="cert">
                <a href="/images/cert-mod-copy.jpg">
                  <img src="/images/cert-mod-copy.jpg" width={1280} height={853} loading="lazy"
                    alt="Certificate of Recognition for the ProFTPD mod_copy contribution, commit aab3f55" />
                </a>
                <figcaption>Certificate of Recognition: ProFTPD mod_copy, commit aab3f55.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="projects" className="alt">
          <div className="wrap">
            <p className="eyebrow">Projects</p>
            <h2>Selected work</h2>
            <p className="sub">Open-source code on GitHub. Each card links to the repository.</p>
            <div className="grid g3">
              {projects.map((p) => (
                <article className="card" key={p.name}>
                  {p.tagline && <div className="label">{p.tagline}</div>}
                  <h3>{p.name}</h3>
                  <p>{p.what}</p>
                  <div className="meta">
                    {p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}
                  </div>
                  <div className="meta" style={{ marginTop: 14, gap: 16 }}>
                    <a className="link" href={`${GH}/${p.name}`}>Repository →</a>
                    {p.extra && <a className="link" href={p.extra.href}>{p.extra.label}</a>}
                  </div>
                </article>
              ))}
              <article className="card">
                <div className="label">Private</div>
                <h3>kaevex</h3>
                <p>The firewall of the future. Details are not public yet.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="wrap about">
            <div>
              <p className="eyebrow">About</p>
              <h2>Software engineer from Egypt</h2>
              <p>
                I write software in Python, C and TypeScript. I read source code closely, which is how I found
                the ProFTPD issues, and I build the tools I need: model-editing libraries, vulnerability
                research automation, honeypots and crypto tooling.
              </p>
              <p>
                I work on blockchain and crypto systems alongside security and AI. I report problems to the
                maintainers instead of sitting on them.
              </p>
            </div>
            <dl>
              <dt>Languages</dt><dd>Python, C, TypeScript, JavaScript</dd>
              <dt>Focus</dt><dd>Blockchain tooling, security research, LLM internals</dd>
              <dt>Web</dt><dd>React, Next.js, Tailwind CSS</dd>
              <dt>Tools</dt><dd>Docker, Git, Linux</dd>
              <dt>Languages spoken</dt><dd>Arabic, English</dd>
            </dl>
          </div>
        </section>

        <section id="contact" className="alt" style={{ borderBottom: 0 }}>
          <div className="wrap">
            <p className="eyebrow">Contact</p>
            <h2>Open to work and collaboration</h2>
            <p className="sub">Email is the fastest way to reach me.</p>
            <div className="btns">
              <a className="btn p" href="mailto:prof7mohamedsarhan@gmail.com">prof7mohamedsarhan@gmail.com</a>
              <a className="btn s" href={GH}>GitHub</a>
              <a className="btn s" href="https://www.linkedin.com/in/mohamed-sarhan-a18530383">LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>© 2026 Mohamed Sarhan</span>
          <span>Also at mohamed-sarhan-2007.netlify.app and mohamed-sarhan-2007.vercel.app</span>
        </div>
      </footer>
    </div>
  )
}
