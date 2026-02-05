import { Box, Container, SimpleGrid, Card, Title, Text, Group, Button } from '@mantine/core';
import '../styles/animations.css';
import { useEffect } from 'react';

const plans = [
  {
    id: 'basic',
    name: 'Site Vitrine (Basic)',
    price: '400€',
    features: ['Design responsive', '1-3 pages', 'Formulaire de contact', 'SEO de base'],
  },
  {
    id: 'standard',
    name: 'Site Pro (Standard)',
    price: '900€',
    features: ['Design personnalisé', 'Pages illimitées', 'CMS léger', 'Optimisation performance'],
  },
  {
    id: 'premium',
    name: 'Application Web (Premium)',
    price: 'À partir de 2500€',
    features: ['Architecture complète', 'API & Auth', 'Tests & CI/CD', 'Maintenance 3 mois'],
  },
];

export default function Pricing() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.pricing-card')) as HTMLElement[];
    items.forEach((el, idx) => el.dataset.index = String(idx));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target as HTMLElement;
          const idx = Number(el.dataset.index ?? 0);
          el.style.transitionDelay = `${idx * 70}ms`;
          setTimeout(() => el.classList.add('reveal'), idx * 70);
        }
      });
    }, { threshold: 0.08 });
    items.forEach(i => obs.observe(i));
    return () => obs.disconnect();
  }, []);

  return (
    <Box py={80} id="pricing">
      <Container size="lg">
        <Title style={{ textAlign: 'center' }}>Tarifs</Title>
        <Text style={{ textAlign: 'center', color: 'var(--muted)' }}>Tarifs indicatifs — chaque projet est différent, contactez-moi pour un devis précis.</Text>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg" style={{ marginTop: 24 }}>
          {plans.map(plan => (
            <Card key={plan.id} p="lg" withBorder className="pricing-card">
              <Title order={4}>{plan.name}</Title>
              <Text style={{ fontSize: 20, fontWeight: 700, marginTop: 8 }}>{plan.price}</Text>
              <ul style={{ marginTop: 12 }}>
                {plan.features.map((f, i) => <li key={i}><Text component="span">{f}</Text></li>)}
              </ul>
              <Group justify="flex-end" style={{ marginTop: 12 }}>
                <Button className="cta" component="a" href="#contact">Me contacter</Button>
              </Group>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
