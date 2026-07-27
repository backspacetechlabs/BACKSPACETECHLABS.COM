import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const ThreeBackspaceLogo = () => {
  const mountRef = useRef(null);
  const [taglineReveal, setTaglineReveal] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group for logo & particles
    const logoGroup = new THREE.Group();
    scene.add(logoGroup);

    // 1. Create Extruded Backspace Shape "⌫"
    const shape = new THREE.Shape();
    // Draw backspace outline path
    shape.moveTo(-1.2, 0);
    shape.lineTo(-0.4, 1.0);
    shape.lineTo(1.4, 1.0);
    shape.lineTo(1.4, -1.0);
    shape.lineTo(-0.4, -1.0);
    shape.closePath();

    // Hole for inner symbol 'X'
    const hole = new THREE.Path();
    hole.moveTo(-0.1, -0.4);
    hole.lineTo(0.7, 0.4);
    hole.lineTo(0.7, -0.4);
    hole.lineTo(-0.1, 0.4);
    shape.holes.push(hole);

    const extrudeSettings = {
      steps: 2,
      depth: 0.4,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 5
    };

    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geometry.center();

    // Iridescent Glass Shader Material
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x00d4ff,
      metalness: 0.2,
      roughness: 0.1,
      transmission: 0.85,
      thickness: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      ior: 1.5,
      reflectivity: 0.9,
      emissive: 0x004466,
      emissiveIntensity: 0.4
    });

    const mesh = new THREE.Mesh(geometry, material);
    logoGroup.add(mesh);

    // Wireframe Outer Accent Mesh
    const wireframeGeo = new THREE.WireframeGeometry(geometry);
    const wireframeMat = new THREE.LineBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.4
    });
    const wireframeMesh = new THREE.LineSegments(wireframeGeo, wireframeMat);
    logoGroup.add(wireframeMesh);

    // 2. Orbiting Dispersion Particles
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 4;
      posArray[i + 1] = (Math.random() - 0.5) * 4;
      posArray[i + 2] = (Math.random() - 0.5) * 4;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.04,
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    logoGroup.add(particles);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00d4ff, 3, 20);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x7b61ff, 2.5, 20);
    pointLight2.position.set(-5, -5, 2);
    scene.add(pointLight2);

    // Mouse Tracking Physics with Lerp
    let targetRotationX = 0;
    let targetRotationY = 0;
    let targetScale = 1.0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / width) * 2 - 1;
      const y = -((e.clientY - rect.top) / height) * 2 + 1;
      targetRotationY = x * 0.8;
      targetRotationX = -y * 0.8;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let clock = new THREE.Clock();
    let animId;

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Idle Rotation + Smooth Cursor Lerp
      logoGroup.rotation.y += (targetRotationY + elapsedTime * 0.3 - logoGroup.rotation.y) * 0.05;
      logoGroup.rotation.x += (targetRotationX - logoGroup.rotation.x) * 0.05;
      logoGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.15; // Floating sine motion

      // Smooth Scale Lerp
      const currentScale = logoGroup.scale.x;
      const nextScale = currentScale + (targetScale - currentScale) * 0.1;
      logoGroup.scale.set(nextScale, nextScale, nextScale);

      // Rotate inner particles
      particles.rotation.y = elapsedTime * 0.2;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    // Hover & Click Event Handlers
    const handleMouseEnter = () => {
      targetScale = 1.25;
      setIsHovered(true);
      material.emissiveIntensity = 0.8;
    };

    const handleMouseLeave = () => {
      targetScale = 1.0;
      setIsHovered(false);
      material.emissiveIntensity = 0.4;
    };

    const handleClick = () => {
      targetScale = 1.4;
      setTaglineReveal(true);
      setTimeout(() => {
        targetScale = 1.25;
      }, 200);
    };

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('click', handleClick);

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('click', handleClick);
      cancelAnimationFrame(animId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center">
      <div
        ref={mountRef}
        className="h-72 w-72 cursor-pointer transition-all duration-300 md:h-80 md:w-80"
        title="Click to activate glitch reveal protocol"
      />

      {/* Glitch Reveal Tagline Toast */}
      {taglineReveal && (
        <div className="absolute -bottom-8 rounded-full border border-[#00D4FF]/60 bg-[#0A0A0F]/90 px-4 py-1.5 font-mono text-xs text-[#00D4FF] shadow-[0_0_20px_#00D4FF] backdrop-blur-md animate-bounce">
          ⚡ PROTOCOL ACTIVATED: NEURAL INFRASTRUCTURE READY
        </div>
      )}
    </div>
  );
};
