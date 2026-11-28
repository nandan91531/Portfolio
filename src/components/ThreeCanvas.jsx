import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    let renderer, scene, camera, animationFrameId;
    let isRunning = true;

    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.z = 45;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Clean existing children before append
      while (currentMount.firstChild) {
        currentMount.removeChild(currentMount.firstChild);
      }
      currentMount.appendChild(renderer.domElement);
    } catch (e) {
      console.warn('Three.js initialization failed:', e);
      return;
    }

    // High-Tech Neural Network Constellation Settings
    const particleCount = 90;
    const boxSize = 70;
    const maxDistance = 14;
    const maxLines = 400;
    const photonCount = 20;

    const particlesData = [];
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color(0x38bdf8), // Sky Cyan
      new THREE.Color(0x818cf8), // Electric Indigo
      new THREE.Color(0xc084fc), // Soft Violet
      new THREE.Color(0x34d399), // Mint Emerald
      new THREE.Color(0x60a5fa), // Royal Azure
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
        vx: (Math.random() - 0.5) * 0.04,
        vy: (Math.random() - 0.5) * 0.04,
        vz: (Math.random() - 0.5) * 0.03,
        color: col,
      });
    }

    // Glow Texture
    const createGlowTexture = (innerColor, outerColor) => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, innerColor);
      grad.addColorStop(0.3, outerColor);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(canvas);
    };

    const nodeTexture = createGlowTexture('rgba(255, 255, 255, 1)', 'rgba(56, 189, 248, 0.7)');
    const photonTexture = createGlowTexture('rgba(255, 255, 255, 1)', 'rgba(52, 211, 153, 0.9)');

    // Node Points
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 2.4,
      map: nodeTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const pointCloud = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(pointCloud);

    // Connecting Lines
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

    // Photons
    const photonPositions = new Float32Array(photonCount * 3);
    const photonColors = new Float32Array(photonCount * 3);
    const photonsData = [];

    for (let i = 0; i < photonCount; i++) {
      photonPositions[i * 3] = 0;
      photonPositions[i * 3 + 1] = 0;
      photonPositions[i * 3 + 2] = 0;

      photonColors[i * 3] = 0.4;
      photonColors[i * 3 + 1] = 0.95;
      photonColors[i * 3 + 2] = 0.9;

      photonsData.push({
        p1Idx: 0,
        p2Idx: 1,
        progress: Math.random(),
        speed: 0.015 + Math.random() * 0.02,
        active: false,
      });
    }

    const photonGeometry = new THREE.BufferGeometry();
    photonGeometry.setAttribute('position', new THREE.BufferAttribute(photonPositions, 3).setUsage(THREE.DynamicDrawUsage));
    photonGeometry.setAttribute('color', new THREE.BufferAttribute(photonColors, 3));

    const photonMaterial = new THREE.PointsMaterial({
      size: 3.2,
      map: photonTexture,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const photonCloud = new THREE.Points(photonGeometry, photonMaterial);
    scene.add(photonCloud);

    // Background Stars
    const starCount = 300;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 130;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 130;
      starPositions[i * 3 + 2] = -25 - Math.random() * 45;

      const starCol = palette[Math.floor(Math.random() * palette.length)];
      starColors[i * 3] = starCol.r;
      starColors[i * 3 + 1] = starCol.g;
      starColors[i * 3 + 2] = starCol.b;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMaterial = new THREE.PointsMaterial({
      size: 1.3,
      map: nodeTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);

    // Mouse Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!renderer || !camera) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    let clock = new THREE.Clock();

    const animate = () => {
      if (!isRunning) return;
      animationFrameId = requestAnimationFrame(animate);

      try {
        const delta = Math.min(clock.getDelta(), 0.1);
        const elapsed = clock.getElapsedTime();

        targetX = mouseX * 4;
        targetY = mouseY * 4;
        camera.position.x += (targetX - camera.position.x) * 0.04;
        camera.position.y += (-targetY - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);

        scene.rotation.y = elapsed * 0.02;
        starField.rotation.y = -elapsed * 0.008;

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

        let vertexIdx = 0;
        const connectedPairs = [];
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
              const ratio = 1 - Math.sqrt(distSq) / maxDistance;
              const alpha = ratio * 0.65;

              linePositions[vertexIdx] = p1.x;
              linePositions[vertexIdx + 1] = p1.y;
              linePositions[vertexIdx + 2] = p1.z;
              lineColors[vertexIdx] = p1.color.r * alpha;
              lineColors[vertexIdx + 1] = p1.color.g * alpha;
              lineColors[vertexIdx + 2] = p1.color.b * alpha;
              vertexIdx += 3;

              linePositions[vertexIdx] = p2.x;
              linePositions[vertexIdx + 1] = p2.y;
              linePositions[vertexIdx + 2] = p2.z;
              lineColors[vertexIdx] = p2.color.r * alpha;
              lineColors[vertexIdx + 1] = p2.color.g * alpha;
              lineColors[vertexIdx + 2] = p2.color.b * alpha;
              vertexIdx += 3;

              connectedPairs.push({ i, j });
            }
          }
        }

        linesGeometry.setDrawRange(0, vertexIdx / 3);
        linesGeometry.attributes.position.needsUpdate = true;
        linesGeometry.attributes.color.needsUpdate = true;

        if (connectedPairs.length > 0) {
          for (let k = 0; k < photonCount; k++) {
            const photon = photonsData[k];
            photon.progress += photon.speed * (delta * 60);

            if (photon.progress >= 1 || !photon.active) {
              const randomPair = connectedPairs[Math.floor(Math.random() * connectedPairs.length)];
              if (randomPair) {
                photon.p1Idx = randomPair.i;
                photon.p2Idx = randomPair.j;
                photon.progress = 0;
                photon.active = true;
              }
            }

            const p1 = particlesData[photon.p1Idx];
            const p2 = particlesData[photon.p2Idx];
            if (p1 && p2) {
              const t = photon.progress;
              photonPositions[k * 3] = p1.x + (p2.x - p1.x) * t;
              photonPositions[k * 3 + 1] = p1.y + (p2.y - p1.y) * t;
              photonPositions[k * 3 + 2] = p1.z + (p2.z - p1.z) * t;
            }
          }
          photonGeometry.attributes.position.needsUpdate = true;
        }

        renderer.render(scene, camera);
      } catch (err) {
        // frame render error caught
      }
    };

    animate();

    return () => {
      isRunning = false;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      if (currentMount && renderer && renderer.domElement) {
        if (currentMount.contains(renderer.domElement)) {
          currentMount.removeChild(renderer.domElement);
        }
      }

      particleGeometry.dispose();
      particleMaterial.dispose();
      nodeTexture.dispose();
      photonTexture.dispose();
      linesGeometry.dispose();
      linesMaterial.dispose();
      photonGeometry.dispose();
      photonMaterial.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      if (renderer) renderer.dispose();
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
