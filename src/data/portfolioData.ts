import { POIData, CollectibleGem, BuilderItem } from '../types';

export interface DeveloperProfile {
  name: string;
  role: string;
  subTitle: string;
  bio: string;
  avatarUrl: string;
  location: string;
  status: string;
  yearsOfExperience: string;
  completedProjects: string;
  codeCoffeeRatio: string;
  github: string;
  linkedin: string;
  twitter: string;
  email: string;
}

export const defaultProfile: DeveloperProfile = {
  name: "Alex Vance",
  role: "Creative 3D Full-Stack Developer",
  subTitle: "Bridging architectural aesthetics, WebGL dioramas & high-performance distributed systems",
  bio: "Passionate software engineer and digital world crafter specializing in interactive 3D Web experiences, React ecosystem architectures, TypeScript, and modern Cloud backends. I design interactive spatial interfaces that make web apps unforgettable.",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
  location: "San Francisco, CA & Remote",
  status: "Available for Select Roles & Collaborations",
  yearsOfExperience: "6+ Years",
  completedProjects: "38+ Shipped",
  codeCoffeeRatio: "99.4% Uptime",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://x.com",
  email: "alex.vance.dev@gmail.com"
};

export const biomePOIs: Record<string, POIData[]> = {
  cyberpunk: [
    {
      id: 'cyber_tower',
      title: 'The Cyber Command Tower',
      category: 'about',
      tagline: 'Developer Core & Engineering Philosophy',
      badge: 'Core Nexus',
      iconName: 'User',
      accentColor: '#38bdf8',
      buildingName: 'Main Terminal Tower',
      position: [0, 2.5, 0],
      content: {
        description: 'The central command node of Alex Vance. Engineering modern web applications with a focus on immersive 3D graphics, fluid 60fps micro-interactions, robust TypeScript codebases, and scalable cloud architectures.',
        details: [
          '⚡ 6+ Years crafting interactive digital products and WebGL interfaces',
          '🎯 Specializing in React 19, TypeScript, Three.js, Node.js, and Cloud native backends',
          '🎨 Passionate about tactile micro-interactions, low-latency audio-visual synths, and spatial UX',
          '🚀 Shipped production platforms serving over 250,000 active monthly users'
        ],
        stats: [
          { label: 'Latency Target', value: '< 16ms' },
          { label: 'Clean Code', value: '100% TS' },
          { label: 'Architecture', value: 'Modular' },
          { label: 'Design System', value: 'Tailwind + 3D' }
        ]
      }
    },
    {
      id: 'cyber_matrix',
      title: 'The Tech Stack Matrix',
      category: 'skills',
      tagline: 'Core Weapons & Technical Proficiencies',
      badge: 'Power Grid',
      iconName: 'Cpu',
      accentColor: '#ec4899',
      buildingName: 'Quantum Power Matrix',
      position: [4, 1.8, 3.5],
      content: {
        description: 'Comprehensive mastery across frontend spatial rendering, reactive state machines, scalable backend microservices, and database performance tuning.',
        skills: [
          { name: 'TypeScript / JavaScript (ESNext)', level: 96, category: 'Languages' },
          { name: 'React / Next.js / Vite', level: 95, category: 'Frontend' },
          { name: 'Three.js / WebGL / GLSL Shaders', level: 90, category: '3D & Graphics' },
          { name: 'Tailwind CSS / Framer Motion', level: 94, category: 'UI & Design' },
          { name: 'Node.js / Express / Fastify', level: 91, category: 'Backend' },
          { name: 'PostgreSQL / Prisma / Redis', level: 88, category: 'Databases' },
          { name: 'Docker / Cloud Run / CI/CD', level: 85, category: 'DevOps & Cloud' },
          { name: 'Web Audio API / Canvas / D3', level: 89, category: 'Creative Tech' }
        ]
      }
    },
    {
      id: 'cyber_district',
      title: 'Cyber District Projects',
      category: 'projects',
      tagline: 'Flagship Systems & Interactive Products',
      badge: 'Innovation Hub',
      iconName: 'Layers',
      accentColor: '#a855f7',
      buildingName: 'Holo-Data Center',
      position: [-4.2, 1.5, 3.2],
      content: {
        description: 'Selected real-world case studies demonstrating technical rigor, user-focused UI design, and creative visual engineering.',
        projects: [
          {
            id: 'p1',
            title: 'NeuralCanvas 3D — Spatial Design Engine',
            category: 'Creative WebGL & AI',
            summary: 'Browser-based 3D workspace with real-time multi-user synchronization, custom GLSL lighting shaders, and low-poly geometry generators.',
            description: 'Architected a low-latency WebGL canvas enabling designers to build interactive 3D spatial scenes. Integrated WebSockets for real-time collaboration and export to GLTF/OBJ formats.',
            tags: ['Three.js', 'React', 'TypeScript', 'WebSockets', 'Tailwind'],
            metrics: '45k+ monthly scenes generated',
            features: [
              'Custom orthographic and perspective camera transitions',
              'Real-time PBR material customization & lighting rigs',
              'Sub-50ms synchronization across concurrent collaborators'
            ],
            accentColor: '#38bdf8'
          },
          {
            id: 'p2',
            title: 'Synapse — Real-time Analytics & Observability',
            category: 'Distributed Systems',
            summary: 'High-throughput metrics dashboard visualizing distributed event streams with D3.js, interactive canvas charts, and instant anomaly alerts.',
            description: 'Built a real-time monitoring suite processing 10,000+ telemetry events per second. Reduced page rendering overhead by 68% using Web Workers and virtualized data buffers.',
            tags: ['React', 'D3.js', 'Node.js', 'Redis', 'TimescaleDB'],
            metrics: '99.99% telemetry reliability',
            features: [
              'Zero-lag live sparklines and heatmaps',
              'Dynamic threshold alerting with Slack/Discord webhooks',
              'Automated synthetic trace telemetry'
            ],
            accentColor: '#10b981'
          },
          {
            id: 'p3',
            title: 'Aetheria — Procedural Audio-Visual Synth',
            category: 'Creative Audio & Physics',
            summary: 'Generative ambient synthesizer running on the Web Audio API with reactive particle physics visualizer.',
            description: 'Engineered a browser-native modular synthesizer featuring low-pass filters, delay nodes, and spatial reverb mapped to fluid particle simulations.',
            tags: ['Web Audio API', 'Canvas API', 'TypeScript', 'Math & DSP'],
            metrics: 'Featured on Awwwards & ProductHunt',
            features: [
              'Polyphonic oscillator banks with ADSR envelopes',
              'Custom physics collision particles reacting to sound frequencies',
              'MIDI controller support via Web MIDI API'
            ],
            accentColor: '#f59e0b'
          }
        ]
      }
    },
    {
      id: 'cyber_station',
      title: 'Subway & Experience Line',
      category: 'experience',
      tagline: 'Career Milestones & Engineering Journey',
      badge: 'Timeline',
      iconName: 'Compass',
      accentColor: '#06b6d4',
      buildingName: 'Transit Hyperloop Depot',
      position: [3.8, 1.2, -3.8],
      content: {
        description: 'A track record of shipping performant products, mentoring engineering teams, and leading frontend architectural migrations.',
        timeline: [
          {
            year: '2023 — Present',
            role: 'Lead Creative Technologist & Full-Stack Engineer',
            company: 'Vanguard Studios (San Francisco, CA)',
            description: 'Leading the spatial Web engineering team. Built reusable 3D WebGL component libraries and real-time collaborative web tools.',
            technologies: ['TypeScript', 'Three.js', 'React', 'Node.js', 'GCP']
          },
          {
            year: '2021 — 2023',
            role: 'Senior Frontend Engineer',
            company: 'Prism Interactive Labs',
            description: 'Engineered high-performance data dashboards, converted legacy codebases to strict TypeScript, and introduced automated E2E testing suites.',
            technologies: ['React', 'Next.js', 'Redux Toolkit', 'GraphQL', 'Tailwind']
          },
          {
            year: '2019 — 2021',
            role: 'Full-Stack Developer',
            company: 'Nexus Creative Tech',
            description: 'Developed bespoke interactive client websites, RESTful APIs, and custom CMS backends with responsive mobile-first animations.',
            technologies: ['JavaScript', 'Node.js', 'PostgreSQL', 'Express', 'CSS3/SVG']
          }
        ]
      }
    },
    {
      id: 'cyber_relay',
      title: 'The Communications Array',
      category: 'contact',
      tagline: 'Transmission Beacon & Direct Outreach',
      badge: 'Comms Beacon',
      iconName: 'Send',
      accentColor: '#10b981',
      buildingName: 'Satellite Relay Spire',
      position: [-3.8, 2.0, -3.8],
      content: {
        description: 'Have a project in mind, seeking a technical leader, or want to discuss creative 3D web applications? Send a signal directly through the satellite beacon.',
        contactInfo: {
          email: 'alex.vance.dev@gmail.com',
          location: 'San Francisco, CA & Worldwide Remote',
          availability: 'Open for full-time senior roles & high-impact contracts',
          socials: [
            { name: 'GitHub', handle: '@alexvance-dev', url: 'https://github.com', icon: 'Github' },
            { name: 'LinkedIn', handle: 'in/alex-vance-3d', url: 'https://linkedin.com', icon: 'Linkedin' },
            { name: 'Twitter / X', handle: '@alexvance_dev', url: 'https://x.com', icon: 'Twitter' },
            { name: 'Email Direct', handle: 'alex.vance.dev@gmail.com', url: 'mailto:alex.vance.dev@gmail.com', icon: 'Mail' }
          ]
        }
      }
    }
  ],
  nordic: [
    {
      id: 'nordic_cabin',
      title: 'The Artisan Log Haven',
      category: 'about',
      tagline: 'Craftsmanship & Clean Code Ideals',
      badge: 'Sanctuary',
      iconName: 'Home',
      accentColor: '#f97316',
      buildingName: 'Timber Hearth Cabin',
      position: [0, 1.8, 0],
      content: {
        description: 'Just as Nordic architecture emphasizes warmth, natural materials, and purposeful simplicity, my software craftsmanship focuses on maintainable design patterns, zero unnecessary bloat, and resilient architectures.',
        details: [
          '🌲 High standards for test coverage, type safety, and readability',
          '🪵 Belief in pragmatic simplicity over convoluted micro-abstractions',
          '🔥 Deep love for cozy ambient interfaces and natural user flows'
        ],
        stats: [
          { label: 'Code Quality', value: 'A+ Grade' },
          { label: 'Accessibility', value: 'WCAG AA' },
          { label: 'Bundle Size', value: 'Ultra Lite' }
        ]
      }
    },
    {
      id: 'nordic_mill',
      title: 'The Watermill Workshop',
      category: 'skills',
      tagline: 'Continuous Energy & Tooling Mastery',
      badge: 'Workshop',
      iconName: 'Cpu',
      accentColor: '#0ea5e9',
      buildingName: 'Alpine Watermill',
      position: [4.2, 1.2, 3.2],
      content: {
        description: 'Harnessing modern developer tooling to automate workflows, ensure continuous delivery, and craft smooth UI experiences.',
        skills: [
          { name: 'React 19 & Next.js App Router', level: 95, category: 'Frontend' },
          { name: 'TypeScript & Type Inference', level: 98, category: 'Languages' },
          { name: 'Three.js & Shaders', level: 88, category: 'Graphics' },
          { name: 'State Machines & Zustand', level: 92, category: 'State' },
          { name: 'REST & GraphQL APIs', level: 90, category: 'Networking' },
          { name: 'Automated Testing (Vitest/Playwright)', level: 86, category: 'Testing' }
        ]
      }
    },
    {
      id: 'nordic_lighthouse',
      title: 'The Fjord Beacon',
      category: 'contact',
      tagline: 'Light the Signal Flare',
      badge: 'Lighthouse',
      iconName: 'Send',
      accentColor: '#eab308',
      buildingName: 'Stone Watchtower',
      position: [-4.2, 2.2, -3.5],
      content: {
        description: 'Looking to embark on your next grand engineering expedition? Connect directly to explore collaborations.',
        contactInfo: {
          email: 'alex.vance.dev@gmail.com',
          location: 'Remote Friendly / Global',
          availability: 'Available for innovative collaborations',
          socials: [
            { name: 'GitHub', handle: '@alexvance-dev', url: 'https://github.com', icon: 'Github' },
            { name: 'LinkedIn', handle: 'in/alex-vance-3d', url: 'https://linkedin.com', icon: 'Linkedin' },
            { name: 'Email', handle: 'alex.vance.dev@gmail.com', url: 'mailto:alex.vance.dev@gmail.com', icon: 'Mail' }
          ]
        }
      }
    }
  ],
  space: [
    {
      id: 'space_dome',
      title: 'Orbital Biosphere HQ',
      category: 'about',
      tagline: 'Pioneering Spatial Frontiers',
      badge: 'Base Alpha',
      iconName: 'Globe',
      accentColor: '#38bdf8',
      buildingName: 'Main Geodesic Habitat',
      position: [0, 2.0, 0],
      content: {
        description: 'Exploring the outer boundaries of browser capabilities: WebGPU, WebAssembly, high-framerate 3D rendering, and AI-accelerated web applications.',
        details: [
          '🚀 Pushing modern browsers with optimized rendering loops',
          '🛰️ Architecting offline-first resilient applications',
          '✨ Designing futuristic user interfaces with spatial depth'
        ],
        stats: [
          { label: 'Compute', value: 'WebGPU Ready' },
          { label: 'Frame Pacing', value: 'Smooth 60/120Hz' },
          { label: 'Resilience', value: 'Offline-First' }
        ]
      }
    },
    {
      id: 'space_dish',
      title: 'Deep Space Transceiver',
      category: 'contact',
      tagline: 'Sub-space Transmission Hub',
      badge: 'Array',
      iconName: 'Radio',
      accentColor: '#a855f7',
      buildingName: 'Quantum Radar Dish',
      position: [-4.0, 2.2, -3.8],
      content: {
        description: 'Send a high-priority transmission across the digital cosmos.',
        contactInfo: {
          email: 'alex.vance.dev@gmail.com',
          location: 'Earth / High Orbit / Remote',
          availability: 'Transceiver online & accepting signals',
          socials: [
            { name: 'GitHub', handle: '@alexvance-dev', url: 'https://github.com', icon: 'Github' },
            { name: 'LinkedIn', handle: 'in/alex-vance-3d', url: 'https://linkedin.com', icon: 'Linkedin' }
          ]
        }
      }
    }
  ],
  zen: [
    {
      id: 'zen_pagoda',
      title: 'The Harmony Pagoda',
      category: 'about',
      tagline: 'Balance, Clarity & Intentionality',
      badge: 'Sanctuary',
      iconName: 'Feather',
      accentColor: '#f43f5e',
      buildingName: 'Five-Tier Pagoda',
      position: [0, 2.6, 0],
      content: {
        description: 'Every line of code and every UI component serves a deliberate purpose. True craftsmanship means removing noise until only pure harmony remains.',
        details: [
          '🌸 Mindful user experiences that respect user attention',
          '🍵 Clean declarative state management and minimal side-effects',
          '🎋 Beautiful typography and mathematically calculated proportions'
        ],
        stats: [
          { label: 'Focus', value: 'Distraction Free' },
          { label: 'Typography', value: 'Harmonious' },
          { label: 'Execution', value: 'Deliberate' }
        ]
      }
    },
    {
      id: 'zen_torii',
      title: 'The Torii Portal',
      category: 'contact',
      tagline: 'Gateway to New Opportunities',
      badge: 'Gateway',
      iconName: 'Send',
      accentColor: '#e11d48',
      buildingName: 'Vermilion Torii Gate',
      position: [-3.8, 1.8, 3.8],
      content: {
        description: 'Step through the gate to begin meaningful discussions and build timeless web experiences together.',
        contactInfo: {
          email: 'alex.vance.dev@gmail.com',
          location: 'Worldwide Remote',
          availability: 'Welcoming meaningful conversations',
          socials: [
            { name: 'GitHub', handle: '@alexvance-dev', url: 'https://github.com', icon: 'Github' },
            { name: 'LinkedIn', handle: 'in/alex-vance-3d', url: 'https://linkedin.com', icon: 'Linkedin' },
            { name: 'Email', handle: 'alex.vance.dev@gmail.com', url: 'mailto:alex.vance.dev@gmail.com', icon: 'Mail' }
          ]
        }
      }
    }
  ]
};

