import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Projects from "./components/projects/Projects";
import Stack from "./_components/Stack";
import Contact from "./components/Contact";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
