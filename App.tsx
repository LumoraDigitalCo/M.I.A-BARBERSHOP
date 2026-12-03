import { useEffect } from "react";
import { MobileBar, Rail } from "./components/Rail";
import { Blade, Footer, Hero, Menu, Reviews, Visit } from "./components/Sections";

export default function App() {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    nodes.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grain min-h-screen bg-bone font-sans text-ink antialiased">
      <Rail />
      <main className="lg:pl-60">
        <Hero />
        <Blade />
        <Menu />
        <Reviews />
        <Visit />
        <Footer />
      </main>
      <MobileBar />
    </div>
  );
}
