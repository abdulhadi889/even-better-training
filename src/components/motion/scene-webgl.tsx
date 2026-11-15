"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** One lightweight hero canvas. Section and footer backdrops stay CSS. */
export function SceneWebgl() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frame = 0;
    let disposed = false;
    let visible = true;

    try {
      const width = mount.clientWidth || window.innerWidth;
      const height = mount.clientHeight || 640;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / Math.max(height, 1), 0.1, 40);
      camera.position.z = 6.4;

      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(1);
      renderer.setSize(width, height, false);
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.25, 0),
        new THREE.MeshBasicMaterial({ color: "#f97316", wireframe: true }),
      );
      const shell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.75, 0),
        new THREE.MeshBasicMaterial({
          color: "#14b8a6",
          wireframe: true,
          transparent: true,
          opacity: 0.35,
        }),
      );
      group.add(core, shell);

      const nodes = new THREE.Group();
      const nodeGeo = new THREE.SphereGeometry(0.045, 6, 6);
      const nodeCount = 18;
      for (let i = 0; i < nodeCount; i++) {
        const mesh = new THREE.Mesh(
          nodeGeo,
          new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? "#f97316" : "#2dd4bf" }),
        );
        const r = 2.3 + (i % 5) * 0.28;
        const theta = (i / nodeCount) * Math.PI * 2;
        const phi = 0.45 + (i % 6) * 0.35;
        mesh.position.set(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta) * 0.72,
          r * Math.cos(phi) * 0.45,
        );
        nodes.add(mesh);
      }
      group.add(nodes);

      const onResize = () => {
        if (!renderer) return;
        const w = mount.clientWidth || window.innerWidth;
        const h = mount.clientHeight || height;
        camera.aspect = w / Math.max(h, 1);
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };
      window.addEventListener("resize", onResize);

      const observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
        },
        { threshold: 0.05 },
      );
      observer.observe(mount);

      const onVisibility = () => {
        visible = !document.hidden;
      };
      document.addEventListener("visibilitychange", onVisibility);

      const clock = new THREE.Clock();
      const animate = () => {
        if (disposed || !renderer) return;
        frame = requestAnimationFrame(animate);
        if (!visible || document.hidden) return;
        const t = clock.getElapsedTime();
        core.rotation.y = t * 0.35;
        shell.rotation.y = -t * 0.22;
        nodes.rotation.y = t * 0.12;
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        disposed = true;
        cancelAnimationFrame(frame);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", onVisibility);
        observer.disconnect();
        renderer?.dispose();
        if (renderer?.domElement.parentElement === mount) {
          mount.removeChild(renderer.domElement);
        }
      };
    } catch {
      return;
    }
  }, []);

  return <div ref={mountRef} className="absolute inset-0 [&_canvas]:h-full [&_canvas]:w-full" />;
}
