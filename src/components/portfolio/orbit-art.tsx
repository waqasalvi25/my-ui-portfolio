import { useEffect, useRef } from "react";

export function OrbitArt() {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mount.current;
    if (!container || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let cleanup = () => {};

    void import("three").then((THREE) => {
      if (disposed) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      } catch {
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 30);
      camera.position.z = 7.4;

      const geometry = new THREE.TorusGeometry(1.52, 0.007, 8, 128);
      const material = new THREE.MeshBasicMaterial({
        color: "#c5ff41",
        transparent: true,
        opacity: 0.32,
      });
      const group = new THREE.Group();
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(geometry, material);
        ring.rotation.set(i * 0.55 + 0.4, i * 0.5 + 0.2, i * 0.6);
        group.add(ring);
      }
      scene.add(group);
      container.appendChild(renderer.domElement);

      const target = { x: 0, y: 0 };
      const current = { x: 0, y: 0 };
      let frame = 0;

      const resize = () => {
        const width = Math.max(1, container.clientWidth);
        const height = Math.max(1, container.clientHeight);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };

      const tick = () => {
        current.x += (target.x - current.x) * 0.08;
        current.y += (target.y - current.y) * 0.08;
        group.rotation.x = current.x;
        group.rotation.y = current.y;
        renderer.render(scene, camera);
        frame = requestAnimationFrame(tick);
      };

      const move = (event: PointerEvent) => {
        const box = container.getBoundingClientRect();
        const nx = (event.clientX - (box.left + box.width / 2)) / Math.max(box.width, 1);
        const ny = (event.clientY - (box.top + box.height / 2)) / Math.max(box.height, 1);
        target.y = Math.max(-0.42, Math.min(0.42, nx * 0.75));
        target.x = Math.max(-0.32, Math.min(0.32, ny * 0.55));
      };

      const observer = new ResizeObserver(resize);
      observer.observe(container);
      resize();
      window.addEventListener("pointermove", move);
      frame = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        window.removeEventListener("pointermove", move);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={mount} className="orbit-canvas" aria-hidden="true" />;
}
