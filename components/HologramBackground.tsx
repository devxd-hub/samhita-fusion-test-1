
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface HologramProps {
  pointerMultiplier?: number;
  theme: 'light' | 'dark';
}

const HologramBackground: React.FC<HologramProps> = ({ pointerMultiplier = 0.02, theme }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);
  const sceneRef = useRef<THREE.Scene | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    while (mount.firstChild) {
      mount.removeChild(mount.firstChild);
    }

    const isDark = theme === 'dark';
    const fogColor = isDark ? 0x111827 : 0xeef9ff;
    const particleColors = isDark 
      ? [0x60F4E8, 0x9BF5FF, 0xD5F4FF] 
      : [0x006064, 0x4FA3D1, 0x7DD3FC];
    const lineColor = isDark ? 0x60F4E8 : 0x006064;
    const lineOpacity = isDark ? 0.12 : 0.08;
    const blending = THREE.NormalBlending;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.fog = new THREE.FogExp2(fogColor, 0.0005); // Reduced fog density for clarity

    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 4000);
    camera.position.set(0, 0, 420);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    // @ts-ignore
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const amb = new THREE.AmbientLight(0xffffff, isDark ? 0.4 : 0.8);
    scene.add(amb);
    const pLight = new THREE.PointLight(isDark ? 0x8ef7ff : 0x006064, 0.8, 1000);
    pLight.position.set(200, 150, 200);
    scene.add(pLight);

    // Slower speeds for fluid motion
    const layers: THREE.Points[] = [];
    const layerConfigs = [
      { count: 1400, size: 1.8, depth: 700, color: particleColors[0], speed: 0.0001 }, 
      { count: 1000, size: 1.2, depth: 900, color: particleColors[1], speed: 0.00008 },
      { count: 800,  size: 0.9, depth: 1300, color: particleColors[2], speed: 0.00005 }
    ];

    layerConfigs.forEach((cfg) => {
      const geom = new THREE.BufferGeometry();
      const positions = new Float32Array(cfg.count * 3);
      for (let i = 0; i < cfg.count; i++) {
        positions[i*3] = (Math.random() - 0.5) * cfg.depth;
        positions[i*3+1] = (Math.random() - 0.5) * (cfg.depth * 0.6);
        positions[i*3+2] = (Math.random() - 0.5) * (cfg.depth * 0.6);
      }
      geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const mat = new THREE.PointsMaterial({
        size: cfg.size,
        color: cfg.color,
        transparent: true,
        opacity: 0.8,
        blending: blending,
        depthWrite: false
      });

      const points = new THREE.Points(geom, mat);
      points.userData = { speed: cfg.speed };
      scene.add(points);
      layers.push(points);
    });

    const maxLinks = 150; // Reduced connections for cleaner look
    const linkPos = new Float32Array(maxLinks * 2 * 3);
    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute("position", new THREE.BufferAttribute(linkPos, 3));
    const linkMat = new THREE.LineBasicMaterial({
      color: lineColor,
      transparent: true,
      opacity: lineOpacity,
      linewidth: 1
    });
    const connections = new THREE.LineSegments(linkGeo, linkMat);
    scene.add(connections);

    const getPositions = (points: THREE.Points) => points.geometry.attributes.position.array;

    const mouse = new THREE.Vector2(0, 0);
    const targetCam = new THREE.Vector3();

    function onMove(e: MouseEvent) {
      if (!mount) return;
      const rect = mount.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouse.set(x, y);
    }
    window.addEventListener("pointermove", onMove, { passive: true });

    let lastTime = performance.now();
    function animate() {
      const t = performance.now();
      const delta = (t - lastTime);
      lastTime = t;

      // Increased damping (lower lerp factor) for smoother camera sway
      targetCam.x += (mouse.x * 50 - targetCam.x) * 0.02;
      targetCam.y += (mouse.y * 30 - targetCam.y) * 0.02;
      camera.position.x = targetCam.x;
      camera.position.y = targetCam.y;

      layers.forEach((p, idx) => {
        p.rotation.y += p.userData.speed * delta;
        const arr = p.geometry.attributes.position.array as Float32Array;
        // Slower, longer wavelength oscillation
        for (let i = 0; i < arr.length; i += 3) {
          arr[i+1] += Math.sin((t * 0.00005) + i) * 0.00005 * (idx+1);
        }
        p.geometry.attributes.position.needsUpdate = true;
      });

      let write = 0;
      const base = getPositions(layers[0]);
      const len = base.length;
      const step = 9;
      for (let i = 0; i < len; i += 3 * step) {
        const x1 = base[i], y1 = base[i+1], z1 = base[i+2];
        for (let k = 0; k < 2; k++) {
          const j = Math.max(0, (i + (Math.floor(Math.random() * 500) * 3)) % len);
          const x2 = base[j], y2 = base[j+1], z2 = base[j+2];
          const dx = x1 - x2, dy = y1 - y2, dz = z1 - z2;
          const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
          if (dist < 90 && write < maxLinks * 6) {
            linkPos[write++] = x1; linkPos[write++] = y1; linkPos[write++] = z1;
            linkPos[write++] = x2; linkPos[write++] = y2; linkPos[write++] = z2;
          }
        }
      }
      for (let i = write; i < maxLinks * 6; i++) linkPos[i] = 0;
      connections.geometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
      frameRef.current = requestAnimationFrame(animate);
    }
    animate();

    function onResize() {
      if (!mount) return;
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      if (mount && renderer.domElement) mount.removeChild(renderer.domElement);
      layers.forEach(l => { 
        l.geometry.dispose(); 
        if (Array.isArray(l.material)) {
            l.material.forEach(m => m.dispose())
        } else {
            l.material.dispose(); 
        }
      });
      linkGeo.dispose(); linkMat.dispose(); renderer.dispose();
    };
  }, [pointerMultiplier, theme]);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full z-0 pointer-events-none" />;
}

export default HologramBackground;
