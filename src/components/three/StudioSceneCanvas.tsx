"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { buildScene, type SceneKind } from "./scenes";

interface StudioSceneCanvasProps {
  kind: SceneKind;
  activeIndex?: number;
  className?: string;
  interactiveHint?: string;
}

export function StudioSceneCanvas({
  kind,
  activeIndex = -1,
  className = "h-[380px] sm:h-[460px] w-full",
  interactiveHint,
}: StudioSceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeIdxRef = useRef(activeIndex);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    activeIdxRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 420;
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 5.2);

    // Studio Lighting Rig
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    const keyLight = new THREE.DirectionalLight(0xfff5e6, 2.2);
    keyLight.position.set(4, 6, 5);
    keyLight.castShadow = true;

    const rimLight = new THREE.DirectionalLight(0x4c6ef5, 1.4);
    rimLight.position.set(-5, 2, -4);

    const warmFill = new THREE.PointLight(0xe09f3e, 1.1, 14);
    warmFill.position.set(2.5, -2, 3);

    scene.add(ambient, keyLight, rimLight, warmFill);

    const built = buildScene(kind);
    scene.add(built.root);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    container.addEventListener("pointermove", onPointerMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (!visible) return;
      const elapsed = prefersReducedMotion ? 0 : clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;
      built.update(elapsed, pointer, activeIdxRef.current);
      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      built.root.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [kind]);

  if (webglFailed) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#161922] to-[#0c0d10] p-8 ${className}`}
      >
        <div className="text-center">
          <div className="mx-auto h-24 w-24 rounded-full border border-white/20 bg-gradient-to-tr from-[#4c6ef5]/30 to-[#e09f3e]/30" />
          <p className="mt-4 font-mono text-xs uppercase tracking-widest text-white/50">
            Interactive 3D Stage
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative select-none ${className}`}>
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      {interactiveHint && (
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/60 backdrop-blur-sm">
          {interactiveHint}
        </div>
      )}
    </div>
  );
}
