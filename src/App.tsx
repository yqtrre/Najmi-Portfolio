/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  NAV_ITEMS,
  PROJECTS,
  type PageId,
  type ProjectItem,
} from './data/portfolio';
import { Layout } from './components/Layout';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { EducationPage } from './pages/EducationPage';
import { SkillsPage } from './pages/SkillsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResumePage } from './pages/ResumePage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES = new Set<PageId>(NAV_ITEMS.map((item) => item.id));

function parsePageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (raw === '' || raw === 'home') return 'home';
  if (VALID_PAGES.has(raw as PageId)) return raw as PageId;
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    parsePageFromHash()
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2000);
  }, []);

  const handleNavigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    function onHashChange() {
      const next = parsePageFromHash();
      setCurrentPage(next);
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = NAV_ITEMS.find((item) => item.id === currentPage);
    if (meta) {
      document.title = meta.title;
    }
  }, [currentPage]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <>
      <Layout
        currentPage={currentPage}
        onNavigate={handleNavigate}
        toastMessage={toastMessage}
      >
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenProject={setSelectedProject}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'education' && <EducationPage />}
        {currentPage === 'skills' && <SkillsPage onNavigate={handleNavigate} />}
        {currentPage === 'projects' && (
          <ProjectsPage onOpenProject={setSelectedProject} />
        )}
        {currentPage === 'resume' && (
          <ResumePage onNavigate={handleNavigate} onShowToast={showToast} />
        )}
        {currentPage === 'contact' && <ContactPage onShowToast={showToast} />}
      </Layout>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onContact={() => handleNavigate('contact')}
        allProjects={PROJECTS}
      />
    </>
  );
}
