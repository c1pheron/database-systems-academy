// ============================================================================
// SKYLINK AIRWAYS MOCK TEST ACADEMY — 2D CONTROL TOWER & DATABASE STUDIO
// Interactive colleagues (Prof. Atlas, Capt. Ingrid, Eng. Viktor, Bekzod),
// animated SkyLink flight radar, Espresso Bar, Postgres Tuning Server,
// WASD & click-to-move, particles and elevator portal.
// ============================================================================

class CyberArena2D {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.width = 860;
    this.height = 380;

    this.player = {
      x: 115,
      y: 205,
      targetX: null,
      targetY: null,
      speed: 2.8,
      facing: 'right',
      walkFrame: 0,
      speech: "Assalomu alaykum! SkyLink Mock Test tayyorgarligini boshlaymiz.",
      speechTimer: 200
    };

    this.mentor = {
      x: 110,
      y: 108,
      name: "Prof. Atlas",
      speech: "Har bir savoldan oldin jadvallar PK/FK bog'lanishini ko'zdan kechiring!",
      speechTimer: 220
    };

    this.props = [
      { id: 'coffee', x: 42, y: 78, w: 50, h: 36, label: '☕ Espresso Bar' },
      { id: 'radar', x: 42, y: 308, w: 66, h: 38, label: '📡 SkyLink Flight Radar' },
      { id: 'server', x: 794, y: 76, w: 46, h: 82, label: '💽 PostgreSQL EXPLAIN Rack' }
    ];

    this.portal = {
      x: 804,
      y: 252,
      radius: 28,
      open: false,
      doorOpenRatio: 0
    };

    this.keys = {};
    this.particles = [];
    this.floatingTexts = [];
    this.currentSector = 1;
    this.time = 0;
    this.onTriggerEvent = null;

    this.hubZones = [
      { code: 'LHR', title: 'LHR • HEATHROW HUB', x: 195, y: 65, w: 180, h: 270, bg: '#1b2636', border: '#38bdf8' },
      { code: 'TAS', title: 'TAS • TASHKENT HUB', x: 395, y: 65, w: 180, h: 270, bg: '#1a2b25', border: '#34d399' },
      { code: 'MAN', title: 'MAN • ENGINEERING',   x: 595, y: 65, w: 180, h: 270, bg: '#2b2318', border: '#fbbf24' }
    ];

    this.npcs = [
      { x: 255, y: 155, name: 'Capt. Ingrid', role: 'CAPTAIN (LHR)', color: '#38bdf8', shirt: '#1e3a5f', hair: '#facc15' },
      { x: 285, y: 265, name: 'Analyst Mariam', role: 'ANALYST (LHR)', color: '#93c5fd', shirt: '#312e81', hair: '#451a03' },
      { x: 455, y: 155, name: 'Bekzod R.', role: 'MANAGER (TAS)', color: '#34d399', shirt: '#065f46', hair: '#1e293b' },
      { x: 485, y: 265, name: 'Capt. Sherzod', role: 'CAPTAIN (TAS)', color: '#6ee7b7', shirt: '#115e59', hair: '#0f172a' },
      { x: 655, y: 155, name: 'Viktor N.', role: 'ENGINEER (MAN)', color: '#fbbf24', shirt: '#78350f', hair: '#94a3b8' },
      { x: 685, y: 265, name: 'Piotr K.', role: 'MANAGER (MAN)', color: '#fdba74', shirt: '#7c2d12', hair: '#334155' }
    ];

