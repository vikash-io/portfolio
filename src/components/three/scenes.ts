import * as THREE from "three";

export type SceneKind =
  | "home"
  | "about"
  | "skills"
  | "contact"
  | "incidentdesk"
  | "datadrifters"
  | "itzu"
  | "sovereign-ai"
  | "twincare"
  | "aura"
  | "kickback";

export interface BuiltScene {
  root: THREE.Group;
  update: (elapsed: number, pointer: { x: number; y: number }, activeIndex: number) => void;
}

function makeMetallic(color: number, roughness = 0.25, metalness = 0.85) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function makeGlass(color: number, opacity = 0.42) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.12,
    metalness: 0.1,
    transmission: 0.35,
    transparent: true,
    opacity,
  });
}

export function buildScene(kind: SceneKind): BuiltScene {
  const root = new THREE.Group();

  if (kind === "home") {
    // Kinetic Architectural Monolith: cantilevered obsidian slabs, brushed silver beams & warm brass core
    const obsidian = makeMetallic(0x14171f, 0.35, 0.7);
    const silver = makeMetallic(0xd4d8e0, 0.22, 0.92);
    const cobalt = new THREE.MeshStandardMaterial({
      color: 0x4c6ef5,
      roughness: 0.2,
      metalness: 0.6,
      emissive: 0x1d3588,
      emissiveIntensity: 0.45,
    });
    const brass = new THREE.MeshStandardMaterial({
      color: 0xe09f3e,
      roughness: 0.22,
      metalness: 0.88,
      emissive: 0x5c3a08,
      emissiveIntensity: 0.35,
    });

    const slabs: THREE.Mesh[] = [];
    const slabConfigs = [
      { w: 2.6, h: 0.28, d: 1.5, x: -0.25, y: -0.85, z: 0.1, ry: 0.22, mat: obsidian },
      { w: 2.2, h: 0.22, d: 1.3, x: 0.35, y: -0.35, z: -0.15, ry: -0.35, mat: silver },
      { w: 2.8, h: 0.24, d: 1.1, x: -0.15, y: 0.18, z: 0.2, ry: 0.48, mat: obsidian },
      { w: 1.9, h: 0.18, d: 1.4, x: 0.2, y: 0.7, z: -0.1, ry: -0.22, mat: silver },
    ];

    for (const cfg of slabConfigs) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(cfg.w, cfg.h, cfg.d), cfg.mat);
      mesh.position.set(cfg.x, cfg.y, cfg.z);
      mesh.rotation.y = cfg.ry;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      root.add(mesh);
      slabs.push(mesh);
    }

    // Vertical architectural spine
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.5, 0.14), brass);
    spine.position.set(-0.65, 0, 0.35);
    spine.castShadow = true;
    root.add(spine);

    // Suspended cobalt prism counterweight
    const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), cobalt);
    prism.position.set(0.95, 0.55, 0.45);
    prism.castShadow = true;
    root.add(prism);

    // Architectural framing arc
    const arc = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.02, 16, 96, Math.PI * 1.25),
      silver
    );
    arc.rotation.set(0.5, 0.4, -0.3);
    root.add(arc);

    return {
      root,
      update: (t, pointer) => {
        root.rotation.y = pointer.x * 0.35 + Math.sin(t * 0.25) * 0.15;
        root.rotation.x = pointer.y * 0.18;
        slabs.forEach((s, i) => {
          s.position.y += Math.sin(t * 0.8 + i * 1.1) * 0.0008;
        });
        prism.rotation.y = t * 0.55;
        prism.rotation.x = t * 0.35;
        arc.rotation.z = -0.3 + Math.sin(t * 0.4) * 0.08;
      },
    };
  }

  if (kind === "about") {
    // Layered Strata Sculpture: glass and brushed-metal planes
    const glass = makeGlass(0xcbd5e1, 0.38);
    const dark = makeMetallic(0x181b24, 0.3, 0.8);
    const brass = makeMetallic(0xe09f3e, 0.24, 0.88);

    const planes: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(2.4 - i * 0.18, 0.08, 1.6 - i * 0.12),
        i % 2 === 0 ? glass : dark
      );
      m.position.y = (i - 2.5) * 0.36;
      m.rotation.y = i * 0.28;
      root.add(m);
      planes.push(m);
    }
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.4, 32), brass);
    root.add(core);

    return {
      root,
      update: (t, pointer) => {
        root.rotation.y = pointer.x * 0.4 + t * 0.15;
        root.rotation.x = pointer.y * 0.2 + 0.22;
        planes.forEach((p, i) => {
          p.rotation.y = i * 0.28 + Math.sin(t * 0.6 + i * 0.5) * 0.16;
        });
      },
    };
  }

  if (kind === "skills") {
    // 7 distinct geometric artifacts arranged in a spatial constellation
    const colors = [0x4c6ef5, 0xe09f3e, 0x60a5fa, 0x34d399, 0xa78bfa, 0xf59e0b, 0x94a3b8];
    const nodes: THREE.Mesh[] = [];
    for (let i = 0; i < 7; i++) {
      const angle = (i / 7) * Math.PI * 2;
      const radius = 1.45;
      const geom =
        i % 3 === 0
          ? new THREE.BoxGeometry(0.46, 0.46, 0.46)
          : i % 3 === 1
          ? new THREE.OctahedronGeometry(0.32, 0)
          : new THREE.CylinderGeometry(0.24, 0.24, 0.52, 6);
      const mat = new THREE.MeshStandardMaterial({
        color: colors[i],
        roughness: 0.25,
        metalness: 0.78,
        emissive: colors[i],
        emissiveIntensity: 0.18,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 2) * 0.42,
        Math.sin(angle) * radius
      );
      root.add(mesh);
      nodes.push(mesh);
    }

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.45, 0.012, 12, 96),
      makeMetallic(0x64748b, 0.3, 0.8)
    );
    ring.rotation.x = Math.PI / 2;
    root.add(ring);

    return {
      root,
      update: (t, pointer, activeIndex) => {
        root.rotation.y = pointer.x * 0.35 + t * 0.16;
        root.rotation.x = pointer.y * 0.18 + 0.28;
        nodes.forEach((n, i) => {
          const isActive = activeIndex === i;
          const targetScale = isActive ? 1.42 : 1.0;
          n.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
          n.rotation.x = t * 0.4 + i;
          n.rotation.y = t * 0.5 + i;
          const mat = n.material as THREE.MeshStandardMaterial;
          mat.emissiveIntensity = isActive ? 0.65 : 0.16;
        });
      },
    };
  }

  if (kind === "contact") {
    // Horizon Aperture: brushed bronze ring + floating obsidian monolith
    const bronze = makeMetallic(0xe09f3e, 0.22, 0.9);
    const obsidian = makeMetallic(0x12141b, 0.3, 0.8);
    const torus = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.09, 32, 100), bronze);
    const inner = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.4, 0.25), obsidian);
    inner.rotation.z = 0.15;
    root.add(torus, inner);

    return {
      root,
      update: (t, pointer) => {
        root.rotation.y = pointer.x * 0.35 + Math.sin(t * 0.3) * 0.2;
        root.rotation.x = pointer.y * 0.2;
        torus.rotation.x = Math.sin(t * 0.4) * 0.15;
        inner.rotation.y = t * 0.35;
      },
    };
  }

  if (kind === "itzu") {
    // Rotatable 3D companion hardware concept (matte ceramic body + OLED visor + brass accent ring)
    const chassisMat = makeMetallic(0xedeae2, 0.38, 0.12);
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x090b10,
      roughness: 0.08,
      metalness: 0.4,
    });
    const eyeMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    });
    const brass = makeMetallic(0xe09f3e, 0.2, 0.92);

    const body = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.45, 1.25), chassisMat);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.86, 0.08), visorMat);
    visor.position.set(0, 0.08, 0.63);

    const eyeL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 24), eyeMat);
    eyeL.rotation.x = Math.PI / 2;
    eyeL.position.set(-0.3, 0.12, 0.67);

    const eyeR = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 24), eyeMat);
    eyeR.rotation.x = Math.PI / 2;
    eyeR.position.set(0.3, 0.12, 0.67);

    const dial = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.035, 16, 64), brass);
    dial.position.set(0, 0, -0.05);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.76, 0.12, 48), brass);
    base.position.set(0, -0.78, 0);

    root.add(body, visor, eyeL, eyeR, dial, base);

    return {
      root,
      update: (t, pointer) => {
        root.rotation.y = pointer.x * 0.9 + Math.sin(t * 0.45) * 0.25;
        root.rotation.x = pointer.y * 0.35 + 0.1;
        const blink = Math.abs(Math.sin(t * 1.4)) < 0.06 ? 0.15 : 1;
        eyeL.scale.z = blink;
        eyeR.scale.z = blink;
      },
    };
  }

  if (kind === "incidentdesk") {
    // 4 stepped lifecycle blocks connected by precision cobalt rails
    const blocks: THREE.Mesh[] = [];
    const stepMat = makeMetallic(0x1b202c, 0.3, 0.78);
    const railMat = new THREE.MeshStandardMaterial({
      color: 0x4c6ef5,
      emissive: 0x2640a8,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.7,
    });
    for (let i = 0; i < 4; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42 + i * 0.24, 0.62), stepMat);
      b.position.set((i - 1.5) * 0.92, (i - 1.5) * 0.18, 0);
      root.add(b);
      blocks.push(b);
    }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.05, 0.08), railMat);
    rail.rotation.z = 0.2;
    root.add(rail);

    return {
      root,
      update: (t, pointer) => {
        root.rotation.y = pointer.x * 0.45 - 0.35;
        root.rotation.x = pointer.y * 0.2 + 0.2;
        blocks.forEach((b, i) => {
          b.position.y = (i - 1.5) * 0.18 + Math.sin(t * 1.2 + i * 0.8) * 0.06;
        });
      },
    };
  }

  if (kind === "datadrifters") {
    // Translucent legal document planes linked by amber retrieval beams
    const sheetMat = makeGlass(0xe2e8f0, 0.34);
    const amber = new THREE.MeshStandardMaterial({
      color: 0xe09f3e,
      emissive: 0x92400e,
      emissiveIntensity: 0.6,
      roughness: 0.2,
    });
    const sheets: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i++) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.75, 0.04), sheetMat);
      s.position.set((i - 2) * 0.48, Math.sin(i) * 0.18, (i - 2) * -0.25);
      s.rotation.y = -0.35;
      root.add(s);
      sheets.push(s);
    }
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.8, 16), amber);
    beam.rotation.z = Math.PI / 2;
    root.add(beam);

    return {
      root,
      update: (t, pointer) => {
        root.rotation.y = pointer.x * 0.45 + 0.25;
        root.rotation.x = pointer.y * 0.2 + 0.12;
        sheets.forEach((s, i) => {
          s.position.y = Math.sin(t * 0.9 + i * 0.7) * 0.14;
        });
      },
    };
  }

  // sovereign-ai, twincare, aura, kickback — tailored geometric sculptures
  const accentColor =
    kind === "sovereign-ai"
      ? 0x94a3b8
      : kind === "twincare"
      ? 0x3b82f6
      : kind === "aura"
      ? 0xa78bfa
      : 0x2dd4bf;

  const outer = new THREE.Mesh(
    kind === "aura"
      ? new THREE.BoxGeometry(1.1, 2.1, 0.16)
      : kind === "kickback"
      ? new THREE.TorusKnotGeometry(0.85, 0.22, 100, 16)
      : new THREE.BoxGeometry(1.45, 1.45, 1.45),
    makeGlass(0xdbeafe, 0.32)
  );
  const inner = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.55, 0),
    new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.8,
    })
  );
  root.add(outer, inner);

  return {
    root,
    update: (t, pointer) => {
      root.rotation.y = pointer.x * 0.5 + t * 0.22;
      root.rotation.x = pointer.y * 0.25 + 0.15;
      inner.rotation.y = -t * 0.6;
      inner.rotation.x = t * 0.4;
    },
  };
}
