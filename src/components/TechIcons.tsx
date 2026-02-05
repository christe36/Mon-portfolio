import React from 'react';

export const ReactIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 256 256" width="28" height="28" {...props}>
    <g fill="none" stroke="#61DAFB" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="128" cy="128" rx="88" ry="40" transform="rotate(30 128 128)" />
      <ellipse cx="128" cy="128" rx="88" ry="40" transform="rotate(-30 128 128)" />
      <ellipse cx="128" cy="128" rx="88" ry="40" />
      <circle cx="128" cy="128" r="10" fill="#61DAFB" stroke="none" />
    </g>
  </svg>
);

export const TypeScriptIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="28" height="28" {...props}>
    <rect width="24" height="24" rx="3" fill="#3178C6" />
    <path d="M7 8h2v8H7zM11 8h6v2h-4v1h3v2h-3v3h-2z" fill="#fff" />
  </svg>
);

export const NodeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 256 256" width="28" height="28" {...props}>
    <path d="M128 24l88 50v108l-88 50-88-50V74z" fill="#83CD29" />
    <path d="M128 40l64 36v72l-64 36-64-36V76z" fill="#3C873A" opacity="0.9" />
  </svg>
);

export const DockerIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 64" width="28" height="28" {...props}>
    <rect x="2" y="26" width="60" height="20" rx="2" fill="#2496ED" />
    <g fill="#FFF">
      <rect x="6" y="30" width="6" height="6" rx="1" />
      <rect x="14" y="30" width="6" height="6" rx="1" />
      <rect x="22" y="30" width="6" height="6" rx="1" />
      <rect x="30" y="30" width="6" height="6" rx="1" />
    </g>
  </svg>
);

export const PostgresIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="28" height="28" {...props}>
    <circle cx="12" cy="12" r="10" fill="#336791" />
    <path d="M6 12c0-3 6-6 6-6s6 3 6 6-2 6-6 6-6-3-6-6z" fill="#fff" opacity="0.14" />
  </svg>
);

export const ViteIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="28" height="28" {...props}>
    <path d="M2 22L12 2l10 20H2z" fill="#646CFF" />
    <path d="M12 6l4 8h-8l4-8z" fill="#fff" opacity="0.9" />
  </svg>
);

export const HTMLIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="28" height="28" {...props}>
    <path d="M2 2l2 20h12l2-20H2z" fill="#E34C26" />
    <path d="M6 6h12v2H6V6zm0 4h8v2H6v-2zm0 4h10v2H6v-2z" fill="#fff" opacity="0.9" />
  </svg>
);

export const CSSIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="28" height="28" {...props}>
    <path d="M2 2l2 20h12l2-20H2z" fill="#1572B6" />
    <path d="M6 6h12v2H6V6zm0 4h8v2H6v-2zm0 4h10v2H6v-2z" fill="#fff" opacity="0.9" />
  </svg>
);

export const NextIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="28" height="28" {...props}>
    <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2z" fill="#000" />
    <path d="M8 8h8v2H8V8zm0 4h6v2H8v-2z" fill="#fff" />
  </svg>
);

export const TailwindIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="28" height="28" {...props}>
    <path d="M12 2c3.31 0 6 2.69 6 6-1.5-3-4.5-5-6-5S6 2.69 6 8c0 3.31 2.69 6 6 6s6-2.69 6-6c0 1.5-2 4.5-5 6" fill="#06B6D4" />
    <path d="M6 14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6c-1.5 1.5-4.5 3-6 3s-4.5-1.5-6-3c0 3.31 2.69 6 6 6" fill="#38BDF8" opacity="0.7" />
  </svg>
);

export const DefaultTechIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="28" height="28" {...props}>
    <circle cx="12" cy="12" r="10" fill="#6b7280" />
  </svg>
);

export default {
  react: ReactIcon,
  typescript: TypeScriptIcon,
  node: NodeIcon,
  docker: DockerIcon,
  postgres: PostgresIcon,
  vite: ViteIcon,
  html: HTMLIcon,
  css: CSSIcon,
  next: NextIcon,
  nextjs: NextIcon,
  tailwind: TailwindIcon,
  tailwindcss: TailwindIcon,
};
