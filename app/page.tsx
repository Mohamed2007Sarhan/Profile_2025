import "./portfolio.css"
import { CvButton } from "@/components/cv-button"
import { ThemeToggle } from "@/components/theme-toggle"

const GH = "https://github.com/Mohamed2007Sarhan"
const X = "https://x.com/MohamedSarh8"
const PROFTPD_ISSUE = "https://github.com/proftpd/proftpd/issues/2497"
const PROFTPD_COMMIT = "https://github.com/proftpd/proftpd/commit/aab3f559e1e19e786e3897f8812835af222667a7"

type Project = { name: string; what: string; stack: string[]; extra?: { label: string; href: string } }

const areas = [
  { title: "AI and LLM internals", text: "Editing, merging and diagnosing language models, and designing the architecture around them.", href: "#ai" },
  { title: "Blockchain and crypto", text: "Bitcoin transaction mechanics (Replace-By-Fee, mempool) and autonomous crypto trading.", href: "#blockchain" },
  { title: "Software engineering", text: "Backends, APIs and full-stack apps in TypeScript, NestJS, React and Python.", href: "#software" },
  { title: "Security research", text: "Vulnerabilities found and fixed upstream in ProFTPD, plus defensive tooling.", href: "#security" },
]

const ai: Project[] = [
  { name: "Marge-LLM", what: "Merges AI models with 9 mathematical merge methods. Picks a strategy automatically, compares the source models, verifies the result and lets you chat with the merged model.", stack: ["Python", "LLMs"] },
  { name: "NeuroScalpel", what: "Real-time, precise edits to LLM weights. Targets hallucinations, limits forgetting with LyapLock, and supports orthogonal abliteration.", stack: ["Python", "LLM internals"], extra: { label: "Paper repo", href: `${GH}/NeuroScalpel-paper` } },
  { name: "LLM-Abliteration-Suite", what: "Toolkit for changing LLM behavior by editing internal weights.", stack: ["Python", "LLM internals"] },
  { name: "sira", what: "Self-Improving Research Agent in pure Python, described in the SIRA paper: a verifier-grounded platform for autonomous AI self-learning.", stack: ["Python", "Agents"], extra: { label: "SIRA paper (PDF)", href: "/SIRA.pdf" } },
  { name: "Doctor-LLm", what: "AI model diagnostics, repair and monitoring system.", stack: ["Python", "LLM ops"] },
  { name: "CLA-Library", what: "Full Python implementation of Clean Layer Architecture. Modular, with no hardcoded responses: all output comes from the model backend you plug in.", stack: ["Python", "Architecture"] },
]
const chain: Project[] = [
  { name: "RBF", what: "RBF and mempool ancestry visualizer for Bitcoin Testnet. Shows parent and child transactions, replace-by-fee replacement and double-spend dynamics, with logs that explain each step.", stack: ["Python", "Bitcoin", "Flask"] },
  { name: "RBF-GUI", what: "Python scripts and a desktop GUI that build a parent transaction with RBF enabled, a dependent child, and a replacement that invalidates the chain.", stack: ["Python", "Bitcoin", "RPC"] },
  { name: "RBF-Files", what: "RBF monitoring and cancellation system. Watches mempool fee rates, builds replacement transactions and stops when they confirm.", stack: ["Python", "Bitcoin", "Mempool"] },
  { name: "CRYPTOA", what: "Autonomous, AI-powered crypto trading platform with a desktop GUI. Integrates real-time market data and automated strategies.", stack: ["Python", "Crypto", "Desktop"] },
]
const software: Project[] = [
  { name: "movexBackend", what: "Enterprise-scale backend engine for multi-vertical on-demand super apps, unifying several service types in one platform.", stack: ["TypeScript", "Backend"] },
  { name: "airport", what: "Production-grade GraphQL API for an airport management system.", stack: ["NestJS", "TypeORM", "BullMQ", "GraphQL"] },
  { name: "GhostMeet.AI", what: "AI meeting assistant that records, transcribes and summarizes conversations into notes and tasks.", stack: ["TypeScript", "AI"] },
  { name: "indrive-lite", what: "Ride-sharing app where passengers set prices and drivers bid, with an admin panel.", stack: ["React", "Vite", "Node.js"] },
]
const sec: Project[] = [
  { name: "VulnIntel", what: "Autonomous vulnerability research platform. Watches vulnerability feeds, collects exploit intelligence, drafts proof-of-concept code and builds detection rules.", stack: ["Python", "Security"] },
  { name: "lockswap", what: "Change the lock on encrypted data without losing the data. Staged, resumable migration from legacy RSA/OpenSSL to hybrid post-quantum encryption (X25519 + ML-KEM-768). Prebuilt binaries for Linux, macOS, Windows and FreeBSD.", stack: ["Go", "Post-quantum", "Cryptography"], extra: { label: "Latest release", href: `${GH}/lockswap/releases/latest` } },
  { name: "chimera-hanybot", what: "Docker-ready network honeypot and active-defense system. Detects intruders, monitors them, sets traps and scans back.", stack: ["Python", "Docker", "Network security"] },
]
const MS = "https://learn.microsoft.com/en-us/users/mohamedsarhan-0763/achievements"
const msCerts = [
  { name: "Secure Azure AI services", id: "fzhnt3w", img: "azure-ai-security" },
  { name: "Prepare to develop AI solutions on Azure", id: "ufg9pur3", img: "azure-ai-prepare" },
  { name: "Introduction to DevOps", id: "vka23b2m", img: "intro-devops" },
  { name: "Learn continuous integration with GitHub Actions", id: "24rzuskv", img: "github-actions-ci" },
]
const chapters = [
  "The Monolith Problem: Why AI Systems Need Architecture",
  "Principles of Clean Layer Architecture",
  "The Core Language Layer",
  "The Knowledge Layers: Reasoning, Retrieval, Confidence",
  "The Safety Layer: Fail-Closed by Design",
  "The Policy Layer: Compliance and Ethics as Code",
  "The Maestro Layer: Orchestration and Arbitration",
  "Fractal Architecture and Micro-Routing",
  "Supporting Layers: Memory, Persona, Context",
  "Engineering a CLA System: Reference Implementation",
  "Testing, Validation and Red-Teaming",
  "CLA at Scale: Production Operations",
  "The Future of Layered AI",
]

