
import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const GLOBE_RADIUS = 1.38;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function seededRandom(seed) {
  let value = seed >>> 0;

  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function wrapLongitude(value) {
  return Math.atan2(Math.sin(value), Math.cos(value));
}

/* =====================================================
   BACKGROUND
===================================================== */

function Background() {
  const { viewport } = useThree();
  const material = useRef();

  useFrame((state) => {
    if (material.current) {
      material.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    uniform float uTime;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }

    void main() {
      vec2 uv = vUv;
      vec2 p = uv - 0.5;
      float t = uTime;

      vec3 color = vec3(0.0015, 0.006, 0.0045);

      // A soft emerald atmospheric bloom behind the unchanged globe.
      float core = exp(-dot(p * vec2(1.0, 1.22), p * vec2(1.0, 1.22)) * 12.0);
      float halo = exp(-dot(p * vec2(0.72, 0.86), p * vec2(0.72, 0.86)) * 5.0);
      color += vec3(0.006, 0.075, 0.043) * core;
      color += vec3(0.003, 0.025, 0.018) * halo;

      // Three restrained aurora ribbons sweep behind the globe, never competing with it.
      float x = (uv.x - 0.5) * 2.0;
      float y = (uv.y - 0.5) * 2.0;
      float waveA = 0.48 + 0.095 * sin(x * 2.0 + t * 0.19) + 0.035 * sin(x * 5.0 - t * 0.12);
      float waveB = 0.22 + 0.075 * sin(x * 1.7 - t * 0.15 + 1.4);
      float waveC = 0.79 + 0.055 * sin(x * 2.3 + t * 0.13 + 2.0);
      float ribbonA = exp(-abs(uv.y - waveA) * 95.0) * 0.20;
      float ribbonB = exp(-abs(uv.y - waveB) * 75.0) * 0.12;
      float ribbonC = exp(-abs(uv.y - waveC) * 82.0) * 0.10;
      float sideFade = smoothstep(0.10, 0.48, abs(x));
      color += vec3(0.012, 0.20, 0.105) * (ribbonA + ribbonB + ribbonC) * sideFade;

      // Fine atmospheric grain gives the black field a cinematic depth.
      float grain = noise(uv * vec2(420.0, 260.0) + t * 0.025) - 0.5;
      color += grain * 0.0035;

      float vignette = 1.0 - smoothstep(0.20, 0.88, length(p * vec2(0.82, 0.92)));
      color *= 0.52 + vignette * 0.48;
      gl_FragColor = vec4(color, 1.0);
    }
  `;

  return (
    <mesh position={[0, 0, -4.2]} renderOrder={-20}>
      <planeGeometry args={[viewport.width * 2, viewport.height * 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{ uTime: { value: 0 } }}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

/* =====================================================
   AMBIENT STAR FIELD — subtle depth, no side sculptures
===================================================== */

function AmbientField() {
  const points = useRef();
  const { viewport } = useThree();

  const geometry = useMemo(() => {
    const random = seededRandom(7291);
    const count = 190;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (random() - 0.5) * 13.5;
      positions[i * 3 + 1] = (random() - 0.5) * 7.2;
      positions[i * 3 + 2] = -2.5 + random() * 0.55;
      sizes[i] = 0.006 + random() * 0.014;
      phases[i] = random() * Math.PI * 2;
    }

    const result = new THREE.BufferGeometry();
    result.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    result.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    result.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    return result;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    points.current.material.opacity = 0.30 + Math.sin(state.clock.elapsedTime * 0.45) * 0.06;
  });

  return (
    <points ref={points} geometry={geometry} position={[0, 0, -0.4]}>
      <pointsMaterial
        color="#8affc7"
        size={0.018}
        transparent
        opacity={0.30}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* =====================================================
   ADVANCED CINEMATIC ATMOSPHERE
   Layered energy ribbons, volumetric sweeps and orbital pulses.
   This sits behind the original globe and does not alter it.
===================================================== */

function AdvancedAtmosphere() {
  const { viewport } = useThree();
  const shader = useRef();

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    uniform float uTime;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }
    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f*f*(3.0-2.0*f);
      return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), f.x),
                 mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), f.x), f.y);
    }
    float lineGlow(float d, float width) {
      return exp(-pow(abs(d) / width, 1.45));
    }
    void main() {
      vec2 uv = vUv;
      vec2 p = (uv - 0.5) * vec2(1.72, 1.42);
      float t = uTime;
      float x = p.x;
      float y = p.y;

      // Layered aurora filaments travel in opposing directions.
      float flow1 = 0.34*sin(x*3.0-t*0.24) + 0.10*sin(x*8.0+t*0.17);
      float flow2 = -0.37 + 0.20*sin(x*2.0+t*0.18+1.7) + 0.045*cos(x*11.0-t*0.22);
      float flow3 = 0.39 + 0.16*cos(x*2.4-t*0.15+0.8) + 0.04*sin(x*10.0+t*0.2);
      float edgeFade = smoothstep(0.10, 0.52, abs(x));
      float ribbons = lineGlow(y-flow1,0.012)*0.32 + lineGlow(y-flow2,0.018)*0.22 + lineGlow(y-flow3,0.016)*0.19;
      ribbons *= edgeFade;

      // Wide translucent energy curtains behind the globe.
      float curtainA = exp(-abs(y-(flow1+0.055*sin(x*5.0-t*0.2)))*0.0 - abs(y-flow1)*8.0);
      float curtainB = exp(-abs(y-flow2)*5.0) * smoothstep(0.02,0.72,abs(x));
      float curtains = (curtainA*0.025 + curtainB*0.018) * edgeFade;

      // Concentric pulse rings, softly masked at the center so the globe remains dominant.
      float radius = length(p*vec2(0.92,1.12));
      float pulseRadius = 0.42 + 0.055*sin(t*0.42);
      float pulse = lineGlow(radius-pulseRadius,0.009)*0.12;
      pulse += lineGlow(radius-(pulseRadius+0.12),0.006)*0.055;
      pulse *= smoothstep(0.34,0.58,radius);

      // Slow volumetric light shafts and fine scanning rays.
      float shafts = 0.0;
      for (int i=0; i<7; i++) {
        float fi = float(i);
        float sx = -0.78 + fi*0.26 + 0.035*sin(t*0.22+fi*1.8);
        float beam = exp(-pow((x-sx)/0.018,2.0)) * (0.5+0.5*sin(y*5.0-t*0.38+fi));
        shafts += beam * smoothstep(-0.55,0.0,y) * 0.012;
      }

      float grain = noise(uv*vec2(280.0,190.0)+t*0.018)-0.5;
      float shimmer = noise(uv*vec2(34.0,22.0)+vec2(t*0.035,-t*0.022));
      vec3 emerald = vec3(0.025,0.48,0.25);
      vec3 mint = vec3(0.16,0.95,0.58);
      vec3 color = emerald*ribbons + emerald*curtains + mint*pulse + mint*shafts;
      color += vec3(0.008,0.045,0.026)*shimmer*edgeFade;
      color += grain*0.0018;

      float centerMask = smoothstep(0.12,0.52,length(p*vec2(1.0,1.08)));
      color *= mix(0.22,1.0,centerMask);
      float alpha = clamp((ribbons+curtains+pulse+shafts)*1.35,0.0,0.32);
      alpha *= smoothstep(0.05,0.36,length(p));
      gl_FragColor = vec4(color, alpha);
    }
  `;

  useFrame((state) => {
    if (shader.current) shader.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh position={[0, 0, -3.35]} renderOrder={-8}>
      <planeGeometry args={[viewport.width * 2.15, viewport.height * 2.15]} />
      <shaderMaterial
        ref={shader}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{ uTime: { value: 0 } }}
        transparent
        depthWrite={false}
        depthTest={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

/* =====================================================
   ANIMATED ENERGY PARTICLE STREAMS
===================================================== */

function EnergyParticleStreams() {
  const points = useRef();
  const geometry = useMemo(() => {
    const random = seededRandom(91827);
    const count = 360;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      const side = random() > 0.5 ? 1 : -1;
      const lane = random();
      const phase = random() * Math.PI * 2;
      const radius = 1.55 + random() * 2.0;
      seeds[i*4] = side;
      seeds[i*4+1] = lane;
      seeds[i*4+2] = phase;
      seeds[i*4+3] = radius;
      positions[i*3] = side * radius;
      positions[i*3+1] = (lane - 0.5) * 2.7;
      positions[i*3+2] = -2.0 + random() * 0.45;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions,3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seeds,4));
    return g;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    const time = state.clock.elapsedTime;
    const position = geometry.attributes.position;
    const seeds = geometry.attributes.aSeed;
    for (let i=0; i<position.count; i++) {
      const side = seeds.getX(i);
      const lane = seeds.getY(i);
      const phase = seeds.getZ(i);
      const radius = seeds.getW(i);
      const drift = time * (0.12 + lane * 0.10) + phase;
      const x = side * (radius + Math.sin(drift*0.7)*0.12);
      const y = (lane-0.5)*2.85 + Math.sin(drift + radius)*0.18 + Math.cos(drift*0.48)*0.08;
      const z = -2.0 + Math.sin(drift*0.55)*0.28;
      position.setXYZ(i,x,y,z);
    }
    position.needsUpdate = true;
    points.current.material.opacity = 0.22 + (Math.sin(time*0.7)+1)*0.055;
  });

  return (
    <points ref={points} geometry={geometry} frustumCulled={false} renderOrder={-4}>
      <pointsMaterial
        color="#69ffc0"
        size={0.018}
        transparent
        opacity={0.25}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* =====================================================
   GLOBE DATA
===================================================== */

function createGlobeData() {
  const random = seededRandom(42);

  const surfacePositions = [];
  const networkPositions = [];
  const nodePositions = [];
  const points = [];

  const count = 1050;

  const continents = [
    [-105, 45, 31, 24],
    [-72, -15, 17, 35],
    [20, 50, 24, 17],
    [20, 5, 24, 39],
    [85, 38, 48, 29],
    [135, -25, 17, 13],
    [-42, 73, 13, 10],
  ];

  function isLand(longitude, latitude) {
    for (const [lon, lat, width, height] of continents) {
      const centerLon = THREE.MathUtils.degToRad(lon);
      const centerLat = THREE.MathUtils.degToRad(lat);

      const dx = wrapLongitude(longitude - centerLon);
      const dy = latitude - centerLat;

      const adjustedX = dx * Math.cos(centerLat);

      const noise =
        Math.sin(longitude * 9.5 + latitude * 5.2) * 0.045 +
        Math.sin(longitude * 17.2 - latitude * 11.4) * 0.022;

      const x =
        adjustedX / THREE.MathUtils.degToRad(width);

      const y =
        dy / THREE.MathUtils.degToRad(height);

      if (x * x + y * y < 1 + noise) {
        return true;
      }
    }

    return false;
  }

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const ringRadius = Math.sqrt(1 - y * y);
    const theta = GOLDEN_ANGLE * i;

    const x = Math.cos(theta) * ringRadius;
    const z = Math.sin(theta) * ringRadius;

    const point = new THREE.Vector3(x, y, z)
      .multiplyScalar(GLOBE_RADIUS);

    points.push(point);

    const longitude = Math.atan2(z, x);
    const latitude = Math.asin(y);

    if (isLand(longitude, latitude) && random() > 0.12) {
      surfacePositions.push(point.x, point.y, point.z);
    }
  }

  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const nearest = [];

    for (let j = i + 1; j < points.length; j++) {
      const distance = a.distanceToSquared(points[j]);

      if (distance < 0.025) {
        nearest.push({ index: j, distance });
      }
    }

    nearest.sort((a, b) => a.distance - b.distance);

    for (let k = 0; k < Math.min(nearest.length, 3); k++) {
      const b = points[nearest[k].index];

      if (random() > 0.12) {
        networkPositions.push(
          a.x, a.y, a.z,
          b.x, b.y, b.z
        );
      }
    }

    if (i % 7 === 0 || random() > 0.94) {
      nodePositions.push(a.x, a.y, a.z);
    }
  }

  function makeGeometry(positions) {
    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    return geometry;
  }

  return {
    surfaceGeometry: makeGeometry(surfacePositions),
    networkGeometry: makeGeometry(networkPositions),
    nodeGeometry: makeGeometry(nodePositions),
  };
}

/* =====================================================
   GLOBE SHADERS
===================================================== */

const globeVertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPosition;

  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);

    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -viewPosition.xyz;
    vWorldPosition = worldPosition.xyz;

    gl_Position = projectionMatrix * viewPosition;
  }
`;

const globeFragmentShader = `
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDirection = normalize(vViewPosition);

    vec3 keyLight = normalize(vec3(0.72, 0.82, 1.0));

    float diffuse = max(dot(normal, keyLight), 0.0);

    vec3 movingLight = normalize(vec3(
      sin(uTime * 0.20) * 0.65,
      0.45,
      cos(uTime * 0.20) + 0.8
    ));

    float movingDiffuse = max(dot(normal, movingLight), 0.0);

    vec3 halfVector = normalize(keyLight + viewDirection);

    float specular = pow(
      max(dot(normal, halfVector), 0.0),
      58.0
    );

    float fresnel = pow(
      1.0 - max(dot(normal, viewDirection), 0.0),
      3.2
    );

    float sweepPosition = sin(uTime * 0.17) * 0.5 + 0.5;

    float sweep = exp(-pow(
      (vWorldPosition.x -
      (sweepPosition - 0.5) * 2.2) * 2.2,
      2.0
    ));

    vec3 deepColor = vec3(0.003, 0.016, 0.010);
    vec3 emeraldColor = vec3(0.015, 0.105, 0.060);
    vec3 reflectionColor = vec3(0.035, 0.25, 0.14);

    vec3 color = mix(deepColor, emeraldColor, diffuse * 0.86);

    color += reflectionColor * movingDiffuse * 0.32;
    color += vec3(0.12, 0.72, 0.43) * specular * 0.42;
    color += vec3(0.025, 0.20, 0.11) * fresnel * 0.20;
    color += vec3(0.025, 0.22, 0.12) * sweep * 0.035;

    gl_FragColor = vec4(color, 1.0);
  }
`;

const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);

    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -viewPosition.xyz;

    gl_Position = projectionMatrix * viewPosition;
  }
`;

const atmosphereFragmentShader = `
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDirection = normalize(vViewPosition);

    float fresnel = 1.0 - max(dot(normal, viewDirection), 0.0);
    float rim = pow(fresnel, 5.2);

    float pulse = 0.97 + 0.03 * sin(uTime * 0.65);

    vec3 deepEmerald = vec3(0.012, 0.12, 0.065);
    vec3 brightEmerald = vec3(0.08, 0.55, 0.31);

    vec3 glowColor = mix(
      deepEmerald,
      brightEmerald,
      smoothstep(0.30, 0.95, rim)
    );

    gl_FragColor = vec4(glowColor, rim * 0.20 * pulse);
  }
`;

/* =====================================================
   GLOBE
===================================================== */

function Globe() {
  const group = useRef();
  const nodeMaterial = useRef();
  const atmosphereMaterial = useRef();
  const globeMaterial = useRef();

  const data = useMemo(createGlobeData, []);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    if (group.current) {
      group.current.rotation.y += delta * 0.045;

      group.current.rotation.x =
        0.12 + Math.sin(time * 0.12) * 0.025;

      group.current.rotation.z =
        -0.06 + Math.sin(time * 0.16) * 0.008;
    }

    if (nodeMaterial.current) {
      nodeMaterial.current.opacity =
        0.82 + Math.sin(time * 1.4) * 0.10;
    }

    if (atmosphereMaterial.current) {
      atmosphereMaterial.current.uniforms.uTime.value = time;
    }

    if (globeMaterial.current) {
      globeMaterial.current.uniforms.uTime.value = time;
    }
  });

  return (
    <group ref={group} rotation={[0.12, -0.35, -0.08]}>
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS * 0.985, 96, 96]} />

        <shaderMaterial
          ref={globeMaterial}
          vertexShader={globeVertexShader}
          fragmentShader={globeFragmentShader}
          uniforms={{ uTime: { value: 0 } }}
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[GLOBE_RADIUS * 1.002, 2]} />

        <meshBasicMaterial
          color="#31b77e"
          wireframe
          transparent
          opacity={0.065}
          depthWrite={false}
        />
      </mesh>

      <points geometry={data.surfaceGeometry}>
        <pointsMaterial
          color="#72f5b5"
          size={0.014}
          transparent
          opacity={0.86}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <lineSegments geometry={data.networkGeometry}>
        <lineBasicMaterial
          color="#42d99a"
          transparent
          opacity={0.40}
          depthWrite={false}
        />
      </lineSegments>

      <points geometry={data.nodeGeometry}>
        <pointsMaterial
          ref={nodeMaterial}
          color="#b4ffdc"
          size={0.023}
          transparent
          opacity={0.82}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <mesh scale={1.012}>
        <sphereGeometry args={[GLOBE_RADIUS, 96, 96]} />

        <shaderMaterial
          ref={atmosphereMaterial}
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereFragmentShader}
          uniforms={{ uTime: { value: 0 } }}
          transparent
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <pointLight
        position={[2.8, 2.2, 3]}
        color="#8affc7"
        intensity={2.0}
        distance={7}
      />

      <pointLight
        position={[-2.5, -1.5, -2]}
        color="#087b4d"
        intensity={1.6}
        distance={6}
      />

      <directionalLight
        position={[0.5, 3.5, 4]}
        color="#b2ffda"
        intensity={0.7}
      />
    </group>
  );
}

