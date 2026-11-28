import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 45;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    // 2. High-Tech Neural Network Constellation
    const particleCount = 120;
    const boxSize = 75;
    const maxDistance = 14;
    const maxLines = 600;

    const particlesData = [];
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // High-visibility futuristic cyber palette
    const palette = [
      new THREE.Color(0x38bdf8), // Electric Sky Blue
      new THREE.Color(0x818cf8), // Neon Indigo
      new THREE.Color(0xc084fc), // Soft Violet
      new THREE.Color(0x2dd4bf), // Bright Mint / Teal
      new THREE.Color(0x60a5fa), // Royal Cyan
    ];

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * boxSize;
      const y = (Math.random() - 0.5) * boxSize * 0.85;
      const z = (Math.random() - 0.5) * 35;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const col = palette[i % palette.length];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;

      particlesData.push({
        x,
        y,
        z,
        vx: (Math.random() - 0.5) * 0.05,
        vy: (Math.random() - 0.5) * 0.05,
        vz: (Math.random() - 0.5) * 0.04,
        color: col,
      });
    }

    // Glowing Particle Texture
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.2, 'rgba(56, 189, 248, 0.95)');
    grad.addColorStop(0.5, 'rgba(129, 140, 248, 0.45)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const pointTexture = new THREE.CanvasTexture(canvas);

    // Particle Geometry & Points Object
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 2.2,
      map: pointTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const pointCloud = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(pointCloud);

    // Connecting Lines Geometry & Segments Object
    const linePositions = new Float32Array(maxLines * 6);
    const lineColors = new Float32Array(maxLines * 6);

    const linesGeometry = new THREE.BufferGeometry();
    linesGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage));
    linesGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage));

    const linesMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const lineSegments = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(lineSegments);

    // Ambient Star Dust (Background Layer for deep 3D space)
    const starCount = 350;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 120;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 120;
      starPositions[i * 3 + 2] = -20 - Math.random() * 40;

      const starCol = palette[Math.floor(Math.random() * palette.length)];
      starColors[i * 3] = starCol.r;
      starColors[i * 3 + 1] = starCol.g;
      starColors[i * 3 + 2] = starCol.b;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMaterial = new THREE.PointsMaterial({
      size: 1.2,
      map: pointTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);

    // Mouse Tracking for Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Resize Handler
    const handleResize = () => {
      if (!renderer || !camera) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Smooth camera parallax
      targetX = mouseX * 4;
      targetY = mouseY * 4;
      camera.position.x += (targetX - camera.position.x) * 0.04;
      camera.position.y += (-targetY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      // Gentle continuous rotation
      scene.rotation.y = elapsed * 0.025;
      starField.rotation.y = -elapsed * 0.01;

      // Update particles
      const halfBox = boxSize / 2;
      for (let i = 0; i < particleCount; i++) {
        const p = particlesData[i];
        p.x += p.vx * (delta * 60);
        p.y += p.vy * (delta * 60);
        p.z += p.vz * (delta * 60);

        if (p.x < -halfBox || p.x > halfBox) p.vx *= -1;
        if (p.y < -halfBox * 0.85 || p.y > halfBox * 0.85) p.vy *= -1;
        if (p.z < -20 || p.z > 20) p.vz *= -1;

        positions[i * 3] = p.x;
        positions[i * 3 + 1] = p.y;
        positions[i * 3 + 2] = p.z;
      }
      particleGeometry.attributes.position.needsUpdate = true;

      // Dynamic Constellation Connections
      let vertexIdx = 0;
      const maxDistanceSq = maxDistance * maxDistance;

      for (let i = 0; i < particleCount; i++) {
        const p1 = particlesData[i];
        for (let j = i + 1; j < particleCount; j++) {
          const p2 = particlesData[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dz = p1.z - p2.z;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxDistanceSq && vertexIdx < maxLines * 6 - 6) {
            // Enhanced line opacity calculation for vibrant, crisp lines
            const ratio = 1 - Math.sqrt(distSq) / maxDistance;
            const alpha = ratio * 0.6; // High visibility glow

            // Vertex 1
            linePositions[vertexIdx] = p1.x;
            linePositions[vertexIdx + 1] = p1.y;
            linePositions[vertexIdx + 2] = p1.z;
            lineColors[vertexIdx] = p1.color.r * alpha;
            lineColors[vertexIdx + 1] = p1.color.g * alpha;
            lineColors[vertexIdx + 2] = p1.color.b * alpha;
            vertexIdx += 3;

            // Vertex 2
            linePositions[vertexIdx] = p2.x;
            linePositions[vertexIdx + 1] = p2.y;
            linePositions[vertexIdx + 2] = p2.z;
            lineColors[vertexIdx] = p2.color.r * alpha;
            lineColors[vertexIdx + 1] = p2.color.g * alpha;
            lineColors[vertexIdx + 2] = p2.color.b * alpha;
            vertexIdx += 3;
          }
        }
      }

      linesGeometry.setDrawRange(0, vertexIdx / 3);
      linesGeometry.attributes.position.needsUpdate = true;
      linesGeometry.attributes.color.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }

      particleGeometry.dispose();
      particleMaterial.dispose();
      pointTexture.dispose();
      linesGeometry.dispose();
      linesMaterial.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