function Cards({ items }: { items: Project[] }) {
  return (
    <div className="grid g3">
      {items.map((p) => (
        <article className="card" key={p.name}>
          <h3>{p.name}</h3>
          <p>{p.what}</p>
          <div className="meta">{p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
          <div className="meta" style={{ marginTop: 14, gap: 16 }}>
            <a className="link" href={`${GH}/${p.name}`}>Repository →</a>
            {p.extra && <a className="link" href={p.extra.href}>{p.extra.label} →</a>}
          </div>
        </article>
      ))}
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="pf">
      <nav aria-label="Primary">
        <div className="wrap">
          <b>Mohamed Sarhan</b>
          <ul>
            <li><a href="#book">Book</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#security">Security</a></li>
            <li><a href="#recognition">Recognition</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><ThemeToggle /></li>
          </ul>
        </div>
      </nav>

      <main>
        <header className="wrap" style={{ padding: "84px 24px 72px" }}>
          <div className="reveal">
            <p className="eyebrow">Software engineer · Researcher in AI, blockchain, malware &amp; security · Dental student</p>
            <h1>Mohamed Sarhan</h1>
            <p className="role">I build AI, blockchain and backend software, and write about how to architect it.</p>
            <p className="lede">
              Software engineer and researcher in AI, blockchain, malware and security, and a dental student.
              Author of the book Clean Layer Architecture, creator of open-source LLM tooling and lockswap, and
              credited by the ProFTPD maintainers for two upstream fixes.
            </p>
            <div className="btns">
              <a className="btn p" href="#contact">Get in touch</a>
              <a className="btn s" href="#projects">See projects</a>
              <CvButton />
              <a className="btn s" href={GH}>GitHub</a>
              <a className="btn s" href={X}>X</a>
            </div>
          </div>
          <div className="proof">
            <a href="#book"><small>Book · 13 chapters</small><span>Clean Layer Architecture, under review at Mansoura University</span></a>
            <a href="#ai"><small>Open source</small><span>NeuroScalpel, Marge-LLM and more LLM tooling</span></a>
            <a href={PROFTPD_ISSUE}><small>ProFTPD issue #2497</small><span>Authentication bypass, reported and fixed</span></a>
          </div>
        </header>

        <section className="alt" style={{ padding: "56px 0" }}>
          <div className="wrap">
            <p className="eyebrow">What I work on</p>
            <div className="grid g4">
              {areas.map((a) => (
                <a key={a.title} href={a.href} className="card area" style={{ textDecoration: "none" }}>
                  <h3>{a.title}</h3>
                  <p style={{ marginBottom: 0 }}>{a.text}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="book">
          <div className="wrap feature">
            <div>
              <p className="eyebrow">Featured · Book · Under review</p>
              <h2>Clean Layer Architecture</h2>
              <p className="role" style={{ fontSize: "1.1rem" }}>A Modular Approach to Artificial Intelligence Systems</p>
              <p>
                A 13-chapter book (2026) that argues AI systems need the same structural shift software went through
                from monoliths to services. It splits a system into separate layers: language, knowledge, safety,
                policy and orchestration, with safety that fails closed by design.
              </p>
              <p>
                Status: under review at Mansoura University, Egypt. It is not published yet. The reference
                implementation is open source as CLA-Library.
              </p>
              <div className="btns" style={{ marginTop: 22 }}>
                <a className="btn p" href="/CLA_Book_1.pdf">Read the book draft (PDF)</a>
                <a className="btn s" href={`${GH}/CLA-Library`}>CLA-Library on GitHub</a>
                <a className="btn s" href={`${GH}/CLA`}>CLA repository</a>
              </div>
            </div>
            <div className="outline">
              <div className="label">Table of contents</div>
              <ol>{chapters.map((c) => <li key={c}>{c}</li>)}</ol>
            </div>
          </div>
        </section>

        <section id="projects" className="alt">
          <div className="wrap">
            <p className="eyebrow">Projects</p>
            <h2>Selected work</h2>
            <p className="sub">Open-source code on GitHub, grouped by area. Each card links to its repository.</p>
            <h4 id="ai" style={{ marginTop: 0 }}>AI and LLM internals</h4>
            <Cards items={ai} />
            <h4 id="blockchain">Blockchain and crypto</h4>
            <Cards items={chain} />
            <h4 id="software">Software engineering</h4>
            <Cards items={software} />
            <h4>Security tooling</h4>
            <div className="grid g3">
              {sec.map((p) => (
                <article className="card" key={p.name}>
                  <h3>{p.name}</h3>
                  <p>{p.what}</p>
                  <div className="meta">{p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
                  <div className="meta" style={{ marginTop: 14 }}><a className="link" href={`${GH}/${p.name}`}>Repository →</a></div>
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

        <section id="security">
          <div className="wrap">
            <p className="eyebrow">Security research</p>
            <h2>Vulnerabilities reported to ProFTPD</h2>
            <p className="sub">
              ProFTPD is a widely deployed open-source FTP server. Both items below are public and credit
              me by name in the maintainers' own words.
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

        <section id="recognition" className="alt">
          <div className="wrap">
            <p className="eyebrow">Recognition</p>
            <h2>Certificates</h2>
            <p className="sub">Both certificates relate to the ProFTPD reports above. Click a certificate to open its proof on GitHub.</p>
            <div className="grid g2">
              <figure className="cert">
                <a href={PROFTPD_ISSUE} target="_blank" rel="noopener" aria-label="Open ProFTPD issue 2497, the proof for this certificate">
                  <img src="/images/cert-auth-bypass.svg" width={1100} height={733}
                    alt="Certificate of Appreciation for the ProFTPD authentication bypass report, issue 2497" />
                </a>
                <figcaption>Certificate of Appreciation: ProFTPD authentication bypass. <a className="link" href={PROFTPD_ISSUE} target="_blank" rel="noopener">View issue #2497 →</a></figcaption>
              </figure>
              <figure className="cert">
                <a href={PROFTPD_COMMIT} target="_blank" rel="noopener" aria-label="Open ProFTPD commit aab3f55, the proof for this certificate">
                  <img src="/images/cert-mod-copy.svg" width={1100} height={733}
                    alt="Certificate of Recognition for the ProFTPD mod_copy contribution, commit aab3f55" />
                </a>
                <figcaption>Certificate of Recognition: ProFTPD mod_copy. <a className="link" href={PROFTPD_COMMIT} target="_blank" rel="noopener">View commit aab3f55 →</a></figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="training">
          <div className="wrap">
            <p className="eyebrow">Certificates and training</p>
            <h2>Microsoft Learn achievements</h2>
            <p className="sub">Completed learning paths, each verifiable on my Microsoft Learn profile.</p>
            <div className="grid g2">
              {msCerts.map((c) => (
                <figure className="cert ms" key={c.id}>
                  <a className="frame" href={`${MS}/print/${c.id}`} target="_blank" rel="noopener" aria-label={`Open the Microsoft Learn achievement: ${c.name}`}>
                    <img src={`/images/cert-ms-${c.img}.svg`} width={1000} height={747} loading="lazy"
                      alt={`Microsoft Learn certificate: ${c.name}, March 3, 2024`} />
                  </a>
                  <figcaption>
                    {c.name}, March 2024. <a className="link" href={`${MS}/print/${c.id}`} target="_blank" rel="noopener">View achievement →</a>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="sub" style={{ marginTop: 28, marginBottom: 0 }}>
              <b style={{ color: "#fff" }}>Training:</b> Edraak, February 2024. Introduction to Cyber Security, Cyber Security Attack Techniques,
              Introduction to Python Programming, Java Programming 3, Building Website Using WordPress.
            </p>
          </div>
        </section>

        <section id="about">
          <div className="wrap about">
            <div>
              <p className="eyebrow">About</p>
              <h2>Software engineer from Egypt</h2>
              <p>
                I write software in Python, C and TypeScript, and I study dentistry. My work spans AI systems, blockchain and crypto
                tooling, backend engineering and security. I read source code closely, which is how I found the
                ProFTPD issues, and I build the tools I need.
              </p>
              <p>
                I also write about architecture: my book Clean Layer Architecture lays out a layered design
                for AI systems, and my SIRA paper studies verifier-grounded self-improving agents.
              </p>
            </div>
            <dl>
              <dt>Languages</dt><dd>Python, C, TypeScript, JavaScript</dd>
              <dt>Focus</dt><dd>AI and LLM internals, blockchain, malware and security research, backend</dd>
              <dt>Studying</dt><dd>Dentistry</dd>
              <dt>Web</dt><dd>React, Next.js, NestJS, Tailwind CSS</dd>
              <dt>Tools</dt><dd>Docker, Git, Linux</dd>
              <dt>Spoken</dt><dd>Arabic, English, German</dd>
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
              <CvButton />
              <a className="btn s" href={GH}>GitHub</a>
              <a className="btn s" href={X}>X</a>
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
