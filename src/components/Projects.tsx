import { Box, Container, Stack, Grid, Card, Title, Text, Badge, Button, Group } from '@mantine/core';
import { portfolioData } from '../data/portfolioData';
import { Github, ExternalLink } from 'lucide-react';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import '../styles/animations.css';

export default function ProjectsSection() {
  
  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.project-card')) as HTMLElement[];
    items.forEach((el, idx) => el.dataset.index = String(idx));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target as HTMLElement;
          const idx = Number(el.dataset.index ?? 0);
          el.style.transitionDelay = `${idx * 80}ms`;
          setTimeout(() => el.classList.add('reveal'), idx * 80);
        }
      });
    }, { threshold: 0.08 });
    items.forEach(i => obs.observe(i));
    return () => obs.disconnect();
  }, []);

  const filtered = portfolioData.projects;

  return (
    <Box py={80} id="projects" role="region" aria-labelledby="projects-title">
      <Container size="lg">
        <Stack gap="xl">
          <Title id="projects-title" style={{ textAlign: 'center' }}>Projets</Title>
          {/* search and tag filters removed per user request for a cleaner view */}
          <Grid>
            {filtered.map(project => (
              <Grid.Col key={project.id} span={{ base: 12, sm: 6, md: 4 }}>
                <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                  <Card withBorder className="project-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Card.Section style={{ position: 'relative', overflow: 'hidden' }}>
                    <img src={project.image} alt={project.title} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(139,92,246,0.9)', padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
                      {project.status}
                    </div>
                    <div className="project-overlay">
                      <div>
                        <Title order={4} style={{ color: 'white' }}>{project.title}</Title>
                        <Text style={{ color: 'white', marginTop: 6, fontSize: 13 }}>{project.description}</Text>
                        <Group style={{ marginTop: 10 }}>
                          <Button component="a" href={project.github} target="_blank" rel="noopener noreferrer" variant="light" size="xs"><Github size={16} /></Button>
                          <Button component="a" href={project.demo} target="_blank" rel="noopener noreferrer" variant="light" size="xs"><ExternalLink size={16} /></Button>
                        </Group>
                      </div>
                    </div>
                  </Card.Section>
                  <Stack p="sm" style={{ flex: 1 }}>
                    <Group justify="space-between">
                      <Title order={4}>{project.title}</Title>
                      <Text size="xs" c="dimmed">{project.date}</Text>
                    </Group>
                    <Text style={{ flex: 1 }}>{project.description}</Text>
                    <Group>{project.stack.map(tech => <Badge key={tech} size="sm">{tech}</Badge>)}</Group>
                  </Stack>
                  </Card>
                </motion.div>
              </Grid.Col>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}
