import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Stack from "./_components/Stack";
import Work from "./_components/work/Work";
import Contact from "./_components/Contact";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Stack />
        <Work />
        <Contact />
      </main>
    </>
  );
}
