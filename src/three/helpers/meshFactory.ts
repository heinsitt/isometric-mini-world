import * as THREE from 'three';

// Material cache for optimal performance and memory
const materials: Record<string, THREE.Material> = {};

export function getMaterial(color: number | string, options: { 
  roughness?: number; 
  metalness?: number; 
  emissive?: number | string; 
  emissiveIntensity?: number;
  transparent?: boolean;
  opacity?: number;
  wireframe?: boolean;
  flatShading?: boolean;
  side?: THREE.Side;
} = {}): THREE.MeshStandardMaterial {
  const key = `${color}_${options.roughness ?? 0.5}_${options.metalness ?? 0.1}_${options.emissive ?? 0}_${options.wireframe ? 'w' : ''}_${options.flatShading ? 'f' : ''}_${options.side ?? 0}`;
  if (!materials[key]) {
    materials[key] = new THREE.MeshStandardMaterial({
      color: new THREE.Color(color),
      roughness: options.roughness ?? 0.6,
      metalness: options.metalness ?? 0.1,
      emissive: options.emissive ? new THREE.Color(options.emissive) : new THREE.Color(0x000000),
      emissiveIntensity: options.emissiveIntensity ?? 1,
      transparent: options.transparent ?? false,
      opacity: options.opacity ?? 1,
      wireframe: options.wireframe ?? false,
      flatShading: options.flatShading ?? true,
      side: options.side ?? THREE.FrontSide
    });
  }
  return materials[key] as THREE.MeshStandardMaterial;
}

export function createPineTree(height = 1.6, radius = 0.5): THREE.Group {
  const group = new THREE.Group();
  group.name = 'tree';

  // Trunk
  const trunkGeo = new THREE.CylinderGeometry(0.08, 0.12, height * 0.35, 6);
  const trunkMat = getMaterial(0x5c3a21, { roughness: 0.9 });
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.position.y = height * 0.175;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  // Foliage Cones
  const foliageMat = getMaterial(0x2d6a4f, { roughness: 0.7, flatShading: true });
  const layers = 3;
  for (let i = 0; i < layers; i++) {
    const layerRadius = radius * (1 - i * 0.22);
    const layerHeight = height * 0.45;
    const coneGeo = new THREE.ConeGeometry(layerRadius, layerHeight, 6);
    const cone = new THREE.Mesh(coneGeo, foliageMat);
    cone.position.y = height * 0.25 + i * (height * 0.28);
    cone.castShadow = true;
    cone.receiveShadow = true;
    group.add(cone);
  }

  return group;
}

export function createSakuraTree(scale = 1.0): THREE.Group {
  const group = new THREE.Group();
  group.name = 'sakura_tree';

  // Trunk
  const trunkGeo = new THREE.CylinderGeometry(0.1, 0.16, 1.2 * scale, 6);
  const trunkMat = getMaterial(0x4a3728, { roughness: 0.9 });
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.position.y = 0.6 * scale;
  trunk.castShadow = true;
  group.add(trunk);

  // Pink Blossom Cloud (low-poly cluster)
  const pinkColors = [0xf472b6, 0xfb7185, 0xfda4af];
  const clusterPositions: [number, number, number][] = [
    [0, 1.5 * scale, 0],
    [-0.3 * scale, 1.3 * scale, 0.2 * scale],
    [0.35 * scale, 1.4 * scale, -0.2 * scale],
    [0.1 * scale, 1.7 * scale, 0.2 * scale],
    [-0.2 * scale, 1.6 * scale, -0.3 * scale]
  ];

  clusterPositions.forEach((pos, idx) => {
    const geo = new THREE.DodecahedronGeometry(0.45 * scale * (idx === 0 ? 1.2 : 0.85), 0);
    const mat = getMaterial(pinkColors[idx % pinkColors.length], { roughness: 0.8, flatShading: true });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.castShadow = true;
    group.add(mesh);
  });

  return group;
}

