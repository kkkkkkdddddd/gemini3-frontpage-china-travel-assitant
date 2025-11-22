import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const PixelLandmarks: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f9ff); // Light blue sky

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(20, 20, 20);
    camera.lookAt(0, 5, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    containerRef.current.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(10, 20, 10);
    dirLight.castShadow = true;
    scene.add(dirLight);

    // Voxel Group
    const group = new THREE.Group();
    scene.add(group);

    // Helper to add voxel
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    
    const addVoxel = (x: number, y: number, z: number, color: number) => {
      const mat = new THREE.MeshStandardMaterial({ color });
      const mesh = new THREE.Mesh(boxGeo, mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      // Add outline for pixel art look
      const edges = new THREE.EdgesGeometry(boxGeo);
      const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x000000, opacity: 0.2, transparent: true }));
      mesh.add(line);
      
      group.add(mesh);
    };

    // Build a Voxel Pagoda
    const red = 0xcf2e2e;
    const gold = 0xffbf00;
    const white = 0xeeeeee;
    const dark = 0x333333;
    
    // Base
    for(let x=-3; x<=3; x++) for(let z=-3; z<=3; z++) addVoxel(x, 0, z, dark);
    
    // Floor 1
    for(let x=-2; x<=2; x++) for(let z=-2; z<=2; z++) {
      if (Math.abs(x)===2 || Math.abs(z)===2) addVoxel(x, 1, z, red);
      else addVoxel(x, 1, z, white);
    }
    
    // Roof 1
    for(let x=-3; x<=3; x++) for(let z=-3; z<=3; z++) {
       if (Math.abs(x)===3 || Math.abs(z)===3) addVoxel(x, 2, z, dark);
    }
    addVoxel(-3, 3, -3, gold); addVoxel(3, 3, -3, gold);
    addVoxel(-3, 3, 3, gold); addVoxel(3, 3, 3, gold);

    // Floor 2
    for(let x=-1; x<=1; x++) for(let z=-1; z<=1; z++) {
       addVoxel(x, 3, z, red);
       addVoxel(x, 4, z, white);
    }

    // Roof 2
    for(let x=-2; x<=2; x++) for(let z=-2; z<=2; z++) {
      if (Math.abs(x)===2 || Math.abs(z)===2) addVoxel(x, 5, z, dark);
    }
    addVoxel(-2, 6, -2, gold); addVoxel(2, 6, -2, gold);
    addVoxel(-2, 6, 2, gold); addVoxel(2, 6, 2, gold);

    // Spire
    addVoxel(0, 6, 0, gold);
    addVoxel(0, 7, 0, gold);
    addVoxel(0, 8, 0, gold);

    // Animation Loop
    let frameId: number;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      group.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    animate();

    // Handle Resize
    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      boxGeo.dispose();
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] bg-slate-50 p-4">
      <div className="max-w-5xl w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        <div className="p-6 border-b border-slate-100">
           <h2 className="text-2xl font-bold text-slate-900">Digital Heritage: Voxel Pagoda</h2>
           <p className="text-slate-500">A procedurally generated pixel-art style representation using Three.js.</p>
        </div>
        <div 
          ref={containerRef} 
          className="w-full h-[600px] bg-gradient-to-b from-blue-50 to-slate-50 cursor-move active:cursor-grabbing"
        />
      </div>
    </div>
  );
};