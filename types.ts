export type ViewState = 'home' | 'game-yazty' | 'game-neon' | 'careers' | 'contact' | 'privacy' | 'terms' | 'press' | 'legacy';

export interface NavProps {
  onNavigate: (view: ViewState) => void;
}

export interface Game {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  releaseDate: string;
}

export interface NavItem {
  label: string;
  href: string;
  action?: ViewState;
}

export interface GeneratedIdea {
  title: string;
  genre: string;
  gameplay: string;
  visualStyle: string;
}