export function createCyberBuilding(width = 1.4, height = 3.2, depth = 1.4, accentColor = 0x06b6d4): THREE.Group {
  const group = new THREE.Group();
  group.name = 'cyber_building';

  // Main body
  const bodyGeo = new THREE.BoxGeometry(width, height, depth);
  const bodyMat = getMaterial(0x1e293b, { roughness: 0.4, metalness: 0.3 });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = height / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Glowing neon window strips
  const stripMat = getMaterial(accentColor, {
    roughness: 0.2,
    emissive: accentColor,
    emissiveIntensity: 1.8
  });

  const numFloors = Math.floor(height / 0.5);
  for (let f = 1; f < numFloors; f++) {
    const yPos = f * 0.5;
    // Front windows
    const winGeo = new THREE.BoxGeometry(width * 0.75, 0.08, depth + 0.02);
    const win = new THREE.Mesh(winGeo, stripMat);
    win.position.y = yPos;
    group.add(win);
  }

  // Rooftop antenna & AC unit
  const acGeo = new THREE.BoxGeometry(width * 0.4, 0.25, depth * 0.4);
  const acMat = getMaterial(0x334155, { roughness: 0.7 });
  const ac = new THREE.Mesh(acGeo, acMat);
  ac.position.set(0.15, height + 0.125, -0.15);
  group.add(ac);

  const antennaGeo = new THREE.CylinderGeometry(0.02, 0.04, 0.9, 4);
  const antennaMat = getMaterial(0x64748b, { metalness: 0.8 });
  const antenna = new THREE.Mesh(antennaGeo, antennaMat);
  antenna.position.set(-0.25, height + 0.45, 0.2);
  group.add(antenna);

  // Antenna Beacon Light
  const beaconGeo = new THREE.SphereGeometry(0.06, 6, 6);
  const beaconMat = getMaterial(0xef4444, { emissive: 0xef4444, emissiveIntensity: 2 });
  const beacon = new THREE.Mesh(beaconGeo, beaconMat);
  beacon.position.set(-0.25, height + 0.9, 0.2);
  group.add(beacon);

  return group;
}

export function createPagoda(scale = 1.0): THREE.Group {
  const group = new THREE.Group();
  group.name = 'pagoda';

  const woodMat = getMaterial(0x854d0e, { roughness: 0.8 });
  const redMat = getMaterial(0xbe123c, { roughness: 0.6 });
  const roofMat = getMaterial(0x1e293b, { roughness: 0.5, flatShading: true });
  const goldMat = getMaterial(0xfbbf24, { metalness: 0.8, roughness: 0.3, emissive: 0xd97706, emissiveIntensity: 0.5 });

  // Base stone platform
  const baseGeo = new THREE.BoxGeometry(2.4 * scale, 0.3 * scale, 2.4 * scale);
  const baseMat = getMaterial(0x64748b, { roughness: 0.9 });
  const base = new THREE.Mesh(baseGeo, baseMat);
  base.position.y = 0.15 * scale;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // 3 Tiers
  let currentY = 0.3 * scale;
  for (let tier = 0; tier < 3; tier++) {
    const tierScale = 1 - tier * 0.2;
    const bodyW = 1.5 * scale * tierScale;
    const bodyH = 0.7 * scale;

    // Wooden wall
    const wallGeo = new THREE.BoxGeometry(bodyW, bodyH, bodyW);
    const wall = new THREE.Mesh(wallGeo, tier % 2 === 0 ? redMat : woodMat);
    wall.position.y = currentY + bodyH / 2;
    wall.castShadow = true;
    group.add(wall);

    currentY += bodyH;

    // Tier Curved Eaves / Roof
    const roofW = bodyW * 1.6;
    const roofGeo = new THREE.ConeGeometry(roofW * 0.7, 0.45 * scale, 4);
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = currentY + 0.22 * scale;
    roof.castShadow = true;
    group.add(roof);

    currentY += 0.35 * scale;
  }

  // Top Spire Finial
  const spireGeo = new THREE.CylinderGeometry(0.02, 0.08, 0.8 * scale, 6);
  const spire = new THREE.Mesh(spireGeo, goldMat);
  spire.position.y = currentY + 0.3 * scale;
  group.add(spire);

  return group;
}

