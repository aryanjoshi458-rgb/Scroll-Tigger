'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CanvasSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  // Apple Airpods sequence used as a proxy for the car showcase
  // In a real car project, these would be high-res 3D renders of a car
  const frameCount = 147;
  const currentFrame = (index: number) =>
    `https://www.apple.com/105/media/us/airpods-pro/2019/1299e2f5_9206_4470_b28e_08307a42f19b/anim/sequence/large/01-hero-lightpass/${(
      index + 1
    )
      .toString()
      .padStart(4, '0')}.jpg`;

  useEffect(() => {
    let active = true;
    
    const loadImage = (index: number) => {
      return new Promise<HTMLImageElement>((resolve) => {
        const img = new Image();
        img.src = currentFrame(index);
        img.onload = () => resolve(img);
        img.onerror = () => resolve(img);
      });
    };

    const preloadImages = async () => {
      const promises = [];
      for (let i = 0; i < frameCount; i++) {
        promises.push(loadImage(i));
      }
      
      const loadedImages = await Promise.all(promises);
      if (active) {
        imagesRef.current = loadedImages;
        setImagesLoaded(true);
      }
    };

    preloadImages();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!imagesLoaded || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    // Set canvas dimensions
    canvas.width = 1158;
    canvas.height = 770;

    const render = (index: number) => {
      if (imagesRef.current[index]) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(imagesRef.current[index], 0, 0);
      }
    };

    // Initial render
    render(0);

    const ctx = gsap.context(() => {
      const obj = { frame: 0 };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=400%',
          pin: true,
          scrub: 0.5,
        }
      });

      tl.to(obj, {
        frame: frameCount - 1,
        snap: 'frame',
        ease: 'none',
        onUpdate: () => render(obj.frame),
      });
    }, containerRef);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    const timer = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, [imagesLoaded]);

  return (
    <div ref={containerRef} className="h-screen w-full bg-black relative flex items-center justify-center overflow-hidden">
      {!imagesLoaded && (
        <div className="absolute inset-0 flex items-center justify-center text-white/50 text-sm tracking-widest z-50">
          LOADING ASSETS...
        </div>
      )}
      
      {/* Overlays that appear at different scroll positions */}
      <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-center items-center">
        {/* We can animate these text elements based on scroll in a more complex setup */}
      </div>

      <canvas
        ref={canvasRef}
        className="w-full max-w-5xl h-auto object-contain z-0 mix-blend-lighten"
        style={{ opacity: imagesLoaded ? 1 : 0, transition: 'opacity 1s ease-in-out' }}
      />
    </div>
  );
}
