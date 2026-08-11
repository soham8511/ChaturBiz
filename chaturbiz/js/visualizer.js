/* ==========================================================================
   CHaturBiz Pharmaceutical Technology - Advanced 3D Infographic Engine
   Hyper-Realistic 3D Simulation: TRISOME™ and Active MICROBEAD Scrub
   ========================================================================== */

class ScientificVisualizer {
  constructor() {
    this.heroCanvas = document.getElementById('heroVisualizerCanvas');
    this.trisomeMiniCanvas = document.getElementById('trisomeMiniCanvas');
    this.microbeadMiniCanvas = document.getElementById('microbeadMiniCanvas');
    this.pathwayCanvas = document.getElementById('pathwayCanvas');
    this.comparisonCanvas = document.getElementById('comparisonCanvas');
    this.ivrtCanvas = document.getElementById('ivrtCanvas');
    
    this.selectedStage = 0;
    this.simSpeed = 1.0;
    this.init();
  }

  init() {
    if (this.heroCanvas) this.setupHeroCanvas();
    if (this.trisomeMiniCanvas) this.setupTrisomeMini();
    if (this.microbeadMiniCanvas) this.setupMicrobeadMini();
    if (this.pathwayCanvas) this.setupPathwayCanvas();
    if (this.comparisonCanvas) this.setupComparisonCanvas('trisome');
    if (this.ivrtCanvas) this.setupIVRTCanvas();

    window.addEventListener('resize', () => this.handleResize());
  }

  handleResize() {
    if (this.heroCanvas) this.resizeCanvas(this.heroCanvas);
    if (this.trisomeMiniCanvas) this.resizeCanvas(this.trisomeMiniCanvas);
    if (this.microbeadMiniCanvas) this.resizeCanvas(this.microbeadMiniCanvas);
    if (this.pathwayCanvas) this.resizeCanvas(this.pathwayCanvas);
    if (this.comparisonCanvas) this.resizeCanvas(this.comparisonCanvas);
    if (this.ivrtCanvas) this.resizeCanvas(this.ivrtCanvas);
  }

  resizeCanvas(canvas) {
    const parent = canvas.parentElement;
    if (parent) {
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    }
  }

