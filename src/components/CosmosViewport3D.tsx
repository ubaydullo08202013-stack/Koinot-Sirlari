import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  EyeOff,
  Globe,
  Orbit,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CELESTIAL_BODIES,
  COSMOS_IMAGES,
  EARTH_LANDMARKS_3D,
  type CelestialBody,
} from '../data/cosmosData';
import {
  createEarthCoreTexture,
  createEarthTextures,
  createGasGiantTexture,
  createMarsTexture,
  createRockyTexture,
  createSaturnRingTexture,
  createSunTexture,
} from '../three/proceduralTextures';

export type SceneMode = 'solar' | 'earth' | 'galaxy';

interface CosmosViewport3DProps {
  mode: SceneMode;
  onModeChange: (mode: SceneMode) => void;
  selectedBodyId: string | null;
  onSelectBody: (id: string | null) => void;
  onOpenBodyDetail: (body: CelestialBody) => void;
}

// Pre-allocated scratch vectors to avoid GC inside the render loop
const _tmpVec = new THREE.Vector3();
const _targetCamPos = new THREE.Vector3();
const _dummy = new THREE.Object3D();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export function CosmosViewport3D({
  mode,
  onModeChange,
  selectedBodyId,
  onSelectBody,
  onOpenBodyDetail,
}: CosmosViewport3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);
  const [showOrbits, setShowOrbits] = useState(true);
  const [earthExplode, setEarthExplode] = useState(0);
  const [dockOpen, setDockOpen] = useState(true);
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>('uzb');
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  // Refs synced to live React state without recreating WebGL renderer
  const modeRef = useRef<SceneMode>(mode);
  const speedRef = useRef(speed);
  const pausedRef = useRef(paused);
  const showOrbitsRef = useRef(showOrbits);
  const earthExplodeRef = useRef(earthExplode);
  const selectedBodyIdRef = useRef<string | null>(selectedBodyId);
  const onSelectBodyRef = useRef(onSelectBody);
  const cameraGoalRef = useRef<{ pos: THREE.Vector3; target: THREE.Vector3; active: boolean }>({
    pos: new THREE.Vector3(0, 26, 48),
    target: new THREE.Vector3(0, 0, 0),
    active: false,
  });
  const followTargetRef = useRef<THREE.Object3D | null>(null);

  modeRef.current = mode;
  speedRef.current = speed;
  pausedRef.current = paused;
  showOrbitsRef.current = showOrbits;
  earthExplodeRef.current = earthExplode;
  selectedBodyIdRef.current = selectedBodyId;
  onSelectBodyRef.current = onSelectBody;

  const selectedBody = selectedBodyId
    ? CELESTIAL_BODIES.find((b) => b.id === selectedBodyId) || null
    : null;
  const selectedLandmark =
    EARTH_LANDMARKS_3D.find((l) => l.id === selectedLandmarkId) || EARTH_LANDMARKS_3D[0];

  const handleResetView = () => {
    followTargetRef.current = null;
    if (mode === 'solar') {
      cameraGoalRef.current.pos.set(0, 25, 50);
      cameraGoalRef.current.target.set(0, 0, 0);
      onSelectBody(null);
    } else if (mode === 'earth') {
      cameraGoalRef.current.pos.set(0, 2.2, 11.2);
      cameraGoalRef.current.target.set(0, 0, 0);
    } else {
      cameraGoalRef.current.pos.set(0, 28, 42);
      cameraGoalRef.current.target.set(0, 0, 0);
    }
    cameraGoalRef.current.active = true;
  };

  // Keyboard shortcut: H to hide/show bottom control dock
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (e.key === 'h' || e.key === 'H') {
        setDockOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Re-aim camera cleanly when mode switches
  useEffect(() => {
    followTargetRef.current = null;
    if (mode === 'solar') {
      cameraGoalRef.current.pos.set(0, 25, 50);
      cameraGoalRef.current.target.set(0, 0, 0);
    } else if (mode === 'earth') {
      cameraGoalRef.current.pos.set(0, 2.2, 11.2);
      cameraGoalRef.current.target.set(0, 0, 0);
    } else {
      cameraGoalRef.current.pos.set(0, 28, 42);
      cameraGoalRef.current.target.set(0, 0, 0);
    }
    cameraGoalRef.current.active = true;
  }, [mode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = false;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const onRestored = () => setWebglError(false);
    renderer.domElement.addEventListener('webglcontextlost', onLost);
    renderer.domElement.addEventListener('webglcontextrestored', onRestored);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#07090e');
    scene.fog = new THREE.FogExp2('#07090e', 0.0022);

    // Studio PMREM environment map for metallic satellite & crisp PBR reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      450
    );
    camera.position.set(0, 25, 50);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4.5;
    controls.maxDistance = 125;
    controls.enablePan = false;
    controls.addEventListener('start', () => {
      cameraGoalRef.current.active = false;
    });

    // Warm/Cool Lighting Rig
    const hemi = new THREE.HemisphereLight('#9bd1ff', '#1b2236', 0.85);
    scene.add(hemi);
    const sunPoint = new THREE.PointLight('#fff0c8', 1100, 0, 2);
    sunPoint.position.set(0, 0, 0);
    scene.add(sunPoint);
    const earthKey = new THREE.DirectionalLight('#fff2db', 2.4);
    earthKey.position.set(14, 7, 12);
    scene.add(earthKey);
    const earthRim = new THREE.DirectionalLight('#38bdf8', 0.75);
    earthRim.position.set(-12, -4, -12);
    scene.add(earthRim);

    // Background deep starfield
    const starCount = 2600;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#cfe4ff'),
      new THREE.Color('#ffe7c2'),
      new THREE.Color('#9ec5fe'),
    ];
    for (let i = 0; i < starCount; i++) {
      const r = 90 + Math.random() * 140;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
      const col = palette[Math.floor(Math.random() * palette.length)];
      const brightness = 0.45 + Math.random() * 0.55;
      starColors[i * 3] = col.r * brightness;
      starColors[i * 3 + 1] = col.g * brightness;
      starColors[i * 3 + 2] = col.b * brightness;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.42,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    const bgStars = new THREE.Points(starGeo, starMat);
    scene.add(bgStars);

    // Shared textures
    const sunTex = createSunTexture(maxAniso);
    const mercuryTex = createRockyTexture(maxAniso, 102, ['#94a3b8', '#7d8590', '#64748b'], 110);
    const venusTex = createGasGiantTexture(maxAniso, 202, ['#c29d65', '#e4c798', '#c69e66', '#b88c56']);
    const earthTextures = createEarthTextures(maxAniso);
    const marsTex = createMarsTexture(maxAniso);
    const jupiterTex = createGasGiantTexture(
      maxAniso,
      505,
      ['#a9815a', '#e2ccb0', '#b77f56', '#dfd0b8', '#8f6949', '#c99b6d'],
      true
    );
    const saturnTex = createGasGiantTexture(maxAniso, 606, [
      '#b8a378',
      '#e9d8b3',
      '#cfb886',
      '#efe1be',
      '#b8a070',
    ]);
    const saturnRingTex = createSaturnRingTexture(maxAniso);
    const uranusTex = createGasGiantTexture(maxAniso, 707, ['#68aebb', '#8ad2df', '#5ca3b2']);
    const neptuneTex = createGasGiantTexture(maxAniso, 808, ['#284ba8', '#416fe0', '#1f3b8c', '#4f80f0']);
    const moonTex = createRockyTexture(maxAniso, 909, ['#a1a9b8', '#cbd5e1', '#7d8797'], 95);
    const coreTex = createEarthCoreTexture(maxAniso);

    // =========================================================================
    // GROUP 1: SOLAR SYSTEM
    // =========================================================================
    const solarGroup = new THREE.Group();
    scene.add(solarGroup);

    const orbitLines: THREE.LineLoop[] = [];
    const clickableMeshes: THREE.Mesh[] = [];
    const planetEntries: {
      id: string;
      pivot: THREE.Group;
      mesh: THREE.Mesh;
      orbitRadius: number;
      speed: number;
      angle: number;
      cloudMesh?: THREE.Mesh;
      moonPivot?: THREE.Group;
    }[] = [];

    const bodies3D = CELESTIAL_BODIES.filter((b) => b.in3D);
    bodies3D.forEach((body, idx) => {
      const r = body.radius3D ?? 1;
      const orbitR = body.orbitRadius3D ?? 0;

      if (body.id === 'sun') {
        const sunMat = new THREE.MeshBasicMaterial({ map: sunTex });
        const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 32), sunMat);
        sunMesh.userData = { bodyId: 'sun', name: body.name };
        solarGroup.add(sunMesh);
        clickableMeshes.push(sunMesh);

        // Soft volumetric corona glow shader
        const coronaGeo = new THREE.SphereGeometry(r * 1.48, 32, 24);
        const coronaMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          side: THREE.BackSide,
          blending: THREE.AdditiveBlending,
          uniforms: {
            uColor: { value: new THREE.Color('#fbbf24') },
          },
          vertexShader: `
            varying vec3 vNormal;
            varying vec3 vViewDir;
            void main() {
              vec4 mv = modelViewMatrix * vec4(position, 1.0);
              vNormal = normalize(normalMatrix * normal);
              vViewDir = normalize(-mv.xyz);
              gl_Position = projectionMatrix * mv;
            }
          `,
          fragmentShader: `
            uniform vec3 uColor;
            varying vec3 vNormal;
            varying vec3 vViewDir;
            void main() {
              float rim = pow(clamp(0.75 - dot(vNormal, -vViewDir), 0.0, 1.0), 3.0);
              gl_FragColor = vec4(uColor, rim * 0.72);
            }
          `,
        });
        const corona = new THREE.Mesh(coronaGeo, coronaMat);
        solarGroup.add(corona);
        planetEntries.push({
          id: 'sun',
          pivot: solarGroup,
          mesh: sunMesh,
          orbitRadius: 0,
          speed: 0,
          angle: 0,
        });
        return;
      }

      // Orbit ring
      const segs = 128;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * orbitR, 0, Math.sin(a) * orbitR));
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: body.id === 'earth' ? '#38bdf8' : '#64748b',
        transparent: true,
        opacity: body.id === 'earth' ? 0.45 : 0.24,
      });
      const orbitLine = new THREE.LineLoop(lineGeo, lineMat);
      solarGroup.add(orbitLine);
      orbitLines.push(orbitLine);

      const pivot = new THREE.Group();
      const startAngle = idx * 0.95 + 0.35;
      pivot.position.set(Math.cos(startAngle) * orbitR, 0, Math.sin(startAngle) * orbitR);
      solarGroup.add(pivot);

      let tex = mercuryTex;
      let roughness = 0.88;
      if (body.id === 'venus') {
        tex = venusTex;
        roughness = 0.78;
      } else if (body.id === 'earth') {
        tex = earthTextures.map;
        roughness = 0.58;
      } else if (body.id === 'mars') {
        tex = marsTex;
        roughness = 0.85;
      } else if (body.id === 'jupiter') {
        tex = jupiterTex;
        roughness = 0.7;
      } else if (body.id === 'saturn') {
        tex = saturnTex;
        roughness = 0.72;
      } else if (body.id === 'uranus') {
        tex = uranusTex;
        roughness = 0.68;
      } else if (body.id === 'neptune') {
        tex = neptuneTex;
        roughness = 0.66;
      }

      const pMesh = new THREE.Mesh(
        new THREE.SphereGeometry(r, 32, 24),
        new THREE.MeshStandardMaterial({ map: tex, roughness, metalness: 0.04 })
      );
      pMesh.rotation.z = THREE.MathUtils.degToRad(body.axialTiltDeg ?? 0);
      pMesh.userData = { bodyId: body.id, name: body.name };
      pivot.add(pMesh);
      clickableMeshes.push(pMesh);

      let cloudMesh: THREE.Mesh | undefined;
      let moonPivot: THREE.Group | undefined;

      if (body.id === 'earth') {
        // Composite Earth: clouds + subtle blue atmosphere + Moon
        cloudMesh = new THREE.Mesh(
          new THREE.SphereGeometry(r * 1.025, 28, 22),
          new THREE.MeshStandardMaterial({
            map: earthTextures.cloudsMap,
            transparent: true,
            opacity: 0.65,
            depthWrite: false,
            roughness: 1,
          })
        );
        pivot.add(cloudMesh);

        const atmo = new THREE.Mesh(
          new THREE.SphereGeometry(r * 1.12, 28, 20),
          new THREE.MeshBasicMaterial({
            color: '#38bdf8',
            transparent: true,
            opacity: 0.16,
            side: THREE.BackSide,
            depthWrite: false,
          })
        );
        pivot.add(atmo);

        moonPivot = new THREE.Group();
        pivot.add(moonPivot);
        const moonMesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 18, 16),
          new THREE.MeshStandardMaterial({ map: moonTex, roughness: 0.92 })
        );
        moonMesh.position.set(1.75, 0.12, 0);
        moonPivot.add(moonMesh);
      }

      if (body.id === 'saturn') {
        const ringGeo = new THREE.RingGeometry(r * 1.32, r * 2.38, 72);
        // Remap radial UVs cleanly for the ring band gradient
        const pos = ringGeo.attributes.position;
        const uv = ringGeo.attributes.uv;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const y = pos.getY(i);
          const d = Math.sqrt(x * x + y * y);
          const u = (d - r * 1.32) / (r * 2.38 - r * 1.32);
          uv.setXY(i, u, 0.5);
        }
        const ringMat = new THREE.MeshStandardMaterial({
          map: saturnRingTex,
          transparent: true,
          opacity: 0.92,
          side: THREE.DoubleSide,
          roughness: 0.78,
          depthWrite: false,
        });
        const rings = new THREE.Mesh(ringGeo, ringMat);
        rings.rotation.x = Math.PI / 2;
        rings.rotation.y = THREE.MathUtils.degToRad(26.7);
        pivot.add(rings);
      }

      if (body.id === 'uranus') {
        const uRing = new THREE.Mesh(
          new THREE.RingGeometry(r * 1.4, r * 1.65, 64),
          new THREE.MeshBasicMaterial({
            color: '#93c5fd',
            transparent: true,
            opacity: 0.25,
            side: THREE.DoubleSide,
            depthWrite: false,
          })
        );
        uRing.rotation.x = Math.PI / 2;
        uRing.rotation.z = THREE.MathUtils.degToRad(97.7);
        pivot.add(uRing);
      }

      planetEntries.push({
        id: body.id,
        pivot,
        mesh: pMesh,
        orbitRadius: orbitR,
        speed: body.orbitSpeed3D ?? 0.5,
        angle: startAngle,
        cloudMesh,
        moonPivot,
      });
    });

    // Instanced asteroid belt between Mars (15.8) and Jupiter (21.8)
    const asteroidCount = 340;
    const asteroidGeo = new THREE.DodecahedronGeometry(0.11, 0);
    const asteroidMat = new THREE.MeshStandardMaterial({ color: '#8f98a6', roughness: 0.94, metalness: 0.08 });
    const asteroidBelt = new THREE.InstancedMesh(asteroidGeo, asteroidMat, asteroidCount);
    const colorTmp = new THREE.Color();
    for (let i = 0; i < asteroidCount; i++) {
      const a = (i / asteroidCount) * Math.PI * 2 + Math.random() * 0.2;
      const dist = 17.5 + Math.random() * 2.7;
      _dummy.position.set(Math.cos(a) * dist, (Math.random() - 0.5) * 1.1, Math.sin(a) * dist);
      _dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      const s = 0.55 + Math.random() * 1.15;
      _dummy.scale.set(s, s * (0.7 + Math.random() * 0.5), s);
      _dummy.updateMatrix();
      asteroidBelt.setMatrixAt(i, _dummy.matrix);
      colorTmp.setScalar(0.65 + Math.random() * 0.35);
      asteroidBelt.setColorAt(i, colorTmp);
    }
    asteroidBelt.instanceMatrix.needsUpdate = true;
    if (asteroidBelt.instanceColor) asteroidBelt.instanceColor.needsUpdate = true;
    asteroidBelt.computeBoundingSphere();
    solarGroup.add(asteroidBelt);

    // =========================================================================
    // GROUP 2: HERO EARTH & CUTAWAY INTERNAL LAYERS
    // =========================================================================
    const earthGroup = new THREE.Group();
    earthGroup.visible = false;
    scene.add(earthGroup);

    const earthSpinGroup = new THREE.Group();
    earthSpinGroup.rotation.z = THREE.MathUtils.degToRad(14);
    earthGroup.add(earthSpinGroup);

    // 4 nested internal layer spheres for exploded view
    const innerCoreMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.88, 32, 24),
      new THREE.MeshStandardMaterial({
        color: '#fde68a',
        emissive: '#f59e0b',
        emissiveIntensity: 0.75,
        roughness: 0.32,
        metalness: 0.45,
      })
    );
    earthSpinGroup.add(innerCoreMesh);

    const outerCoreMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.58, 36, 28, 0, Math.PI * 1.55),
      new THREE.MeshStandardMaterial({
        map: coreTex,
        emissive: '#d97706',
        emissiveIntensity: 0.48,
        roughness: 0.45,
        side: THREE.DoubleSide,
      })
    );
    earthSpinGroup.add(outerCoreMesh);

    const mantleMesh = new THREE.Mesh(
      new THREE.SphereGeometry(2.55, 42, 32, 0, Math.PI * 1.55),
      new THREE.MeshStandardMaterial({
        color: '#9a3412',
        emissive: '#431407',
        emissiveIntensity: 0.25,
        roughness: 0.72,
        side: THREE.DoubleSide,
      })
    );
    earthSpinGroup.add(mantleMesh);

    // Outer Earth surface shell (left hemisphere pulls open as user slides explode)
    const earthShellFront = new THREE.Mesh(
      new THREE.SphereGeometry(3.2, 56, 40),
      new THREE.MeshStandardMaterial({ map: earthTextures.map, roughness: 0.52, metalness: 0.05 })
    );
    earthSpinGroup.add(earthShellFront);

    const earthCloudsHero = new THREE.Mesh(
      new THREE.SphereGeometry(3.28, 48, 34),
      new THREE.MeshStandardMaterial({
        map: earthTextures.cloudsMap,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
        roughness: 1,
      })
    );
    earthSpinGroup.add(earthCloudsHero);

    // Fresnel atmospheric limb glow
    const atmoHeroMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color('#38bdf8') },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float rim = pow(clamp(0.72 - dot(vNormal, -vViewDir), 0.0, 1.0), 3.4);
          gl_FragColor = vec4(uColor, rim * 0.85);
        }
      `,
    });
    const atmoHero = new THREE.Mesh(new THREE.SphereGeometry(3.58, 48, 36), atmoHeroMat);
    earthSpinGroup.add(atmoHero);

    // Surface landmark pins
    EARTH_LANDMARKS_3D.forEach((lm) => {
      const pos = latLonToVec3(lm.lat, lm.lon, 3.28);
      const pin = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 14, 12),
        new THREE.MeshBasicMaterial({ color: lm.id === 'uzb' ? '#f59e0b' : '#38bdf8' })
      );
      pin.position.copy(pos);
      earthShellFront.add(pin);
    });

    // Composite Orbiting Satellite (ISS-inspired multi-part group)
    const satOrbit = new THREE.Group();
    earthGroup.add(satOrbit);
    const satGroup = new THREE.Group();
    satGroup.position.set(4.5, 0.8, 0);
    const satBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.42, 12),
      new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.85, roughness: 0.22 })
    );
    satBody.rotation.z = Math.PI / 2;
    const solarPanelMat = new THREE.MeshStandardMaterial({ color: '#1d4ed8', metalness: 0.72, roughness: 0.25 });
    const panelL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.015, 0.22), solarPanelMat);
    panelL.position.set(0, 0, 0.34);
    const panelR = panelL.clone();
    panelR.position.set(0, 0, -0.34);
    const dish = new THREE.Mesh(
      new THREE.ConeGeometry(0.07, 0.08, 12),
      new THREE.MeshStandardMaterial({ color: '#f59e0b', metalness: 0.9, roughness: 0.2 })
    );
    dish.position.set(0.24, 0, 0);
    satGroup.add(satBody, panelL, panelR, dish);
    satOrbit.add(satGroup);

    // Moon orbiting hero Earth
    const heroMoonPivot = new THREE.Group();
    earthGroup.add(heroMoonPivot);
    const heroMoon = new THREE.Mesh(
      new THREE.SphereGeometry(0.76, 30, 22),
      new THREE.MeshStandardMaterial({ map: moonTex, roughness: 0.92 })
    );
    heroMoon.position.set(7.4, 0.65, -1.8);
    heroMoonPivot.add(heroMoon);

    // =========================================================================
    // GROUP 3: MILKY WAY SPIRAL GALAXY
    // =========================================================================
    const galaxyGroup = new THREE.Group();
    galaxyGroup.visible = false;
    scene.add(galaxyGroup);

    const gCount = 12000;
    const gPos = new Float32Array(gCount * 3);
    const gCol = new Float32Array(gCount * 3);
    const cInside = new THREE.Color('#ffdfa0');
    const cMid = new THREE.Color('#9ec5fe');
    const cOutside = new THREE.Color('#1d4ed8');
    const arms = 4;
    const radiusMax = 30;
    for (let i = 0; i < gCount; i++) {
      const i3 = i * 3;
      const r = Math.pow(Math.random(), 1.6) * radiusMax;
      const spin = r * 0.28;
      const branch = ((i % arms) / arms) * Math.PI * 2;
      const spread = (Math.random() - 0.5) * (0.45 + r * 0.085);
      const rx = (Math.random() - 0.5) * (1.2 + r * 0.14);
      const ry = (Math.random() - 0.5) * (2.6 * Math.exp(-r * 0.09) + 0.55);
      const rz = (Math.random() - 0.5) * (1.2 + r * 0.14);

      gPos[i3] = Math.cos(branch + spin + spread) * r + rx;
      gPos[i3 + 1] = ry;
      gPos[i3 + 2] = Math.sin(branch + spin + spread) * r + rz;

      const t = r / radiusMax;
      const mixed = new THREE.Color();
      if (t < 0.38) mixed.copy(cInside).lerp(cMid, t / 0.38);
      else mixed.copy(cMid).lerp(cOutside, (t - 0.38) / 0.62);
      gCol[i3] = mixed.r;
      gCol[i3 + 1] = mixed.g;
      gCol[i3 + 2] = mixed.b;
    }
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute('position', new THREE.BufferAttribute(gPos, 3));
    gGeo.setAttribute('color', new THREE.BufferAttribute(gCol, 3));
    const gMat = new THREE.PointsMaterial({
      size: 0.28,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    galaxyGroup.add(new THREE.Points(gGeo, gMat));

    // Luminous galactic bulge core
    const bulge = new THREE.Mesh(
      new THREE.SphereGeometry(2.2, 24, 18),
      new THREE.MeshBasicMaterial({ color: '#fde68a', transparent: true, opacity: 0.45 })
    );
    bulge.scale.set(1.2, 0.55, 1.2);
    galaxyGroup.add(bulge);

    // Highlight ring marking our Solar System's location (~26,000 ly out)
    const sunMarker = new THREE.Mesh(
      new THREE.RingGeometry(0.65, 0.85, 32),
      new THREE.MeshBasicMaterial({ color: '#38bdf8', side: THREE.DoubleSide })
    );
    sunMarker.rotation.x = -Math.PI / 2;
    sunMarker.position.set(11.5, 0.4, 8.2);
    galaxyGroup.add(sunMarker);
    const sunDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 16, 12),
      new THREE.MeshBasicMaterial({ color: '#f59e0b' })
    );
    sunDot.position.copy(sunMarker.position);
    galaxyGroup.add(sunDot);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting for clickable & hoverable planets
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let lastHoverCheck = 0;

    const updatePointer = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (ev: PointerEvent) => {
      pointerDownPos = { x: ev.clientX, y: ev.clientY };
    };

    const onPointerMove = (ev: PointerEvent) => {
      if (modeRef.current !== 'solar') {
        setHoveredName(null);
        renderer.domElement.style.cursor = 'grab';
        return;
      }
      const now = performance.now();
      if (now - lastHoverCheck < 55) return;
      lastHoverCheck = now;
      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const name = hits[0].object.userData?.name as string;
        setHoveredName(name || null);
        renderer.domElement.style.cursor = 'pointer';
      } else {
        setHoveredName(null);
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const onPointerUp = (ev: PointerEvent) => {
      const dist = Math.hypot(ev.clientX - pointerDownPos.x, ev.clientY - pointerDownPos.y);
      if (dist > 6 || modeRef.current !== 'solar') return;
      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const bodyId = hits[0].object.userData?.bodyId as string;
        if (bodyId) {
          onSelectBodyRef.current(bodyId);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation loop with software WebGL pacing
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let explodeCurrent = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl.fenceSync) {
        frameId = window.setTimeout(cb, 85);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const curMode = modeRef.current;
      solarGroup.visible = curMode === 'solar';
      earthGroup.visible = curMode === 'earth';
      galaxyGroup.visible = curMode === 'galaxy';

      sunPoint.visible = curMode === 'solar';
      earthKey.visible = curMode !== 'solar';
      earthRim.visible = curMode !== 'solar';

      const spd = pausedRef.current ? 0 : speedRef.current;

      // Subtle background star drift
      bgStars.rotation.y += dt * 0.008;

      if (curMode === 'solar') {
        orbitLines.forEach((line) => {
          line.visible = showOrbitsRef.current;
        });

        asteroidBelt.rotation.y += dt * 0.025 * spd;

        let activeEntry = null;
        for (const p of planetEntries) {
          if (p.id === 'sun') {
            p.mesh.rotation.y += dt * 0.09 * spd;
          } else {
            p.angle += dt * p.speed * 0.28 * spd;
            p.pivot.position.set(
              Math.cos(p.angle) * p.orbitRadius,
              0,
              Math.sin(p.angle) * p.orbitRadius
            );
            p.mesh.rotation.y += dt * 0.55 * spd;
            if (p.cloudMesh) p.cloudMesh.rotation.y += dt * 0.68 * spd;
            if (p.moonPivot) p.moonPivot.rotation.y += dt * 1.45 * spd;
          }
          if (selectedBodyIdRef.current && p.id === selectedBodyIdRef.current) {
            activeEntry = p;
          }
        }

        if (activeEntry) {
          activeEntry.pivot.getWorldPosition(_tmpVec);
          if (followTargetRef.current !== activeEntry.pivot) {
            followTargetRef.current = activeEntry.pivot;
            const bodyData = CELESTIAL_BODIES.find((b) => b.id === activeEntry!.id);
            const r = bodyData?.radius3D ?? 1.2;
            const dist = Math.max(5.5, r * 4.5);
            _targetCamPos.set(_tmpVec.x + dist * 0.85, _tmpVec.y + dist * 0.52, _tmpVec.z + dist * 0.95);
            cameraGoalRef.current.pos.copy(_targetCamPos);
            cameraGoalRef.current.target.copy(_tmpVec);
            cameraGoalRef.current.active = true;
          }
          controls.target.lerp(_tmpVec, 1 - Math.exp(-5.5 * dt));
        }
      } else if (curMode === 'earth') {
        earthSpinGroup.rotation.y += dt * 0.14 * spd;
        earthCloudsHero.rotation.y += dt * 0.06 * spd;
        satOrbit.rotation.y += dt * 0.65 * spd;
        heroMoonPivot.rotation.y += dt * 0.22 * spd;

        // Smooth exploded layer separation
        explodeCurrent = THREE.MathUtils.damp(explodeCurrent, earthExplodeRef.current, 6, dt);
        earthShellFront.position.set(explodeCurrent * 3.4, 0, explodeCurrent * 1.1);
        earthCloudsHero.position.copy(earthShellFront.position);
        atmoHero.position.copy(earthShellFront.position);
        mantleMesh.position.set(explodeCurrent * 1.05, 0, 0);
        outerCoreMesh.position.set(-explodeCurrent * 0.5, 0, 0);
        innerCoreMesh.position.set(-explodeCurrent * 1.7, 0, 0);

        atmoHero.visible = explodeCurrent < 0.4;
      } else if (curMode === 'galaxy') {
        galaxyGroup.rotation.y += dt * 0.045 * spd;
      }

      if (cameraGoalRef.current.active) {
        const dampFactor = 1 - Math.exp(-4.2 * dt);
        camera.position.lerp(cameraGoalRef.current.pos, dampFactor);
        controls.target.lerp(cameraGoalRef.current.target, dampFactor);
        if (
          camera.position.distanceTo(cameraGoalRef.current.pos) < 0.15 &&
          controls.target.distanceTo(cameraGoalRef.current.target) < 0.15
        ) {
          cameraGoalRef.current.active = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onRestored);
      controls.dispose();
      envTex.dispose();
      sunTex.dispose();
      mercuryTex.dispose();
      venusTex.dispose();
      earthTextures.map.dispose();
      earthTextures.cloudsMap.dispose();
      marsTex.dispose();
      jupiterTex.dispose();
      saturnTex.dispose();
      saturnRingTex.dispose();
      uranusTex.dispose();
      neptuneTex.dispose();
      moonTex.dispose();
      coreTex.dispose();
      renderer.dispose();
    };
  }, []);

  const quickBodies = CELESTIAL_BODIES.filter((b) => b.in3D);

  return (
    <section
      id="explorer"
      className="relative w-full h-[84vh] min-h-[600px] max-h-[860px] bg-[#07090e] overflow-hidden border-b border-slate-800/70"
    >
      {/* Dedicated isolated WebGL canvas mount */}
      <div
        ref={mountRef}
        className={`absolute inset-0 w-full h-full ${webglError ? 'hidden' : 'block'}`}
        aria-label="Interaktiv 3D Koinot modeli"
      />

      {/* Graceful fallback if WebGL fails */}
      {webglError && (
        <div className="absolute inset-0">
          <img
            src={COSMOS_IMAGES.earthHorizon}
            alt="Yer sayyorasi orbitadan ko'rinishi"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-[#07090e]/50 to-[#07090e]/40" />
        </div>
      )}

      {/* Subtle top-left editorial title overlay (leaves center 3D scene 100% open) */}
      <div className="pointer-events-none absolute top-7 left-5 right-5 md:left-10 md:top-10 z-10 max-w-lg">
        <p className="text-xs tracking-wide text-cyan-300/90 font-mono">
          {mode === 'solar'
            ? 'Quyosh tizimi · 8 sayyora va asteroid belbog‘i'
            : mode === 'earth'
            ? 'Yer sayyorasi · Ichki qatlamlar va atmosfera'
            : 'Somon Yo‘li galaktikasi · 12 000 yulduz modeli'}
        </p>
        <h1
          className="mt-2 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-[1.1]"
          style={{ textWrap: 'balance' }}
        >
          {mode === 'solar'
            ? 'Yer va butun Koinotni 3D da kashf eting'
            : mode === 'earth'
            ? 'Sayyoramizning jonli tuzilishi'
            : 'Milliardlab yulduzlar olami'}
        </h1>
        <p className="mt-3 text-sm text-slate-300/90 max-w-md leading-relaxed">
          {mode === 'solar'
            ? 'Sichqoncha bilan aylantiring, yaqinlashtiring va istalgan sayyoraga bosib uning haqiqiy ma’lumotlarini ko‘ring.'
            : mode === 'earth'
            ? 'Pastdagi slayder orqali Yer qatlamlarini ajrating va ichki yadrodan qobiqqacha ko‘zdan kechiring.'
            : 'Ko‘k belgi bizning Quyosh tizimi joylashgan Orion qo‘lini ko‘rsatadi — markazdan 26 000 yorug‘lik yili uzoqlikda.'}
        </p>
      </div>

      {/* Hover label near top center when pointing at a planet */}
      {hoveredName && mode === 'solar' && (
        <div className="pointer-events-none absolute top-7 right-6 md:top-10 md:right-10 z-10 px-3 py-1.5 rounded-md bg-[#0b101b]/90 border border-slate-700/70 text-xs font-medium text-slate-100">
          {hoveredName} — ko‘rish uchun bosing
        </div>
      )}

      {/* Compact Selected Planet Summary Bar (appears near bottom-above-dock, never blocking center) */}
      {mode === 'solar' && selectedBody && (
        <div
          className="absolute left-1/2 -translate-x-1/2 z-20 w-[min(92vw,760px)] rounded-xl bg-[#0d1322]/95 border border-slate-700/75 px-4 py-3 text-slate-100 transition-all duration-200"
          style={{ bottom: dockOpen ? '126px' : '56px' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="w-3.5 h-3.5 rounded-full shrink-0"
                style={{ backgroundColor: selectedBody.color }}
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <span>{selectedBody.name}</span>
                  <span className="text-xs font-normal text-slate-400">
                    {selectedBody.categoryLabel}
                  </span>
                </div>
                <p className="text-xs text-slate-300 truncate max-w-[380px] sm:max-w-[460px]">
                  {selectedBody.summary}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-slate-300">
                <span>Ø {selectedBody.diameterKm.toLocaleString('uz-UZ')} km</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>{selectedBody.distanceLabel}</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenBodyDetail(selectedBody)}
                className="px-3 py-1.5 rounded-lg bg-cyan-500 text-[#07090e] text-xs font-semibold hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Batafsil
              </button>
              <button
                type="button"
                onClick={() => {
                  followTargetRef.current = null;
                  onSelectBody(null);
                  cameraGoalRef.current.pos.set(0, 25, 50);
                  cameraGoalRef.current.target.set(0, 0, 0);
                  cameraGoalRef.current.active = true;
                }}
                aria-label="Yopish"
                className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Earth Landmark quick readout when in earth mode */}
      {mode === 'earth' && (
        <div
          className="absolute left-1/2 -translate-x-1/2 z-20 w-[min(92vw,760px)] rounded-xl bg-[#0d1322]/95 border border-slate-700/75 px-4 py-2.5 text-slate-100 transition-all duration-200"
          style={{ bottom: dockOpen ? '126px' : '56px' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 overflow-x-auto">
              {EARTH_LANDMARKS_3D.map((lm) => (
                <button
                  key={lm.id}
                  type="button"
                  onClick={() => setSelectedLandmarkId(lm.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selectedLandmarkId === lm.id
                      ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80 border border-transparent'
                  }`}
                >
                  {lm.name.split(' (')[0]}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-300 max-w-md truncate">{selectedLandmark.desc}</p>
          </div>
        </div>
      )}

      {/* Unified Collapsible Bottom Control Dock (no backdrop-filter over WebGL) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center w-[min(95vw,940px)]">
        <button
          type="button"
          onClick={() => setDockOpen((prev) => !prev)}
          className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-[#0d1322]/95 border border-b-0 border-slate-700/75 text-xs font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {dockOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          {dockOpen ? 'Boshqaruvni yashirish (H)' : 'Boshqaruvni ko‘rsatish (H)'}
        </button>

        {dockOpen && (
          <div className="w-full rounded-xl bg-[#0d1322]/95 border border-slate-700/75 px-3 py-2.5 sm:px-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Scene Mode Switch */}
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#07090e] border border-slate-800">
                <button
                  type="button"
                  onClick={() => onModeChange('solar')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    mode === 'solar'
                      ? 'bg-cyan-500 text-[#07090e]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Orbit className="w-3.5 h-3.5" />
                  Quyosh tizimi
                </button>
                <button
                  type="button"
                  onClick={() => onModeChange('earth')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    mode === 'earth'
                      ? 'bg-cyan-500 text-[#07090e]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  Yer 3D
                </button>
                <button
                  type="button"
                  onClick={() => onModeChange('galaxy')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    mode === 'galaxy'
                      ? 'bg-cyan-500 text-[#07090e]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Galaktika
                </button>
              </div>

              {/* Context-sensitive controls */}
              <div className="flex flex-wrap items-center gap-3">
                {mode === 'earth' ? (
                  <label className="flex items-center gap-2.5 text-xs text-slate-300 whitespace-nowrap shrink-0">
                    <span>Qatlamlarni ajratish</span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={earthExplode}
                      onChange={(e) => setEarthExplode(Number(e.target.value))}
                      className="cosmos-slider w-28"
                    />
                    <span className="font-mono text-cyan-300 w-9 text-right">
                      {Math.round(earthExplode * 100)}%
                    </span>
                  </label>
                ) : (
                  <label className="flex items-center gap-2 text-xs text-slate-300 whitespace-nowrap shrink-0">
                    <span>Tezlik</span>
                    <input
                      type="range"
                      min={0.2}
                      max={3}
                      step={0.1}
                      value={speed}
                      onChange={(e) => setSpeed(Number(e.target.value))}
                      className="cosmos-slider w-24"
                    />
                    <span className="font-mono text-cyan-300 w-8 text-right">{speed.toFixed(1)}×</span>
                  </label>
                )}

                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-700/80 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  {paused ? 'Davom etish' : 'Pauza'}
                </button>

                {mode === 'solar' && (
                  <button
                    type="button"
                    onClick={() => setShowOrbits((o) => !o)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-700/80 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {showOrbits ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    Orbitalar
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleResetView}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-700/80 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  title="Kamerani tiklash"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Tiklash
                </button>
              </div>
            </div>

            {/* Quick Planet Jump Strip in Solar System Mode */}
            {mode === 'solar' && (
              <div className="mt-2.5 pt-2.5 border-t border-slate-800/90 flex items-center gap-1.5 overflow-x-auto">
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 mr-1 whitespace-nowrap shrink-0">
                  <Compass className="w-3.5 h-3.5" />
                  O‘tish:
                </span>
                {quickBodies.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => onSelectBody(b.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      selectedBodyId === b.id
                        ? 'bg-slate-100 text-[#07090e]'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                    }`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
