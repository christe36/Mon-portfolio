import { Container, Stack, Title, Text, Group, Badge, Paper, SimpleGrid } from '@mantine/core';
import { portfolioData } from '../data/portfolioData';
import { useEffect } from 'react';
import '../styles/animations.css';
import { SiReact, SiTypescript, SiNodedotjs, SiNextdotjs, SiTailwindcss, SiPostgresql, SiDocker, SiVite } from 'react-icons/si';

const techIcons: { [key: string]: any } = {
  react: SiReact,
  typescript: SiTypescript,
  'node.js': SiNodedotjs,
  'next.js': SiNextdotjs,
  'tailwind css': SiTailwindcss,
  postgresql: SiPostgresql,
  docker: SiDocker,
  vite: SiVite,
};

export default function AboutSection() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.skill-card, .tech-card')) as HTMLElement[];
    if (!items.length) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target as HTMLElement;
          const idx = Number(el.dataset.index ?? 0);
          el.style.transitionDelay = `${idx * 60}ms`;
          setTimeout(() => el.classList.add('reveal'), idx * 60);
        }
      });
    }, { threshold: 0.08 });

    items.forEach(i => obs.observe(i));
    return () => obs.disconnect();
  }, []);

  return (
    <Container size="lg" py={80} id="about" role="region" aria-labelledby="about-title">
      <Stack gap="xl">
        <Title id="about-title" order={2} style={{ textAlign: 'center' }}>À propos</Title>
        <Text style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto' }}>{portfolioData.about.description}</Text>
        <Group justify="center">
          {portfolioData.about.skills.map((skill, idx) => (
            <Badge key={skill} className="skill-card" data-index={idx} style={{ cursor: 'default' }}>{skill}</Badge>
          ))}
        </Group>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg" style={{ marginTop: 24 }}>
          {portfolioData.about.techStack.map((tech, idx) => {
            const key = tech.name.toLowerCase();
            const Icon = techIcons[key] || SiReact;
            return (
              <Paper key={tech.name} p="md" withBorder className="tech-card" data-index={idx} style={{ textAlign: 'center', cursor: 'default' }}>
                <Icon className="tech-icon" style={{ fontSize: 36, margin: '0 auto', color: 'var(--accent)' }} />
                <Text mt={12} fw={500}>{tech.name}</Text>
              </Paper>
            );
          })}
        </SimpleGrid>
      </Stack>
    </Container>
  );
}
