import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box, RotateCcw, Eye, Sun, Moon, Sparkles } from 'lucide-react';

const Model3DShowcase = ({ 
  initialGoalType = 'football', 
  hideHeader = false, 
  title = null, 
  subtitle = null,
  singleModelOnly = false 
}) => {
  const mountRef = useRef(null);
  const [goalType, setGoalType] = useState(initialGoalType); // 'football' | 'cricket' | 'hockey'
  const [lighting, setLighting] = useState('night'); // 'night' | 'day'
  const [isSpinning, setIsSpinning] = useState(true);

  useEffect(() => {
    if (initialGoalType) {
      setGoalType(initialGoalType);
    }
  }, [initialGoalType]);

  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const goalGroupRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(lighting === 'night' ? 0x08080a : 0x181820);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 4, 12);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;

    container.appendChild(renderer.domElement);

    // 3. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, lighting === 'night' ? 0.4 : 0.9);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, lighting === 'night' ? 1.5 : 2.5);
    mainLight.position.set(10, 15, 10);
    mainLight.castShadow = true;
    scene.add(mainLight);

    // Red Accent Stadium Floodlight
    const redLight = new THREE.PointLight(0xC8102E, 3, 20);
    redLight.position.set(-6, 4, 4);
    scene.add(redLight);

    // 4. Ground Pitch Grid
    const gridHelper = new THREE.GridHelper(24, 24, 0xC8102E, 0x333340);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // 5. Build 3D Goal Post & Net Mesh Geometry
    const goalGroup = new THREE.Group();
    goalGroupRef.current = goalGroup;
    scene.add(goalGroup);

    const createGoalModel = (type) => {
      // Clear previous meshes
      while (goalGroup.children.length > 0) {
        goalGroup.remove(goalGroup.children[0]);
      }

      const postMaterial = new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.2,
        metalness: 0.8
      });

      const netMaterial = new THREE.MeshBasicMaterial({
        color: 0xe2e8f0,
        wireframe: true,
        transparent: true,
        opacity: 0.6
      });

      const redKnotMaterial = new THREE.MeshStandardMaterial({
        color: 0xC8102E,
        roughness: 0.3
      });

      if (type === 'football') {
        // Football Goal Frame: Left Post, Right Post, Crossbar, Back Supports
        const postRadius = 0.12;
        const width = 7.32 / 2;
        const height = 2.44;
        const depth = 2.0;

        // Left Post
        const leftPostGeo = new THREE.CylinderGeometry(postRadius, postRadius, height, 16);
        const leftPost = new THREE.Mesh(leftPostGeo, postMaterial);
        leftPost.position.set(-width / 2, height / 2, 0);
        goalGroup.add(leftPost);

        // Right Post
        const rightPost = new THREE.Mesh(leftPostGeo, postMaterial);
        rightPost.position.set(width / 2, height / 2, 0);
        goalGroup.add(rightPost);

        // Crossbar
        const crossbarGeo = new THREE.CylinderGeometry(postRadius, postRadius, width, 16);
        const crossbar = new THREE.Mesh(crossbarGeo, postMaterial);
        crossbar.rotation.z = Math.PI / 2;
        crossbar.position.set(0, height, 0);
        goalGroup.add(crossbar);

        // Back Net Frame Box (Wireframe Netting)
        const netGeo = new THREE.BoxGeometry(width, height, depth, 24, 16, 12);
        const netMesh = new THREE.Mesh(netGeo, netMaterial);
        netMesh.position.set(0, height / 2, -depth / 2);
        goalGroup.add(netMesh);

      } else if (type === 'cricket') {
        // Cricket Cage Enclosure Frame
        const width = 3.6;
        const height = 3.2;
        const depth = 8.0;

        const frameMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.9 });
        const cageGeo = new THREE.BoxGeometry(width, height, depth, 16, 14, 32);
        const cageNet = new THREE.Mesh(cageGeo, netMaterial);
        cageNet.position.set(0, height / 2, 0);
        goalGroup.add(cageNet);

        // Support Poles
        for (let x of [-width/2, width/2]) {
          for (let z of [-depth/2, 0, depth/2]) {
            const poleGeo = new THREE.CylinderGeometry(0.08, 0.08, height, 12);
            const pole = new THREE.Mesh(poleGeo, frameMat);
            pole.position.set(x, height/2, z);
            goalGroup.add(pole);
          }
        }

      } else if (type === 'padel') {
        // Padel Court Net & Buffer Surround
        const width = 5.0;
        const height = 1.4;
        const depth = 3.5;

        const postRadius = 0.06;
        const postGeo = new THREE.CylinderGeometry(postRadius, postRadius, height, 16);

        // Posts
        const leftPost = new THREE.Mesh(postGeo, postMaterial);
        leftPost.position.set(-width / 2, height / 2, 0);
        goalGroup.add(leftPost);

        const rightPost = new THREE.Mesh(postGeo, postMaterial);
        rightPost.position.set(width / 2, height / 2, 0);
        goalGroup.add(rightPost);

        // Top White Band
        const headbandGeo = new THREE.CylinderGeometry(0.04, 0.04, width, 16);
        const headbandMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
        const headband = new THREE.Mesh(headbandGeo, headbandMat);
        headband.rotation.z = Math.PI / 2;
        headband.position.set(0, height * 0.7, 0);
        goalGroup.add(headband);

        // Court Net
        const courtNetGeo = new THREE.BoxGeometry(width, height * 0.7, 0.05, 28, 12, 2);
        const courtNet = new THREE.Mesh(courtNetGeo, netMaterial);
        courtNet.position.set(0, (height * 0.7) / 2, 0);
        goalGroup.add(courtNet);

        // Glass Buffer Frame
        const glassMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, transparent: true, opacity: 0.18, roughness: 0.1 });
        const glassGeo = new THREE.BoxGeometry(width + 0.8, height * 1.8, depth, 1, 1, 1);
        const glassMesh = new THREE.Mesh(glassGeo, glassMat);
        glassMesh.position.set(0, (height * 1.8) / 2, 0);
        goalGroup.add(glassMesh);

      } else if (type === 'golf') {
        // Golf Simulator Bay / Driving Cage Frame
        const width = 4.0;
        const height = 3.2;
        const depth = 3.5;

        const frameMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.9 });
        const cageGeo = new THREE.BoxGeometry(width, height, depth, 24, 20, 24);
        const cageNet = new THREE.Mesh(cageGeo, netMaterial);
        cageNet.position.set(0, height / 2, -depth / 2);
        goalGroup.add(cageNet);

        // Target Impact Screen
        const screenMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 });
        const screenGeo = new THREE.BoxGeometry(width * 0.88, height * 0.85, 0.04);
        const screen = new THREE.Mesh(screenGeo, screenMat);
        screen.position.set(0, height / 2, -depth + 0.05);
        goalGroup.add(screen);

        // Corner Masts
        for (let x of [-width/2, width/2]) {
          for (let z of [0, -depth]) {
            const poleGeo = new THREE.CylinderGeometry(0.06, 0.06, height, 12);
            const pole = new THREE.Mesh(poleGeo, frameMat);
            pole.position.set(x, height/2, z);
            goalGroup.add(pole);
          }
        }

      } else if (type === 'safety') {
        // Heavy Industrial Fall Arrest Scaffolding Rig
        const width = 5.0;
        const height = 3.2;
        const depth = 4.0;

        const steelMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.7 }); // High-Vis Hazard Yellow
        
        // Safety Catch Net with deep sag
        const safetyNetGeo = new THREE.BoxGeometry(width, 0.5, depth, 22, 6, 18);
        const safetyNet = new THREE.Mesh(safetyNetGeo, netMaterial);
        safetyNet.position.set(0, 1.3, 0);
        goalGroup.add(safetyNet);

        // 4 Scaffolding Columns
        for (let x of [-width/2, width/2]) {
          for (let z of [-depth/2, depth/2]) {
            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, height, 12), steelMat);
            pole.position.set(x, height/2, z);
            goalGroup.add(pole);
          }
        }

        // Horizontal perimeter beams
        const beamMat = new THREE.MeshStandardMaterial({ color: 0x475569 });
        const frontBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, width, 12), beamMat);
        frontBeam.rotation.z = Math.PI / 2;
        frontBeam.position.set(0, 1.3, depth/2);
        goalGroup.add(frontBeam);

        const backBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, width, 12), beamMat);
        backBeam.rotation.z = Math.PI / 2;
        backBeam.position.set(0, 1.3, -depth/2);
        goalGroup.add(backBeam);

      } else {
        // Hockey Goal Frame
        const width = 3.66 / 2;
        const height = 2.14;
        const depth = 1.2;

        const postRadius = 0.08;
        const postGeo = new THREE.CylinderGeometry(postRadius, postRadius, height, 16);

        const leftPost = new THREE.Mesh(postGeo, postMaterial);
        leftPost.position.set(-width / 2, height / 2, 0);
        goalGroup.add(leftPost);

        const rightPost = new THREE.Mesh(postGeo, postMaterial);
        rightPost.position.set(width / 2, height / 2, 0);
        goalGroup.add(rightPost);

        const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(postRadius, postRadius, width, 16), postMaterial);
        crossbar.rotation.z = Math.PI / 2;
        crossbar.position.set(0, height, 0);
        goalGroup.add(crossbar);

        const netGeo = new THREE.BoxGeometry(width, height, depth, 20, 14, 10);
        const netMesh = new THREE.Mesh(netGeo, netMaterial);
        netMesh.position.set(0, height / 2, -depth / 2);
        goalGroup.add(netMesh);
      }
    };

    createGoalModel(goalType);

    // Orbit Interaction via Mouse Drag
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handleMouseDown = (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
      if (!isDragging || !goalGroupRef.current) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      goalGroupRef.current.rotation.y += deltaX * 0.01;
      goalGroupRef.current.rotation.x += deltaY * 0.01;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Animation Loop
    let animId;
    const animate = () => {
      if (goalGroupRef.current && isSpinning && !isDragging) {
        goalGroupRef.current.rotation.y += 0.005;
      }
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!container || !rendererRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      domEl.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [goalType, lighting, isSpinning]);

  return (
    <section className="relative w-full py-16 bg-neutral-950 text-white border-b border-white/10">
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-500/30 text-red-500 text-xs font-bold uppercase tracking-widest mb-3">
              <Box className="w-3.5 h-3.5" />
              <span>WebGL 3D Interactive Inspection</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-heading">
              {title || <>3D Net Structure <span className="text-red-500">Showcase</span></>}
            </h2>
            <p className="text-neutral-400 text-sm font-light mt-2">
              {subtitle || 'Orbit 360 degrees to inspect frame posts, corner joint tensioning, and high-density diamond wireframe netting.'}
            </p>
          </div>
        )}

        {/* Direct 3D Canvas Mount - NO sub-card, NO borders, NO boundary section! */}
        <div className="relative w-full h-[550px] overflow-hidden">
          
          {/* WebGL Canvas Target Mount */}
          <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

          {/* Top Controls Toolbar */}
          <div className="absolute top-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4 pointer-events-none z-20">
            
            {/* Goal Model Switcher */}
            {!singleModelOnly ? (
              <div className="pointer-events-auto flex items-center gap-2 bg-neutral-950/80 p-1.5 rounded-xl border border-white/15 backdrop-blur-md">
                <button
                  onClick={() => setGoalType('football')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    goalType === 'football' ? 'bg-red-600 text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  ⚽ Stadium Football Goal
                </button>
                <button
                  onClick={() => setGoalType('cricket')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    goalType === 'cricket' ? 'bg-red-600 text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  🏏 Cricket Tunnel Cage
                </button>
                <button
                  onClick={() => setGoalType('hockey')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    goalType === 'hockey' ? 'bg-red-600 text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  🏑 Field Hockey Frame
                </button>
              </div>
            ) : (
              <div className="pointer-events-auto px-3.5 py-2 rounded-xl bg-neutral-950/80 border border-white/15 backdrop-blur-md text-xs font-bold font-mono text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span>3D Structural Blueprint: {goalType.toUpperCase()}</span>
              </div>
            )}

            {/* Lighting & Spin Controls */}
            <div className="pointer-events-auto flex items-center gap-2 bg-neutral-950/80 p-1.5 rounded-xl border border-white/15 backdrop-blur-md">
              <button
                onClick={() => setIsSpinning(!isSpinning)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
                  isSpinning ? 'bg-white/10 text-white' : 'text-neutral-400'
                }`}
              >
                <RotateCcw className={`w-3.5 h-3.5 ${isSpinning ? 'animate-spin' : ''}`} />
                <span>Auto-Spin</span>
              </button>

              <button
                onClick={() => setLighting(lighting === 'night' ? 'day' : 'night')}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-neutral-300 hover:text-white flex items-center gap-1.5 bg-white/5"
              >
                {lighting === 'night' ? <Moon className="w-3.5 h-3.5 text-amber-400" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
                <span className="uppercase">{lighting}</span>
              </button>
            </div>

          </div>

          {/* Bottom Interactive Hint Overlay */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none z-20 px-4 py-2 rounded-full glass-panel border-white/10 text-neutral-300 text-xs font-mono flex items-center gap-2">
            <Eye className="w-4 h-4 text-red-500 animate-pulse" />
            <span>Click & Drag to rotate 3D view</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Model3DShowcase;
