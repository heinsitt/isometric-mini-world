import * as THREE from 'three';
import { getMaterial, createSpaceDome, createSatelliteDish } from '../helpers/meshFactory';

export function buildSpaceWorld(scene: THREE.Group): { animators: ((time: number, delta: number) => void)[] } {
  const animators: ((time: number, delta: number) => void)[] = [];

  // Asteroid / Lunar Outpost Base
  const baseGroup = new THREE.Group();

  // Lunar surface slab
  const surfaceGeo = new THREE.CylinderGeometry(6.2, 5.5, 0.6, 12);
  const surfaceMat = getMaterial(0x334155, { roughness: 0.9, flatShading: true });
  const surface = new THREE.Mesh(surfaceGeo, surfaceMat);
  surface.position.y = -0.3;
  surface.receiveShadow = true;
  baseGroup.add(surface);

  // Under-asteroid rocky body
  const underRockGeo = new THREE.ConeGeometry(5.8, 3.8, 8);
  const underRock = new THREE.Mesh(underRockGeo, getMaterial(0x1e293b, { roughness: 0.95, flatShading: true }));
  underRock.rotation.x = Math.PI;
  underRock.position.y = -2.4;
  baseGroup.add(underRock);

  // Craters on surface
  const craterPositions = [
    [2.8, -0.05, 2.5, 0.9],
    [-2.5, -0.05, -2.2, 0.7],
    [3.2, -0.05, -2.8, 0.6],
    [-3.0, -0.05, 2.8, 0.8]
  ];

  craterPositions.forEach(c => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(c[3], 0.08, 6, 12),
      getMaterial(0x475569, { roughness: 0.9 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(c[0], 0.02, c[2]);
    baseGroup.add(ring);
  });

  scene.add(baseGroup);

  // --- BUILDINGS & POIs ---

  // 1. Center: Orbital Biosphere HQ (About Me)
  const dome = createSpaceDome(1.3);
  dome.position.set(0, 0, 0);
  dome.userData = { poiId: 'space_dome', isClickable: true, label: 'Biosphere HQ' };
  scene.add(dome);

  // 2. Quantum Radar Array (Contact Node)
  const { group: dishGroup, dishHead } = createSatelliteDish(1.2);
  dishGroup.position.set(-3.5, 0, -3.2);
  dishGroup.userData = { poiId: 'space_dish', isClickable: true, label: 'Quantum Dish' };
  scene.add(dishGroup);

  // 3. Solar Panel Arrays
  const solarPositions = [
    [3.5, 0, -3.2],
    [3.8, 0, -1.5]
  ];

  solarPositions.forEach(pos => {
    const solarGroup = new THREE.Group();
    solarGroup.position.set(pos[0], 0, pos[1]);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.8, 6), getMaterial(0x94a3b8, { metalness: 0.8 }));
    pole.position.y = 0.4;
    solarGroup.add(pole);

    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.04, 0.7),
      getMaterial(0x0284c7, { metalness: 0.9, roughness: 0.2, emissive: 0x0369a1, emissiveIntensity: 0.8 })
    );
    panel.rotation.x = -Math.PI / 6;
    panel.position.y = 0.8;
    solarGroup.add(panel);

    scene.add(solarGroup);
  });

  // 4. Glowing Alien Energy Crystals
  const crystalColors = [0x38bdf8, 0xa855f7, 0x10b981];
  const crystalPositions = [
    [-3.4, 0, 1.8], [-2.8, 0, 3.2], [1.8, 0, 3.8], [3.2, 0, 2.2]
  ];

  crystalPositions.forEach((pos, idx) => {
    const col = crystalColors[idx % crystalColors.length];
    const crystalGroup = new THREE.Group();
    crystalGroup.position.set(pos[0], 0, pos[2]);

    for (let k = 0; k < 3; k++) {
      const h = 0.6 + k * 0.3;
      const cMesh = new THREE.Mesh(
        new THREE.ConeGeometry(0.12, h, 5),
        getMaterial(col, { emissive: col, emissiveIntensity: 1.8, roughness: 0.2 })
      );
      cMesh.position.set((k - 1) * 0.15, h / 2, (k === 1 ? 0.1 : -0.1));
      cMesh.rotation.z = (k - 1) * 0.2;
      crystalGroup.add(cMesh);
    }
    scene.add(crystalGroup);
  });

  // Floating Asteroid Belt
  const asteroidBelt = new THREE.Group();
  for (let a = 0; a < 14; a++) {
    const ang = (a / 14) * Math.PI * 2;
    const dist = 7.5 + (Math.random() - 0.5) * 1.5;
    const ast = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.3 + Math.random() * 0.3, 0),
      getMaterial(0x475569, { roughness: 0.9, flatShading: true })
    );
    ast.position.set(Math.cos(ang) * dist, (Math.random() - 0.5) * 2.0, Math.sin(ang) * dist);
    asteroidBelt.add(ast);
  }
  scene.add(asteroidBelt);

  // Animations
  animators.push((time) => {
    // Dish tracking scan
    dishHead.rotation.y = Math.sin(time * 0.4) * 0.8;

    // Asteroid belt slow orbit
    asteroidBelt.rotation.y = time * 0.15;
  });

  return { animators };
}
