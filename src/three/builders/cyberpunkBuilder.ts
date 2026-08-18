import * as THREE from 'three';
import { getMaterial, createCyberBuilding } from '../helpers/meshFactory';

export function buildCyberpunkWorld(scene: THREE.Group): { animators: ((time: number, delta: number) => void)[] } {
  const animators: ((time: number, delta: number) => void)[] = [];

  // Island Base (Low-poly faceted floating slab)
  const islandGroup = new THREE.Group();
  
  // Top ground layer (Dark metallic grid)
  const topGeo = new THREE.BoxGeometry(11, 0.4, 11);
  const topMat = getMaterial(0x0f172a, { roughness: 0.8, metalness: 0.2 });
  const topMesh = new THREE.Mesh(topGeo, topMat);
  topMesh.position.y = -0.2;
  topMesh.receiveShadow = true;
  islandGroup.add(topMesh);

  // Roads / Neon Grid Pathways
  const roadMat = getMaterial(0x0284c7, { emissive: 0x0284c7, emissiveIntensity: 0.6, roughness: 0.3 });
  
  // Crossroad paths
  const roadX = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.02, 1.4), roadMat);
  roadX.position.set(0, 0.01, 0);
  islandGroup.add(roadX);

  const roadZ = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.02, 10.5), roadMat);
  roadZ.position.set(0, 0.01, 0);
  islandGroup.add(roadZ);

  // Island Under-rock Faceted Cone (floating island aesthetic)
  const rockGeo = new THREE.ConeGeometry(7.5, 3.5, 7);
  const rockMat = getMaterial(0x1e293b, { roughness: 0.9, flatShading: true });
  const rock = new THREE.Mesh(rockGeo, rockMat);
  rock.rotation.x = Math.PI;
  rock.position.y = -2.1;
  rock.castShadow = true;
  islandGroup.add(rock);

  scene.add(islandGroup);

  // --- BUILDINGS & POIs ---

  // 1. Center: Cyber Command Tower (Main About Node)
  const mainTower = createCyberBuilding(2.0, 4.5, 2.0, 0x38bdf8);
  mainTower.position.set(0, 0, 0);
  mainTower.userData = { poiId: 'cyber_tower', isClickable: true, label: 'Command Tower' };
  scene.add(mainTower);

  // 2. Quantum Power Matrix (Skills Node)
  const skillsBuilding = createCyberBuilding(1.6, 3.0, 1.6, 0xec4899);
  skillsBuilding.position.set(3.8, 0, 3.5);
  skillsBuilding.userData = { poiId: 'cyber_matrix', isClickable: true, label: 'Power Matrix' };
  scene.add(skillsBuilding);

  // 3. Holo-Data Center (Projects Showcase Node)
  const projectsBuilding = createCyberBuilding(1.8, 2.6, 1.8, 0xa855f7);
  projectsBuilding.position.set(-3.8, 0, 3.5);
  projectsBuilding.userData = { poiId: 'cyber_district', isClickable: true, label: 'Projects Hub' };
  scene.add(projectsBuilding);

  // 4. Transit Hyperloop Station (Timeline Node)
  const stationBuilding = createCyberBuilding(1.5, 2.0, 1.5, 0x06b6d4);
  stationBuilding.position.set(3.8, 0, -3.8);
  stationBuilding.userData = { poiId: 'cyber_station', isClickable: true, label: 'Transit Station' };
  scene.add(stationBuilding);

  // 5. Satellite Relay Spire (Contact Node)
  const commsBuilding = createCyberBuilding(1.4, 3.4, 1.4, 0x10b981);
  commsBuilding.position.set(-3.8, 0, -3.8);
  commsBuilding.userData = { poiId: 'cyber_relay', isClickable: true, label: 'Comms Spire' };
  scene.add(commsBuilding);

  // Secondary Architectural Fillers (Skyline density)
  const smallBuildings = [
    { pos: [2.0, 0, -2.5], w: 0.9, h: 1.8, d: 0.9, color: 0x3b82f6 },
    { pos: [-2.2, 0, -2.2], w: 1.0, h: 2.1, d: 0.8, color: 0xf43f5e },
    { pos: [2.3, 0, 2.2], w: 0.8, h: 1.6, d: 0.8, color: 0x10b981 },
    { pos: [-2.4, 0, 2.0], w: 1.1, h: 1.7, d: 0.9, color: 0xeab308 }
  ];

  smallBuildings.forEach(b => {
    const mesh = createCyberBuilding(b.w, b.h, b.d, b.color);
    mesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
    scene.add(mesh);
  });

  // Street Lamps (Warm point lights with glowing caps)
  const lampPositions = [
    [1.0, 0.8, 1.0], [-1.0, 0.8, 1.0], [1.0, 0.8, -1.0], [-1.0, 0.8, -1.0],
    [3.0, 0.8, 0.8], [-3.0, 0.8, 0.8], [0.8, 0.8, 3.0], [0.8, 0.8, -3.0]
  ];

  lampPositions.forEach(pos => {
    const lampGroup = new THREE.Group();
    lampGroup.position.set(pos[0], 0, pos[2]);

    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.7, 6),
      getMaterial(0x475569, { metalness: 0.8 })
    );
    post.position.y = 0.35;
    lampGroup.add(post);

    const lightBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 6, 6),
      getMaterial(0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 2.5 })
    );
    lightBulb.position.y = 0.7;
    lampGroup.add(lightBulb);

    scene.add(lampGroup);
  });

  // --- ANIMATED MONORAIL / FLYING VEHICLES ---

  // Monorail Track Rings
  const trackGeo = new THREE.TorusGeometry(4.8, 0.04, 6, 32);
  const trackMat = getMaterial(0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 1.2 });
  const track = new THREE.Mesh(trackGeo, trackMat);
  track.rotation.x = Math.PI / 2;
  track.position.y = 1.6;
  scene.add(track);

  // Moving Monorail Train
  const trainGeo = new THREE.BoxGeometry(0.5, 0.2, 0.25);
  const trainMat = getMaterial(0xf8fafc, { emissive: 0x38bdf8, emissiveIntensity: 1.5 });
  const train = new THREE.Mesh(trainGeo, trainMat);
  scene.add(train);

  // Floating Hologram Billboard above Main Tower
  const holoGeo = new THREE.PlaneGeometry(1.4, 0.7);
  const holoMat = getMaterial(0x38bdf8, {
    transparent: true,
    opacity: 0.85,
    emissive: 0x38bdf8,
    emissiveIntensity: 2.2,
    side: THREE.DoubleSide
  });
  const holo = new THREE.Mesh(holoGeo, holoMat);
  holo.position.set(0, 5.2, 0);
  scene.add(holo);

  // Hover Drone 1
  const droneGeo = new THREE.ConeGeometry(0.18, 0.25, 4);
  const droneMat = getMaterial(0xec4899, { emissive: 0xec4899, emissiveIntensity: 2 });
  const drone = new THREE.Mesh(droneGeo, droneMat);
  drone.rotation.x = Math.PI;
  scene.add(drone);

  // Animation Loop Hook
  animators.push((time) => {
    // Train orbit
    const angle = time * 0.7;
    train.position.x = Math.cos(angle) * 4.8;
    train.position.z = Math.sin(angle) * 4.8;
    train.position.y = 1.6 + Math.sin(time * 2) * 0.05;
    train.rotation.y = -angle + Math.PI / 2;

    // Holo rotation & bobbing
    holo.rotation.y = time * 0.5;
    holo.position.y = 5.2 + Math.sin(time * 2) * 0.1;

    // Drone flight
    drone.position.x = Math.sin(time * 0.9) * 3.5;
    drone.position.z = Math.cos(time * 0.9) * 3.5;
    drone.position.y = 2.8 + Math.sin(time * 3) * 0.2;
    drone.rotation.y = time * 1.5;
  });

  return { animators };
}
