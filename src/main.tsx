import { Hero } from "./modules/Hero/Hero";
import { Gallery } from "./modules/Gallery/Gallery";
import { Homes } from "./modules/Homes/Homes";
import { Life } from "./modules/Life/Life";
import { Steps } from "./modules/Steps/Steps";
import { Stories } from "./modules/Stories/Stories";
import { FAQ } from "./modules/FAQ/FAQ";
import { Footer } from "./modules/Footer/Footer";
import { useState, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { setupMotion } from "./motion";
import "./style.css";
function App() {
  const [home, choose] = useState("Both cottages");
  useLayoutEffect(setupMotion, []);
  return (
    <>
      <Hero />
      <main>
        <Gallery />
        <Homes choose={choose} />
        <Life />
        <Steps />
        <Stories />
        <FAQ />
      </main>
      <Footer home={home} choose={choose} />
      <div className="meter" />
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
