import { useEffect, useMemo, useState } from 'react';
import { content } from './data/content';
import { useActiveSection } from './hooks/useActiveSection';
import { Navbar } from './components/Navbar';
import { SideNav } from './components/SideNav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const sectionIds = useMemo(() => content.sections.map((s) => s.id), []);
  const activeId = useActiveSection(sectionIds);
  const [selectedProject, setSelectedProject] = useState(null);
  const [theme, setTheme] = useState(() => {
    return window.localStorage.getItem('pia-theme') || 'light';
  });

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('pia-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        sections={content.sections}
        activeId={activeId}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <SideNav sections={content.sections} activeId={activeId} />

      <main id="main-content">
        <Hero profile={content.profile} hero={content.hero} />
        <About about={content.about} profile={content.profile} />
        <Projects projects={content.projects} onSelectProject={setSelectedProject} />
        <Experience experience={content.experience} />
        <Skills skills={content.skills} />
        <Certifications certifications={content.certifications} />
        <Contact contact={content.contact} profile={content.profile} />
      </main>

      <Footer name={content.profile.name} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default App;
