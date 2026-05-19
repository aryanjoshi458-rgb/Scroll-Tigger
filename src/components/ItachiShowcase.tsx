'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ItachiShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    // --- 1. Three.js Setup ---
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      100
    );
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // --- 2. Create Sharingan Texture Procedurally ---
    const canvasTexture = document.createElement('canvas');
    canvasTexture.width = 512;
    canvasTexture.height = 512;
    const ctx = canvasTexture.getContext('2d');
    if (ctx) {
      // Background Red
      ctx.fillStyle = '#ff0000';
      ctx.fillRect(0, 0, 512, 512);

      // Black Outer Ring
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 15;
      ctx.beginPath();
      ctx.arc(256, 256, 230, 0, Math.PI * 2);
      ctx.stroke();

      // Connecting Inner Ring
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(256, 256, 120, 0, Math.PI * 2);
      ctx.stroke();

      // Center Pupil
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(256, 256, 40, 0, Math.PI * 2);
      ctx.fill();

      // Mangekyou Blades (Itachi's 3-pointed design)
      const drawBlade = (angle: number) => {
        ctx.save();
        ctx.translate(256, 256);
        ctx.rotate(angle);
        
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        // Drawing a curved blade shape
        ctx.moveTo(0, -40);
        ctx.quadraticCurveTo(-70, -100, 0, -200);
        ctx.quadraticCurveTo(50, -100, 0, -40);
        ctx.fill();
        ctx.restore();
      };

      drawBlade(0);
      drawBlade((Math.PI * 2) / 3);
      drawBlade(((Math.PI * 2) / 3) * 2);
    }

    const texture = new THREE.CanvasTexture(canvasTexture);

    // --- 3. Create 3D Sharingan Mesh ---
    const geometry = new THREE.SphereGeometry(1.5, 64, 64);
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.1,
      metalness: 0.8,
      bumpScale: 0.05,
    });
    const sharinganMesh = new THREE.Mesh(geometry, material);
    scene.add(sharinganMesh);

    // --- 4. Lights ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xff3333, 5, 20);
    pointLight.position.set(2, 2, 4);
    scene.add(pointLight);

    const directionLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionLight.position.set(-2, 3, 2);
    scene.add(directionLight);

    // --- 5. 3D Particles System (Flock of crows/ashes effect) ---
    const particlesCount = 800;
    const positions = new Float32Array(particlesCount * 3);
    const velocities = [];

    for (let i = 0; i < particlesCount * 3; i += 3) {
      // Distribute in a spherical shell around Sharingan
      const radius = 2 + Math.random() * 4;
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      
      positions[i] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = radius * Math.cos(phi);

      velocities.push({
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02,
        z: (Math.random() - 0.5) * 0.02,
      });
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.06,
      color: 0x111111, // black crow-feather style particles
      transparent: true,
      opacity: 0.8,
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // --- 6. ScrollTrigger Integration ---
    const scrollState = {
      rotationX: 0,
      rotationY: 0,
      zoom: 5,
      particleSpread: 0,
    };

    const gsapCtx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: 1,
        },
      });

      tl.to(scrollState, {
        rotationX: Math.PI * 4,
        rotationY: -Math.PI * 2,
        zoom: 2.2, // Zoom camera in closer to 3D model
        particleSpread: 5, // Explode particles outward
        duration: 3,
        ease: 'none',
        onUpdate: () => {
          // Rotate Sharingan
          sharinganMesh.rotation.y = scrollState.rotationX;
          sharinganMesh.rotation.x = scrollState.rotationY * 0.2;
          sharinganMesh.rotation.z = scrollState.rotationX * 0.5;

          // Move camera closer (3D zoom)
          camera.position.z = scrollState.zoom;

          // Spread particles outwards
          const positionsAttr = particlesGeometry.attributes.position;
          for (let i = 0; i < particlesCount; i++) {
            const idx = i * 3;
            // Apply velocity and outward drift based on scrollState
            positionsAttr.array[idx] += velocities[i].x + (positionsAttr.array[idx] > 0 ? 0.01 : -0.01) * scrollState.particleSpread;
            positionsAttr.array[idx + 1] += velocities[i].y + (positionsAttr.array[idx + 1] > 0 ? 0.01 : -0.01) * scrollState.particleSpread;
            positionsAttr.array[idx + 2] += velocities[i].z + (positionsAttr.array[idx + 2] > 0 ? 0.01 : -0.01) * scrollState.particleSpread;
          }
          positionsAttr.needsUpdate = true;
        },
      })
      .to(containerRef.current, {
        backgroundColor: '#150202', // transition background to deep crimson
        duration: 1.5,
        ease: 'none',
      }, 0)
      .to(textRef.current, {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 1.5,
        ease: 'none',
      }, 1.5);
    }, containerRef);

    // --- 7. Animation Loop ---
    let animationFrameId: number;
    const animate = () => {
      // Continuous micro-rotation for realism
      sharinganMesh.rotation.y += 0.002;
      
      // Make particles slowly swirl
      const positionsAttr = particlesGeometry.attributes.position;
      for (let i = 0; i < particlesCount; i++) {
        const idx = i * 3;
        positionsAttr.array[idx] += Math.sin(Date.now() * 0.001 + i) * 0.002;
        positionsAttr.array[idx + 1] += Math.cos(Date.now() * 0.001 + i) * 0.002;
      }
      positionsAttr.needsUpdate = true;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    // --- 8. Resize Handler ---
    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // --- 9. Clean up ---
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      gsapCtx.revert();
      
      // Dispose materials & geometries
      geometry.dispose();
      material.dispose();
      texture.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-screen w-full bg-black relative flex items-center justify-center overflow-hidden border-t border-white/5"
    >
      {/* 3D Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      />

      {/* Floating UI text */}
      <div className="absolute top-20 left-12 z-20 max-w-sm">
        <span className="text-xs uppercase tracking-[0.3em] text-red-500 font-semibold">3D WebGL Engine</span>
        <h2 className="text-4xl font-bold tracking-tight text-white mt-2">SHARINGAN 3D</h2>
        <p className="text-gray-400 mt-4 text-sm leading-relaxed">
          Scroll to activate the Genjutsu. Watch the procedural 3D Mangekyou Sharingan rotate, zoom, and disperse dark chakra particles in real-time.
        </p>
      </div>

      {/* Tsukuyomi Text */}
      <div
        ref={textRef}
        className="absolute bottom-20 z-30 text-center opacity-0 scale-75 select-none pointer-events-none"
        style={{ filter: 'blur(10px)' }}
      >
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-800 to-zinc-900 drop-shadow-[0_5px_15px_rgba(239,68,68,0.4)]">
          UCHIHA ITACHI
        </h2>
        <span className="text-xs md:text-sm uppercase tracking-[0.4em] text-zinc-500 font-mono block mt-2">
          Real-time WebGL Particle Simulation
        </span>
      </div>
    </div>
  );
}
