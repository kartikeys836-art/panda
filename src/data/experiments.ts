import type { Experiment } from '../types';

export const experimentsData: Experiment[] = [
  {
    id: 'exp-01',
    number: 'LAB // 01',
    title: 'CURL NOISE PARTICLES',
    category: 'Particles & GPU Dynamics',
    description: '10,000+ interactive particle nodes driven by 3D curl noise vector fields, behaving like cosmic fluid and reacting to mouse gravitation.',
    tech: ['Three.js', 'Curl Noise GLSL', 'InstancedBuffer'],
    status: 'ACTIVE',
    shaderType: 'curl_particles',
    defaultParams: {
      speed: 0.8,
      density: 1.2,
      distortion: 1.5,
      colorShift: 0.4
    }
  },
  {
    id: 'exp-02',
    number: 'LAB // 02',
    title: 'RAYMARCHED SDF TORUS',
    category: 'Shaders & Math Geometry',
    description: 'Real-time raymarched signed distance field rendering a morphing topological hyper-torus with chromatic aberration and soft specular glows.',
    tech: ['GLSL Fragment Shader', 'SDF Raymarching', 'Fresnel'],
    status: 'ACTIVE',
    shaderType: 'raymarch_torus',
    defaultParams: {
      speed: 1.0,
      density: 0.9,
      distortion: 2.0,
      colorShift: 0.7
    }
  },
  {
    id: 'exp-03',
    number: 'LAB // 03',
    title: 'LIQUID DISPERSION MESH',
    category: 'Fluid Mechanics',
    description: 'Interactive viscous fluid simulation creating organic optical ripples, refraction, and chromatic dispersion following cursor inertia.',
    tech: ['WebGL 2.0', 'FBO Physics', 'Normal Mapping'],
    status: 'ACTIVE',
    shaderType: 'liquid_wave',
    defaultParams: {
      speed: 1.2,
      density: 1.5,
      distortion: 1.8,
      colorShift: 0.2
    }
  },
  {
    id: 'exp-04',
    number: 'LAB // 04',
    title: 'AUDIO-REACTIVE TERRAIN',
    category: 'Synthetics & Wireframe',
    description: 'An oscillating high-density wireframe terrain displaced in real-time by procedural harmonic oscillators and synthetic sound spectrums.',
    tech: ['Vertex Shader Displacement', 'FFT Harmonics', 'Wireframe'],
    status: 'EXPERIMENT',
    shaderType: 'audio_terrain',
    defaultParams: {
      speed: 0.6,
      density: 2.0,
      distortion: 1.1,
      colorShift: 0.9
    }
  },
  {
    id: 'exp-05',
    number: 'LAB // 05',
    title: 'STRANGE ATTRACTOR FIELD',
    category: 'Chaos Theory',
    description: 'Lorenz and Clifford strange attractor mathematical lattices mapped to volumetric line trails rotating along 4-dimensional axes.',
    tech: ['Differential Equations', 'Three.js Line2', 'GPU Math'],
    status: 'ACTIVE',
    shaderType: 'strange_attractor',
    defaultParams: {
      speed: 1.4,
      density: 0.8,
      distortion: 2.5,
      colorShift: 0.5
    }
  },
  {
    id: 'exp-06',
    number: 'LAB // 06',
    title: 'VOLUMETRIC WARP TUNNEL',
    category: 'WebGPU & Speed',
    description: 'Infinite hyperspeed cylinder tunnel with light streak scattering, relativistic motion blur, and interactive mouse-roll camera mechanics.',
    tech: ['Cylinder Projection', 'Procedural Texturing', 'Post-FX'],
    status: 'BETA',
    shaderType: 'warp_tunnel',
    defaultParams: {
      speed: 2.0,
      density: 1.0,
      distortion: 1.0,
      colorShift: 0.1
    }
  }
];
