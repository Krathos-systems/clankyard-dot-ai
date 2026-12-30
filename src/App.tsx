import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { Aegis } from "./sections/Aegis";
import { Features } from "./sections/Features";
import { Film } from "./sections/Film";
import { GoodToKnow } from "./sections/GoodToKnow";
import { Hero } from "./sections/Hero";
import { HowItWorks } from "./sections/HowItWorks";
import { Security } from "./sections/Security";

export default function App() {
  return (
    <div id="top">
      <Nav />
      <main>
        <Hero />
        <Features />
        <Film />
        <HowItWorks />
        <Security />
        <Aegis />
        <GoodToKnow />
      </main>
      <Footer />
    </div>
  );
}
