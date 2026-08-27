export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  client: string;
  role: string;
  description: string;
  details: string[];
  techStack: string[];
  awards: string[];
  color: string;
  accentRgb: [number, number, number];
  metrics?: {
    fps: string;
    drawCalls: string;
    triangles: string;
    users: string;
  };
  image: string;
  interactiveShader: 'distortion' | 'wireframe' | 'particles' | 'fluid' | 'cyber';
}

export interface Experiment {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  status: 'ACTIVE' | 'EXPERIMENT' | 'BETA';
  shaderType: 'curl_particles' | 'raymarch_torus' | 'liquid_wave' | 'audio_terrain' | 'strange_attractor' | 'warp_tunnel';
  defaultParams: {
    speed: number;
    density: number;
    distortion: number;
    colorShift: number;
  };
}

export interface Service {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  geometryType: 'torus' | 'octahedron' | 'icosahedron' | 'box' | 'cylinder' | 'sphere' | 'ring' | 'knot';
}

export type CursorState = 'default' | 'pointer' | 'view' | 'explore' | 'drag' | 'sound' | 'close';
