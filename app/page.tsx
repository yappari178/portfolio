import { Header } from "@/components/layout/Header/Header";
import { Hero } from "@/components/sections/Hero/Hero";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        本文へスキップ
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
      </main>
    </>
  );
}