export const initialGems: CollectibleGem[] = [
  { id: 'gem_1', position: [2.5, 0.6, 2.5], collected: false, color: '#38bdf8', title: 'Speed Optimizer', description: 'Found near the south promenade. Boosted FPS by 15%!' },
  { id: 'gem_2', position: [-3.2, 0.6, 1.8], collected: false, color: '#ec4899', title: 'Shader Crystal', description: 'Hidden behind the holo-data server. Unlocked glowing bloom!' },
  { id: 'gem_3', position: [3.5, 0.6, -2.8], collected: false, color: '#10b981', title: 'TypeScript Relic', description: 'Discovered near the transit depot. Zero compile errors!' },
  { id: 'gem_4', position: [-2.8, 0.6, -3.2], collected: false, color: '#f59e0b', title: 'Golden Keyframe', description: 'Resting by the satellite dish. Smooth 60fps unlocked!' },
  { id: 'gem_5', position: [0.2, 0.6, 4.2], collected: false, color: '#a855f7', title: 'Clean Architecture Star', description: 'Perched on the southern dock. Modular code supremacy!' },
  { id: 'gem_6', position: [-4.2, 0.6, -0.5], collected: false, color: '#06b6d4', title: 'Tailwind Spark', description: 'Glittering by the west plaza. Utility-first perfection!' }
];

export const builderPalette: { type: string; category: BuilderItem['category']; name: string; icon: string; color: string }[] = [
  { type: 'cyber_building', category: 'structures', name: 'Cyber Tower', icon: 'Building2', color: '#0284c7' },
  { type: 'data_server', category: 'tech', name: 'Quantum Server', icon: 'Server', color: '#ec4899' },
  { type: 'pine_tree', category: 'nature', name: 'Nordic Pine', icon: 'Trees', color: '#10b981' },
  { type: 'sakura_tree', category: 'nature', name: 'Sakura Blossom', icon: 'Flower2', color: '#f43f5e' },
  { type: 'street_lamp', category: 'props', name: 'Neon Streetlamp', icon: 'Lamp', color: '#f59e0b' },
  { type: 'solar_panel', category: 'tech', name: 'Solar Array', icon: 'Sun', color: '#38bdf8' },
  { type: 'torii_gate', category: 'structures', name: 'Torii Arch', icon: 'Arch', color: '#e11d48' },
  { type: 'wooden_cabin', category: 'structures', name: 'Cozy Cabin', icon: 'Home', color: '#d97706' },
  { type: 'stone_lantern', category: 'props', name: 'Stone Lantern', icon: 'Sparkles', color: '#64748b' }
];
