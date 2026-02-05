import { ChevronDown } from 'lucide-react';

export default function ScrollIndicator() {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="scroll-indicator" onClick={scrollToAbout}>
      <ChevronDown size={28} style={{ color: 'var(--accent)' }} />
    </div>
  );
}