export function createToriiGate(scale = 1.0): THREE.Group {
  const group = new THREE.Group();
  group.name = 'torii_gate';

  const redMat = getMaterial(0xe11d48, { roughness: 0.6 });
  const blackMat = getMaterial(0x0f172a, { roughness: 0.8 });

  // Pillars
  const pillarGeo = new THREE.CylinderGeometry(0.08 * scale, 0.09 * scale, 1.8 * scale, 8);
  [-0.65 * scale, 0.65 * scale].forEach(x => {
    const pillar = new THREE.Mesh(pillarGeo, redMat);
    pillar.position.set(x, 0.9 * scale, 0);
    pillar.castShadow = true;
    group.add(pillar);

    // Stone base rings
    const ringGeo = new THREE.CylinderGeometry(0.12 * scale, 0.13 * scale, 0.2 * scale, 8);
    const ring = new THREE.Mesh(ringGeo, blackMat);
    ring.position.set(x, 0.1 * scale, 0);
    group.add(ring);
  });

  // Top Crossbeam (Kasagi)
  const topBeamGeo = new THREE.BoxGeometry(1.8 * scale, 0.14 * scale, 0.2 * scale);
  const topBeam = new THREE.Mesh(topBeamGeo, blackMat);
  topBeam.position.set(0, 1.85 * scale, 0);
  topBeam.castShadow = true;
  group.add(topBeam);

  // Secondary Crossbeam (Nuki)
  const midBeamGeo = new THREE.BoxGeometry(1.6 * scale, 0.1 * scale, 0.12 * scale);
  const midBeam = new THREE.Mesh(midBeamGeo, redMat);
  midBeam.position.set(0, 1.5 * scale, 0);
  group.add(midBeam);

  return group;
}

export function createNordicCabin(scale = 1.0): THREE.Group {
  const group = new THREE.Group();
  group.name = 'nordic_cabin';

  const woodMat = getMaterial(0x78350f, { roughness: 0.85 });
  const roofMat = getMaterial(0xb45309, { roughness: 0.7, flatShading: true });
  const stoneMat = getMaterial(0x475569, { roughness: 0.9 });
  const windowMat = getMaterial(0xfef08a, { emissive: 0xfde047, emissiveIntensity: 1.5 });

  // Cabin Base & Walls
  const wallGeo = new THREE.BoxGeometry(1.8 * scale, 1.1 * scale, 1.4 * scale);
  const walls = new THREE.Mesh(wallGeo, woodMat);
  walls.position.y = 0.55 * scale;
  walls.castShadow = true;
  walls.receiveShadow = true;
  group.add(walls);

  // Gable Roof
  const roofGeo = new THREE.ConeGeometry(1.5 * scale, 0.8 * scale, 4);
  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(1.1, 1, 0.85);
  roof.position.y = 1.45 * scale;
  roof.castShadow = true;
  group.add(roof);

  // Stone Chimney
  const chimneyGeo = new THREE.BoxGeometry(0.3 * scale, 1.5 * scale, 0.3 * scale);
  const chimney = new THREE.Mesh(chimneyGeo, stoneMat);
  chimney.position.set(0.6 * scale, 1.0 * scale, -0.4 * scale);
  chimney.castShadow = true;
  group.add(chimney);

  // Warm glowing windows
  const winGeo = new THREE.PlaneGeometry(0.3 * scale, 0.3 * scale);
  const winFront = new THREE.Mesh(winGeo, windowMat);
  winFront.position.set(-0.35 * scale, 0.6 * scale, 0.71 * scale);
  group.add(winFront);

  const winDoor = new THREE.Mesh(new THREE.PlaneGeometry(0.35 * scale, 0.6 * scale), getMaterial(0x451a03, { roughness: 0.9 }));
  winDoor.position.set(0.35 * scale, 0.35 * scale, 0.71 * scale);
  group.add(winDoor);

  return group;
}

