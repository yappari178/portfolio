import { Footer } from "@/components/layout/Footer/Footer";
import { Header } from "@/components/layout/Header/Header";
import { About } from "@/components/sections/About/About";
import { Contact } from "@/components/sections/Contact/Contact";
import { Hero } from "@/components/sections/Hero/Hero";
import { Profile } from "@/components/sections/Profile/Profile";
import { Skills } from "@/components/sections/Skills/Skills";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        本文へスキップ
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Profile />
        {/* 01 Works（ステップ5） */}
        <Skills />
        {/* 03 This Site（ステップ8） */}
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
