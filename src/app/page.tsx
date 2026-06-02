import { NavHeader } from "@/components/layout/NavHeader";
import { Hero } from "@/components/sections/Hero";
import { WorkLedger } from "@/components/sections/WorkLedger";
import { Testimonials } from "@/components/sections/Testimonials";
import { Timeline } from "@/components/sections/Timeline";
import { WorkWithMe } from "@/components/sections/WorkWithMe";
import styles from "./page.module.css";

/**
 * The long-scroll personal portfolio:
 * nav → hero → work ledger → testimonials → career timeline → footer,
 * with the floating menu dock riding along the bottom edge.
 */
export default function Home() {
  return (
    <main className={styles.page}>
      <NavHeader />
      <Hero />
      <WorkLedger />
      <Testimonials />
      <Timeline />
      <WorkWithMe />
    </main>
  );
}
