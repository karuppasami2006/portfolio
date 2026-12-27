import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { OtherProjects } from './components/OtherProjects';
import { Services } from './components/Services';
import { Workflow } from './components/Workflow';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#0B0D0F] text-[#F5F7F5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#B7F34A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0D0F]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <OtherProjects />
        <Services />
        <Workflow />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
