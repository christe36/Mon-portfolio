import { Container, Stack, Title, Text, Grid, Group, Paper } from '@mantine/core';
import { Timeline } from '@mantine/core';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useEffect } from 'react';
import '../styles/animations.css';

export default function TimelineSection() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.timeline-item')) as HTMLElement[];
    if (!items.length) return;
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
    <Container size="lg" py={80} id="timeline" role="region" aria-labelledby="timeline-title">
      <Stack gap="xl">
        <Title id="timeline-title" style={{ textAlign: 'center' }}>Parcours</Title>
        <Grid>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Group mb="md">
              <Briefcase size={24} />
              <Title order={3}>Expériences</Title>
            </Group>
            <Timeline active={-1}>
              {portfolioData.timeline.experiences.map((exp, i) => (
                <div key={i} className="timeline-item" data-index={i}>
                  <Timeline.Item>
                    <Paper p="md" withBorder>
                      <Title order={4}>{exp.title}</Title>
                      <Group gap={6} mt={6}>
                        <Briefcase size={16} style={{ color: 'var(--accent)' }} />
                        <Text fw={600}>{exp.company}</Text>
                      </Group>
                      <Group gap={6} mt={6}>
                        <MapPin size={16} style={{ color: 'var(--accent-light)' }} />
                        <Text size="sm">{exp.location}</Text>
                      </Group>
                      <Group gap={6} mt={6}>
                        <Calendar size={16} style={{ color: 'var(--accent)' }} />
                        <Text size="sm" c="dimmed">{exp.period}</Text>
                      </Group>
                      <Text mt={10} size="sm">{exp.description}</Text>
                    </Paper>
                  </Timeline.Item>
                </div>
              ))}
            </Timeline>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Group mb="md">
              <GraduationCap size={24} />
              <Title order={3}>Formation</Title>
            </Group>
            <Timeline active={-1}>
              {portfolioData.timeline.education.map((edu, i) => (
                <div key={i} className="timeline-item" data-index={i}>
                  <Timeline.Item>
                    <Paper p="md" withBorder>
                      <Title order={4}>{edu.degree}</Title>
                      <Group gap={6} mt={6}>
                        <GraduationCap size={16} style={{ color: '#06b6d4' }} />
                        <Text fw={600}>{edu.school}</Text>
                      </Group>
                      <Group gap={6} mt={6}>
                        <Calendar size={16} style={{ color: '#06b6d4' }} />
                        <Text size="sm" c="dimmed">{edu.period}</Text>
                      </Group>
                      <Text mt={10} size="sm">{edu.description}</Text>
                    </Paper>
                  </Timeline.Item>
                </div>
              ))}
            </Timeline>
          </Grid.Col>
        </Grid>
      </Stack>
    </Container>
  );
}

