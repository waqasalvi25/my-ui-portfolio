import { useEffect, useRef } from 'react';
export function OrbitArt() {
  const mount = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = mount.current;
    if (!container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let disposed = false;
    let cleanup = () => {};
    void import('three').then(THREE => {
      if (disposed) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 20);
      camera.position.z = 6;
      const geometry = new THREE.TorusGeometry(1.8, 0.006, 4, 96);
      const material = new THREE.MeshBasicMaterial({ color: '#c5ff41', transparent: true, opacity: 0.18 });
      const group = new THREE.Group();
      for (let i = 0; i < 3; i++) { const ring = new THREE.Mesh(geometry, material); ring.rotation.set(i * 0.55 + 0.4, i * 0.5 + 0.2, i * 0.6); group.add(ring); }
      scene.add(group); container.appendChild(renderer.domElement);
      const draw = () => { renderer.setSize(container.clientWidth, container.clientHeight); camera.aspect = container.clientWidth / Math.max(1, container.clientHeight); camera.updateProjectionMatrix(); renderer.render(scene, camera); };
      const observer = new ResizeObserver(draw); observer.observe(container); draw();
      const move = (event: PointerEvent) => { const box = container.getBoundingClientRect(); group.rotation.y = (event.clientX - box.left - box.width / 2) / box.width; group.rotation.x = (event.clientY - box.top - box.height / 2) / box.height; renderer.render(scene, camera); };
      container.addEventListener('pointermove', move);
      cleanup = () => { observer.disconnect(); container.removeEventListener('pointermove', move); geometry.dispose(); material.dispose(); renderer.dispose(); renderer.domElement.remove(); };
    });
    return () => { disposed = true; cleanup(); };
  }, []);
  return <div ref={mount} className="orbit-canvas" aria-hidden="true" />;
}