export function createWindmill(scale = 1.0): { group: THREE.Group; blades: THREE.Group } {
  const group = new THREE.Group();
  group.name = 'windmill';

  const stoneMat = getMaterial(0xe2e8f0, { roughness: 0.9 });
  const capMat = getMaterial(0x1e293b, { roughness: 0.6 });
  const woodMat = getMaterial(0x78350f, { roughness: 0.8 });

  // Conical tower
  const towerGeo = new THREE.CylinderGeometry(0.4 * scale, 0.7 * scale, 2.2 * scale, 8);
  const tower = new THREE.Mesh(towerGeo, stoneMat);
  tower.position.y = 1.1 * scale;
  tower.castShadow = true;
  tower.receiveShadow = true;
  group.add(tower);

  // Cap
  const capGeo = new THREE.ConeGeometry(0.55 * scale, 0.5 * scale, 8);
  const cap = new THREE.Mesh(capGeo, capMat);
  cap.position.y = 2.4 * scale;
  group.add(cap);

  // Rotating Blades Hub
  const blades = new THREE.Group();
  blades.position.set(0, 2.2 * scale, 0.45 * scale);

  const hubGeo = new THREE.SphereGeometry(0.12 * scale, 8, 8);
  const hub = new THREE.Mesh(hubGeo, woodMat);
  blades.add(hub);

  // 4 Blades
  for (let b = 0; b < 4; b++) {
    const angle = (b * Math.PI) / 2;
    const bladeArm = new THREE.Group();
    bladeArm.rotation.z = angle;

    const stickGeo = new THREE.BoxGeometry(0.04 * scale, 1.2 * scale, 0.04 * scale);
    const stick = new THREE.Mesh(stickGeo, woodMat);
    stick.position.y = 0.6 * scale;
    bladeArm.add(stick);

    const sailGeo = new THREE.PlaneGeometry(0.25 * scale, 0.8 * scale);
    const sailMat = getMaterial(0xf8fafc, { side: THREE.DoubleSide });
    const sail = new THREE.Mesh(sailGeo, sailMat);
    sail.position.set(0.12 * scale, 0.65 * scale, 0);
    bladeArm.add(sail);

    blades.add(bladeArm);
  }

  group.add(blades);

  return { group, blades };
}

export function createSpaceDome(scale = 1.0): THREE.Group {
  const group = new THREE.Group();
  group.name = 'space_dome';

  const baseMat = getMaterial(0x334155, { roughness: 0.4, metalness: 0.6 });
  const glassMat = getMaterial(0x38bdf8, { 
    roughness: 0.1, 
    metalness: 0.1, 
    transparent: true, 
    opacity: 0.75,
    emissive: 0x0284c7,
    emissiveIntensity: 0.4
  });

  // Base platform
  const baseGeo = new THREE.CylinderGeometry(1.4 * scale, 1.5 * scale, 0.3 * scale, 12);
  const base = new THREE.Mesh(baseGeo, baseMat);
  base.position.y = 0.15 * scale;
  base.castShadow = true;
  group.add(base);

  // Glass Biosphere Dome
  const domeGeo = new THREE.SphereGeometry(1.2 * scale, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2);
  const dome = new THREE.Mesh(domeGeo, glassMat);
  dome.position.y = 0.3 * scale;
  group.add(dome);

  // Inner Tech Spire
  const innerGeo = new THREE.CylinderGeometry(0.1 * scale, 0.25 * scale, 1.0 * scale, 6);
  const innerMat = getMaterial(0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 2 });
  const inner = new THREE.Mesh(innerGeo, innerMat);
  inner.position.y = 0.7 * scale;
  group.add(inner);

  return group;
}

export function createSatelliteDish(scale = 1.0): { group: THREE.Group; dishHead: THREE.Group } {
  const group = new THREE.Group();
  group.name = 'satellite_dish';

  const metalMat = getMaterial(0x64748b, { metalness: 0.7, roughness: 0.3 });
  const glowMat = getMaterial(0xa855f7, { emissive: 0xa855f7, emissiveIntensity: 2 });

  // Tripod Base
  const baseGeo = new THREE.CylinderGeometry(0.3 * scale, 0.4 * scale, 0.6 * scale, 6);
  const base = new THREE.Mesh(baseGeo, metalMat);
  base.position.y = 0.3 * scale;
  group.add(base);

  const pylonGeo = new THREE.CylinderGeometry(0.08 * scale, 0.08 * scale, 0.9 * scale, 6);
  const pylon = new THREE.Mesh(pylonGeo, metalMat);
  pylon.position.y = 0.85 * scale;
  group.add(pylon);

  // Rotating Dish Head
  const dishHead = new THREE.Group();
  dishHead.position.set(0, 1.3 * scale, 0);

  // Parabolic dish
  const dishGeo = new THREE.SphereGeometry(0.75 * scale, 12, 8, 0, Math.PI * 2, 0, Math.PI / 3);
  const dish = new THREE.Mesh(dishGeo, metalMat);
  dish.rotation.x = -Math.PI / 3;
  dishHead.add(dish);

  // Center Feed Horn
  const hornGeo = new THREE.ConeGeometry(0.12 * scale, 0.4 * scale, 6);
  const horn = new THREE.Mesh(hornGeo, glowMat);
  horn.rotation.x = Math.PI / 6;
  horn.position.set(0, 0.25 * scale, 0.3 * scale);
  dishHead.add(horn);

  group.add(dishHead);

  return { group, dishHead };
}