    this.bindInput();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    requestAnimationFrame(() => this.loop());
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  bindInput() {
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      this.keys[e.key.toLowerCase()] = true;
    });
    window.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false;
    });

    if (this.canvas) {
      this.canvas.addEventListener('click', (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.width / rect.width;
        const scaleY = this.height / rect.height;
        const cx = (e.clientX - rect.left) * scaleX;
        const cy = (e.clientY - rect.top) * scaleY;

        this.player.targetX = cx;
        this.player.targetY = cy;

        // Click on NPC or mentor or props
        for (const npc of this.npcs) {
          if (Math.hypot(cx - npc.x, cy - npc.y) < 26) {
            this.player.speech = `${npc.name} (${npc.role}) bilan maslahatlashildi!`;
            this.player.speechTimer = 140;
            if (this.onTriggerEvent) this.onTriggerEvent();
            return;
          }
        }
        if (Math.hypot(cx - this.mentor.x, cy - this.mentor.y) < 28) {
          this.mentor.speech = "Mock Test da `COALESCE`, `LEFT JOIN ON`, `ROWS UNBOUNDED PRECEDING` ni unutmang!";
          this.mentor.speechTimer = 220;
        }
      });
    }
  }

  setSector(sectorId) {
    this.currentSector = sectorId;
    const tips = {
      1: "Q1 (6 ball): `DATE '2026-01-01' - delivery_date` va `EXTRACT(YEAR FROM ...)`!",
      2: "Q2 (8 ball): `AND (... OR ...)` qavslari + `UPPER(LEFT(...)) || LOWER(SUBSTRING(...))`!",
      3: "Q3 (8 ball): `100.0 * COALESCE(bonus, 0) / salary` — `100.0` yozish shart!",
      4: "Q4 (12 ball): `airport o` va `airport d` ikki marta JOIN + `- INTERVAL '35 minutes'`!",
      5: "Q5 (8 ball): `LEFT JOIN` da `a.home_base = 'LHR'` ni `ON` ichiga yozing!",
      6: "Q6 (12 ball): `COUNT(bonus)` 0 ni sanaydi, `NULL` ni tashlaydi!",
      7: "Q7 (12 ball): Tashqida `job_title <> 'CEO'`, ichkarida esa CEO ni saqlang!",
      8: "Q8 (8 ball): `INTERSECT` ('BOTH BASES') `UNION ALL` `EXCEPT` ('HEATHROW ONLY')!",
      9: "Q9 (12 ball): `ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING`!",
      10: "Q10 (14 ball): Tenglik ustuni birinchi: `(aircraft_id, scheduled_departure)`!"
    };
    this.mentor.speech = tips[sectorId] || tips[1];
    this.mentor.speechTimer = 260;
  }

  setElevatorOpen(isOpen) {
    this.portal.open = isOpen;
  }

  triggerExplosion(x, y, color = '#dfc288') {
    for (let i = 0; i < 24; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 1 + Math.random() * 3.5;
      this.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 36 + Math.random() * 20,
        color,
        size: 2 + Math.random() * 3
      });
    }
  }

  addFloatingText(text, x, y, color = '#34d399') {
    this.floatingTexts.push({ text, x, y, life: 60, color });
  }

  update() {
    this.time++;

    let dx = 0, dy = 0;
    if (this.keys['w'] || this.keys['arrowup']) dy -= 1;
    if (this.keys['s'] || this.keys['arrowdown']) dy += 1;
    if (this.keys['a'] || this.keys['arrowleft']) dx -= 1;
    if (this.keys['d'] || this.keys['arrowright']) dx += 1;

    if (dx !== 0 || dy !== 0) {
      this.player.targetX = null;
      this.player.targetY = null;
      const len = Math.hypot(dx, dy);
      this.player.x += (dx / len) * this.player.speed;
      this.player.y += (dy / len) * this.player.speed;
      if (dx > 0) this.player.facing = 'right';
      if (dx < 0) this.player.facing = 'left';
      this.player.walkFrame += 0.25;
    } else if (this.player.targetX !== null) {
      const tx = this.player.targetX - this.player.x;
      const ty = this.player.targetY - this.player.y;
      const dist = Math.hypot(tx, ty);
      if (dist < 4) {
        this.player.targetX = null;
        this.player.targetY = null;
      } else {
        this.player.x += (tx / dist) * this.player.speed;
        this.player.y += (ty / dist) * this.player.speed;
        this.player.facing = tx >= 0 ? 'right' : 'left';
        this.player.walkFrame += 0.25;
      }
    }

    this.player.x = Math.max(24, Math.min(this.width - 24, this.player.x));
    this.player.y = Math.max(48, Math.min(this.height - 24, this.player.y));

    if (this.player.speechTimer > 0) this.player.speechTimer--;
    if (this.mentor.speechTimer > 0) this.mentor.speechTimer--;

    if (this.portal.open && this.portal.doorOpenRatio < 1) this.portal.doorOpenRatio += 0.05;
    if (!this.portal.open && this.portal.doorOpenRatio > 0) this.portal.doorOpenRatio -= 0.05;

    this.particles = this.particles.filter(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      return p.life > 0;
    });
    this.floatingTexts = this.floatingTexts.filter(ft => {
      ft.y -= 0.7;
      ft.life--;
      return ft.life > 0;
    });
  }

  drawPerson(x, y, shirt, hair, name, labelColor) {
    const ctx = this.ctx;
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(x, y + 15, 11, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = shirt;
    ctx.fillRect(x - 8, y - 4, 16, 16);

    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(x, y - 10, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = hair;
    ctx.fillRect(x - 7, y - 17, 14, 5);

    ctx.fillStyle = labelColor || '#e2e8f0';
    ctx.font = 'bold 10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(name, x, y + 27);
  }

  drawSpeech(x, y, text, borderColor = '#dfc288') {
    if (!text) return;
    const ctx = this.ctx;
    ctx.font = '11px Inter, sans-serif';
    const maxW = 240;
    const w = Math.min(maxW, Math.max(90, ctx.measureText(text).width + 18));
    const bx = Math.max(8, Math.min(this.width - w - 8, x - w / 2));
    const by = Math.max(6, y - 48);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(bx, by, w, 24, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    const clipped = ctx.measureText(text).width > w - 12 ? text.slice(0, 34) + '...' : text;
    ctx.fillText(clipped, bx + w / 2, by + 15);
  }

  render() {
    if (!this.ctx) return;
    const ctx = this.ctx;

    // Background Aviation Operations Floor
    ctx.fillStyle = '#121822';
    ctx.fillRect(0, 0, this.width, this.height);

    // Subtle blueprint grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx < this.width; gx += 32) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, this.height); ctx.stroke();
    }
    for (let gy = 0; gy < this.height; gy += 32) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(this.width, gy); ctx.stroke();
    }

    // Top Header Banner
    ctx.fillStyle = '#192231';
    ctx.fillRect(0, 0, this.width, 40);
    ctx.strokeStyle = 'rgba(200, 169, 110, 0.35)';
    ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(this.width, 40); ctx.stroke();

    ctx.fillStyle = '#dfc288';
    ctx.font = 'bold 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`✈️ SKYLINK AIRWAYS • MOCK TEST LAB (SEKTOR ${this.currentSector}/10)`, 16, 25);

    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'right';
    ctx.fillText(`ACTIVE: G-SKEB / LHR / TAS / MAN`, this.width - 16, 25);

    // 3 Hub Zones
    for (const z of this.hubZones) {
      ctx.fillStyle = z.bg;
      ctx.strokeStyle = z.border;
      ctx.lineWidth = 1.5;
      ctx.fillRect(z.x, z.y, z.w, z.h);
      ctx.strokeRect(z.x, z.y, z.w, z.h);

      ctx.fillStyle = z.border;
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(z.title, z.x + z.w / 2, z.y + 18);

      // Desk inside hub
      ctx.fillStyle = '#332920';
      ctx.fillRect(z.x + 25, z.y + 70, z.w - 50, 28);
      ctx.fillRect(z.x + 25, z.y + 180, z.w - 50, 28);
    }

    // Animated Radar Circle on left prop
    ctx.fillStyle = '#1b2838';
    ctx.fillRect(36, 304, 128, 44);
    ctx.strokeStyle = '#38bdf8';
    ctx.strokeRect(36, 304, 128, 44);
    const sweep = (this.time * 0.05) % (Math.PI * 2);
    ctx.beginPath();
    ctx.arc(58, 326, 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(58, 326);
    ctx.lineTo(58 + Math.cos(sweep) * 14, 326 + Math.sin(sweep) * 14);
    ctx.stroke();
    ctx.fillStyle = '#bae6fd';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('SkyLink Radar', 80, 329);

    // Espresso Bar
    ctx.fillStyle = '#382a1e';
    ctx.fillRect(36, 72, 110, 34);
    ctx.strokeStyle = '#c8a96e';
    ctx.strokeRect(36, 72, 110, 34);
    ctx.fillStyle = '#dfc288';
    ctx.textAlign = 'center';
    ctx.fillText('☕ Espresso Bar', 91, 93);

    // Postgres Server Rack
    ctx.fillStyle = '#16202e';
    ctx.fillRect(790, 72, 54, 92);
    ctx.strokeStyle = '#34d399';
    ctx.strokeRect(790, 72, 54, 92);
    for (let b = 0; b < 4; b++) {
      ctx.fillStyle = (this.time + b * 12) % 40 < 20 ? '#34d399' : '#1e3a2f';
      ctx.fillRect(798, 84 + b * 18, 38, 8);
    }

    // Elevator Portal
    ctx.beginPath();
    ctx.arc(this.portal.x, this.portal.y, this.portal.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.portal.open ? 'rgba(52, 211, 153, 0.25)' : 'rgba(200, 169, 110, 0.12)';
    ctx.fill();
    ctx.strokeStyle = this.portal.open ? '#34d399' : '#c8a96e';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = this.portal.open ? '#a7f3d0' : '#dfc288';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(this.portal.open ? 'OPEN ✓' : 'SECTOR', this.portal.x, this.portal.y + 4);

    // NPCs & Mentor & Player
    for (const npc of this.npcs) {
      this.drawPerson(npc.x, npc.y, npc.shirt, npc.hair, npc.name, npc.color);
    }
    this.drawPerson(this.mentor.x, this.mentor.y + 46, '#7c3aed', '#e2e8f0', 'Prof. Atlas', '#dfc288');
    if (this.mentor.speechTimer > 0) {
      this.drawSpeech(this.mentor.x + 30, this.mentor.y + 42, this.mentor.speech, '#c084fc');
    }

    const bob = Math.sin(this.player.walkFrame) * 2;
    this.drawPerson(this.player.x, this.player.y + bob, '#0284c7', '#0f172a', 'Siz (DBA)', '#ffffff');
    if (this.player.speechTimer > 0) {
      this.drawSpeech(this.player.x, this.player.y, this.player.speech, '#38bdf8');
    }

    // Particles & Floating texts
    for (const p of this.particles) {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.life / 50);
      ctx.fillRect(p.x, p.y, p.size, p.size);
    }
    ctx.globalAlpha = 1;

    for (const ft of this.floatingTexts) {
      ctx.fillStyle = ft.color;
      ctx.font = 'bold 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(ft.text, ft.x, ft.y);
    }
  }

  loop() {
    this.update();
    this.render();
    requestAnimationFrame(() => this.loop());
  }
}

window.CyberArena2D = CyberArena2D;
