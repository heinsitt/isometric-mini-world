import * as THREE from 'three';
import { BiomeType, TimeOfDay, WeatherType, CameraPreset, WorldConfig, CollectibleGem, BuilderItem } from '../types';
import { buildCyberpunkWorld } from './builders/cyberpunkBuilder';
import { buildNordicWorld } from './builders/nordicBuilder';
import { buildSpaceWorld } from './builders/spaceBuilder';
import { buildZenWorld } from './builders/zenBuilder';
import { createMiniRover, createCollectibleGem, createPineTree, createSakuraTree, createToriiGate, createNordicCabin, createCyberBuilding, getMaterial } from './helpers/meshFactory';
import { sound } from '../audio/soundEngine';

export class IsometricEngine {
  private container: HTMLElement;
  private scene: THREE.Scene;
  private camera: THREE.OrthographicCamera;
  private renderer: THREE.WebGLRenderer;
  private worldGroup: THREE.Group;
  private weatherGroup: THREE.Group;
  private gemsGroup: THREE.Group;
  private builderGroup: THREE.Group;
  
  // Lighting
  private dirLight: THREE.DirectionalLight;
  private ambLight: THREE.AmbientLight;
  private hemiLight: THREE.HemisphereLight;
  
  // Camera & Interaction
  private frustumSize = 14;
  private cameraTarget = new THREE.Vector3(0, 0, 0);
  private cameraTargetPos = new THREE.Vector3(20, 20, 20);
  private cameraCurrentPos = new THREE.Vector3(20, 20, 20);
  private cameraZoom = 1.0;
  private targetZoom = 1.0;
  private isDragging = false;
  private prevMouseX = 0;
  private prevMouseY = 0;
  private cameraAngleY = Math.PI / 4;
  private targetAngleY = Math.PI / 4;
  private cameraAngleX = Math.atan(1 / Math.sqrt(2)); // ~35.264 degrees (True Isometric)

  // Raycaster & Hover
  private raycaster = new THREE.Raycaster();
  private mouse = new THREE.Vector2();
  private hoveredObject: THREE.Object3D | null = null;
  private onSelectPOI?: (poiId: string) => void;
  private onCollectGem?: (gemId: string) => void;
  private onRoverSpeedChange?: (speed: number) => void;
  
  // Animation & Loop
  private animators: ((time: number, delta: number) => void)[] = [];
  private reqId: number | null = null;
  private clock = new THREE.Clock();
  
  // Rover
  private roverGroup: THREE.Group | null = null;
  private roverWheels: THREE.Mesh[] = [];
  private roverPos = new THREE.Vector3(0, 0, 2.5);
  private roverAngle = 0;
  private roverSpeed = 0;
  private roverActive = false;
  private keysPressed: Record<string, boolean> = {};

  // Weather Particles
  private weatherParticles: THREE.Points | null = null;

  // Configuration
  private config: WorldConfig;
  private gems: CollectibleGem[] = [];
  private customBuilderItems: BuilderItem[] = [];

  constructor(
    container: HTMLElement,
    config: WorldConfig,
    gems: CollectibleGem[],
    callbacks: {
      onSelectPOI?: (poiId: string) => void;
      onCollectGem?: (gemId: string) => void;
      onRoverSpeedChange?: (speed: number) => void;
    }
  ) {
    this.container = container;
    this.config = config;
    this.gems = gems;
    this.onSelectPOI = callbacks.onSelectPOI;
    this.onCollectGem = callbacks.onCollectGem;
    this.onRoverSpeedChange = callbacks.onRoverSpeedChange;

    // 1. Initialize Scene & Groups
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x090d16);

    this.worldGroup = new THREE.Group();
    this.scene.add(this.worldGroup);

    this.weatherGroup = new THREE.Group();
    this.scene.add(this.weatherGroup);

    this.gemsGroup = new THREE.Group();
    this.scene.add(this.gemsGroup);

    this.builderGroup = new THREE.Group();
    this.scene.add(this.builderGroup);

