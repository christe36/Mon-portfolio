import { Box, Container, Stack, Text, Group, Anchor } from '@mantine/core';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <Box py={40}>
      <div className="footer-divider" />
      <Container size="lg">
        <Stack align="center" gap="lg">
          <Text style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>© {year}. {portfolioData.hero.name}</Text>
          <Group className="footer-links" justify="center">
            <Anchor href={portfolioData.hero.socials.github} target="_blank" rel="noopener noreferrer">GitHub</Anchor>
            <Anchor href={portfolioData.hero.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</Anchor>
            <Anchor href={`mailto:${portfolioData.hero.socials.email}`}>Email</Anchor>
          </Group>
        </Stack>
      </Container>
    </Box>
  );
}
