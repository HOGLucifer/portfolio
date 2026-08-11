import type { LucideIcon } from 'lucide-react';
export type PanelId = 'about' | 'experience' | 'projects' | 'resume' | 'gaming' | 'football';
export type StationKind = PanelId | 'external';
export interface StationData { id: string; label: string; kind: StationKind; icon: LucideIcon; x: number; y: number; color: string; href?: string; description: string; }