/* =====================================================
   FLOOR GRID
===================================================== */

function WaveGrid() {
  const geometry = useMemo(() => {
    const positions = [];
    const indices = [];

    const cols = 72;
    const rows = 30;

    for (let z = 0; z <= rows; z++) {
      for (let x = 0; x <= cols; x++) {
        positions.push(
          (x / cols - 0.5) * 18,
          0,
          (z / rows) * 8 - 2.8
        );
      }
    }

    for (let z = 0; z < rows; z++) {
      for (let x = 0; x < cols; x++) {
        const a = z * (cols + 1) + x;
        const b = a + 1;
        const c = a + cols + 1;
        const d = c + 1;

        indices.push(a, b, c, b, d, c);
      }
    }

    const result = new THREE.BufferGeometry();

    result.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    result.setIndex(indices);

    return result;
  }, []);

  useFrame((state) => {
    const attribute = geometry.attributes.position;
    const time = state.clock.elapsedTime;

    for (let i = 0; i < attribute.count; i++) {
      const x = attribute.getX(i);
      const z = attribute.getZ(i);

      const wave =
        Math.sin(x * 0.55 + time * 0.32) * 0.075 +
        Math.cos(z * 0.8 - time * 0.24) * 0.035;

      attribute.setY(i, wave);
    }

    attribute.needsUpdate = true;
  });

  return (
    <mesh
      geometry={geometry}
      rotation={[-0.16, 0, 0]}
      position={[0, -2.05, -0.25]}
    >
      <meshBasicMaterial
        color="#25a976"
        wireframe
        transparent
        opacity={0.17}
      />
    </mesh>
  );
}

/* =====================================================
   COMPLETE SCENE
===================================================== */

function SceneContents() {
  return (
    <>
      <Background />

      {/* Multi-layer cinematic energy atmosphere behind the original globe */}
      <AdvancedAtmosphere />
      <EnergyParticleStreams />
      <AmbientField />

      {/* Existing globe and floor */}
      <ambientLight intensity={0.35} />
      <Globe />
      <WaveGrid />
    </>
  );
}

/* =====================================================
   MAIN CANVAS
===================================================== */

export default function LoaderScene() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 6.8],
        fov: 42,
      }}
      dpr={[1, 1.5]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.setClearColor("#000000", 0);
        gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
    >
      <SceneContents />
    </Canvas>
  );
}
