import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const base = (p: P) => ({ width: 20, height: 20, viewBox: "0 0 24 24", "aria-hidden": true, focusable: false, ...p });

export const LinkedinIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export const GithubIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 6.844c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .321.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export const MailIcon = (p: P) => (
  <svg {...base(p)} {...stroke}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </svg>
);

export const WhatsappIcon = (p: P) => (
  <svg {...base(p)} {...stroke}>
    <path d="M3.5 20.5 5 16A8.5 8.5 0 1 1 8 19z" />
    <path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.5l1.2-1.1-1.7-1-.7.6c-.8-.4-1.5-1.1-1.9-1.9l.6-.7-1-1.7z" />
  </svg>
);

export const MenuIcon = (p: P) => (
  <svg {...base(p)} {...stroke}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = (p: P) => (
  <svg {...base(p)} {...stroke}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const ServicesIcon = (p: P) => (
  <svg {...base(p)} {...stroke}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
  </svg>
);

export const ProjectsIcon = (p: P) => (
  <svg {...base(p)} {...stroke}>
    <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
  </svg>
);

export const AwardIcon = (p: P) => (
  <svg {...base(p)} {...stroke}>
    <circle cx="12" cy="9" r="5.5" />
    <path d="m8.8 13.8-1.3 6.2 4.5-2.4 4.5 2.4-1.3-6.2" />
  </svg>
);

export const ProcessIcon = (p: P) => (
  <svg {...base(p)} {...stroke}>
    <circle cx="5.5" cy="12" r="2.5" />
    <circle cx="18.5" cy="6" r="2.5" />
    <circle cx="18.5" cy="18" r="2.5" />
    <path d="M8 11l8.2-3.8M8 13l8.2 3.8" />
  </svg>
);

export const ChatIcon = (p: P) => (
  <svg {...base(p)} {...stroke}>
    <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z" />
  </svg>
);

export const CopyIcon = (p: P) => (
  <svg {...base(p)} {...stroke}>
    <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
    <path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5" />
  </svg>
);

export const CheckIcon = (p: P) => (
  <svg {...base(p)} {...stroke}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
