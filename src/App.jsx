import Snow from "./components/Snow";
import Navbar from "./components/NavBar";
import Hero from "./sections/Hero";
import Work from "./sections/Work";
import { Skills, Certifications, Achievements, Resume } from "./sections/Profile";
import Contact, { Footer } from "./sections/Contact";

export default function App() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Navbar />
      <Snow />
      <main>
        <Hero />
        <Work />
        <Skills />
        <Certifications />
        <Achievements />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
