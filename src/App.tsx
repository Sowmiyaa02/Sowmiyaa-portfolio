import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import type { ProjectItem } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedTopic, setSelectedTopic] = useState('');

  const scrollToContactWithTopic = (topic: string) => {
    setSelectedTopic(topic);
    setSelectedProject(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#12182B]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services onInquireService={scrollToContactWithTopic} />
        <Projects onSelectProject={setSelectedProject} />
        <Skills />
        <Contact selectedTopic={selectedTopic} />
      </main>
      <Footer />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDiscussProject={(title) =>
          scrollToContactWithTopic(`Project Inquiry — Similar to ${title}`)
        }
      />
    </div>
  );
}
