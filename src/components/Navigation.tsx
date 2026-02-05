import { Box, Container, Group, Title, Button, Drawer, Burger, Stack } from '@mantine/core';
import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Navigation() {
  const [opened, setOpened] = useState(false);
  const [active, setActive] = useState<string>('hero');
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // scroll-spy to set active section
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section, [id]')) as HTMLElement[];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setActive(e.target.id || '');
        }
      });
    }, { threshold: 0.4 });
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // reveal nav on mount
  useEffect(() => {
    const el = document.querySelector('.nav-glass') as HTMLElement | null;
    if (el) requestAnimationFrame(() => el.classList.add('reveal'));
  }, []);

  return (
    <Box className="nav-glass" role="navigation" aria-label="Main navigation" style={{ position: 'sticky', top: 10, zIndex: 1000, backdropFilter: 'saturate(120%) blur(6px)', margin: '8px' }}>
      <Container size="lg">
        <Group style={{ justifyContent: 'space-between', alignItems: 'center', padding: '8px 0' }}>
          <Burger opened={opened} aria-label={opened ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setOpened(o => !o)} />
          <Title order={3} style={{ margin: 0 }}>Portfolio</Title>
          <Group className="nav-desktop">
           
            <Button data-active={active === 'about'} aria-current={active === 'about' ? 'page' : undefined} variant="subtle" onClick={() => scrollToSection('about')} style={{ borderBottom: active === 'about' ? '2px solid var(--accent)' : 'none', color: active === 'about' ? 'var(--accent)' : 'inherit' }}>À propos</Button>
            <Button data-active={active === 'projects'} aria-current={active === 'projects' ? 'page' : undefined} variant="subtle" onClick={() => scrollToSection('projects')} style={{ borderBottom: active === 'projects' ? '2px solid var(--accent)' : 'none', color: active === 'projects' ? 'var(--accent)' : 'inherit' }}>Projets</Button>
            <Button data-active={active === 'timeline'} aria-current={active === 'timeline' ? 'page' : undefined} variant="subtle" onClick={() => scrollToSection('timeline')} style={{ borderBottom: active === 'timeline' ? '2px solid var(--accent)' : 'none', color: active === 'timeline' ? 'var(--accent)' : 'inherit' }}>Parcours</Button>
            <Button data-active={active === 'contact'} aria-current={active === 'contact' ? 'page' : undefined} variant="subtle" onClick={() => scrollToSection('contact')} style={{ borderBottom: active === 'contact' ? '2px solid var(--accent)' : 'none', color: active === 'contact' ? 'var(--accent)' : 'inherit' }}>Contact</Button>
            <ThemeToggle />
          </Group>

          <Group className="nav-mobile">
          
            
          </Group>
        </Group>
      </Container>

      <Drawer opened={opened} onClose={() => setOpened(false)} padding="m" position="left" size="m" aria-label="Mobile navigation">
        <Stack>
          <Button ref={(el) => { if (opened && el) el.focus(); }} variant="subtle" aria-current={active === 'about' ? 'page' : undefined} onClick={() => { setOpened(false); scrollToSection('about'); }}>À propos</Button>
          <Button variant="subtle" aria-current={active === 'projects' ? 'page' : undefined} onClick={() => { setOpened(false); scrollToSection('projects'); }}>Projets</Button>
          <Button variant="subtle" aria-current={active === 'timeline' ? 'page' : undefined} onClick={() => { setOpened(false); scrollToSection('timeline'); }}>Parcours</Button>
          <Button variant="subtle" aria-current={active === 'contact' ? 'page' : undefined} onClick={() => { setOpened(false); scrollToSection('contact'); }}>Contact</Button>
        </Stack>
      </Drawer>
    </Box>
  );
}