export function createCollectibleGem(color = 0x38bdf8): THREE.Group {
  const group = new THREE.Group();
  group.name = 'gem';

  const gemGeo = new THREE.OctahedronGeometry(0.22, 0);
  const gemMat = getMaterial(color, {
    roughness: 0.1,
    metalness: 0.2,
    emissive: color,
    emissiveIntensity: 1.8,
    transparent: true,
    opacity: 0.9
  });

  const mesh = new THREE.Mesh(gemGeo, gemMat);
  mesh.castShadow = true;
  group.add(mesh);

  // Glowing ring orbit
  const ringGeo = new THREE.TorusGeometry(0.32, 0.02, 6, 16);
  const ringMat = getMaterial(color, { emissive: color, emissiveIntensity: 2 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  group.add(ring);

  return group;
}

export function createMiniRover(): { group: THREE.Group; wheels: THREE.Mesh[]; headlights: THREE.SpotLight[] } {
  const group = new THREE.Group();
  group.name = 'rover';

  const bodyMat = getMaterial(0x0284c7, { roughness: 0.4, metalness: 0.3 });
  const cabinMat = getMaterial(0x0f172a, { roughness: 0.3 });
  const wheelMat = getMaterial(0x1e293b, { roughness: 0.9 });
  const rimMat = getMaterial(0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 1 });

  // Chassis
  const chassisGeo = new THREE.BoxGeometry(0.7, 0.2, 0.9);
  const chassis = new THREE.Mesh(chassisGeo, bodyMat);
  chassis.position.y = 0.25;
  chassis.castShadow = true;
  group.add(chassis);

  // Cabin
  const cabinGeo = new THREE.BoxGeometry(0.5, 0.25, 0.5);
  const cabin = new THREE.Mesh(cabinGeo, cabinMat);
  cabin.position.set(0, 0.45, -0.05);
  cabin.castShadow = true;
  group.add(cabin);

  // 4 Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.1, 8);
  const wheelPositions: [number, number, number][] = [
    [-0.38, 0.14, 0.3],
    [0.38, 0.14, 0.3],
    [-0.38, 0.14, -0.3],
    [0.38, 0.14, -0.3]
  ];

  const wheels: THREE.Mesh[] = [];
  wheelPositions.forEach(pos => {
    const wheel = new THREE.Mesh(wheelGeo, wheelMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(...pos);
    wheel.castShadow = true;
    group.add(wheel);
    wheels.push(wheel);

    // Rim glow
    const rimGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.11, 6);
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.z = Math.PI / 2;
    rim.position.set(...pos);
    group.add(rim);
  });

  // Headlights
  const headlights: THREE.SpotLight[] = [];
  [-0.2, 0.2].forEach(x => {
    const light = new THREE.SpotLight(0xffffff, 3, 6, Math.PI / 4, 0.4, 1);
    light.position.set(x, 0.25, 0.45);
    light.target.position.set(x, 0.1, 4.0);
    group.add(light);
    group.add(light.target);
    headlights.push(light);

    // Light mesh lens
    const lensGeo = new THREE.SphereGeometry(0.04, 6, 6);
    const lensMat = getMaterial(0xffffff, { emissive: 0xffffff, emissiveIntensity: 3 });
    const lens = new THREE.Mesh(lensGeo, lensMat);
    lens.position.set(x, 0.25, 0.46);
    group.add(lens);
  });

  return { group, wheels, headlights };
}
