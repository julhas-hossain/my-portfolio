import { useEffect, useState, useCallback } from 'react';
import {
  SITE,
  NAV_ITEMS,
  getProjectBySlug,
  buildHomeJsonLd,
  buildProjectJsonLd,
} from './data/portfolio';
import { useTheme } from './hooks/useTheme';
import { useRouter } from './hooks/useRouter';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { ResearchAndImpact } from './components/ResearchAndImpact';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectDetail } from './components/ProjectDetail';
import { ResumeDialog } from './components/ResumeDialog';

function parseProjectSlug(pathname) {
  const match = /^\/projects\/([^/]+)$/.exec(pathname);
  return match ? match[1] : null;
}

export default function App({ initialPath }) {
  const { theme, toggleTheme } = useTheme();
  const { path, navigate } = useRouter(initialPath);
  const [activeSection, setActiveSection] = useState('home');
  const [resumeOpen, setResumeOpen] = useState(false);

  const projectSlug = parseProjectSlug(path);
  const currentProject = projectSlug ? getProjectBySlug(projectSlug) : null;
  const isProjectPage = Boolean(currentProject);

  // Active section scroll spy on homepage
  useEffect(() => {
    if (typeof window === 'undefined' || isProjectPage) return undefined;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isProjectPage]);

  // Synchronize document title, canonical link, meta description, and JSON-LD on SPA navigation
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const ldData = currentProject
      ? buildProjectJsonLd(currentProject)
      : buildHomeJsonLd();

    if (currentProject) {
      document.title = `${currentProject.title} | ${SITE.name}`;
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute('content', currentProject.shortDescription);
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute('href', `${SITE.domain}/projects/${currentProject.slug}/`);
    } else {
      document.title = SITE.title;
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute('content', SITE.description);
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute('href', SITE.canonicalUrl);
    }

    const ldScript = document.getElementById('structured-data');
    if (ldScript) {
      ldScript.textContent = JSON.stringify(ldData);
    }
  }, [currentProject]);

  const handleNavigateSection = useCallback(
    (sectionId) => {
      if (isProjectPage) {
        navigate('/', { hash: sectionId, scrollTop: false });
      } else {
        setActiveSection(sectionId);
        const target = document.getElementById(sectionId);
        if (target) {
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
          window.history.replaceState({}, '', sectionId === 'home' ? '/' : `/#${sectionId}`);
        }
      }
    },
    [isProjectPage, navigate],
  );

  const handleOpenProject = useCallback(
    (slug) => {
      navigate(`/projects/${slug}/`, { scrollTop: true });
    },
    [navigate],
  );

  const handleBackToProjects = useCallback(() => {
    navigate('/', { hash: 'projects', scrollTop: false });
  }, [navigate]);

  return (
    <div className="min-h-screen bg-canvas text-ink-primary">
      <Navbar
        activeSection={activeSection}
        isProjectPage={isProjectPage}
        onNavigateSection={handleNavigateSection}
        onOpenResume={() => setResumeOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {currentProject ? (
          <ProjectDetail
            project={currentProject}
            onBackToProjects={handleBackToProjects}
            onOpenProject={handleOpenProject}
          />
        ) : (
          <>
            <Hero
              onExploreProjects={() => handleNavigateSection('projects')}
              onOpenResume={() => setResumeOpen(true)}
            />
            <About />
            <Experience />
            <Projects onOpenProject={handleOpenProject} />
            <Skills />
            <ResearchAndImpact />
            <Contact onOpenResume={() => setResumeOpen(true)} />
          </>
        )}
      </main>

      <Footer onNavigateSection={handleNavigateSection} />

      <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
