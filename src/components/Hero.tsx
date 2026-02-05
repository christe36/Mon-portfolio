import { Box, Container, Stack, Avatar, Title, Text, Button, Group, ActionIcon } from '@mantine/core';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ScrollIndicator from './ScrollIndicator';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import '../styles/animations.css';

export default function HeroSection() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.hero-item')) as HTMLElement[];
    items.forEach((el, idx) => {
      el.dataset.index = String(idx);
    });
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target as HTMLElement;
          const idx = Number(el.dataset.index ?? 0);
          el.style.transitionDelay = `${idx * 80}ms`;
          setTimeout(() => el.classList.add('reveal'), idx * 80);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(i => obs.observe(i));
    return () => obs.disconnect();
  }, []);

  return (
    <Box id="hero" role="region" aria-labelledby="hero-title" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 80, paddingBottom: 80 }}>
      <Container size="lg">
        <Stack align="center" gap="xl">
          <motion.div className="hero-item" initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6 }}>
            <Avatar src={portfolioData.hero.avatar} alt={`${portfolioData.hero.name} avatar`} size={180} radius="50%" className="hero-avatar" />
          </motion.div>
          <motion.div className="hero-item" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08 }}>
            <Stack align="center" gap="md">
              <Title id="hero-title" className="hero-gradient">{portfolioData.hero.name}</Title>
              <Title order={2} style={{ color: 'var(--accent)', fontSize: 28 }}>{portfolioData.hero.title}</Title>
              <Text className="hero-description" style={{ maxWidth: 720, textAlign: 'center' }}>{portfolioData.hero.description}</Text>
            </Stack>
          </motion.div>
          <motion.div className="hero-item" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.14 }}>
            <Group gap="xl" justify="center">
              {portfolioData.hero.stats?.map((stat, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 + i * 0.06 }}>
                  <Stack align="center" gap={4}>
                    <Title order={3} style={{ color: 'var(--accent)', fontSize: 28 }}>{stat.value}</Title>
                    <Text size="sm" c="dimmed">{stat.label}</Text>
                  </Stack>
                </motion.div>
              ))}
            </Group>
          </motion.div>
          <motion.div className="hero-item" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.22 }}>
            <Group gap="md">
              <Button component="a" href={portfolioData.hero.cvUrl} leftSection={<Download size={20} />} className="cta hero-cta">Télécharger CV</Button>
              <ActionIcon component="a" href={portfolioData.hero.socials.github} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub" className="social-icon github" size="lg" radius="md" variant="default"><Github size={24} /></ActionIcon>
              <ActionIcon component="a" href={portfolioData.hero.socials.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn" className="social-icon linkedin" size="lg" radius="md" variant="default"><Linkedin size={24} /></ActionIcon>
              <ActionIcon component="a" href={`mailto:${portfolioData.hero.socials.email}`} title="Email" aria-label="Envoyer un email" className="social-icon email" size="lg" radius="md" variant="default"><Mail size={24} /></ActionIcon>
            </Group>
          </motion.div>
        </Stack>
      </Container>
      <ScrollIndicator />
    </Box>
  );
}
