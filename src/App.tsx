import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProgramsSection } from './components/ProgramsSection';
import { CampusLifeAndRadio } from './components/CampusLifeAndRadio';
import { AdmissionsPortal } from './components/AdmissionsPortal';
import { NewsAndEvents } from './components/NewsAndEvents';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProgramDetailModal } from './components/ProgramDetailModal';
import { NewsDetailModal } from './components/NewsDetailModal';
import { Program, NewsItem } from './types';
import { SCHOOL_INFO } from './data/schoolData';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleOpenEnrollment = () => {
    setActiveTab('admissions');
    const admissionsEl = document.getElementById('admissions');
    if (admissionsEl) {
      admissionsEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExplorePrograms = () => {
    setActiveTab('programs');
    const progEl = document.getElementById('programs');
    if (progEl) {
      progEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenAbout = () => {
    setActiveTab('about');
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleApplyForProgram = (_programId: string) => {
    handleOpenEnrollment();
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 selection:bg-amber-400 selection:text-emerald-950">
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenEnrollment={handleOpenEnrollment}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content Area based on Tab & Scroll */}
      <main>
        {/* Render Hero on Home Tab */}
        {activeTab === 'home' && (
          <Hero
            onExplorePrograms={handleExplorePrograms}
            onOpenEnrollment={handleOpenEnrollment}
            onOpenAbout={handleOpenAbout}
          />
        )}

        {/* Render Sections based on Active Tab or All for Home */}
        {(activeTab === 'home' || activeTab === 'about') && (
          <AboutSection />
        )}

        {(activeTab === 'home' || activeTab === 'programs') && (
          <ProgramsSection
            onSelectProgram={(program) => setSelectedProgram(program)}
            searchQuery={searchQuery}
          />
        )}

        {(activeTab === 'home' || activeTab === 'radio') && (
          <CampusLifeAndRadio />
        )}

        {(activeTab === 'home' || activeTab === 'admissions') && (
          <AdmissionsPortal />
        )}

        {(activeTab === 'home' || activeTab === 'news') && (
          <NewsAndEvents
            onSelectNews={(news) => setSelectedNews(news)}
          />
        )}

        {(activeTab === 'home' || activeTab === 'contact') && (
          <ContactSection />
        )}
      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenEnrollment={handleOpenEnrollment}
      />

      {/* Modals */}
      <ProgramDetailModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onApplyForProgram={handleApplyForProgram}
      />

      <NewsDetailModal
        news={selectedNews}
        onClose={() => setSelectedNews(null)}
      />
    </div>
  );
}
