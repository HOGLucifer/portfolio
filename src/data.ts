import { AtSign, BriefcaseBusiness, Cloud, Code2, FileText, Gamepad2, Link, Trophy } from 'lucide-react';
import type { StationData } from './types';

export const LINKS = {
  github: 'https://github.com/HOGLucifer', linkedin: 'https://www.linkedin.com/in/pragyendu-dey-6663871b4',
  instagram: 'https://www.instagram.com/pragyenwooo?igsh=MXRmN3BxM2c2NWtvMw==', trailhead: 'https://www.salesforce.com/trailblazer/prdey12'
};
export const stations: StationData[] = [
  { id: 'about', label: 'About me', kind: 'about', icon: BriefcaseBusiness, x: 15, y: 20, color: '#a855f7', description: 'Profile & skills' },
  { id: 'resume', label: 'Resume', kind: 'resume', icon: FileText, x: 38, y: 20, color: '#00e5ff', description: 'PDF dossier' },
  { id: 'experience', label: 'Experience', kind: 'experience', icon: Cloud, x: 62, y: 20, color: '#00e5ff', description: 'Cognizant journey' },
  { id: 'projects', label: 'Projects', kind: 'projects', icon: Code2, x: 85, y: 20, color: '#ff5470', description: 'Selected work' },
  { id: 'linkedin', label: 'LinkedIn', kind: 'external', icon: Link, x: 17, y: 49, color: '#00e5ff', href: LINKS.linkedin, description: 'Professional network' },
  { id: 'github', label: 'GitHub', kind: 'external', icon: Code2, x: 38, y: 49, color: '#a855f7', href: LINKS.github, description: 'Code terminal' },
  { id: 'trailhead', label: 'Trailhead', kind: 'external', icon: Cloud, x: 63, y: 49, color: '#00e5ff', href: LINKS.trailhead, description: 'Salesforce trail' },
  { id: 'instagram', label: 'Instagram', kind: 'external', icon: AtSign, x: 86, y: 49, color: '#ff5470', href: LINKS.instagram, description: 'Visual log' },
  { id: 'gaming', label: 'Game 1: Neon Dodge', kind: 'gaming', icon: Gamepad2, x: 28, y: 82, color: '#a855f7', description: 'Dodge run' },
  { id: 'football', label: 'Game 2: Penalty Bay', kind: 'football', icon: Trophy, x: 65, y: 82, color: '#ff5470', description: 'Penalty shootout' }
];
