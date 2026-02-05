import { Container, Stack, Title, Paper, Text, Group, Progress, SimpleGrid } from '@mantine/core';
import { portfolioData } from '../data/portfolioData';
import { useEffect } from 'react';
import '../styles/animations.css';
import { SiReact, SiNodedotjs, SiGit, SiAmazon } from 'react-icons/si';

const categoryIcons: { [key: string]: any } = {
  'Frontend': SiReact,
  'Backend': SiNodedotjs,
  'Database': SiReact,
  'DevOps': SiGit,
  'Cloud': SiAmazon,
};

export default function ExpertiseSection() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.expertise-card')) as HTMLElement[];
    if (!items.length) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target as HTMLElement;
          const idx = Number(el.dataset.index ?? 0);
          el.style.transitionDelay = `${idx * 100}ms`;
          setTimeout(() => el.classList.add('reveal'), idx * 100);
        }
      });
    }, { threshold: 0.08 });

    items.forEach(i => obs.observe(i));
    return () => obs.disconnect();
  }, []);

  return (
    <Container size="lg" py={80} id="expertise">
      <Stack gap="xl">
        <Title style={{ textAlign: 'center' }}>Expertise</Title>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
          {portfolioData.about.expertise?.map((exp, idx) => {
            const Icon = categoryIcons[exp.category] || SiReact;
            return (
              <Paper key={exp.category} p="lg" withBorder className="expertise-card" data-index={idx}>
                <Group gap="md" mb="md">
                  <Icon style={{ fontSize: 32, color: 'var(--accent)' }} />
                  <div>
                    <Title order={4}>{exp.category}</Title>
                    <Text size="sm" c="dimmed">{exp.percentage}%</Text>
                  </div>
                </Group>
                <Progress value={exp.percentage} style={{ marginBottom: 12 }} />
                <Group gap={6}>
                  {exp.skills.map(skill => (
                    <Text key={skill} size="xs" style={{ background: 'rgba(139,92,246,0.1)', padding: '4px 8px', borderRadius: 4 }}>
                      {skill}
                    </Text>
                  ))}
                </Group>
              </Paper>
            );
          })}
        </SimpleGrid>
      </Stack>
    </Container>
  );
}
