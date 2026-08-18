export type BiomeType = 'cyberpunk' | 'nordic' | 'space' | 'zen';

export type TimeOfDay = 'day' | 'sunset' | 'night' | 'cyber';

export type WeatherType = 'clear' | 'rain' | 'snow' | 'sakura' | 'fireflies';

export type CameraPreset = 'isometric_nw' | 'isometric_ne' | 'isometric_se' | 'isometric_sw' | 'top' | 'focus';

export type InteractionMode = 'explore' | 'drive' | 'build' | 'tour';

export interface POIData {
  id: string;
  title: string;
  category: 'about' | 'skills' | 'projects' | 'experience' | 'contact' | 'arcade' | 'secret';
  tagline: string;
  badge: string;
  iconName: string;
  accentColor: string;
  buildingName: string;
  position: [number, number, number];
  content: {
    description: string;
    details?: string[];
    stats?: { label: string; value: string }[];
    skills?: { name: string; level: number; category: string; icon?: string }[];
    projects?: ProjectItem[];
    timeline?: TimelineItem[];
    contactInfo?: ContactInfo;
    easterEgg?: string;
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  tags: string[];
  metrics: string;
  demoUrl?: string;
  githubUrl?: string;
  features: string[];
  accentColor: string;
}

export interface TimelineItem {
  year: string;
  role: string;
  company: string;
  description: string;
  technologies: string[];
}

export interface ContactInfo {
  email: string;
  location: string;
  availability: string;
  socials: {
    name: string;
    handle: string;
    url: string;
    icon: string;
  }[];
}

export interface CollectibleGem {
  id: string;
  position: [number, number, number];
  collected: boolean;
  color: string;
  title: string;
  description: string;
}

export interface BuilderItem {
  id: string;
  type: string;
  category: 'structures' | 'nature' | 'tech' | 'props';
  name: string;
  icon: string;
  color: string;
  x: number;
  z: number;
  rotation: number;
  scale: number;
}

export interface WorldConfig {
  biome: BiomeType;
  timeOfDay: TimeOfDay;
  weather: WeatherType;
  tiltShift: boolean;
  shadows: boolean;
  gridHelper: boolean;
  wireframe: boolean;
  clayMode: boolean;
  soundEnabled: boolean;
  autoRotate: boolean;
  bloomEffect: boolean;
}
