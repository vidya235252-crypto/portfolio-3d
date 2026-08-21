import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import FeaturedProject from "./sections/FeaturedProject";
import OtherProjects from "./sections/OtherProjects";
import Certifications from "./sections/Certifications";
import DSA from "./sections/DSA";
import Blog from "./sections/Blog";
import Contact from "./sections/Contact";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}

      <div className="grid-texture" aria-hidden="true" />
      <Cursor />
      <Nav />

      <main>
        <Hero />
        <About />
        <Skills />
        <FeaturedProject />
        <OtherProjects />
        <Certifications />
        <DSA />
        <Blog />
      </main>

      <Contact />
    </>
  );
}
