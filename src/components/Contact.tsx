import { Box, Container, Stack, Title, Text, TextInput, Textarea, Button, Paper, Group, SimpleGrid, Card, Anchor } from '@mantine/core';
import { useForm } from '@mantine/form';
import { Send, Github, Linkedin, Mail, CheckCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import '../styles/animations.css';
import { portfolioData } from '../data/portfolioData';

export default function ContactSection() {
  const form = useForm({ initialValues: { name: '', email: '', message: '' } });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = async (values: typeof form.values) => {
    setSubmitted(true);
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string;

    try {
      await emailjs.send(serviceId, templateId, {
        from_name: values.name,
        from_email: values.email,
        message: values.message,
      }, publicKey);
      form.reset();
    } catch (err) {
      // keep simple: log error and leave form for retry
      // You can add UI feedback here if desired
      // eslint-disable-next-line no-console
      console.error('Email send error', err);
    } finally {
      // small delay for UX
      setTimeout(() => setSubmitted(false), 1200);
    }
  };

  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.contact-field, .pricing-card')) as HTMLElement[];
    items.forEach((el, idx) => el.dataset.index = String(idx));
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
    <Box py={80} id="contact" role="region" aria-labelledby="contact-title">
      <Container size="lg">
        {/* Pricing Section */}
        <Stack gap="xl" style={{ marginBottom: 60 }}>
          <Title style={{ textAlign: 'center' }}>Tarifs</Title>
          <Text style={{ textAlign: 'center', color: 'var(--muted)' }}>Chaque projet est unique, contactez-moi pour un devis précis.</Text>
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
            {portfolioData.pricing.map(plan => (
              <Card key={plan.id} p="lg" withBorder className="pricing-card">
                <Title order={4}>{plan.name}</Title>
                <Text style={{ fontSize: 20, fontWeight: 700, marginTop: 8 }}>{plan.price}</Text>
                <ul style={{ marginTop: 12 }}>
                  {plan.features.map((f, i) => <li key={i}><Text component="span">{f}</Text></li>)}
                </ul>
                <Button className="cta" component="a" href="#contact" style={{ marginTop: 12, width: '100%' }}>En savoir plus</Button>
              </Card>
            ))}
          </SimpleGrid>
        </Stack>

        {/* Contact Form Section */}
        <Stack gap="xl">
          <Title id="contact-title" style={{ textAlign: 'center' }}>Contact</Title>
          <Text style={{ textAlign: 'center' }}>Une question ? Contactez-moi !</Text>
          <Paper withBorder p="xl" className="contact-card" style={{ maxWidth: 600, margin: '0 auto', width: '100%' }}>
            <form onSubmit={form.onSubmit(handleSubmit)}>
              <div aria-live="polite" aria-atomic="true" className="sr-only">{submitted ? 'Message envoyé' : 'Formulaire prêt'}</div>
              <Stack>
                <div className="contact-field"><TextInput label="Nom" placeholder="Votre nom" {...form.getInputProps('name')} required /></div>
                <div className="contact-field"><TextInput label="Email" type="email" placeholder="votre@email.com" {...form.getInputProps('email')} required /></div>
                <div className="contact-field"><Textarea label="Message" placeholder="Votre message..." {...form.getInputProps('message')} rows={5} required /></div>
                <div className="contact-field">
                  <Button type="submit" className="cta submit-button" leftSection={submitted ? <CheckCircle size={18} /> : <Send size={18} />} fullWidth disabled={submitted}>
                    {submitted ? 'Message envoyé ✓' : 'Envoyer'}
                  </Button>
                </div>
              </Stack>
            </form>
          </Paper>
          
          {/* Social Links */}
          <Stack gap="xl" style={{ marginTop: 40 }}>
            <Text style={{ textAlign: 'center', fontWeight: 500 }}>Ou contactez-moi directement:</Text>
            <Group justify="center" gap="xl" style={{ flexWrap: 'wrap' }}>
              <Paper p="lg" withBorder style={{ textAlign: 'center', minWidth: 200 }}>
                <Group justify="center" gap="md" mb="md">
                  <Mail size={24} style={{ color: 'var(--accent)' }} />
                </Group>
                <Text fw={600}>Email</Text>
                <Anchor href={`mailto:${portfolioData.hero.socials.email}`} size="sm">{portfolioData.hero.socials.email}</Anchor>
              </Paper>
              <Paper p="lg" withBorder style={{ textAlign: 'center', minWidth: 200 }}>
                <Group justify="center" gap="md" mb="md">
                  <Github size={24} style={{ color: 'var(--accent)' }} />
                </Group>
                <Text fw={600}>GitHub</Text>
                <Anchor href={portfolioData.hero.socials.github} target="_blank" rel="noopener noreferrer" size="sm">Mon profil</Anchor>
              </Paper>
              <Paper p="lg" withBorder style={{ textAlign: 'center', minWidth: 200 }}>
                <Group justify="center" gap="md" mb="md">
                  <Linkedin size={24} style={{ color: 'var(--accent)' }} />
                </Group>
                <Text fw={600}>LinkedIn</Text>
                <Anchor href={portfolioData.hero.socials.linkedin} target="_blank" rel="noopener noreferrer" size="sm">Mon profil</Anchor>
              </Paper>
            </Group>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
