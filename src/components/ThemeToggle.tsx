import { ActionIcon, useMantineColorScheme } from '@mantine/core';
import { Moon, Sun } from 'lucide-react';
import '../styles/animations.css';

export default function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  return (
    <ActionIcon onClick={toggleColorScheme} className="theme-toggle" title="Basculer thème">
      {colorScheme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
    </ActionIcon>
  );
}
