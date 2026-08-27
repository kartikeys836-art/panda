import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Custom vertex and fragment shader for organic morphing topological shape
const CustomMorphMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uDistortion: { value: 1.2 },
    uColorA: { value: new THREE.Color('#ffffff') },
    uColorB: { value: new THREE.Color('#222226') },
    uFresnelColor: { value: new THREE.Color('#94a3b8') },
  },
  vertexShader: `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uDistortion;
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec3 vViewPosition;

    // Classic Perlin 3D Noise 
    vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
    vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
    vec3 fade(vec3 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}

    float cnoise(vec3 P){
      vec3 Pi0 = floor(P);
      vec3 Pi1 = Pi0 + vec3(1.0);
      Pi0 = mod(Pi0, 289.0);
      Pi1 = mod(Pi1, 289.0);
      vec3 Pf0 = fract(P);
      vec3 Pf1 = Pf0 - vec3(1.0);
      vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
      vec4 iy = vec4(Pi0.yy, Pi1.yy);
      vec4 iz0 = Pi0.zzzz;
      vec4 iz1 = Pi1.zzzz;

      vec4 ixy = permute(permute(ix) + iy);
      vec4 ixy0 = permute(ixy + iz0);
      vec4 ixy1 = permute(ixy + iz1);

      vec4 gx0 = ixy0 / 7.0;
      vec4 gy0 = fract(floor(gx0) / 7.0) - 0.5;
      gx0 = fract(gx0);
      vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
      vec4 sz0 = step(gz0, vec4(0.0));
      gx0 -= sz0 * (step(0.0, gx0) - 0.5);
      gy0 -= sz0 * (step(0.0, gy0) - 0.5);

      vec4 gx1 = ixy1 / 7.0;
      vec4 gy1 = fract(floor(gx1) / 7.0) - 0.5;
      gx1 = fract(gx1);
      vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
      vec4 sz1 = step(gz1, vec4(0.0));
      gx1 -= sz1 * (step(0.0, gx1) - 0.5);
      gy1 -= sz1 * (step(0.0, gy1) - 0.5);

      vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
      vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
      vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
      vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
      vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
      vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
      vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
      vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

      vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
      g000 *= norm0.x;
      g010 *= norm0.y;
      g100 *= norm0.z;
      g110 *= norm0.w;
      vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
      g001 *= norm1.x;
      g011 *= norm1.y;
      g101 *= norm1.z;
      g111 *= norm1.w;

      float n000 = dot(g000, Pf0);
      float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
      float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
      float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
      float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
      float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
      float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
      float n111 = dot(g111, Pf1);

      vec3 fade_xyz = fade(Pf0);
      vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
      vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
      float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
      return 2.2 * n_xyz;
    }

    void main() {
      vNormal = normalize(normalMatrix * normal);
      
      // Dynamic noise displacement
      float noise = cnoise(position * 0.9 + vec3(uTime * 0.35)) * uDistortion;
      vec3 newPosition = position + normal * (noise * 0.45);
      
      // Reactive displacement towards mouse
      float mouseDist = length(uMouse);
      newPosition += normal * (sin(uTime * 1.5 + position.y * 2.0) * mouseDist * 0.2);

      vPosition = newPosition;
      vec4 mvPosition = modelViewMatrix * vec4(newPosition, 1.0);
      vViewPosition = -mvPosition.xyz;
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform vec3 uFresnelColor;
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec3 vViewPosition;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);

      // Fresnel calculation
      float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 2.8);

      // Light direction
      vec3 lightDir = normalize(vec3(1.0, 2.0, 1.5));
      float diffuse = max(dot(normal, lightDir), 0.0);

      // Specular highlight
      vec3 halfDir = normalize(lightDir + viewDir);
      float spec = pow(max(dot(normal, halfDir), 0.0), 32.0);

      // Base shading with dark metallic tone
      vec3 base = mix(uColorB, uColorA, diffuse * 0.8 + 0.1);
      
      // Add subtle chromatic rim
      vec3 finalColor = base + (uFresnelColor * fresnel * 1.6) + vec3(spec * 0.6);

      gl_FragColor = vec4(finalColor, 0.94);
    }
  `
};

const MorphingArtifact: React.FC<{ mousePos: { x: number; y: number } }> = ({ mousePos }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uDistortion: { value: 1.1 },
      uColorA: { value: new THREE.Color('#d4d4d8') },
      uColorB: { value: new THREE.Color('#0a0a0c') },
      uFresnelColor: { value: new THREE.Color('#ffffff') },
    }),
    []
  );

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
      // Smoothly interpolate mouse
      materialRef.current.uniforms.uMouse.value.lerp(
        new THREE.Vector2(mousePos.x, mousePos.y),
        0.05
      );
    }

    if (meshRef.current) {
      // Slow rotation + mouse pitch/yaw
      meshRef.current.rotation.y += delta * 0.2;
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        mousePos.y * 0.4 + Math.sin(state.clock.elapsedTime * 0.3) * 0.1,
        0.05
      );
      meshRef.current.rotation.z = THREE.MathUtils.lerp(
        meshRef.current.rotation.z,
        mousePos.x * 0.3,
        0.05
      );
    }

    if (wireframeRef.current && meshRef.current) {
      wireframeRef.current.rotation.copy(meshRef.current.rotation);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Main Organic Mesh */}
      <mesh ref={meshRef} scale={1.85}>
        <icosahedronGeometry args={[1.3, 48]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={CustomMorphMaterial.vertexShader}
          fragmentShader={CustomMorphMaterial.fragmentShader}
          uniforms={uniforms}
          transparent={true}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Subtle outer wireframe ring */}
      <mesh ref={wireframeRef} scale={2.4}>
        <torusGeometry args={[1.6, 0.006, 16, 100]} />
        <meshBasicMaterial color="#ffffff" opacity={0.15} transparent={true} wireframe={false} />
      </mesh>
    </group>
  );
};

// Subtle ambient particle starfield
const Starfield: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, scales] = useMemo(() => {
    const count = 400;
    const pos = new Float32Array(count * 3);
    const scl = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
      scl[i] = Math.random() * 2 + 0.5;
    }
    return [pos, scl];
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.03;
      pointsRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-scale"
          args={[scales, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#ffffff"
        transparent={true}
        opacity={0.35}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

interface HeroSceneProps {
  mousePos: { x: number; y: number };
}

export const HeroScene: React.FC<HeroSceneProps> = ({ mousePos }) => {
  return (
    <div className="w-full h-full absolute inset-0 pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 8, 5]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-6, -4, -2]} intensity={0.8} color="#64748b" />
        <MorphingArtifact mousePos={mousePos} />
        <Starfield />
      </Canvas>
    </div>
  );
};