  /* ------------------------------------------------------------------------
     1. ADVANCED 3D HERO CANVAS
     ------------------------------------------------------------------------ */
  setupHeroCanvas() {
    this.resizeCanvas(this.heroCanvas);
    const ctx = this.heroCanvas.getContext('2d');
    
    const particleCount = 80;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * (this.heroCanvas.width * 0.25),
        y: Math.random() * this.heroCanvas.height,
        z: Math.random() * 2.5 + 0.5,
        radius: Math.random() * 3.8 + 2.5,
        vx: Math.random() * 2.4 + 1.2,
        vy: (Math.random() - 0.5) * 0.8,
        type: i % 4 === 0 ? 'trisome' : (i % 4 === 1 ? 'active' : 'microbead'),
        pulse: Math.random() * Math.PI * 2,
        trail: []
      });
    }

    window.setCameraAngle = (angle) => {
      this.cameraAngle = angle;
    };

    let frame = 0;

    const render = () => {
      const width = this.heroCanvas.width;
      const height = this.heroCanvas.height;
      ctx.clearRect(0, 0, width, height);

      frame++;
      const time = frame * 0.02;

      // Deep Biotech Background
      const bgGrad = ctx.createRadialGradient(width * 0.5, height * 0.5, 20, width * 0.5, height * 0.5, width * 0.8);
      bgGrad.addColorStop(0, '#0B192C');
      bgGrad.addColorStop(0.6, '#060D18');
      bgGrad.addColorStop(1, '#01040A');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Anatomic Skin Layers
      const corneumX = width * 0.30;
      const dermisX = width * 0.65;

      ctx.fillStyle = 'rgba(0, 64, 168, 0.08)';
      ctx.fillRect(0, 0, corneumX, height);

      const zone2Grad = ctx.createLinearGradient(corneumX, 0, dermisX, 0);
      zone2Grad.addColorStop(0, 'rgba(212, 175, 55, 0.08)');
      zone2Grad.addColorStop(0.5, 'rgba(0, 64, 168, 0.15)');
      zone2Grad.addColorStop(1, 'rgba(16, 185, 129, 0.1)');
      ctx.fillStyle = zone2Grad;
      ctx.fillRect(corneumX, 0, dermisX - corneumX, height);

      // Corneocyte Bricks & Lipid Heads
      const corneocyteRows = 8;
      const corneocyteHeight = height / corneocyteRows;

      for (let i = 0; i < corneocyteRows; i++) {
        const ry = i * corneocyteHeight + 10;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        const offset = (i % 2 === 0) ? 0 : 22;
        ctx.roundRect(corneumX + 15 + offset, ry, 75, corneocyteHeight - 20, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#D4AF37';
        for (let lx = corneumX + 5; lx < dermisX - 10; lx += 18) {
          ctx.beginPath();
          ctx.arc(lx, ry - 4 + Math.sin(time * 1.5 + lx * 0.05) * 2.5, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Dermal Papilla
      const hairX = dermisX + (width - dermisX) * 0.5;
      const bulbY = height * 0.5;

      const bulbGrad = ctx.createRadialGradient(hairX, bulbY, 5, hairX, bulbY, 45);
      bulbGrad.addColorStop(0, '#00E676');
      bulbGrad.addColorStop(0.6, '#10B981');
      bulbGrad.addColorStop(1, 'rgba(16, 185, 129, 0.1)');
      ctx.fillStyle = bulbGrad;
      ctx.beginPath();
      ctx.arc(hairX, bulbY, 45, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DERMAL PAPILLA', hairX, bulbY - 4);
      ctx.font = '700 9px sans-serif';
      ctx.fillStyle = '#E2E8F0';
      ctx.fillText('TARGET RECEPTOR SITE', hairX, bulbY + 10);

      // Central 3D Trisome Polymer Model
      const vx = width * 0.47;
      const vy = height * 0.5 + Math.sin(time * 1.5) * 14;

      const haloGrad = ctx.createRadialGradient(vx, vy, 10, vx, vy, 95);
      haloGrad.addColorStop(0, 'rgba(0, 64, 168, 0.9)');
      haloGrad.addColorStop(0.5, 'rgba(16, 185, 129, 0.5)');
      haloGrad.addColorStop(1, 'rgba(6, 13, 24, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(vx, vy, 95, 0, Math.PI * 2);
      ctx.fill();

      const monomers = 28;
      for (let i = 0; i < monomers; i++) {
        const angle = (i / monomers) * Math.PI * 2 + time;
        const mx = vx + Math.cos(angle) * 58;
        const my = vy + Math.sin(angle) * 58;

        ctx.fillStyle = i % 2 === 0 ? '#3B82F6' : '#10B981';
        ctx.shadowBlur = 12;
        ctx.shadowColor = ctx.fillStyle;
        ctx.beginPath();
        ctx.arc(mx, my, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.strokeStyle = 'rgba(212, 175, 55, 0.65)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(mx, my);
        ctx.lineTo(vx + Math.cos(angle) * 26, vy + Math.sin(angle) * 26);
        ctx.stroke();
      }

      ctx.fillStyle = '#10B981';
      ctx.shadowBlur = 24;
      ctx.shadowColor = '#00E676';
      ctx.beginPath();
      ctx.arc(vx, vy, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TRISOME™', vx, vy - 2);
      ctx.font = '700 8px sans-serif';
      ctx.fillText('ACTIVE CORE', vx, vy + 9);
      ctx.shadowBlur = 0;

      // Moving Particles
      particles.forEach(p => {
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;
        p.pulse += 0.08;

        if (p.x > width) {
          p.x = 0;
          p.y = Math.random() * height;
          p.trail = [];
        }
        if (p.y < 0 || p.y > height) p.vy *= -1;

        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 8) p.trail.shift();

        let color = '#0040A8';
        if (p.x > corneumX && p.x <= dermisX) color = '#F59E0B';
        else if (p.x > dermisX) color = '#00E676';

        if (p.trail.length > 1) {
          ctx.strokeStyle = color;
          ctx.lineWidth = p.z * 1.5;
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let tIdx = 1; tIdx < p.trail.length; tIdx++) {
            ctx.lineTo(p.trail[tIdx].x, p.trail[tIdx].y);
          }
          ctx.globalAlpha = 0.35 * p.z;
          ctx.stroke();
          ctx.globalAlpha = 1.0;
        }

        ctx.shadowBlur = 12 * p.z;
        ctx.shadowColor = color;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * p.z + Math.sin(p.pulse) * 0.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // HUD Bar
      const fluxRate = (118.7 + Math.sin(time * 2) * 1.4).toFixed(1);
      ctx.fillStyle = 'rgba(6, 13, 24, 0.88)';
      ctx.fillRect(15, height - 44, width - 30, 32);
      ctx.strokeStyle = 'rgba(0, 64, 168, 0.35)';
      ctx.strokeRect(15, height - 44, width - 30, 32);

      ctx.font = '700 11px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#60A5FA';
      ctx.fillText(`FLUX RATE: ${fluxRate} µg/cm²/hr`, 25, height - 23);
      ctx.fillStyle = '#F59E0B';
      ctx.fillText(`BARRIER RESISTANCE: 12%`, width * 0.38, height - 23);
      ctx.fillStyle = '#00E676';
      ctx.fillText(`TARGET: DERMAL PAPILLA (TRANSFOLLICULAR)`, width * 0.65, height - 23);

      requestAnimationFrame(render);
    };

    render();
  }

  /* ------------------------------------------------------------------------
     2. TRISOME 3D MINI CANVAS
     ------------------------------------------------------------------------ */
  setupTrisomeMini() {
    this.resizeCanvas(this.trisomeMiniCanvas);
    const ctx = this.trisomeMiniCanvas.getContext('2d');
    let width = this.trisomeMiniCanvas.width;
    let height = this.trisomeMiniCanvas.height;

    let t = 0;
    const render = () => {
      width = this.trisomeMiniCanvas.width;
      height = this.trisomeMiniCanvas.height;
      ctx.clearRect(0, 0, width, height);

      t += 0.025;
      ctx.fillStyle = '#060D18';
      ctx.fillRect(0, 0, width, height);

      const fx = width * 0.5;
      ctx.fillStyle = 'rgba(0, 64, 168, 0.15)';
      ctx.beginPath();
      ctx.moveTo(fx - 45, 0);
      ctx.lineTo(fx + 45, 0);
      ctx.lineTo(fx + 18, height * 0.75);
      ctx.lineTo(fx - 18, height * 0.75);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#10B981';
      ctx.beginPath();
      ctx.arc(fx, height * 0.78, 15, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DERMAL PAPILLA', fx, height * 0.78 + 3);

      for (let i = 0; i < 3; i++) {
        const progress = (t + i * 0.9) % 2.5;
        const py = progress * (height * 0.3);
        const px = fx + Math.sin(t * 3 + i) * 6;

        ctx.fillStyle = '#3B82F6';
        ctx.beginPath();
        ctx.arc(px, py + 15, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(px, py + 15, 13, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = '#94A3B8';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('TRANSFOLLICULAR SEBUM ROUTE', 10, height - 10);

      requestAnimationFrame(render);
    };

    render();
  }

  /* ------------------------------------------------------------------------
     3. HYPER-REALISTIC 3D MICROBEAD SCIENCE CANVAS (PHYSICAL SCRUB + CHEMICAL RELEASE)
     ------------------------------------------------------------------------ */
  setupMicrobeadMini() {
    this.resizeCanvas(this.microbeadMiniCanvas);
    const ctx = this.microbeadMiniCanvas.getContext('2d');
    
    // Create Microbead Exfoliation Particles
    const activeParticles = [];
    for (let i = 0; i < 35; i++) {
      activeParticles.push({
        x: Math.random() * 200,
        y: Math.random() * 100,
        r: Math.random() * 3 + 2,
        vx: Math.random() * 1.5 + 0.5,
        vy: Math.random() * 1.2 + 0.3,
        type: i % 3 === 0 ? 'selenium' : (i % 3 === 1 ? 'keto' : 'salicylic')
      });
    }

    let t = 0;
    const render = () => {
      const width = this.microbeadMiniCanvas.width;
      const height = this.microbeadMiniCanvas.height;
      ctx.clearRect(0, 0, width, height);

      t += 0.025;

      // 1. Deep Scientific Background
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#06281E');
      bgGrad.addColorStop(0.6, '#0B192C');
      bgGrad.addColorStop(1, '#020D09');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Skin / Scalp Surface Layer (Exfoliation Plane)
      const surfaceY = height * 0.65;

      // Epidermal Tissue Bed
      ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
      ctx.fillRect(0, surfaceY, width, height - surfaceY);

      // Stratum Corneum Surface Line
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, surfaceY);
      for (let x = 0; x < width; x += 15) {
        ctx.lineTo(x, surfaceY + Math.sin(t * 3 + x * 0.05) * 2.5);
      }
      ctx.stroke();

      // Dead Skin Corneocyte Scales (Lifting Away via Physical Scrub)
      for (let i = 0; i < 5; i++) {
        const flakeX = (t * 40 + i * 70) % (width + 40) - 20;
        const flakeY = surfaceY - 8 - Math.sin(t * 2 + i) * 6;
        ctx.fillStyle = 'rgba(203, 213, 225, 0.4)';
        ctx.save();
        ctx.translate(flakeX, flakeY);
        ctx.rotate(t + i);
        ctx.fillRect(-6, -2, 12, 4);
        ctx.restore();
      }

      // 3. Central 3D Micro-Encapsulated Active Scrub Bead
      const beadX = width * 0.45;
      const beadY = surfaceY - 36 + Math.sin(t * 2) * 5;
      const beadRadius = 34;

      // Zero Sulphur Odor Shield Halo Aura
      const auraGrad = ctx.createRadialGradient(beadX, beadY, 10, beadX, beadY, beadRadius + 30);
      auraGrad.addColorStop(0, 'rgba(16, 185, 129, 0.6)');
      auraGrad.addColorStop(0.6, 'rgba(0, 230, 118, 0.25)');
      auraGrad.addColorStop(1, 'rgba(6, 40, 30, 0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(beadX, beadY, beadRadius + 30, 0, Math.PI * 2);
      ctx.fill();

      // 3D Microbead Sphere Body (Specular Shader)
      const beadGrad = ctx.createRadialGradient(beadX - 10, beadY - 10, 4, beadX, beadY, beadRadius);
      beadGrad.addColorStop(0, '#6EE7B7');
      beadGrad.addColorStop(0.4, '#10B981');
      beadGrad.addColorStop(0.85, '#059669');
      beadGrad.addColorStop(1, '#06281E');

      ctx.fillStyle = beadGrad;
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#00E676';
      ctx.beginPath();
      ctx.arc(beadX, beadY, beadRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Encapsulated Active Cores Inside Bead (Selenium Disulphide, Ketoconazole, Salicylic Acid)
      const coreActives = [
        { name: 'SeS2', color: '#F59E0B', ox: -12, oy: -8 },
        { name: 'KETO', color: '#38BDF8', ox: 10, oy: -6 },
        { name: 'SAL', color: '#34D399', ox: 0, oy: 12 }
      ];

      coreActives.forEach(core => {
        const cx = beadX + core.ox + Math.sin(t * 3) * 2;
        const cy = beadY + core.oy + Math.cos(t * 3) * 2;

        ctx.fillStyle = core.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = core.color;
        ctx.beginPath();
        ctx.arc(cx, cy, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 7px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(core.name, cx, cy + 2.5);
      });

      // Translucent Polymer Outer Shell Ring
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(beadX, beadY, beadRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Specular Reflection Curve
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(beadX - 4, beadY - 4, beadRadius - 6, Math.PI * 1.15, Math.PI * 1.55);
      ctx.stroke();

      // 4. Controlled Chemical Active Release Diffusion Waves into Skin Pores
      const waveR = (t * 35) % 65;
      ctx.strokeStyle = `rgba(0, 230, 118, ${1 - waveR / 65})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(beadX, beadY, beadRadius + waveR, 0, Math.PI * 2);
      ctx.stroke();

      // Released Active Droplets Entering Epidermis
      activeParticles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x > width || p.y > height) {
          p.x = beadX + (Math.random() - 0.5) * 30;
          p.y = beadY + 10;
        }

        let pColor = '#10B981';
        if (p.type === 'selenium') pColor = '#F59E0B';
        else if (p.type === 'keto') pColor = '#38BDF8';

        ctx.fillStyle = pColor;
        ctx.shadowBlur = 8;
        ctx.shadowColor = pColor;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // 5. Dynamic Infographic Metrics Overlay
      ctx.fillStyle = 'rgba(6, 24, 18, 0.88)';
      ctx.fillRect(10, height - 32, width - 20, 24);
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
      ctx.strokeRect(10, height - 32, width - 20, 24);

      ctx.font = '800 10px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#34D399';
      ctx.fillText('MICROBEAD DUAL-ACTION: PHYSICAL SCRUB + CONTACT ACTIVE RELEASE', 18, height - 16);

      ctx.fillStyle = '#F59E0B';
      ctx.textAlign = 'right';
      ctx.fillText('ODOR SHIELD: 100%', width - 18, height - 16);

      requestAnimationFrame(render);
    };

    render();
  }

  /* ------------------------------------------------------------------------
     4. STEP-BY-STEP PATHWAY CANVAS
     ------------------------------------------------------------------------ */
  setupPathwayCanvas() {
    this.resizeCanvas(this.pathwayCanvas);
    const ctx = this.pathwayCanvas.getContext('2d');
    let width = this.pathwayCanvas.width;
    let height = this.pathwayCanvas.height;

    let currentStep = 1;

    window.updatePathwayStep = (step) => {
      currentStep = step;
      document.querySelectorAll('.pathway-tab').forEach((tab, index) => {
        tab.classList.toggle('active', index + 1 === step);
      });
    };

    let stepAnim = 0;
    const render = () => {
      width = this.pathwayCanvas.width;
      height = this.pathwayCanvas.height;
      ctx.clearRect(0, 0, width, height);

      stepAnim += 0.03;
      ctx.fillStyle = '#0B192C';
      ctx.fillRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;

      if (currentStep === 1) {
        ctx.fillStyle = '#0040A8';
        ctx.beginPath();
        ctx.arc(cx, cy, 35 + Math.sin(stepAnim) * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ACTIVE MOLECULE', cx, cy + 4);
      } else if (currentStep === 2) {
        ctx.fillStyle = 'rgba(0, 64, 168, 0.4)';
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, 55, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#10B981';
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CETYLATED ESTER VESICLE', cx, cy + 80);
      } else if (currentStep === 3) {
        ctx.fillStyle = 'rgba(16, 185, 129, 0.15)';
        ctx.fillRect(0, cy - 20, width, 40);
        ctx.strokeStyle = '#00E676';
        ctx.strokeRect(0, cy - 20, width, 40);

        ctx.fillStyle = '#0040A8';
        ctx.beginPath();
        ctx.arc(cx + Math.cos(stepAnim * 2) * 70, cy, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STRATUM CORNEUM COALESCENCE', cx, cy + 55);
      } else {
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2 + stepAnim;
          const rx = cx + Math.cos(angle) * 65;
          const ry = cy + Math.sin(angle) * 65;

          ctx.fillStyle = i % 2 === 0 ? '#0040A8' : '#10B981';
          ctx.beginPath();
          ctx.arc(rx, ry, 11, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DERMAL PAPILLA TARGET RELEASE', cx, cy + 4);
      }

      requestAnimationFrame(render);
    };

    render();
  }

  /* ------------------------------------------------------------------------
     5. COMPARISON CANVAS
     ------------------------------------------------------------------------ */
  setupComparisonCanvas(techMode = 'trisome') {
    if (!this.comparisonCanvas) return;
    this.resizeCanvas(this.comparisonCanvas);
    const ctx = this.comparisonCanvas.getContext('2d');

    let mode = techMode;
    window.setComparisonTech = (newMode) => {
      mode = newMode;
      document.querySelectorAll('.comparison-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tech === newMode);
      });
    };

    let time = 0;
    const render = () => {
      const width = this.comparisonCanvas.width;
      const height = this.comparisonCanvas.height;
      ctx.clearRect(0, 0, width, height);

      time += 0.03;
      ctx.fillStyle = '#060D18';
      ctx.fillRect(0, 0, width, height);

      if (mode === 'trisome') {
        ctx.fillStyle = '#0040A8';
        ctx.font = '700 15px sans-serif';
        ctx.fillText('TRISOME: RAPID CETYLATED ESTER EPIDERMAL PENETRATION', 20, 32);

        const vectorX = (time * 140) % (width - 40) + 20;
        ctx.fillStyle = '#3B82F6';
        ctx.beginPath();
        ctx.arc(vectorX, height * 0.5, 13, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(20, height * 0.5);
        ctx.lineTo(vectorX, height * 0.5);
        ctx.stroke();

      } else {
        ctx.fillStyle = '#10B981';
        ctx.font = '700 15px sans-serif';
        ctx.fillText('MICROBEAD: DEEP DERMAL DUAL-ACTION SCRUB EXFOLIATION', 20, 32);

        const vectorY = (time * 55) % (height - 80) + 45;
        ctx.fillStyle = '#00E676';
        ctx.beginPath();
        ctx.arc(width * 0.5, vectorY, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
        ctx.beginPath();
        ctx.arc(width * 0.5, vectorY, 32, 0, Math.PI * 2);
        ctx.stroke();
      }

      requestAnimationFrame(render);
    };

    render();
  }

  /* ------------------------------------------------------------------------
     6. IN VITRO RELEASE TESTING (IVRT) FRANZ CELL CHART CANVAS
     ------------------------------------------------------------------------ */
  setupIVRTCanvas() {
    if (!this.ivrtCanvas) return;
    this.resizeCanvas(this.ivrtCanvas);
    const ctx = this.ivrtCanvas.getContext('2d');

    const render = () => {
      const width = this.ivrtCanvas.width;
      const height = this.ivrtCanvas.height;
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = '#0B192C';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 14px sans-serif';
      ctx.fillText('IVRT 12-Hour Cumulative Release (µg/cm²)', 20, 30);

      ctx.fillStyle = '#64748B';
      const b1H = (76.4 / 130) * (height - 90);
      ctx.fillRect(80, height - 40 - b1H, 50, b1H);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 11px sans-serif';
      ctx.fillText('76.4', 92, height - 45 - b1H);
      ctx.fillText('Sample A', 82, height - 20);

      ctx.fillStyle = '#10B981';
      const b2H = (118.7 / 130) * (height - 90);
      ctx.fillRect(180, height - 40 - b2H, 50, b2H);
      ctx.fillStyle = '#00E676';
      ctx.font = '800 12px sans-serif';
      ctx.fillText('118.7*', 188, height - 45 - b2H);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('TRIOSOME™', 174, height - 20);

      ctx.fillStyle = '#3B82F6';
      const b3H = (82.0 / 130) * (height - 90);
      ctx.fillRect(280, height - 40 - b3H, 50, b3H);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 11px sans-serif';
      ctx.fillText('82.0', 292, height - 45 - b3H);
      ctx.fillText('Sample C', 282, height - 20);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '10px sans-serif';
      ctx.fillText('*p < 0.05 vs Sample A & C (Franz Cell IVRT 12h Study)', width - 260, height - 15);
    };

    render();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.scientificVis = new ScientificVisualizer();
});
