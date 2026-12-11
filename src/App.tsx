
import { Header } from "./components/Header";
import { Home } from "./modules/home";
import { About } from "./modules/about";
import { Skills } from "./modules/skills";
import { Experience } from "./modules/experience";
import { Projects } from "./modules/projects";
import { Education } from "./modules/education";
import { Footer } from "./components/Footer";
import { Contact } from "./modules/contact";
import { Development } from "./modules/development";

function App() {
  return (
    <>
      <Header />

      <main>
        <Home />
        <About />
        <Skills />
        <Development />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;