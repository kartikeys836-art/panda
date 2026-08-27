import type { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: 'neon-futures',
    number: '01',
    title: 'NEON FUTURES',
    subtitle: 'HYPER-SPATIAL CYBERNETIC EXPLORATION',
    category: 'Interactive WebGL Experience',
    year: '2025',
    client: 'KINETIC TOKYO',
    role: 'Lead Creative Engineering / WebGL Shaders',
    description: 'A multi-layered real-time WebGL audio-visual experience exploring synthetic cyber-metropolises with dynamic volumetric lighting and GPU-accelerated particle fields.',
    details: [
      'Interactive procedural 3D cityscape driven by simplex noise and custom compute shaders.',
      'Spatial 3D audio synthesis linked to camera trajectory and user mouse velocity.',
      'Over 250,000 instanced geometry blocks rendered at a rock-solid 60 FPS in browser.'
    ],
    techStack: ['Three.js', 'Custom GLSL', 'WebGPU', 'Web Audio API', 'React'],
    awards: ['FWA of the Day', 'Awwwards Site of the Month', 'CSSDA Best Innovation'],
    color: '#00f0ff',
    accentRgb: [0, 240, 255],
    metrics: {
      fps: '60 FPS',
      drawCalls: '14 Calls',
      triangles: '480K Poly',
      users: '1.4M Sessions'
    },
    image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1600&q=85',
    interactiveShader: 'distortion'
  },
  {
    id: 'digital-afterimage',
    number: '02',
    title: 'DIGITAL AFTERIMAGE',
    subtitle: 'TEMPORAL LIGHT & MEMORY RETENTION',
    category: 'Immersive Brand Experience',
    year: '2025',
    client: 'LUMEN COLLECTIVE',
    role: 'Art Direction & Realtime Physics',
    description: 'An ethereal digital installation that translates user mouse motion into shimmering phosphorescent trails that slowly decay in virtual 3D space.',
    details: [
      'Custom ping-pong frame buffer feedback loop creating organic visual decay.',
      'Refractive dispersion shaders simulating optical prism glass and caustic scattering.',
      'Interactive gestural controls with inertia physics and velocity memory.'
    ],
    techStack: ['WebGL 2.0', 'GLSL Post-Processing', 'FBO Physics', 'GSAP', 'TypeScript'],
    awards: ['Awwwards Developer Site of the Year', 'FWA of the Month'],
    color: '#e2e8f0',
    accentRgb: [226, 232, 240],
    metrics: {
      fps: '60 FPS',
      drawCalls: '8 Calls',
      triangles: '120K Poly',
      users: '890K Sessions'
    },
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85',
    interactiveShader: 'fluid'
  },
  {
    id: 'orbital',
    number: '03',
    title: 'ORBITAL',
    subtitle: 'NEXT-GENERATION AEROSPACE TELEMETRY',
    category: 'Interactive 3D Product Experience',
    year: '2024',
    client: 'AURA SATELLITE SYSTEMS',
    role: 'Full-Stack 3D System Architecture',
    description: 'A cinematic interactive globe and satellite constellation tracker rendering orbital trajectories, atmospheric scattering, and live telemetry data in real-time.',
    details: [
      'Accurate atmospheric Rayleigh and Mie scattering shader algorithms.',
      'Real-time coordinate calculations for over 1,200 active orbital bodies.',
      'Seamless micro-macro zoom from deep space to 4K topological terrain tiles.'
    ],
    techStack: ['Three.js', 'React Three Fiber', 'Shaders', 'GeoJSON', 'GLTF Draco'],
    awards: ['Awwwards SOTD', 'FWA of the Day', 'Webby Nominee'],
    color: '#3b82f6',
    accentRgb: [59, 130, 246],
    metrics: {
      fps: '60 FPS',
      drawCalls: '22 Calls',
      triangles: '950K Poly',
      users: '2.1M Sessions'
    },
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=85',
    interactiveShader: 'cyber'
  },
  {
    id: 'synthetic-dreams',
    number: '04',
    title: 'SYNTHETIC DREAMS',
    subtitle: 'NEURAL LATENT SPACE INTERPOLATION',
    category: 'AI-Powered Visual Experience',
    year: '2024',
    client: 'NEURONIC LABS',
    role: 'Creative AI & WebGL Engineering',
    description: 'An interactive neural canvas where visitors steer latent vector spaces using cursor physics, navigating surreal generative landscapes rendered via WebGL raymarching.',
    details: [
      'High-performance GLSL raymarching with signed distance fields (SDFs).',
      'Real-time latent space embedding projection onto 3D deformable manifolds.',
      'Dynamic biomorphic audio generated from vector distances.'
    ],
    techStack: ['GLSL Raymarching', 'ONNX Runtime Web', 'Three.js', 'WebAudio'],
    awards: ['Awwwards Site of the Day', 'FWA of the Day'],
    color: '#a855f7',
    accentRgb: [168, 85, 247],
    metrics: {
      fps: '60 FPS',
      drawCalls: '6 Calls',
      triangles: 'Screen Quad',
      users: '640K Sessions'
    },
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1600&q=85',
    interactiveShader: 'distortion'
  },
  {
    id: 'echo',
    number: '05',
    title: 'ECHO',
    subtitle: 'SPATIAL HARMONIC SCULPTURE',
    category: 'Interactive Music Experience',
    year: '2024',
    client: 'MODULAR RECORDS',
    role: 'Interactive Audio-Visual System',
    description: 'An experiential online album launch where each audio frequency band sculpts real-time 3D geometry, allowing listeners to play and deconstruct the music.',
    details: [
      'Real-time Fast Fourier Transform (FFT) vertex displacement on high-density meshes.',
      'Multi-stem interactive audio mixer with 3D spatialized reverb nodes.',
      'Recorded over 300,000 unique community-created visual remix sculptures.'
    ],
    techStack: ['Web Audio FFT', 'Three.js', 'Custom Shaders', 'Web Workers'],
    awards: ['Awwwards SOTD', 'FWA Site of the Day', 'Cannes Cyber Lion Silver'],
    color: '#10b981',
    accentRgb: [16, 185, 129],
    metrics: {
      fps: '60 FPS',
      drawCalls: '18 Calls',
      triangles: '360K Poly',
      users: '1.8M Sessions'
    },
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85',
    interactiveShader: 'wireframe'
  },
  {
    id: 'zero-gravity',
    number: '06',
    title: 'ZERO GRAVITY',
    subtitle: 'PHYSICS-DRIVEN KINETIC INSTALLATION',
    category: 'Experimental WebGL Installation',
    year: '2024',
    client: 'PARALLAX ART FAIR',
    role: 'Physics Simulation & Art Direction',
    description: 'A physical gravity-defying sandbox containing thousands of metallic debris, floating glass shards, and dynamic collision solvers reacting to user touch and gyroscope sensors.',
    details: [
      'GPU Verlet integration physics engine simulating 50,000 independent bodies.',
      'Real-time PBR material reflections with roughness and metalness mapping.',
      'Full device orientation gyroscope integration for mobile visitors.'
    ],
    techStack: ['GPU Compute Shaders', 'Three.js', 'Cannon.js', 'TypeScript'],
    awards: ['FWA of the Day', 'Awwwards Mobile Excellence'],
    color: '#f59e0b',
    accentRgb: [245, 158, 11],
    metrics: {
      fps: '60 FPS',
      drawCalls: '12 Calls',
      triangles: '720K Poly',
      users: '920K Sessions'
    },
    image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1600&q=85',
    interactiveShader: 'particles'
  },
  {
    id: 'flux',
    number: '07',
    title: 'FLUX',
    subtitle: 'REAL-TIME GENERATIVE ECOSYSTEM',
    category: 'Real-Time Generative Environment',
    year: '2023',
    client: 'GENESIS COMPUTING',
    role: 'Generative Design & Shader Lead',
    description: 'An ever-evolving virtual ecosystem driven by mathematical strange attractors, reaction-diffusion systems, and procedural organic growth rules.',
    details: [
      'Gray-Scott reaction diffusion model computed across 2D/3D texture buffers.',
      'Procedural bloom and depth of field post-processing pipeline.',
      'Infinite non-repeating visual generation with seed export capabilities.'
    ],
    techStack: ['WebGL 2.0', 'Custom GPGPU', 'Three.js', 'Postprocessing'],
    awards: ['Awwwards Site of the Day', 'FWA of the Day'],
    color: '#ec4899',
    accentRgb: [236, 72, 153],
    metrics: {
      fps: '60 FPS',
      drawCalls: '10 Calls',
      triangles: '540K Poly',
      users: '750K Sessions'
    },
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1600&q=85',
    interactiveShader: 'fluid'
  },
  {
    id: 'unknown-signal',
    number: '08',
    title: 'UNKNOWN SIGNAL',
    subtitle: 'DEEP-SPACE MULTIPLAYER ANOMALY',
    category: 'Experimental Digital Experience',
    year: '2023',
    client: 'MONOLITH ENTERTAINMENT',
    role: 'Multiplayer WebGL Architecture',
    description: 'A dark, enigmatic collaborative exploration space where visitors decode alien radio frequencies through synchronized spatial puzzle solving.',
    details: [
      'Low-latency WebSocket multi-user synchronization with cursor ghosting.',
      'Procedural CRT curvature, chromatic aberration, and phosphor scanline shaders.',
      'Dynamic Morse and cipher decoding minigame embedded directly in 3D scene.'
    ],
    techStack: ['Three.js', 'WebSockets', 'GLSL CRT Shaders', 'WebAudio API'],
    awards: ['FWA of the Month', 'Awwwards SOTD', 'CSSDA Site of the Day'],
    color: '#06b6d4',
    accentRgb: [6, 182, 212],
    metrics: {
      fps: '60 FPS',
      drawCalls: '15 Calls',
      triangles: '310K Poly',
      users: '1.2M Sessions'
    },
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=85',
    interactiveShader: 'distortion'
  }
];
