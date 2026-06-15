import { NavHeader } from "@/components/layout/NavHeader";
import { Hero } from "@/components/sections/Hero";
import { WorkLedger } from "@/components/sections/WorkLedger";
import { Testimonials } from "@/components/sections/Testimonials";
import { Timeline } from "@/components/sections/Timeline";
import { WorkWithMe } from "@/components/sections/WorkWithMe";
import styles from "./page.module.css";

/**
 * schema.org Person — structured data so search engines (and AI crawlers) read
 * the portfolio as a résumé: who, role, skills, employer, education, credential.
 */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Minh Tuan Pham",
  alternateName: "Tuan Pham",
  jobTitle: "Senior Backend Engineer",
  email: "mailto:phamminhtuan1999@gmail.com",
  url: "https://tuanpham.dev",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ho Chi Minh City",
    addressCountry: "VN",
  },
  worksFor: { "@type": "Organization", name: "Datahouse Asia" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Ho Chi Minh University of Technology",
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "certification",
    name: "AWS Certified Solutions Architect – Associate",
  },
  knowsAbout: [
    "Node.js",
    "NestJS",
    ".NET 8",
    "ASP.NET Core",
    "TypeScript",
    "AWS",
    "Microservices",
    "Event-Driven Architecture",
    "PostgreSQL",
    "Redis",
    "SQL Server",
    "Distributed Systems",
  ],
};

/**
 * The long-scroll personal portfolio:
 * nav → hero → work ledger → impact numbers → career timeline → footer,
 * with the floating menu dock riding along the bottom edge.
 */
export default function Home() {
  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <NavHeader />
      <Hero />
      <WorkLedger />
      <Testimonials />
      <Timeline />
      <WorkWithMe />
    </main>
  );
}