    // 2. Initialize Orthographic Camera
    const aspect = container.clientWidth / container.clientHeight;
    this.camera = new THREE.OrthographicCamera(
      (-this.frustumSize * aspect) / 2,
      (this.frustumSize * aspect) / 2,
      this.frustumSize / 2,
      -this.frustumSize / 2,
      0.1,
      100
    );
    this.updateCameraTransform(true);

    // 3. Initialize WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = this.config.shadows;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    container.appendChild(this.renderer.domElement);

    // 4. Initialize Lights
    this.ambLight = new THREE.AmbientLight(0xffffff, 0.4);
    this.scene.add(this.ambLight);

    this.hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x0f172a, 0.5);
    this.scene.add(this.hemiLight);

    this.dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    this.dirLight.castShadow = this.config.shadows;
    this.dirLight.shadow.mapSize.width = 2048;
    this.dirLight.shadow.mapSize.height = 2048;
    this.dirLight.shadow.camera.near = 0.5;
    this.dirLight.shadow.camera.far = 50;
    this.dirLight.shadow.camera.left = -10;
    this.dirLight.shadow.camera.right = 10;
    this.dirLight.shadow.camera.top = 10;
    this.dirLight.shadow.camera.bottom = -10;
    this.dirLight.shadow.bias = -0.0005;
    this.scene.add(this.dirLight);

    // 5. Build Initial Biome & World
    this.rebuildWorld();
    this.updateLightingAndTime();
    this.updateWeather();
    this.spawnGems();
    this.initRover();

    // 6. Bind Events
    this.bindEvents();

    // 7. Start Render Loop
    this.startLoop();
  }

  // --- REBUILD WORLD BIOME ---

  public rebuildWorld() {
    // Clear existing world objects
    while (this.worldGroup.children.length > 0) {
      const obj = this.worldGroup.children[0];
      this.worldGroup.remove(obj);
    }
    this.animators = [];

    // Build requested biome
    let result: { animators: ((time: number, delta: number) => void)[] };
    switch (this.config.biome) {
      case 'nordic':
        result = buildNordicWorld(this.worldGroup);
        break;
      case 'space':
        result = buildSpaceWorld(this.worldGroup);
        break;
      case 'zen':
        result = buildZenWorld(this.worldGroup);
        break;
      case 'cyberpunk':
      default:
        result = buildCyberpunkWorld(this.worldGroup);
        break;
    }
    this.animators = result.animators;

    this.updateLightingAndTime();
  }

  // --- LIGHTING & ENVIRONMENT ---

  public updateLightingAndTime() {
    const { timeOfDay, biome } = this.config;
    let bgColor = 0x090d16;
    let sunColor = 0xffffff;
    let sunIntensity = 1.2;
    let sunPos = [15, 20, 15];
    let ambIntensity = 0.4;
    let hemiSky = 0x38bdf8;
    let hemiGround = 0x0f172a;

    if (timeOfDay === 'day') {
      bgColor = biome === 'space' ? 0x030712 : 0xbae6fd;
      sunColor = 0xfffaed;
      sunIntensity = 1.5;
      ambIntensity = 0.6;
      hemiSky = 0x93c5fd;
      hemiGround = 0x334155;
    } else if (timeOfDay === 'sunset') {
      bgColor = 0x3b1c32;
      sunColor = 0xf97316;
      sunIntensity = 1.6;
      sunPos = [20, 8, 10];
      ambIntensity = 0.4;
      hemiSky = 0xf43f5e;
      hemiGround = 0x1e1b4b;
    } else if (timeOfDay === 'night') {
      bgColor = 0x030712;
      sunColor = 0x60a5fa;
      sunIntensity = 0.5;
      sunPos = [-12, 16, -12];
      ambIntensity = 0.25;
      hemiSky = 0x1e1b4b;
      hemiGround = 0x020617;
    } else if (timeOfDay === 'cyber') {
      bgColor = 0x050510;
      sunColor = 0xec4899;
      sunIntensity = 1.1;
      sunPos = [10, 18, 10];
      ambIntensity = 0.35;
      hemiSky = 0x38bdf8;
      hemiGround = 0x1e1b4b;
    }

    this.scene.background = new THREE.Color(bgColor);
    this.dirLight.color.set(sunColor);
    this.dirLight.intensity = sunIntensity;
    this.dirLight.position.set(sunPos[0], sunPos[1], sunPos[2]);
    this.ambLight.intensity = ambIntensity;
    this.hemiLight.color.set(hemiSky);
    this.hemiLight.groundColor.set(hemiGround);
  }

  // --- WEATHER SYSTEM ---

  public updateWeather() {
    while (this.weatherGroup.children.length > 0) {
      this.weatherGroup.remove(this.weatherGroup.children[0]);
    }
    this.weatherParticles = null;

    const { weather } = this.config;
    if (weather === 'clear') return;

    const count = weather === 'rain' ? 800 : weather === 'snow' ? 500 : 300;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = Math.random() * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16;

      velocities[i * 3] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 1] = weather === 'rain' ? -0.25 - Math.random() * 0.1 : -0.04 - Math.random() * 0.02;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.userData = { velocities };

    let pColor = 0x38bdf8;
    let size = 0.08;
    if (weather === 'snow') {
      pColor = 0xffffff;
      size = 0.12;
    } else if (weather === 'sakura') {
      pColor = 0xf472b6;
      size = 0.15;
    } else if (weather === 'fireflies') {
      pColor = 0xfde047;
      size = 0.16;
    }

    const mat = new THREE.PointsMaterial({
      color: pColor,
      size,
      transparent: true,
      opacity: 0.85
    });

    this.weatherParticles = new THREE.Points(geo, mat);
    this.weatherGroup.add(this.weatherParticles);
  }

  // --- GEMS & COLLECTIBLES ---

  public spawnGems() {
    while (this.gemsGroup.children.length > 0) {
      this.gemsGroup.remove(this.gemsGroup.children[0]);
    }

    this.gems.forEach(gem => {
      if (!gem.collected) {
        const mesh = createCollectibleGem(new THREE.Color(gem.color).getHex());
        mesh.position.set(...gem.position);
        mesh.userData = { gemId: gem.id, isGem: true };
        this.gemsGroup.add(mesh);
      }
    });
  }

  public updateGemCollected(gemId: string) {
    const obj = this.gemsGroup.children.find(c => c.userData.gemId === gemId);
    if (obj) {
      this.gemsGroup.remove(obj);
    }
  }

  // --- ROVER DRIVE SYSTEM ---

  private initRover() {
    const { group, wheels } = createMiniRover();
    this.roverGroup = group;
    this.roverWheels = wheels;
    this.roverGroup.position.copy(this.roverPos);
    this.scene.add(this.roverGroup);
  }

  public setRoverActive(active: boolean) {
    this.roverActive = active;
    if (active) {
      sound.startRoverEngine();
    } else {
      sound.stopRoverEngine();
      this.roverSpeed = 0;
      this.onRoverSpeedChange?.(0);
    }
  }

  public driveRover(input: { forward: number; turn: number }) {
    if (!this.roverActive || !this.roverGroup) return;

    // Acceleration & Braking
    const maxSpeed = 0.14;
    const accel = 0.01;
    const friction = 0.93;

    if (input.forward !== 0) {
      this.roverSpeed += input.forward * accel;
      this.roverSpeed = Math.max(-maxSpeed * 0.5, Math.min(maxSpeed, this.roverSpeed));
    } else {
      this.roverSpeed *= friction;
    }

    // Steering
    if (Math.abs(this.roverSpeed) > 0.005) {
      const turnMultiplier = this.roverSpeed > 0 ? 1 : -1;
      this.roverAngle -= input.turn * 0.05 * turnMultiplier;
    }

    // Update Position
    this.roverPos.x += Math.sin(this.roverAngle) * this.roverSpeed;
    this.roverPos.z += Math.cos(this.roverAngle) * this.roverSpeed;

    // Constrain within island boundaries
    const bound = 5.0;
    this.roverPos.x = Math.max(-bound, Math.min(bound, this.roverPos.x));
    this.roverPos.z = Math.max(-bound, Math.min(bound, this.roverPos.z));

    this.roverGroup.position.copy(this.roverPos);
    this.roverGroup.rotation.y = this.roverAngle;

    // Rotate Wheels
    this.roverWheels.forEach(w => {
      w.rotation.x += this.roverSpeed * 4;
    });

    // Audio & HUD update
    sound.updateRoverSpeed(this.roverSpeed / maxSpeed);
    this.onRoverSpeedChange?.(Math.round(Math.abs(this.roverSpeed / maxSpeed) * 100));

    // Check Gem Collision
    this.checkGemCollisions();

    // If active, smoothly follow rover with camera
    if (this.roverActive) {
      this.cameraTarget.lerp(this.roverPos, 0.08);
      this.updateCameraTransform();
    }
  }

  private checkGemCollisions() {
    this.gemsGroup.children.forEach(gemObj => {
      const dist = this.roverPos.distanceTo(gemObj.position);
      if (dist < 0.9) {
        const gemId = gemObj.userData.gemId;
        this.onCollectGem?.(gemId);
        sound.playGemCollect();
      }
    });
  }

  // --- BUILDER MODE ITEM PLACEMENT ---

  public setBuilderItems(items: BuilderItem[]) {
    this.customBuilderItems = items;
    while (this.builderGroup.children.length > 0) {
      this.builderGroup.remove(this.builderGroup.children[0]);
    }

    items.forEach(item => {
      let mesh: THREE.Group;
      switch (item.type) {
        case 'pine_tree':
          mesh = createPineTree(1.6 * item.scale);
          break;
        case 'sakura_tree':
          mesh = createSakuraTree(item.scale);
          break;
        case 'torii_gate':
          mesh = createToriiGate(item.scale);
          break;
        case 'wooden_cabin':
          mesh = createNordicCabin(item.scale);
          break;
        case 'cyber_building':
          mesh = createCyberBuilding(1.2 * item.scale, 2.5 * item.scale, 1.2 * item.scale);
          break;
        case 'street_lamp':
          mesh = new THREE.Group();
          mesh.add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.8, 6), getMaterial(0x475569)));
          const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), getMaterial(0xf59e0b, { emissive: 0xf59e0b, emissiveIntensity: 2 }));
          bulb.position.y = 0.8;
          mesh.add(bulb);
          break;
        default:
          mesh = new THREE.Group();
          mesh.add(new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), getMaterial(item.color)));
          break;
      }

      mesh.position.set(item.x, 0, item.z);
      mesh.rotation.y = item.rotation;
      mesh.userData = { builderId: item.id };
      this.builderGroup.add(mesh);
    });
  }

  // --- CAMERA CONTROLS & PRESETS ---

  public setCameraPreset(preset: CameraPreset) {
    sound.playCameraWhoosh();
    switch (preset) {
      case 'isometric_nw':
        this.targetAngleY = Math.PI / 4;
        this.cameraAngleX = Math.atan(1 / Math.sqrt(2));
        this.targetZoom = 1.0;
        this.cameraTarget.set(0, 0, 0);
        break;
      case 'isometric_ne':
        this.targetAngleY = (3 * Math.PI) / 4;
        this.cameraAngleX = Math.atan(1 / Math.sqrt(2));
        this.targetZoom = 1.0;
        this.cameraTarget.set(0, 0, 0);
        break;
      case 'isometric_se':
        this.targetAngleY = (5 * Math.PI) / 4;
        this.cameraAngleX = Math.atan(1 / Math.sqrt(2));
        this.targetZoom = 1.0;
        this.cameraTarget.set(0, 0, 0);
        break;
      case 'isometric_sw':
        this.targetAngleY = (7 * Math.PI) / 4;
        this.cameraAngleX = Math.atan(1 / Math.sqrt(2));
        this.targetZoom = 1.0;
        this.cameraTarget.set(0, 0, 0);
        break;
      case 'top':
        this.targetAngleY = Math.PI / 4;
        this.cameraAngleX = Math.PI / 2 - 0.01;
        this.targetZoom = 1.1;
        this.cameraTarget.set(0, 0, 0);
        break;
      case 'focus':
        this.targetZoom = 1.6;
        break;
    }
  }

  public focusOnPosition(pos: [number, number, number]) {
    sound.playCameraWhoosh();
    this.cameraTarget.set(pos[0], pos[1], pos[2]);
    this.targetZoom = 1.5;
  }

  public zoomIn() {
    this.targetZoom = Math.min(2.5, this.targetZoom + 0.2);
    sound.playClick(800, 0.03);
  }

  public zoomOut() {
    this.targetZoom = Math.max(0.6, this.targetZoom - 0.2);
    sound.playClick(600, 0.03);
  }

  public rotateLeft() {
    this.targetAngleY += Math.PI / 4;
    sound.playClick(700, 0.04);
  }

  public rotateRight() {
    this.targetAngleY -= Math.PI / 4;
    sound.playClick(700, 0.04);
  }

  private updateCameraTransform(immediate = false) {
    const distance = 28;
    const y = Math.sin(this.cameraAngleX) * distance;
    const hDist = Math.cos(this.cameraAngleX) * distance;
    const x = Math.sin(this.cameraAngleY) * hDist;
    const z = Math.cos(this.cameraAngleY) * hDist;

    this.cameraTargetPos.set(this.cameraTarget.x + x, this.cameraTarget.y + y, this.cameraTarget.z + z);

    if (immediate) {
      this.cameraCurrentPos.copy(this.cameraTargetPos);
      this.cameraZoom = this.targetZoom;
    } else {
      this.cameraCurrentPos.lerp(this.cameraTargetPos, 0.1);
      this.cameraZoom = THREE.MathUtils.lerp(this.cameraZoom, this.targetZoom, 0.1);
    }

    this.camera.position.copy(this.cameraCurrentPos);
    this.camera.lookAt(this.cameraTarget);
    this.camera.zoom = this.cameraZoom;
    this.camera.updateProjectionMatrix();
  }

  // --- EVENT HANDLERS ---

  private bindEvents() {
    const dom = this.renderer.domElement;

    dom.addEventListener('pointerdown', (e) => {
      this.isDragging = true;
      this.prevMouseX = e.clientX;
      this.prevMouseY = e.clientY;
    });

    window.addEventListener('pointerup', () => {
      this.isDragging = false;
    });

    dom.addEventListener('pointermove', (e) => {
      const rect = dom.getBoundingClientRect();
      this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (this.isDragging) {
        const deltaX = e.clientX - this.prevMouseX;
        const deltaY = e.clientY - this.prevMouseY;
        this.prevMouseX = e.clientX;
        this.prevMouseY = e.clientY;

        this.targetAngleY -= deltaX * 0.008;
        this.cameraAngleX = Math.max(0.2, Math.min(Math.PI / 2 - 0.05, this.cameraAngleX + deltaY * 0.005));
      }

      // Check POI Hover
      this.checkHover();
    });

    dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      const zoomDelta = e.deltaY * -0.0015;
      this.targetZoom = Math.max(0.5, Math.min(2.8, this.targetZoom + zoomDelta));
    }, { passive: false });

    dom.addEventListener('click', () => {
      if (this.hoveredObject) {
        let current: THREE.Object3D | null = this.hoveredObject;
        while (current && !current.userData.poiId && current.parent) {
          current = current.parent;
        }
        if (current?.userData.poiId) {
          sound.playBuildingSelect();
          this.onSelectPOI?.(current.userData.poiId);
        }
      }
    });

    // Keyboard Drive Controls
    window.addEventListener('keydown', (e) => {
      this.keysPressed[e.key.toLowerCase()] = true;
    });

    window.addEventListener('keyup', (e) => {
      this.keysPressed[e.key.toLowerCase()] = false;
    });

    window.addEventListener('resize', this.onWindowResize.bind(this));
  }

  private checkHover() {
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(this.worldGroup.children, true);

    if (intersects.length > 0) {
      let target: THREE.Object3D | null = intersects[0].object;
      while (target && !target.userData.isClickable && target.parent) {
        target = target.parent;
      }

      if (target?.userData.isClickable) {
        if (this.hoveredObject !== target) {
          this.hoveredObject = target;
          this.container.style.cursor = 'pointer';
          sound.playClick(900, 0.02);
        }
        return;
      }
    }

    if (this.hoveredObject) {
      this.hoveredObject = null;
      this.container.style.cursor = 'default';
    }
  }

  private onWindowResize() {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    const aspect = width / height;

    this.camera.left = (-this.frustumSize * aspect) / 2;
    this.camera.right = (this.frustumSize * aspect) / 2;
    this.camera.top = this.frustumSize / 2;
    this.camera.bottom = -this.frustumSize / 2;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
  }

  // --- RENDER LOOP ---

  private startLoop() {
    const tick = () => {
      const delta = this.clock.getDelta();
      const time = this.clock.getElapsedTime();

      // Smooth angle interpolation
      this.cameraAngleY = THREE.MathUtils.lerp(this.cameraAngleY, this.targetAngleY, 0.1);

      // Auto-rotation if enabled
      if (this.config.autoRotate && !this.isDragging && !this.roverActive) {
        this.targetAngleY += 0.003;
      }

      this.updateCameraTransform();

      // Run world animators (trains, windmills, water, koi)
      this.animators.forEach(anim => anim(time, delta));

      // Animate Weather Particles
      if (this.weatherParticles) {
        const positions = this.weatherParticles.geometry.attributes.position.array as Float32Array;
        const velocities = this.weatherParticles.geometry.userData.velocities as Float32Array;
        const count = positions.length / 3;

        for (let i = 0; i < count; i++) {
          positions[i * 3] += velocities[i * 3];
          positions[i * 3 + 1] += velocities[i * 3 + 1];
          positions[i * 3 + 2] += velocities[i * 3 + 2];

          // Reset if fallen below ground
          if (positions[i * 3 + 1] < -2) {
            positions[i * 3 + 1] = 10;
          }
        }
        this.weatherParticles.geometry.attributes.position.needsUpdate = true;
      }

      // Animate Collectible Gems (Bobbing & spinning)
      this.gemsGroup.children.forEach((gem, idx) => {
        gem.rotation.y = time * 2 + idx;
        gem.position.y = 0.6 + Math.sin(time * 3 + idx) * 0.12;
      });

      // Process Keyboard Rover Controls
      if (this.roverActive) {
        let forward = 0;
        let turn = 0;
        if (this.keysPressed['w'] || this.keysPressed['arrowup']) forward += 1;
        if (this.keysPressed['s'] || this.keysPressed['arrowdown']) forward -= 1;
        if (this.keysPressed['a'] || this.keysPressed['arrowleft']) turn -= 1;
        if (this.keysPressed['d'] || this.keysPressed['arrowright']) turn += 1;
        this.driveRover({ forward, turn });
      }

      // Render Scene
      this.renderer.render(this.scene, this.camera);

      this.reqId = requestAnimationFrame(tick);
    };

    this.reqId = requestAnimationFrame(tick);
  }

  // --- CONFIG UPDATES ---

  public updateConfig(newConfig: Partial<WorldConfig>) {
    const prevBiome = this.config.biome;
    const prevWeather = this.config.weather;
    const prevTime = this.config.timeOfDay;
    const prevShadows = this.config.shadows;

    this.config = { ...this.config, ...newConfig };

    if (newConfig.biome && newConfig.biome !== prevBiome) {
      this.rebuildWorld();
    }
    if (newConfig.timeOfDay && newConfig.timeOfDay !== prevTime) {
      this.updateLightingAndTime();
    }
    if (newConfig.weather && newConfig.weather !== prevWeather) {
      this.updateWeather();
    }
    if (newConfig.shadows !== undefined && newConfig.shadows !== prevShadows) {
      this.renderer.shadowMap.enabled = this.config.shadows;
      this.dirLight.castShadow = this.config.shadows;
    }
    if (newConfig.soundEnabled !== undefined) {
      sound.setMuted(!newConfig.soundEnabled);
    }
  }

  public captureSnapshot(): string {
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement.toDataURL('image/png');
  }

  public destroy() {
    if (this.reqId) cancelAnimationFrame(this.reqId);
    window.removeEventListener('resize', this.onWindowResize);
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
    }
  }
}
