export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mohamed Sarhan",
    jobTitle: "Software Engineer",
    description: "Software engineer and researcher in AI, blockchain, malware and security. Dental student. Author of Clean Layer Architecture.",
    sameAs: ["https://github.com/Mohamed2007Sarhan", "https://x.com/MohamedSarh8", "https://www.linkedin.com/in/mohamed-sarhan-a18530383"],
    email: "prof7mohamedsarhan@gmail.com",
    address: { "@type": "PostalAddress", addressCountry: "EG" },
    knowsAbout: ["Software engineering", "Blockchain", "Security research", "Python", "C", "TypeScript", "LLM internals"],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
