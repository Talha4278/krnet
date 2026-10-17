import React, { useEffect, useRef, useState } from 'react';

const NetPhysicsCanvas = ({ ballType = 'football', onPhysicsUpdate, triggerImpactSignal }) => {
  const canvasRef = useRef(null);
  const animFrameId = useRef(null);
  
  // Physics parameters state
  const [hudData, setHudData] = useState({
    maxTension: 12,
    maxDisplacement: 0,
    impactSpeed: 0,
    status: 'IDLE / TENSION BALANCED'
  });

  const physicsRef = useRef({
    points: [],
    cols: 36,
    rows: 22,
    spacingX: 0,
    spacingY: 0,
    width: 0,
    height: 0,
    mouse: { x: -1000, y: -1000, radius: 140, down: false },
    ball: {
      active: false,
      x: 0,
      y: 0,
      z: 1000, // 3D depth distance
      targetX: 0,
      targetY: 0,
      vx: 0,
      vy: 0,
      vz: -25,
      radius: 40,
      rotation: 0,
      spinSpeed: 0.1,
      impactApplied: false,
      rebounding: false,
      type: 'football'
    }
  });

  const ballTypeRef = useRef(ballType);
  const isFirstMount = useRef(true);

  const launchBall = (targetCustomX, targetCustomY, overrideType) => {
    const p = physicsRef.current;
    if (!p.width || !p.height) return;
    const currentType = overrideType || ballTypeRef.current || ballType || 'football';
    const targetX = targetCustomX !== undefined ? targetCustomX : p.width * (0.3 + Math.random() * 0.4);
    const targetY = targetCustomY !== undefined ? targetCustomY : p.height * (0.25 + Math.random() * 0.4);
    
    // Calculate initial trajectory parameters
    const startX = p.width * 0.5 + (Math.random() - 0.5) * 300;
    const startY = p.height + 150;
    
    const isGolf = currentType === 'golf';
    const isPadel = currentType === 'padel';
    const isSafety = currentType === 'safety';
    const isCricket = currentType === 'cricket';
    const isHockey = currentType === 'hockey';

    const radius = isGolf ? 16 : isPadel ? 25 : isCricket ? 24 : isHockey ? 20 : isSafety ? 44 : 42;
    const vz = isGolf ? -35 : isSafety ? -20 : -25;
    const baseSpeed = isGolf ? 195 : isSafety ? 85 : isPadel ? 130 : isCricket ? 145 : isHockey ? 130 : 120;
    
    p.ball = {
      active: true,
      x: startX,
      y: startY,
      z: 800,
      targetX: targetX,
      targetY: targetY,
      vx: (targetX - startX) / (isGolf ? 23 : 32),
      vy: (targetY - startY) / (isGolf ? 23 : 32),
      vz: vz,
      radius: radius,
      rotation: 0,
      spinSpeed: isGolf ? 0.28 : 0.15,
      impactApplied: false,
      rebounding: false,
      type: currentType
    };

    setHudData(prev => ({
      ...prev,
      impactSpeed: Math.round(baseSpeed + (Math.random() - 0.5) * 15),
      status: `BALL LAUNCHED -> IMPACT IMPENDING`
    }));
  };

  // When ballType changes, update and launch
  useEffect(() => {
    ballTypeRef.current = ballType;
    if (physicsRef.current.ball) {
      physicsRef.current.ball.type = ballType;
    }
    if (!isFirstMount.current) {
      launchBall(undefined, undefined, ballType);
    } else {
      isFirstMount.current = false;
      const timer = setTimeout(() => {
        launchBall(undefined, undefined, ballType);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [ballType]);

  // Handle external trigger for ball impact on tap
  useEffect(() => {
    if (triggerImpactSignal) {
      launchBall(undefined, undefined, ballTypeRef.current);
    }
  }, [triggerImpactSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      const width = (canvas.width = canvas.parentElement.clientWidth);
      const height = (canvas.height = canvas.parentElement.clientHeight);
      
      const p = physicsRef.current;
      p.width = width;
      p.height = height;
      initNet(width, height);
    };

    class Point {
      constructor(x, y, r, c, isBorder) {
        this.baseX = x;
        this.baseY = y;
        this.x = x;
        this.y = y;
        this.zOffset = 0; // 3D depth displacement for ball hit sag
        this.vx = 0;
        this.vy = 0;
        this.vz = 0;
        this.row = r;
        this.col = c;
        this.pinned = isBorder; // Border frame is fixed
      }

      update(mouse, width, height) {
        if (this.pinned) {
          // Anchored border frame stays solid
          this.x = this.baseX;
          this.y = this.baseY;
          this.zOffset = 0;
          return;
        }

        // 1. Mouse Interaction Tension
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          // Push net mesh points away from cursor
          this.vx -= Math.cos(angle) * force * 7.5;
          this.vy -= Math.sin(angle) * force * 7.5;
          this.zOffset += force * 4;
        }

        // 2. Elastic Spring Back Forces to original base position
        const springDx = this.baseX - this.x;
        const springDy = this.baseY - this.y;
        
        this.vx += springDx * 0.045;
        this.vy += springDy * 0.045;
        this.vz += -this.zOffset * 0.06;

        // 3. Friction Damping (High Durability Net Elasticity)
        this.vx *= 0.86;
        this.vy *= 0.86;
        this.vz *= 0.85;

        this.x += this.vx;
        this.y += this.vy;
        this.zOffset += this.vz;
      }
    }

    const initNet = (width, height) => {
      const p = physicsRef.current;
      p.points = [];
      p.spacingX = width / (p.cols - 1);
      p.spacingY = height / (p.rows - 1);

      for (let r = 0; r < p.rows; r++) {
        const row = [];
        for (let c = 0; c < p.cols; c++) {
          // Pin outer top and outer left/right borders
          const isBorder = (r === 0 || c === 0 || c === p.cols - 1);
          row.push(new Point(c * p.spacingX, r * p.spacingY, r, c, isBorder));
        }
        p.points.push(row);
      }
    };

    // Main physics loop
    let frameCount = 0;
    const render = () => {
      const p = physicsRef.current;
      ctx.clearRect(0, 0, p.width, p.height);

      let maxDisp = 0;
      let totalStress = 0;

      // Update Points Physics & Neighbor Spring Constraints
      for (let r = 0; r < p.rows; r++) {
        for (let c = 0; c < p.cols; c++) {
          const pt = p.points[r][c];
          if (pt) {
            pt.update(p.mouse, p.width, p.height);
            
            const disp = Math.sqrt((pt.x - pt.baseX) ** 2 + (pt.y - pt.baseY) ** 2 + (pt.zOffset) ** 2);
            if (disp > maxDisp) maxDisp = disp;
            totalStress += Math.abs(pt.vx) + Math.abs(pt.vy);
          }
        }
      }

      // Spring neighbor relaxation for realistic structural wave spreading
      for (let r = 1; r < p.rows - 1; r++) {
        for (let c = 1; c < p.cols - 1; c++) {
          const pt = p.points[r][c];
          const right = p.points[r][c + 1];
          const bottom = p.points[r + 1][c];

          if (right && !pt.pinned) {
            const diffX = (right.x - pt.x) - p.spacingX;
            const diffY = (right.y - pt.y);
            pt.vx += diffX * 0.02;
            pt.vy += diffY * 0.02;
          }
          if (bottom && !pt.pinned) {
            const diffX = (bottom.x - pt.x);
            const diffY = (bottom.y - pt.y) - p.spacingY;
            pt.vx += diffX * 0.02;
            pt.vy += diffY * 0.02;
          }
        }
      }

      // Update & Render 3D Ball Simulation
      const ball = p.ball;
      if (ball.active) {
        ball.x += ball.vx;
        ball.y += ball.vy;
        ball.z += ball.vz;
        ball.rotation += ball.spinSpeed;

        // Ball Perspective Scaling
        const perspective = 800 / (800 + ball.z);
        const renderRadius = ball.radius * Math.max(0.3, perspective);

        // Check Ball Net Collision Impact at Z = 0
        if (ball.z <= 10 && !ball.impactApplied) {
          ball.impactApplied = true;
          ball.rebounding = true;
          ball.vz = ball.type === 'safety' ? 8 : ball.type === 'golf' ? 22 : 14;
          ball.vy = ball.type === 'safety' ? 10 : 6;

          // Apply directional shockwave impulse to net grid nodes near collision center
          const impactRadius = ball.type === 'safety' ? 250 : ball.type === 'golf' ? 120 : 180;
          const forceFactor = ball.type === 'safety' ? 68 : ball.type === 'golf' ? 38 : 45;
          const sagDepth = ball.type === 'safety' ? 2.6 : 1.8;

          for (let r = 0; r < p.rows; r++) {
            for (let c = 0; c < p.cols; c++) {
              const pt = p.points[r][c];
              if (!pt || pt.pinned) continue;
              const dx = pt.x - ball.x;
              const dy = pt.y - ball.y;
              const dist = Math.sqrt(dx * dx + dy * dy);

              if (dist < impactRadius) {
                const force = (1 - dist / impactRadius) * forceFactor;
                pt.vz = force * sagDepth;
                pt.vx += (dx / (dist || 1)) * force * 0.5;
                pt.vy += (dy / (dist || 1)) * force * 0.5;
              }
            }
          }

          setHudData(prev => ({
            ...prev,
            status: 'IMPACT DETECTED! SAG & SPRING-BACK RECOIL ACTIVE'
          }));
        }

        // Deactivate ball once off screen
        if (ball.z > 1000 || ball.y > p.height + 200) {
          ball.active = false;
        }

        // Draw 3D Ball
        ctx.save();
        ctx.translate(ball.x, ball.y);
        ctx.scale(perspective, perspective);
        ctx.rotate(ball.rotation);

        // Ball Shadow on net canvas
        ctx.beginPath();
        ctx.ellipse(0, ball.radius * 0.8, ball.radius * 0.9, ball.radius * 0.4, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.fill();

        if (ball.type === 'football') {
          // Football: White sphere with hex panels & KR logo accent
          ctx.beginPath();
          ctx.arc(0, 0, ball.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#f8fafc';
          ctx.shadowColor = '#C8102E';
          ctx.shadowBlur = 15;
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#0f172a';
          ctx.stroke();

          // Black pentagon panels
          ctx.fillStyle = '#0f172a';
          for (let i = 0; i < 5; i++) {
            const a = (i * Math.PI * 2) / 5;
            const px = Math.cos(a) * (ball.radius * 0.55);
            const py = Math.sin(a) * (ball.radius * 0.55);
            ctx.beginPath();
            ctx.arc(px, py, ball.radius * 0.22, 0, Math.PI * 2);
            ctx.fill();
          }

          // Crimson KR Center Badge
          ctx.beginPath();
          ctx.arc(0, 0, ball.radius * 0.25, 0, Math.PI * 2);
          ctx.fillStyle = '#C8102E';
          ctx.fill();

        } else if (ball.type === 'cricket') {
          // Cricket Ball: Deep maroon leather with white seam
          ctx.beginPath();
          ctx.arc(0, 0, ball.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#800020';
          ctx.shadowColor = '#C8102E';
          ctx.shadowBlur = 12;
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = '#ffffff';
          // White seam line
          ctx.beginPath();
          ctx.arc(0, 0, ball.radius * 0.95, -Math.PI * 0.4, Math.PI * 0.4);
          ctx.stroke();

        } else if (ball.type === 'hockey') {
          // Hockey Puck / Ball: Vibrant electric orange
          ctx.beginPath();
          ctx.arc(0, 0, ball.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#ff6b00';
          ctx.shadowColor = '#ff6b00';
          ctx.shadowBlur = 20;
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#ffffff';
          ctx.stroke();

        } else if (ball.type === 'padel') {
          // Padel Ball: Optic Neon Fluorescent Lime-Yellow with dual curved seams
          ctx.beginPath();
          ctx.arc(0, 0, ball.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#d9f92e';
          ctx.shadowColor = '#a3e635';
          ctx.shadowBlur = 18;
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = '#ffffff';
          // Dual tennis seams
          ctx.beginPath();
          ctx.arc(-ball.radius * 0.4, 0, ball.radius * 0.7, -Math.PI * 0.45, Math.PI * 0.45);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(ball.radius * 0.4, 0, ball.radius * 0.7, Math.PI * 0.55, Math.PI * 1.45);
          ctx.stroke();

        } else if (ball.type === 'golf') {
          // Golf Ball: Brilliant White with Dimple Matrix
          ctx.beginPath();
          ctx.arc(0, 0, ball.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 14;
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = '#cbd5e1';
          ctx.stroke();
          // Dimple pattern
          ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
          const dimples = [
            [0, 0], [6, 4], [-6, -4], [-5, 5], [5, -5],
            [0, 8], [0, -8], [8, 0], [-8, 0]
          ];
          for (const [dx, dy] of dimples) {
            ctx.beginPath();
            ctx.arc(dx * (ball.radius / 16), dy * (ball.radius / 16), 1.5, 0, Math.PI * 2);
            ctx.fill();
          }

        } else if (ball.type === 'safety') {
          // Industrial Safety Drop Mass: Hazard Yellow & Heavy Steel with safety stripes
          ctx.beginPath();
          ctx.arc(0, 0, ball.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#eab308';
          ctx.shadowColor = '#eab308';
          ctx.shadowBlur = 20;
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#18181b';
          ctx.stroke();
          // Hazard Stripes
          ctx.save();
          ctx.clip();
          ctx.fillStyle = '#18181b';
          for (let i = -3; i <= 3; i++) {
            ctx.fillRect(i * 16 - 4, -ball.radius, 8, ball.radius * 2);
          }
          ctx.restore();
          // Center heavy steel eyelet
          ctx.beginPath();
          ctx.arc(0, 0, ball.radius * 0.35, 0, Math.PI * 2);
          ctx.fillStyle = '#3f3f46';
          ctx.fill();
          ctx.strokeStyle = '#f4f4f5';
          ctx.lineWidth = 2;
          ctx.stroke();
          // Inner hole
          ctx.beginPath();
          ctx.arc(0, 0, ball.radius * 0.15, 0, Math.PI * 2);
          ctx.fillStyle = '#09090b';
          ctx.fill();

        } else {
          // Default fallback
          ctx.beginPath();
          ctx.arc(0, 0, ball.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#f8fafc';
          ctx.fill();
        }

        ctx.restore();
      }

      // Render Interactive Net Mesh Lines
      ctx.lineWidth = 1.2;

      for (let r = 0; r < p.rows; r++) {
        for (let c = 0; c < p.cols; c++) {
          const pt = p.points[r][c];
          if (!pt) continue;

          // Compute displacement tension metric
          const disp = Math.sqrt((pt.x - pt.baseX) ** 2 + (pt.y - pt.baseY) ** 2 + pt.zOffset ** 2);
          const tensionRatio = Math.min(1, disp / 40);

          // Horizontal lines
          if (c < p.cols - 1) {
            const right = p.points[r][c + 1];
            if (right) {
              ctx.beginPath();
              ctx.moveTo(pt.x, pt.y);
              ctx.lineTo(right.x, right.y);
              
              if (tensionRatio > 0.3) {
                // Glow crimson when under stretch tension
                ctx.strokeStyle = `rgba(200, 16, 46, ${0.4 + tensionRatio * 0.6})`;
                ctx.lineWidth = 1.8 + tensionRatio * 1.5;
              } else {
                ctx.strokeStyle = r % 2 === 0 ? 'rgba(255, 255, 255, 0.18)' : 'rgba(255, 255, 255, 0.12)';
                ctx.lineWidth = 1;
              }
              ctx.stroke();
            }
          }

          // Vertical lines
          if (r < p.rows - 1) {
            const bottom = p.points[r + 1][c];
            if (bottom) {
              ctx.beginPath();
              ctx.moveTo(pt.x, pt.y);
              ctx.lineTo(bottom.x, bottom.y);
              
              if (tensionRatio > 0.3) {
                ctx.strokeStyle = `rgba(200, 16, 46, ${0.4 + tensionRatio * 0.6})`;
                ctx.lineWidth = 1.8 + tensionRatio * 1.5;
              } else {
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
                ctx.lineWidth = 1;
              }
              ctx.stroke();
            }
          }

          // Draw Net Knots / Junction Points
          if (r % 2 === 0 && c % 2 === 0) {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, tensionRatio > 0.4 ? 2.5 : 1.5, 0, Math.PI * 2);
            ctx.fillStyle = tensionRatio > 0.4 ? '#C8102E' : 'rgba(255, 255, 255, 0.3)';
            ctx.fill();
          }
        }
      }

      // Throttle HUD state updates to once per 10 frames
      frameCount++;
      if (frameCount % 10 === 0) {
        setHudData(prev => ({
          ...prev,
          maxDisplacement: Math.round(maxDisp * 2.5),
          maxTension: Math.round(15 + totalStress * 0.8)
        }));
      }

      animFrameId.current = requestAnimationFrame(render);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      physicsRef.current.mouse.x = e.clientX - rect.left;
      physicsRef.current.mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      physicsRef.current.mouse.x = -1000;
      physicsRef.current.mouse.y = -1000;
    };

    const handleClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      launchBall(clickX, clickY);
    };

    const handleTouchStart = (e) => {
      if (e.touches && e.touches[0]) {
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        const clickX = touch.clientX - rect.left;
        const clickY = touch.clientY - rect.top;
        launchBall(clickX, clickY);
      }
    };

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('click', handleClick);
    canvas.addEventListener('touchstart', handleTouchStart, { passive: true });

    resize();
    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
        canvas.removeEventListener('click', handleClick);
        canvas.removeEventListener('touchstart', handleTouchStart);
      }
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[500px] overflow-hidden select-none cursor-crosshair">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-10" />

      {/* Physics HUD Overlay */}
      <div className="absolute bottom-6 left-6 z-20 pointer-events-none flex flex-col gap-2 glass-panel p-4 rounded-xl border border-white/10 text-xs font-mono backdrop-blur-md max-w-xs">
        <div className="flex items-center justify-between gap-4 text-neutral-400 border-b border-white/10 pb-2">
          <span className="flex items-center gap-2 text-white font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            PHYSICS HUD
          </span>
          <span className="text-[10px] text-red-400 uppercase font-bold tracking-wider">60 FPS REALTIME</span>
        </div>
        
        <div className="grid grid-cols-2 gap-3 pt-1">
          <div>
            <div className="text-neutral-500 text-[10px]">NET TENSION</div>
            <div className="text-white font-bold text-sm">{hudData.maxTension} N</div>
          </div>
          <div>
            <div className="text-neutral-500 text-[10px]">MAX DEFLECTION</div>
            <div className="text-red-400 font-bold text-sm">{hudData.maxDisplacement} mm</div>
          </div>
          <div>
            <div className="text-neutral-500 text-[10px]">IMPACT SPEED</div>
            <div className="text-amber-400 font-bold text-sm">{hudData.impactSpeed} km/h</div>
          </div>
          <div>
            <div className="text-neutral-500 text-[10px]">BALL DYNAMICS</div>
            <div className="text-white font-bold text-sm uppercase">{ballType}</div>
          </div>
        </div>

        <div className="text-[10px] text-neutral-400 bg-white/5 p-2 rounded border border-white/5 mt-1">
          <span className="text-red-400 font-semibold">STATUS:</span> {hudData.status}
        </div>
        <div className="text-[9px] text-neutral-500 text-center italic">
          💡 Click canvas anywhere to test 3D sports ball collision!
        </div>
      </div>
    </div>
  );
};

export default NetPhysicsCanvas;
