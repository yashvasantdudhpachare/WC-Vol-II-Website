import { Cursor } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Hero } from "./sections/Hero";
import { Intro } from "./sections/Intro";
import { Timeline } from "./sections/Timeline";
import { PullQuote } from "./sections/PullQuote";
import { AECOMap } from "./sections/AECOMap";
import { Shifts } from "./sections/Shifts";
import { Fundamentals } from "./sections/Fundamentals";
import { Research } from "./sections/Research";
import { Refinement } from "./sections/Refinement";
import { Delivery } from "./sections/Delivery";
import { Process } from "./sections/Process";
import { FAQs } from "./sections/FAQs";
import { Footer } from "./sections/Footer";
import { useScrollSpy } from "./hooks/useScrollSpy";

export default function App() {
  const active = useScrollSpy();

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <Cursor />
      <Nav activeSection={active} />

      <main className="relative">
        <Hero />
        <Intro />
        <Timeline />
        <PullQuote />
        <AECOMap />
        <Shifts />
        <Fundamentals />
        <Research />
        <Refinement />
        <Delivery />
        <Process />
        <FAQs />
      </main>

      <Footer />
    </div>
  );
}
