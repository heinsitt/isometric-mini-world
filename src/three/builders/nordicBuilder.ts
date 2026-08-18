import * as THREE from 'three';
import { getMaterial, createPineTree, createNordicCabin, createWindmill } from '../helpers/meshFactory';

export function buildNordicWorld(scene: THREE.Group): { animators: ((time: number, delta: number) => void)[] } {
  const animators: ((time: number, delta: number) => void)[] = [];

  // Floating Island Base
  const islandGroup = new THREE.Group();

  // Top Grass Slab
  const topGeo = new THREE.BoxGeometry(11, 0.5, 11);
  const topMat = getMaterial(0x3f6212, { roughness: 0.8, flatShading: true });
  const topMesh = new THREE.Mesh(topGeo, topMat);
  topMesh.position.y = -0.25;
  topMesh.receiveShadow = true;
  islandGroup.add(topMesh);

  // Dirt & Bedrock layer
  const rockGeo = new THREE.ConeGeometry(7.5, 4.0, 6);
  const rockMat = getMaterial(0x475569, { roughness: 0.9, flatShading: true });
  const rock = new THREE.Mesh(rockGeo, rockMat);
  rock.rotation.x = Math.PI;
  rock.position.y = -2.5;
  rock.castShadow = true;
  islandGroup.add(rock);

  // Winding River Bed
  const riverMat = getMaterial(0x38bdf8, { 
    roughness: 0.1, 
    metalness: 0.3, 
    transparent: true, 
    opacity: 0.85,
    emissive: 0x0284c7,
    emissiveIntensity: 0.3
  });
  const riverGeo = new THREE.BoxGeometry(1.6, 0.05, 11.2);
  const river = new THREE.Mesh(riverGeo, riverMat);
  river.position.set(2.2, 0.01, 0);
  islandGroup.add(river);

  // Waterfall cascading off edge
  const waterfallGeo = new THREE.PlaneGeometry(1.6, 3.5);
  const waterfall = new THREE.Mesh(waterfallGeo, riverMat);
  waterfall.position.set(2.2, -1.8, 5.51);
  waterfall.rotation.y = 0;
  islandGroup.add(waterfall);

  // Small Stone Bridge over River
  const bridgeMat = getMaterial(0x78716c, { roughness: 0.9 });
  const bridgeGeo = new THREE.BoxGeometry(2.4, 0.15, 1.2);
  const bridge = new THREE.Mesh(bridgeGeo, bridgeMat);
  bridge.position.set(2.2, 0.15, 0);
  bridge.castShadow = true;
  islandGroup.add(bridge);

  scene.add(islandGroup);

  // --- BUILDINGS & POIs ---

  // 1. Center: The Artisan Log Haven (About Me)
  const cabin = createNordicCabin(1.2);
  cabin.position.set(-0.5, 0, -0.5);
  cabin.userData = { poiId: 'nordic_cabin', isClickable: true, label: 'Artisan Cabin' };
  scene.add(cabin);

  // 2. Windmill (Skills Node)
  const { group: windmillGroup, blades } = createWindmill(1.1);
  windmillGroup.position.set(-3.6, 0, 3.5);
  windmillGroup.userData = { poiId: 'nordic_mill', isClickable: true, label: 'Windmill Mill' };
  scene.add(windmillGroup);

  // 3. Stone Lighthouse / Watchtower (Contact Node)
  const towerGroup = new THREE.Group();
  towerGroup.position.set(-3.8, 0, -3.8);
  towerGroup.userData = { poiId: 'nordic_lighthouse', isClickable: true, label: 'Fjord Beacon' };

  const towerGeo = new THREE.CylinderGeometry(0.5, 0.8, 3.2, 8);
  const towerMesh = new THREE.Mesh(towerGeo, getMaterial(0x64748b, { roughness: 0.9 }));
  towerMesh.position.y = 1.6;
  towerMesh.castShadow = true;
  towerGroup.add(towerMesh);

  const lanternGeo = new THREE.SphereGeometry(0.3, 8, 8);
  const lanternMesh = new THREE.Mesh(lanternGeo, getMaterial(0xfef08a, { emissive: 0xfde047, emissiveIntensity: 2.5 }));
  lanternMesh.position.y = 3.3;
  towerGroup.add(lanternMesh);
  scene.add(towerGroup);

  // Pine Forest Cluster
  const treePositions = [
    [-2.2, 0, -1.8, 1.6],
    [-1.2, 0, -3.6, 1.8],
    [0.5, 0, -3.8, 1.4],
    [-3.2, 0, -0.8, 1.9],
    [-1.8, 0, 2.8, 1.5],
    [3.8, 0, -3.2, 1.7],
    [4.2, 0, -1.5, 1.4],
    [3.8, 0, 3.6, 1.8],
    [4.4, 0, 1.8, 1.5],
    [-0.2, 0, 3.8, 1.6]
  ];

  treePositions.forEach(t => {
    const tree = createPineTree(t[3], 0.55);
    tree.position.set(t[0], t[1], t[2]);
    scene.add(tree);
  });

  // Cozy Campfire with dancing sparks
  const campfireGroup = new THREE.Group();
  campfireGroup.position.set(0.5, 0, 1.8);

  // Stone ring
  for (let s = 0; s < 8; s++) {
    const a = (s / 8) * Math.PI * 2;
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.08, 0), getMaterial(0x57534e, { roughness: 0.9 }));
    stone.position.set(Math.cos(a) * 0.35, 0.05, Math.sin(a) * 0.35);
    campfireGroup.add(stone);
  }

  // Fire Flame
  const flameGeo = new THREE.ConeGeometry(0.18, 0.4, 5);
  const flameMat = getMaterial(0xf97316, { emissive: 0xf97316, emissiveIntensity: 2.5 });
  const flame = new THREE.Mesh(flameGeo, flameMat);
  flame.position.y = 0.2;
  campfireGroup.add(flame);

  scene.add(campfireGroup);

  // Floating Low-Poly Fluffy Cloudlets below island
  const cloudGroup = new THREE.Group();
  for (let c = 0; c < 5; c++) {
    const cloud = new THREE.Mesh(new THREE.DodecahedronGeometry(0.8 + Math.random() * 0.4, 1), getMaterial(0xffffff, { opacity: 0.85, transparent: true, roughness: 0.9 }));
    cloud.position.set((Math.random() - 0.5) * 12, -3.5 - Math.random() * 1.5, (Math.random() - 0.5) * 12);
    cloudGroup.add(cloud);
  }
  scene.add(cloudGroup);

  // Animations
  animators.push((time) => {
    // Spin windmill blades
    blades.rotation.z = time * 1.2;

    // Flickering campfire flame
    const flicker = 1 + Math.sin(time * 15) * 0.2 + Math.cos(time * 23) * 0.1;
    flame.scale.set(flicker, flicker, flicker);

    // Drifting clouds
    cloudGroup.rotation.y = time * 0.05;
  });

  return { animators };
}
