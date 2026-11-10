"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

type SceneVariant = "hero" | "section" | "subtle";

/**
 * Ambient WebGL backdrop: constellation of nodes + soft meshes.
 * Navy/amber/teal only — no purple glow clichés. Static CSS fallback if reduced motion / WebGL fails.
 */
export function SceneCanvas({
  variant = "hero",
  className,
}: {
  variant?: SceneVariant;
  className?: string;
}) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frame = 0;
    let disposed = false;

    try {
      const width = mount.clientWidth || window.innerWidth;
      const height = mount.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / Math.max(height, 1), 0.1, 100);
      camera.position.z = variant === "subtle" ? 8 : 6.2;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height, false);
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      const tangerine = new THREE.Color("#f97316");
      const teal = new THREE.Color("#14b8a6");
      const deepTeal = new THREE.Color("#0f766e");
      const ink = new THREE.Color("#2dd4bf");

      // Core icosahedron — growth / structure metaphor
      const coreGeo = new THREE.IcosahedronGeometry(variant === "hero" ? 1.35 : 0.9, 0);
      const coreMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color("#042f2e"),
        emissive: tangerine,
        emissiveIntensity: 0.2,
        metalness: 0.55,
        roughness: 0.35,
        wireframe: true,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      group.add(core);

      const shell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(variant === "hero" ? 1.85 : 1.25, 1),
        new THREE.MeshBasicMaterial({
          color: deepTeal,
          wireframe: true,
          transparent: true,
          opacity: 0.22,
        }),
      );
      group.add(shell);

      // Orbiting nodes
      const nodeCount = variant === "hero" ? 48 : variant === "section" ? 28 : 16;
      const nodes = new THREE.Group();
      const nodeGeo = new THREE.SphereGeometry(0.035, 10, 10);
      for (let i = 0; i < nodeCount; i++) {
        const color = i % 3 === 0 ? tangerine : i % 3 === 1 ? teal : deepTeal;
        const mat = new THREE.MeshBasicMaterial({ color });
        const mesh = new THREE.Mesh(nodeGeo, mat);
        const r = 2.2 + Math.random() * (variant === "hero" ? 2.8 : 1.8);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        mesh.position.set(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        );
        nodes.add(mesh);
      }
      group.add(nodes);

      // Connecting lines between nearby nodes
      const positions: number[] = [];
      const nodePositions = nodes.children.map((c) => c.position.clone());
      for (let i = 0; i < nodePositions.length; i++) {
        for (let j = i + 1; j < nodePositions.length; j++) {
          if (nodePositions[i].distanceTo(nodePositions[j]) < 1.55) {
            positions.push(
              nodePositions[i].x,
              nodePositions[i].y,
              nodePositions[i].z,
              nodePositions[j].x,
              nodePositions[j].y,
              nodePositions[j].z,
            );
          }
        }
      }
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      const lines = new THREE.LineSegments(
        lineGeo,
        new THREE.LineBasicMaterial({ color: ink, transparent: true, opacity: 0.22 }),
      );
      group.add(lines);

      // Soft particle dust
      const dustCount = variant === "hero" ? 220 : 90;
      const dustPos = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i++) {
        dustPos[i * 3] = (Math.random() - 0.5) * 14;
        dustPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
        dustPos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
      const dust = new THREE.Points(
        dustGeo,
        new THREE.PointsMaterial({
          color: teal,
          size: 0.03,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
        }),
      );
      scene.add(dust);

      const key = new THREE.DirectionalLight(0xfdba74, 1.1);
      key.position.set(4, 3, 5);
      scene.add(key);
      scene.add(new THREE.AmbientLight(0x5eead4, 0.5));

      const clock = new THREE.Clock();

      const onResize = () => {
        if (!renderer || !mount) return;
        const w = mount.clientWidth || window.innerWidth;
        const h = mount.clientHeight || window.innerHeight;
        camera.aspect = w / Math.max(h, 1);
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };
      window.addEventListener("resize", onResize);

      const animate = () => {
        if (disposed || !renderer) return;
        frame = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        core.rotation.x = t * 0.18;
        core.rotation.y = t * 0.24;
        shell.rotation.y = -t * 0.12;
        shell.rotation.z = t * 0.08;
        nodes.rotation.y = t * 0.07;
        lines.rotation.y = t * 0.07;
        dust.rotation.y = t * 0.02;
        group.position.y = Math.sin(t * 0.4) * 0.12;
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        disposed = true;
        cancelAnimationFrame(frame);
        window.removeEventListener("resize", onResize);
        coreGeo.dispose();
        nodeGeo.dispose();
        lineGeo.dispose();
        dustGeo.dispose();
        renderer?.dispose();
        if (renderer?.domElement.parentElement === mount) {
          mount.removeChild(renderer.domElement);
        }
      };
    } catch {
      return;
    }
  }, [variant]);

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <div className="scene-fallback absolute inset-0" />
      <div ref={mountRef} className="absolute inset-0 [&_canvas]:h-full [&_canvas]:w-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#041416]/20 via-transparent to-[#041416]/85" />
    </div>
  );
}
