import {
  BookOpen,
  ChartLine,
  GraduationCap,
  History,
  LayoutDashboard,
  Puzzle,
  Settings,
  Swords,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

export type NavGroupId = 'learn' | 'play' | 'progress';

export type NavItem = {
  to: string;
  label: string;
  icon: LucideIcon;
  description: string;
  group: NavGroupId;
};

export const NAV_GROUPS: { id: NavGroupId; label: string }[] = [
  { id: 'learn', label: 'Aprender' },
  { id: 'play', label: 'Jogar' },
  { id: 'progress', label: 'Progresso' },
];

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, description: 'Visão geral do teu progresso', group: 'learn' },
  { to: '/aprender', label: 'Aprender', icon: GraduationCap, description: 'Lições guiadas pelo treinador', group: 'learn' },
  { to: '/aberturas', label: 'Aberturas', icon: BookOpen, description: 'Repertório: London, Caro-Kann e Slav', group: 'learn' },
  { to: '/taticas', label: 'Táticas', icon: Puzzle, description: 'Exercícios táticos com revisão espaçada', group: 'learn' },
  { to: '/jogar', label: 'Jogar', icon: Swords, description: 'Tabuleiro e partidas contra o Stockfish', group: 'play' },
  { to: '/analise', label: 'Analisar', icon: ChartLine, description: 'Análise de posições e partidas', group: 'play' },
  { to: '/progresso', label: 'Progresso', icon: TrendingUp, description: 'Estatísticas reais do teu treino', group: 'progress' },
  { to: '/historico', label: 'Histórico', icon: History, description: 'Partidas guardadas neste dispositivo', group: 'progress' },
];

export const SETTINGS_ITEM: NavItem = {
  to: '/definicoes',
  label: 'Definições',
  icon: Settings,
  description: 'Perfil, tabuleiro, aplicação e dados locais',
  group: 'progress',
};

/** Itens fixos na barra inferior do telemóvel. */
export const MOBILE_PRIMARY_ROUTES = ['/', '/aprender', '/jogar', '/progresso'] as const;
