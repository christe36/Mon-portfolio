import React, { Suspense } from 'react';
import { MantineProvider, AppShell, Loader, Center } from '@mantine/core';
const HeroSection = React.lazy(() => import('./components/Hero'));
const ProjectsSection = React.lazy(() => import('./components/Projects'));
import AboutSection from './components/About';
import ExpertiseSection from './components/Expertise';
import TimelineSection from './components/Timeline';
import ContactSection from './components/Contact';
import Footer from './components/Footer';
import Navigation from './components/Navigation';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <MantineProvider>
      <AppShell padding="md" styles={{ main: { paddingTop: 12, background: 'transparent' } }}>
        <Navigation />
        <AppShell.Main>
          <main style={{ paddingTop: 8 }}>
            <Suspense fallback={<Center style={{ padding: 36 }}><Loader /></Center>}>
              <HeroSection />
            </Suspense>
            <AboutSection />
            <ExpertiseSection />
            <Suspense fallback={<Center style={{ padding: 36 }}><Loader /></Center>}>
              <ProjectsSection />
            </Suspense>
            <TimelineSection />
            <ContactSection />
            <Footer />
          </main>
        </AppShell.Main>
        <ScrollToTop />
      </AppShell>
    </MantineProvider>
  );
}
