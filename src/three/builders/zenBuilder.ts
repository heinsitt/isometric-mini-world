import * as THREE from 'three';
import { getMaterial, createPagoda, createToriiGate, createSakuraTree } from '../helpers/meshFactory';

export function buildZenWorld(scene: THREE.Group): { animators: ((time: number, delta: number) => void)[] } {
  const animators: ((time: number, delta: number) => void)[] = [];

  // Floating Island Base
  const islandGroup = new THREE.Group();

  // Mossy Sand Ground Slab
  const topGeo = new THREE.BoxGeometry(11, 0.5, 11);
  const topMat = getMaterial(0x65a30d, { roughness: 0.85, flatShading: true });
  const topMesh = new THREE.Mesh(topGeo, topMat);
  topMesh.position.y = -0.25;
  topMesh.receiveShadow = true;
  islandGroup.add(topMesh);

  // Rocky Underbed
  const rockGeo = new THREE.ConeGeometry(7.2, 3.8, 6);
  const rockMat = getMaterial(0x475569, { roughness: 0.95, flatShading: true });
  const rock = new THREE.Mesh(rockGeo, rockMat);
  rock.rotation.x = Math.PI;
  rock.position.y = -2.3;
  rock.castShadow = true;
  islandGroup.add(rock);

  // Koi Pond (Curved organic shape)
  const pondMat = getMaterial(0x0284c7, {
    roughness: 0.1,
    metalness: 0.3,
    transparent: true,
    opacity: 0.8,
    emissive: 0x0369a1,
    emissiveIntensity: 0.4
  });
  const pondGeo = new THREE.CylinderGeometry(2.4, 2.2, 0.08, 16);
  const pond = new THREE.Mesh(pondGeo, pondMat);
  pond.position.set(2.8, 0.02, 2.6);
  islandGroup.add(pond);

  // Arched Red Wooden Bridge across Koi Pond
  const bridgeMat = getMaterial(0xe11d48, { roughness: 0.6 });
  const bridgeGeo = new THREE.BoxGeometry(2.8, 0.12, 0.8);
  const bridge = new THREE.Mesh(bridgeGeo, bridgeMat);
  bridge.position.set(2.8, 0.25, 2.6);
  bridge.rotation.y = Math.PI / 4;
  bridge.castShadow = true;
  islandGroup.add(bridge);

  scene.add(islandGroup);

  // --- BUILDINGS & POIs ---

  // 1. Center: The Harmony Pagoda (About Me)
  const pagoda = createPagoda(1.1);
  pagoda.position.set(0, 0, 0);
  pagoda.userData = { poiId: 'zen_pagoda', isClickable: true, label: 'Harmony Pagoda' };
  scene.add(pagoda);

  // 2. Vermilion Torii Gate (Contact Node)
  const torii = createToriiGate(1.2);
  torii.position.set(-3.5, 0, 3.5);
  torii.rotation.y = Math.PI / 4;
  torii.userData = { poiId: 'zen_torii', isClickable: true, label: 'Torii Gateway' };
  scene.add(torii);

  // 3. Sakura Blossom Trees
  const sakuraPositions = [
    [-2.8, 0, -2.8, 1.2],
    [-3.6, 0, -1.2, 1.0],
    [-1.5, 0, -3.8, 1.1],
    [3.6, 0, -3.2, 1.3],
    [4.0, 0, -1.2, 0.9],
    [-3.2, 0, 1.8, 1.1]
  ];

  sakuraPositions.forEach(s => {
    const tree = createSakuraTree(s[3]);
    tree.position.set(s[0], s[1], s[2]);
    scene.add(tree);
  });

  // 4. Stone Lanterns (Toro)
  const lanternPositions = [
    [-2.2, 0, 2.5],
    [1.2, 0, 3.8],
    [3.8, 0, 1.0],
    [-1.2, 0, -1.8]
  ];

  lanternPositions.forEach(pos => {
    const lanternGroup = new THREE.Group();
    lanternGroup.position.set(pos[0], 0, pos[2]);

    const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.6, 0.18), getMaterial(0x64748b, { roughness: 0.9 }));
    post.position.y = 0.3;
    lanternGroup.add(post);

    const lightBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.25, 0.22, 0.25),
      getMaterial(0xfef08a, { emissive: 0xfde047, emissiveIntensity: 2.0 })
    );
    lightBox.position.y = 0.65;
    lanternGroup.add(lightBox);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(0.35, 0.2, 4),
      getMaterial(0x475569, { roughness: 0.9 })
    );
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 0.82;
    lanternGroup.add(roof);

    scene.add(lanternGroup);
  });

  // Animated Koi fish in pond
  const fishMat = getMaterial(0xf97316, { emissive: 0xe11d48, emissiveIntensity: 1.2 });
  const fishGeo = new THREE.ConeGeometry(0.08, 0.28, 4);
  const koiFish: THREE.Mesh[] = [];

  for (let f = 0; f < 3; f++) {
    const fish = new THREE.Mesh(fishGeo, fishMat);
    fish.rotation.x = Math.PI / 2;
    scene.add(fish);
    koiFish.push(fish);
  }

  // Animation Loop
  animators.push((time) => {
    // Koi fish swimming in circles
    koiFish.forEach((fish, idx) => {
      const a = time * 0.8 + (idx * Math.PI * 2) / 3;
      const r = 1.0 + Math.sin(time + idx) * 0.4;
      fish.position.set(2.8 + Math.cos(a) * r, 0.03, 2.6 + Math.sin(a) * r);
      fish.rotation.y = -a + Math.PI / 2;
    });
  });

  return { animators };
}
