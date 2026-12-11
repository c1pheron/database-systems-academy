// ============================================================================
// WIUT OPERATING SYSTEMS (5COSC041C) — WEEK 1 NAZARIY MODE & 16 ANIMATED LABS
// 2-Mode Controller (Nazariy Mode <-> Amaliy Mode) + Visual OS Simulations
// ============================================================================

(function () {
  const MODE_STORAGE_KEY = "WIUT_OS_W1_ACTIVE_MODE";
  const READ_STORAGE_KEY = "WIUT_OS_W1_THEORY_READ";

  class W1TheoryController {
    constructor() {
      this.data = window.W1_THEORY_DATA || { modules: [], quickQuiz: [] };
      this.activeMode = this.resolveInitialMode();
      this.activeModuleIdx = 0;
      this.readModules = this.loadReadSet();

      // Interactive Widget States (16 Visual Simulators)
      this.layerState = { activeLayer: "kernel", reqStep: -1, timer: null };
      this.historyEra = "multi";
      this.dualModeState = { scenario: "syscall", step: 0, timer: null };
      this.driverState = { mode: "kernel", status: "ok", log: "Audio drayver normal ishlamoqda. 'Drayverda Xato Chiqarish' tugmasini bosing!" };
      this.ioState = { mode: "async", step: 0, timer: null };
      this.dmaState = { activeLevel: 2, transferType: "dma", progress: 0, timer: null, migrateStep: 0 };
      this.clusterState = { mode: "smp", node1Down: false };
      this.threadState = { execMode: "concurrent", tick: 0, timer: null, crashSim: "none" };
      this.bootState = { step: 0, timer: null };
      this.fhsState = { selected: "/etc", cwd: "/home/student", prevCwd: "/var/log" };
      this.permState = {
        dir: { r: true, w: false, x: true },
        file: { r: true, w: false, x: true },
        lastCmd: "Simulyator tayyor (hozirgi ruxsat: W12 Mock Q9 ideal holati = r-x / r-x).",
        lastAllowed: true
      };
      this.inodeState = { hasOrig: true, hasHard: false, hasSoft: false, lastResult: "Boshlang'ich holat: orig.txt fayli Inode #4821 ga bog'langan." };
      this.lsSelectedPart = 0;
      this.logState = {
        mode: "tail_f",
        lines: [
          "12:01:02 sshd[410]: Accepted publickey for student",
          "12:01:05 systemd[1]: Started Debian Apache Server",
          "12:01:09 kernel: eth0 link up (1000Mbps Full)",
          "12:01:14 cron[512]: (root) CMD (/usr/bin/backup.sh)",
          "12:01:19 sudo: student : TTY=pts/0 ; USER=root",
          "12:01:24 auth[609]: Failed password for invalid user admin",
          "12:01:28 nginx[702]: GET /api/status 200 OK"
        ],
        filterN: 3
      };
      this.findState = { preset: "mtime_minus", deletedIds: [] };
      this.bgState = { running: false, background: false, pid: 1482, terminalLocked: false, note: "Buyruqni Foreground (oddiy) yoki Background (&) da ishga tushirib ko'ring." };
      this.quizAnswers = {};

      this.cacheDom();
      if (this.theoryEl && this.mainGridEl) {
        this.bindModeButtons();
        this.bindWorkspaceEvents();
        this.renderTheoryWorkspace();
        this.applyMode(this.activeMode, false);
      }
    }

    resolveInitialMode() {
      try {
        const param = new URLSearchParams(window.location.search).get("mode");
        if (param === "amaliy" || param === "nazariy") return param;
        const saved = localStorage.getItem(MODE_STORAGE_KEY);
        if (saved === "amaliy" || saved === "nazariy") return saved;
      } catch (e) {}
      return "nazariy";
    }

    loadReadSet() {
      try {
        const raw = localStorage.getItem(READ_STORAGE_KEY);
        return raw ? new Set(JSON.parse(raw)) : new Set(["m1_os_layers_history"]);
      } catch (e) {
        return new Set(["m1_os_layers_history"]);
      }
    }

    saveReadSet() {
      try {
        localStorage.setItem(READ_STORAGE_KEY, JSON.stringify([...this.readModules]));
      } catch (e) {}
    }

    cacheDom() {
      this.theoryEl = document.getElementById("theoryWorkspace");
      this.mainGridEl = document.querySelector("main.main-grid");
      this.btnNazariy = document.getElementById("btnModeNazariy");
      this.btnAmaliy = document.getElementById("btnModeAmaliy");
    }

    bindModeButtons() {
      if (this.btnNazariy) this.btnNazariy.addEventListener("click", () => this.applyMode("nazariy", true));
      if (this.btnAmaliy) this.btnAmaliy.addEventListener("click", () => this.applyMode("amaliy", true));
    }

    applyMode(mode, persist = true) {
      this.activeMode = mode === "amaliy" ? "amaliy" : "nazariy";
      if (persist) {
        try { localStorage.setItem(MODE_STORAGE_KEY, this.activeMode); } catch (e) {}
      }

      if (this.activeMode === "nazariy") {
        this.theoryEl.style.display = "block";
        this.mainGridEl.style.display = "none";
        this.btnNazariy && this.btnNazariy.classList.add("active");
        this.btnAmaliy && this.btnAmaliy.classList.remove("active");
        this.btnNazariy && this.btnNazariy.setAttribute("aria-selected", "true");
        this.btnAmaliy && this.btnAmaliy.setAttribute("aria-selected", "false");
        this.renderTheoryWorkspace();
      } else {
        this.clearAllAnimations();
        this.theoryEl.style.display = "none";
        this.mainGridEl.style.display = "";
        this.btnAmaliy && this.btnAmaliy.classList.add("active");
        this.btnNazariy && this.btnNazariy.classList.remove("active");
        this.btnAmaliy && this.btnAmaliy.setAttribute("aria-selected", "true");
        this.btnNazariy && this.btnNazariy.setAttribute("aria-selected", "false");
        const cliInput = document.getElementById("cliInput");
        if (cliInput) setTimeout(() => cliInput.focus(), 60);
      }
    }

    clearAllAnimations() {
      [this.layerState, this.dualModeState, this.ioState, this.dmaState, this.threadState, this.bootState].forEach(st => {
        if (st && st.timer) {
          clearInterval(st.timer);
          st.timer = null;
        }
      });
    }

    // ------------------------------------------------------------------------
    // MAIN WORKSPACE RENDER
    // ------------------------------------------------------------------------
    renderTheoryWorkspace() {
      const modules = this.data.modules || [];
      const mod = modules[this.activeModuleIdx] || modules[0];
      if (!mod) return;

      this.readModules.add(mod.id);
      this.saveReadSet();
      const progressPct = Math.round((this.readModules.size / modules.length) * 100);

      const sidebarHtml = modules.map((m, idx) => {
        const isActive = idx === this.activeModuleIdx;
        const isRead = this.readModules.has(m.id);
        return `
          <button class="tw-nav-item ${isActive ? "active" : ""} ${isRead ? "done" : ""}" data-action="select-module" data-idx="${idx}">
            <span class="tw-nav-num">${m.num}</span>
            <span class="tw-nav-text">
              <span class="tw-nav-title">${m.title}</span>
              <span class="tw-nav-meta">${m.duration} · ${m.widgets ? m.widgets.length : 1} Animatsiya · ${isRead ? "✓" : "Yangi"}</span>
            </span>
          </button>
        `;
      }).join("");

      const sectionsHtml = mod.sections.map(sec => `
        <div class="tw-section-card">
          <h3 class="tw-section-title">${sec.heading}</h3>
          <ul class="tw-bullet-list">
            ${sec.bullets.map(b => `<li>${b}</li>`).join("")}
          </ul>
        </div>
      `).join("");

      const widgetKeys = mod.widgets || (mod.widget ? [mod.widget] : []);
      const widgetsHtml = widgetKeys.map(wk => `
        <div class="tw-widget-container" id="twWidget_${wk}">
          ${this.renderWidget(wk)}
        </div>
      `).join("");

      const prevBtn = this.activeModuleIdx > 0
        ? `<button class="btn tw-btn-nav" data-action="prev-module">← Oldingi Mavzu</button>`
        : `<span></span>`;
      const nextBtn = this.activeModuleIdx < modules.length - 1
        ? `<button class="btn btn-primary tw-btn-nav" data-action="next-module">Keyingi Mavzu →</button>`
        : `<button class="btn tw-btn-practice" data-action="go-practice">💻 Amaliy Mode ga O'tish (150 Mashq) →</button>`;

      this.theoryEl.innerHTML = `
        <div class="tw-shell">
          <aside class="tw-sidebar">
            <div class="tw-sidebar-head">
              <div class="tw-sidebar-kicker">PENGUIN KERNEL ACADEMY</div>
              <h2 class="tw-sidebar-title">Week 1 Chuqur Nazariya</h2>
              <div class="tw-progress-row">
                <span>O'zlashtirish: <strong>${this.readModules.size} / ${modules.length}</strong> (${progressPct}%)</span>
              </div>
              <div class="tw-progress-bar">
                <div class="tw-progress-fill" style="width:${progressPct}%"></div>
              </div>
            </div>

            <div class="tw-nav-list">${sidebarHtml}</div>

            <div class="tw-sidebar-cta">
              <div class="tw-cta-hint">16 ta animatsiya + W10/W12 Mock Exam poydevori!</div>
              <button class="btn tw-btn-practice-full" data-action="go-practice">
                💻 Terminalda Sinash (Amaliy Mode)
              </button>
            </div>
          </aside>

          <div class="tw-content">
            <div class="tw-hero">
              <div class="tw-hero-top">
                <span class="tw-tag">${mod.tag}</span>
                <span class="tw-duration">⏱ ${mod.duration}</span>
              </div>
              <h1 class="tw-title">${mod.num}. ${mod.title}</h1>
              <p class="tw-subtitle">${this.data.subtitle}</p>
            </div>

            <div class="tw-analogy-box">
              <div class="tw-analogy-icon">🐧</div>
              <div>
                <div class="tw-analogy-title">${mod.analogy.title}</div>
                <div class="tw-analogy-text">${mod.analogy.text}</div>
              </div>
            </div>

            ${widgetsHtml}

            <div class="tw-sections-grid">${sectionsHtml}</div>

            <div class="tw-exam-tip">
              <span class="tw-exam-badge">🎯 MOCK EXAM &amp; VIVA KALITI</span>
              <span>${mod.examTip}</span>
            </div>

            ${this.activeModuleIdx === modules.length - 1 ? this.renderQuickQuiz() : ""}

            <div class="tw-footer-nav">
              ${prevBtn}
              <button class="btn tw-btn-try-terminal" data-action="go-practice">💻 Amaliy Terminalga O'tish</button>
              ${nextBtn}
            </div>
          </div>
        </div>
      `;
    }

    renderWidget(wk) {
      const map = {
        os_layers: () => this.renderOsLayersWidget(),
        os_history: () => this.renderOsHistoryWidget(),
        dual_mode: () => this.renderDualModeWidget(),
        driver_isolation: () => this.renderDriverIsolationWidget(),
        interrupt_io: () => this.renderInterruptIoWidget(),
        dma_race: () => this.renderDmaRaceWidget(),
        storage_pyramid: () => this.renderStoragePyramidWidget(),
        smp_cluster: () => this.renderSmpClusterWidget(),
        thread_memory: () => this.renderThreadMemoryWidget(),
        boot_vm: () => this.renderBootVmWidget(),
        fhs_explorer: () => this.renderFhsWidget(),
        permissions_lab: () => this.renderPermissionsLabWidget(),
        inode_links: () => this.renderInodeWidget(),
        log_stream: () => this.renderLogWidget(),
        find_timeline: () => this.renderFindWidget(),
        bg_jobs: () => this.renderBgJobsWidget()
      };
      return map[wk] ? map[wk]() : "";
    }

    refreshWidget(wk) {
      const mount = document.getElementById(`twWidget_${wk}`);
      if (mount) mount.innerHTML = this.renderWidget(wk);
    }

    // ------------------------------------------------------------------------
    // 1A: 4-LAYER COMPUTER ARCHITECTURE STACK
    // ------------------------------------------------------------------------
    renderOsLayersWidget() {
      const layers = [
        { id: "apps", idx: 0, title: "4. Application Programs", ex: "Chrome, VS Code, Python, Compiler", desc: "Foydalanuvchi muammosini yechuvchi dasturlar. Apparatga to'g'ridan-to'g'ri murojaat qila olmaydi — pastki qatlamdan xizmat so'raydi." },
        { id: "sys", idx: 1, title: "3. System Programs & Middleware", ex: "bash, ls, systemctl, Android Runtime, DB Frameworks", desc: "OS bilan birga keladigan utilitalar va dasturchilarga tayyor freymvorklar beruvchi Middleware (yadro tarkibiga kirmaydi)." },
        { id: "kernel", idx: 2, title: "2. Operating System KERNEL (Yadro)", ex: "Linux Kernel — 24/7 RAM da yashovchi yagona dastur", desc: "CPU, RAM, Disk va I/O ni boshqaruvchi asosiy resurs menejeri va nazoratchi!" },
        { id: "hw", idx: 3, title: "1. Hardware (Apparat)", ex: "CPU Cores, RAM (DRAM), SSD/HDD, Network Card", desc: "Jismoniy chip va qurilmalar — buyruqlarni bajaradi va elektr signallari bilan ishlaydi." }
      ];
      const active = layers.find(l => l.id === this.layerState.activeLayer) || layers[2];
      const rs = this.layerState.reqStep;

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 1A · TIZIM QATLAMLARI</div>
              <h4 class="tw-anim-title">Kompyuterning 4 Qatlamli Arxitekturasi (Qatlamni bosing)</h4>
            </div>
            <button class="tw-pill-btn play" data-action="layer-trace">▶ "Fayl Saqlash" So'rovini Yuborish</button>
          </div>

          <div class="tw-stack-box">
            ${layers.map(l => {
              const flowHit = rs === l.idx || (rs >= 4 && rs === 7 - l.idx);
              return `
                <button class="tw-stack-tier ${l.id === this.layerState.activeLayer ? "active" : ""} ${flowHit ? "flowing" : ""}" data-action="layer-select" data-val="${l.id}">
                  <div class="tw-stack-head">
                    <strong>${l.title}</strong>
                    <span class="tw-stack-ex">${l.ex}</span>
                  </div>
                  ${flowHit ? `<span class="tw-flow-badge">${rs < 4 ? "⬇ So'rov tushmoqda" : "⬆ Javob qaytmoqda"}</span>` : ""}
                </button>
              `;
            }).join("")}
          </div>
          <div class="tw-anim-caption"><strong>${active.title}:</strong> ${active.desc}</div>
        </div>
      `;
    }

    // 1B: OS EVOLUTION TIMELINE
    renderOsHistoryWidget() {
      const eras = {
        noos: { title: "1940s: OS Yo'q (ENIAC)", cpu: "15% band", blocks: ["J1 (Setup)", "IDLE (Karta almashtirish)", "IDLE", "J2 (Ish)", "IDLE"], note: "Odam perfokarta qo'yib bo'lguncha qimmatbaho CPU bo'sh qotib o'tirardi." },
        batch: { title: "1950s: Batch OS (IBM 7094)", cpu: "45% band", blocks: ["Job 1 CPU", "IDLE (Tape I/O)", "Job 2 CPU", "IDLE (Tape I/O)", "Job 3 CPU"], note: "OS keyingi ishga avtomatik o'tadi, lekin bitta ish I/O kutsa CPU hali ham kutadi." },
        multi: { title: "1960s: Multiprogramming", cpu: "85% band", blocks: ["Job 1", "Job 2 (J1 I/O da!)", "Job 3 (J2 I/O da!)", "Job 1", "Job 2"], note: "RAM da bir nechta ish turadi: biri I/O ga ketishi bilan CPU zudlik bilan boshqasiga o'tadi!" },
        time: { title: "1969+: Time-Sharing (UNIX / Linux)", cpu: "95% interaktiv", blocks: ["User1 (2ms)", "User2 (2ms)", "User3 (2ms)", "User1 (2ms)", "User2 (2ms)"], note: "Har bir foydalanuvchi 1 sekunddan kam vaqtda CPU bo'lagini oladi — hammaga shaxsiy kompyuterdek tuyuladi!" }
      };
      const cur = eras[this.historyEra];

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 1B · EVOLYUTSIYA</div>
              <h4 class="tw-anim-title">OS Tarixida CPU Samaradorligi Qanday O'zgardi?</h4>
            </div>
            <div class="tw-cwd-badge">CPU Unumdorligi: <strong>${cur.cpu}</strong></div>
          </div>

          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.historyEra === "noos" ? "active" : ""}" data-action="hist-era" data-val="noos">1. No OS (1940s)</button>
            <button class="tw-pill-btn ${this.historyEra === "batch" ? "active" : ""}" data-action="hist-era" data-val="batch">2. Batch (1950s)</button>
            <button class="tw-pill-btn ${this.historyEra === "multi" ? "active" : ""}" data-action="hist-era" data-val="multi">3. Multiprogramming</button>
            <button class="tw-pill-btn ${this.historyEra === "time" ? "active" : ""}" data-action="hist-era" data-val="time">4. Time-Sharing (UNIX)</button>
          </div>

          <div class="tw-cpu-bar">
            ${cur.blocks.map(b => `<div class="tw-cpu-slot ${b.includes("IDLE") ? "idle" : "busy"}">${b}</div>`).join("")}
          </div>
          <div class="tw-anim-caption"><strong>${cur.title}:</strong> ${cur.note}</div>
        </div>
      `;
    }

    // 2A: DUAL MODE & SYSCALL
    renderDualModeWidget() {
      const sc = this.dualModeState.scenario;
      const st = this.dualModeState.step;
      const scenarios = {
        syscall: [
          { ring: "USER (Mode Bit = 1)", activeNode: "app", pkt: "18%", log: "1-qadam: User Mode dagi dastur himoyalangan faylni o'qish uchun `read()` System Call ni yuboradi." },
          { ring: "TRAP -> KERNEL (Mode Bit = 0)", activeNode: "trap", pkt: "50%", log: "2-qadam: Software Trap CPU Mode Bit ni `1 -> 0` (Kernel Mode) ga o'tkazadi va jarayon ruxsati tekshiriladi." },
          { ring: "KERNEL + DISK DRIVER (Mode Bit = 0)", activeNode: "kernel", pkt: "82%", log: "3-qadam: Kernel Mode imtiyozli buyruq bilan diskdan o'qib RAM buferiga yozadi." },
          { ring: "RETURN -> USER (Mode Bit = 1)", activeNode: "app", pkt: "18%", log: "4-qadam: Natija dasturga qaytariladi va Mode Bit yana `1` (User Mode) ga tushiriladi." }
        ],
        illegal: [
          { ring: "USER (Mode Bit = 1)", activeNode: "app", pkt: "18%", log: "1-qadam: Buzuq dastur User Mode da turib privileged I/O buyrug'ini (`IN/OUT/HLT`) bajarmoqchi!" },
          { ring: "HARDWARE EXCEPTION TRAP!", activeNode: "trap", pkt: "50%", log: "2-qadam: CPU apparati `Mode Bit == 1` ekanini ko'rib buyruqni bloklaydi va Exception Trap chiqaradi." },
          { ring: "KERNEL KILLS PROCESS (Mode Bit = 0)", activeNode: "kernel", pkt: "82%", log: "3-qadam: Kernel boshqa dasturlarga zarar yetmasligi uchun bu jarayonni o'ldiradi (`SIGSEGV`)." }
        ],
        timer: [
          { ring: "INFINITE LOOP (Mode Bit = 1)", activeNode: "app", pkt: "18%", log: "1-qadam: Dastur `while(true)` siklga tushdi. Hardware Timer hisoblagichi kamaymoqda: 2ms -> 1ms..." },
          { ring: "TIMER == 0 INTERRUPT! (Mode Bit = 0)", activeNode: "trap", pkt: "50%", log: "2-qadam: Hisoblagich `0` bo'ldi! Hardware Interrupt Mode Bit ni `0` (Kernel) ga qaytaradi." },
          { ring: "SCHEDULER SWITCH (Mode Bit = 0)", activeNode: "kernel", pkt: "82%", log: "3-qadam: OS siklga tushgan dasturni to'xtatib, CPU ni navbatdagi jarayonga beradi." }
        ]
      };
      const frames = scenarios[sc];
      const cur = frames[Math.min(st, frames.length - 1)];
      const isKernel = cur.ring.includes("= 0");

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 2A · HARDWARE GUARD</div>
              <h4 class="tw-anim-title">CPU Dual-Mode (<code>Mode Bit 1 ↔ 0</code>) &amp; System Call Simulyatori</h4>
            </div>
            <div class="tw-mode-bit-pill ${isKernel ? "kernel" : "user"}">CPU MODE BIT: <strong>${isKernel ? "0 (KERNEL)" : "1 (USER)"}</strong></div>
          </div>

          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${sc === "syscall" ? "active" : ""}" data-action="dual-scenario" data-val="syscall">📄 System Call</button>
            <button class="tw-pill-btn ${sc === "illegal" ? "active" : ""}" data-action="dual-scenario" data-val="illegal">🛡️ Taqiqlangan Buyruq</button>
            <button class="tw-pill-btn ${sc === "timer" ? "active" : ""}" data-action="dual-scenario" data-val="timer">⏱️ Hardware Timer</button>
            <button class="tw-pill-btn play" data-action="dual-play">▶ Jonli Oynatish</button>
            <button class="tw-pill-btn" data-action="dual-step">Qadam (${st + 1}/${frames.length}) ⏭</button>
          </div>

          <div class="tw-dual-stage">
            <div class="tw-ring-box ${cur.activeNode === "app" ? "glow-cyan" : ""}">
              <div class="tw-ring-badge">USER SPACE · Mode Bit = 1</div>
              <div class="tw-ring-name">📱 User Application</div>
              <div class="tw-ring-sub">Privileged buyruqlar taqiqlangan</div>
            </div>
            <div class="tw-bus-track">
              <div class="tw-bus-line"></div>
              <div class="tw-bus-packet ${isKernel ? "kernel-pkt" : ""}" style="left:${cur.pkt}">⚡</div>
              <div class="tw-ring-box mid ${cur.activeNode === "trap" ? "glow-amber" : ""}">
                <div class="tw-ring-name">🚪 Trap / Interrupt Gate</div>
                <div class="tw-ring-sub">${cur.ring}</div>
              </div>
            </div>
            <div class="tw-ring-box kernel-box ${cur.activeNode === "kernel" ? "glow-emerald" : ""}">
              <div class="tw-ring-badge kernel">KERNEL SPACE · Mode Bit = 0</div>
              <div class="tw-ring-name">🐧 Linux Kernel</div>
              <div class="tw-ring-sub">To'liq apparat huquqi</div>
            </div>
          </div>
          <div class="tw-anim-caption">${cur.log}</div>
        </div>
      `;
    }

    // 2B: W12 QUESTION 8 — KERNEL-MODE vs USER-SPACE DRIVER ISOLATION
    renderDriverIsolationWidget() {
      const { mode, status, log } = this.driverState;
      const isUser = mode === "userspace";
      const crashed = status === "crashed";
      const recovered = status === "recovered";

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 2B · W12 MOCK EXAM Q8 (6 BALL!)</div>
              <h4 class="tw-anim-title">Kernel-Mode Driver vs User-Space Isolated Driver (Crash Test)</h4>
            </div>
          </div>

          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${!isUser ? "active" : ""}" data-action="drv-mode" data-val="kernel">1. Kernel-Mode Audio Driver</button>
            <button class="tw-pill-btn ${isUser ? "active" : ""}" data-action="drv-mode" data-val="userspace">2. User-Space Audio Driver (Izolyatsiya)</button>
            <button class="tw-pill-btn danger" data-action="drv-crash">💥 Drayverda Xato (Crash) Chiqarish</button>
            ${isUser && crashed ? `<button class="tw-pill-btn play" data-action="drv-restart">🔄 Supervisor Qayta Ishga Tushirsin</button>` : ""}
            <button class="tw-pill-btn" data-action="drv-reset">↺ Reset</button>
          </div>

          <div class="tw-dual-stage">
            <div class="tw-ring-box ${!isUser ? "missing" : (crashed ? "broken-box" : "glow-cyan")}">
              <div class="tw-ring-badge">USER SPACE · Virtual Address Isolation</div>
              <div class="tw-ring-name">${isUser ? (crashed ? "🔊 Audio Driver CRASHED ❌" : (recovered ? "🔊 Audio Driver RESTARTED ✅" : "🔊 Audio Service (Alohida Process)")) : "💻 Oddiy Dasturlar (Tinch)"}</div>
              <div class="tw-ring-sub">${isUser ? "IPC / Syscall orqali Kernel bilan gaplashadi (Context Switch narxi bor)" : "Drayver bu yerda emas — u Kernel ichida!"}</div>
            </div>

            <div class="tw-ring-box mid">
              <div class="tw-ring-name">🛡️ Protection Boundary</div>
              <div class="tw-ring-sub">${isUser ? "Xato chegaradan o'ta olmaydi! Lekin IPC + Context Switch sekinroq." : "Hech qanday chegara yo'q — tez, ammo 1 ta xato butun OS ni qulatadi!"}</div>
            </div>

            <div class="tw-ring-box ${!isUser && crashed ? "broken-box" : "glow-emerald"}">
              <div class="tw-ring-badge kernel">KERNEL SPACE · Mode Bit = 0</div>
              <div class="tw-ring-name">${!isUser && crashed ? "💀 KERNEL PANIC / BSOD! (Butun OS o'ldi)" : "🐧 OS Kernel TIRIK ✅"}</div>
              <div class="tw-ring-sub">${!isUser ? "Audio driver kernel xotirasini buzdi -> Reboot shart!" : "Kernel omon qoldi! Supervisor audio jarayonni qayta yoqa oladi."}</div>
            </div>
          </div>

          <div class="tw-anim-caption">${log}</div>
        </div>
      `;
    }

    // 3A: INTERRUPT-DRIVEN I/O & PC/REGISTERS SAVE
    renderInterruptIoWidget() {
      const m = this.ioState.mode;
      const st = this.ioState.step;
      const syncSteps = [
        "1. Dastur `read()` I/O so'rovini boshladi -> Disk kontroller ishga tushdi.",
        "2. CPU `Wait loop` ichida qimirlamay kutyapti (Idle)! Boshqa dastur ishlay olmaydi.",
        "3. Disk tugadi -> Interrupt! CPU faqat endi foydalanuvchi dasturiga qaytadi."
      ];
      const asyncSteps = [
        "1. Dastur I/O ni boshladi -> OS `Device-Status Table` da Disk = BUSY deb yozdi va CPU darhol boshqa dasturga o'tdi!",
        "2. CPU hisoblashda davom etayotganda Disk tugatdi va Hardware Interrupt yubordi -> CPU darhol joriy `PC (Program Counter) & Registrlar` ni saqladi!",
        "3. OS `ISR` (Interrupt Service Routine) ni bajarib, jadvalni IDLE qildi va saqlangan `PC & Registrlar` ni tiklab dasturni davom ettirdi!"
      ];
      const list = m === "sync" ? syncSteps : asyncSteps;

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 3A · L01 SMARTART &amp; W12 Q1c</div>
              <h4 class="tw-anim-title">Synchronous vs Asynchronous I/O, Device-Status Table &amp; PC Saqlash</h4>
            </div>
          </div>

          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "sync" ? "active" : ""}" data-action="io-mode" data-val="sync">⏳ Synchronous (Kutish)</button>
            <button class="tw-pill-btn ${m === "async" ? "active" : ""}" data-action="io-mode" data-val="async">⚡ Asynchronous + Interrupt &amp; PC Save</button>
            <button class="tw-pill-btn play" data-action="io-step">Keyingi Qadam (${st + 1}/3) ⏭</button>
          </div>

          <div class="tw-io-grid">
            <div class="tw-io-panel">
              <div class="tw-col-title">🖥 CPU &amp; Saqlangan Kontekst</div>
              <div class="tw-io-badge">${m === "sync" && st === 1 ? "😴 CPU KUTMOQDA (Wait Loop)" : "⚡ CPU FAOL HISOBLAMOQDA"}</div>
              <div class="tw-pc-box">
                <strong>Program Counter (PC):</strong> <code>${st === 1 && m === "async" ? "0x40A8 [SAQLANDI!]" : "0x40A8 [Ishlamoqda]"}</code><br>
                <strong>CPU Registers:</strong> <code>${st >= 1 && m === "async" ? "R1..R16 Stackga saqlandi" : "Faol registrlar"}</code>
              </div>
            </div>

            <div class="tw-io-panel">
              <div class="tw-col-title">📋 OS Device-Status Table</div>
              <table class="tw-mini-table">
                <tr><th>Qurilma</th><th>Manzil</th><th>Holat</th></tr>
                <tr><td>Disk SDA</td><td>0x1F0</td><td><span class="tw-status ${st === 2 ? "ok" : "busy"}">${st === 2 ? "READY (Interrupt ✓)" : "BUSY (Reading)"}</span></td></tr>
                <tr><td>Keyboard</td><td>0x060</td><td><span class="tw-status ok">IDLE</span></td></tr>
              </table>
            </div>
          </div>
          <div class="tw-anim-caption">${list[st]}</div>
        </div>
      `;
    }

    // 3B: DMA RACE
    renderDmaRaceWidget() {
      const isDma = this.dmaState.transferType === "dma";
      const prog = this.dmaState.progress;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 3B · W10 MOCK #12</div>
              <h4 class="tw-anim-title">DMA Controller vs CPU Byte-by-Byte Polling (4 KB Blok Uzatish)</h4>
            </div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${isDma ? "active" : ""}" data-action="dma-mode" data-val="dma">⚡ DMA (1 ta Interrupt)</button>
            <button class="tw-pill-btn ${!isDma ? "active" : ""}" data-action="dma-mode" data-val="pio">🐢 CPU Polling (4,096 Interrupt)</button>
            <button class="tw-pill-btn play" data-action="dma-run">▶ Ko'chirishni Boshlash</button>
          </div>
          <div class="tw-dma-box">
            <div class="tw-dma-row">
              <div class="tw-dma-node">💾 SSD Buffer</div>
              <div class="tw-dma-pipe"><div class="tw-dma-fill ${isDma ? "dma" : "pio"}" style="width:${prog}%"></div></div>
              <div class="tw-dma-node">🧠 Main Memory (RAM)</div>
            </div>
            <div class="tw-dma-metrics">
              <span>Ko'chirildi: <strong>${prog}%</strong></span>
              <span>CPU bandligi: <strong>${isDma ? "0% — CPU boshqa dasturni hisoblamoqda!" : "100% — CPU har bir baytda to'xtab qolgan!"}</strong></span>
              <span>Interruptlar soni: <strong>${prog === 0 ? "0" : (isDma ? (prog === 100 ? "1 ta (Blok tugadi!)" : "0 (DMA ishlamoqda)") : Math.round(prog * 40.96) + " ta")}</strong></span>
            </div>
          </div>
        </div>
      `;
    }

    // 4A: STORAGE PYRAMID & DATA 'A' MIGRATION
    renderStoragePyramidWidget() {
      const levels = [
        { name: "1. CPU Registers", tech: "CMOS", size: "~1 KB", speed: "0.25–0.5 ns", vol: "Volatile", width: "28%", color: "#f43f5e", desc: "CPU yadrosi ichida — eng tez va eng qimmat. Kompilyator boshqaradi." },
        { name: "2. Cache (L1–L3)", tech: "SRAM", size: "4–64 MB", speed: "0.5–25 ns", vol: "Volatile", width: "44%", color: "#f59e0b", desc: "RAM dan nusxalangan issiq ma'lumotlarni saqlaydi. Hardware boshqaradi." },
        { name: "3. Main Memory (RAM)", tech: "DRAM", size: "8–64 GB", speed: "80–250 ns", vol: "Volatile (O'chadi!)", width: "62%", color: "#38bdf8", desc: "CPU bevosita murojaat qiladigan yagona katta xotira! OS boshqaradi." },
        { name: "4. Solid-State Disk (SSD)", tech: "NAND Flash", size: "512 GB–4 TB", speed: "0.05 ms (50,000 ns)", vol: "Non-Volatile", width: "80%", color: "#2dd4bf", desc: "Elektr o'chsa ham saqlanadi. HDD dan ~100x tez." },
        { name: "5. Magnetic Disk (HDD)", tech: "Platters/Sectors", size: "1–20 TB", speed: "5 ms (5,000,000 ns)", vol: "Non-Volatile", width: "98%", color: "#a855f7", desc: "Magnit trek va sektorlar; arzon lekin RAM dan ~50,000x sekin!" }
      ];
      const active = levels[this.dmaState.activeLevel];
      const ms = this.dmaState.migrateStep;
      const migChain = ["💾 Disk (A=10)", "🧠 RAM (A=10)", "⚡ Cache (A=10)", "🔥 Register (A -> 11, Cache Coherency ✓)"];

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 4A · XOTIRA IERARXIYASI</div>
              <h4 class="tw-anim-title">5 Qatlamli Xotira Piramidasi &amp; Data <code>A</code> Migratsiyasi</h4>
            </div>
            <button class="tw-pill-btn play" data-action="mig-step">▶ "A = A + 1" Migratsiyasi (${ms + 1}/4)</button>
          </div>
          <div class="tw-pyramid-col">
            ${levels.map((lv, i) => `
              <button class="tw-pyr-tier ${i === this.dmaState.activeLevel ? "active" : ""}" style="width:${lv.width}; border-color:${lv.color}" data-action="storage-level" data-idx="${i}">
                <span>${lv.name}</span><span>${lv.speed}</span>
              </button>
            `).join("")}
            <div class="tw-pyr-detail" style="border-left-color:${active.color}">
              <strong>${active.name}</strong> (${active.tech}) · Hajm: <code>${active.size}</code> · Tezlik: <code>${active.speed}</code> · <em>${active.vol}</em><br>
              <span>${active.desc}</span>
            </div>
          </div>
          <div class="tw-mig-bar">
            ${migChain.map((c, idx) => `<div class="tw-mig-node ${idx === ms ? "active" : (idx < ms ? "done" : "")}">${c}</div>`).join("")}
          </div>
        </div>
      `;
    }

    // 4B: SMP vs AMP & CLUSTER FAILOVER
    renderSmpClusterWidget() {
      const m = this.clusterState.mode;
      const down = this.clusterState.node1Down;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 4B · L01 SLIDES 58–63</div>
              <h4 class="tw-anim-title">SMP vs AMP &amp; Clustered System (High Availability)</h4>
            </div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "smp" ? "active" : ""}" data-action="clu-mode" data-val="smp">⚖️ SMP (Teng Protsessorlar)</button>
            <button class="tw-pill-btn ${m === "amp" ? "active" : ""}" data-action="clu-mode" data-val="amp">👑 AMP (Xo'jayin-Ishchi)</button>
            <button class="tw-pill-btn ${m === "cluster" ? "active" : ""}" data-action="clu-mode" data-val="cluster">🔗 Cluster (SAN + Failover)</button>
            ${m === "cluster" ? `<button class="tw-pill-btn danger" data-action="clu-fail">${down ? "✅ Server-1 ni Tiklash" : "💥 Server-1 ni O'chirish (Failover)"}</button>` : ""}
          </div>

          <div class="tw-cluster-grid">
            ${m === "smp" ? `
              <div class="tw-io-panel"><strong>CPU 0</strong><br>Har qanday vazifani oladi</div>
              <div class="tw-io-panel"><strong>CPU 1</strong><br>Har qanday vazifani oladi</div>
              <div class="tw-io-panel"><strong>Shared RAM</strong><br>Barcha yadrolar umumiy xotirada</div>
            ` : m === "amp" ? `
              <div class="tw-io-panel"><strong>CPU 0 (Master)</strong><br>Tizim va scheduling ni boshqaradi</div>
              <div class="tw-io-panel"><strong>CPU 1 (Worker)</strong><br>Faqat berilgan maxsus I/O vazifani qiladi</div>
              <div class="tw-io-panel"><strong>Cheklov</strong><br>CPU 0 band bo'lsa boshqalar kutadi</div>
            ` : `
              <div class="tw-io-panel ${down ? "broken-box" : "glow-emerald"}"><strong>Server Node A</strong><br>${down ? "❌ OFFLINE (Ishdan chiqdi)" : "🟢 ACTIVE (Mijozlarga xizmat)"}</div>
              <div class="tw-io-panel ${down ? "glow-emerald" : "glow-cyan"}"><strong>Server Node B (Hot-Standby / DLM)</strong><br>${down ? "🚀 FAILOVER! Avtomatik boshqaruvni oldi!" : "🛡 KUZATMOQDA (San Disk tayyor)"}</div>
              <div class="tw-io-panel"><strong>Shared SAN Storage</strong><br>Ma'lumot yo'qolmaydi!</div>
            `}
          </div>
        </div>
      `;
    }

    // 5A: PROCESS vs THREADS MEMORY & CONCURRENCY vs PARALLELISM
    renderThreadMemoryWidget() {
      const em = this.threadState.execMode;
      const tick = this.threadState.tick;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 5A · W10 #3, #14 &amp; W12 SEC A #2, Q3</div>
              <h4 class="tw-anim-title">Threadlar Xotira Xaritasi &amp; Concurrency vs Parallelism</h4>
            </div>
            <button class="tw-pill-btn play" data-action="thr-step">▶ CPU Taktini Yurish (Step ${tick + 1})</button>
          </div>

          <div class="tw-thread-layout">
            <div class="tw-io-panel">
              <div class="tw-col-title">📦 Bitta Jarayon Ichidagi Xotira (Shared vs Private)</div>
              <div class="tw-shared-mem">
                <strong>UMUMIY (Shared by Thread 1 &amp; 2):</strong><br>
                <code>Code (Instructions)</code> · <code>Global Data</code> · <code>Heap</code> · <code>Open Files</code>
              </div>
              <div class="tw-priv-row">
                <div class="tw-priv-box"><strong>Thread 1 (ALOHIDA)</strong><br><code>Stack 1</code> + <code>PC &amp; Regs 1</code></div>
                <div class="tw-priv-box"><strong>Thread 2 (ALOHIDA)</strong><br><code>Stack 2</code> + <code>PC &amp; Regs 2</code></div>
              </div>
            </div>

            <div class="tw-io-panel">
              <div class="tw-col-title">⚡ Concurrency (1 Core) vs Parallelism (2 Cores)</div>
              <div class="tw-anim-controls">
                <button class="tw-pill-btn ${em === "concurrent" ? "active" : ""}" data-action="thr-mode" data-val="concurrent">Concurrency (1 Core Interleave)</button>
                <button class="tw-pill-btn ${em === "parallel" ? "active" : ""}" data-action="thr-mode" data-val="parallel">Parallelism (2 Cores Simultaneous)</button>
              </div>
              ${em === "concurrent" ? `
                <div class="tw-core-track">
                  <span>CPU Core 1:</span>
                  <span class="tw-core-pill ${tick % 2 === 0 ? "t1" : "t2"}">${tick % 2 === 0 ? "Thread 1 ishlamoqda (T2 kutyapti)" : "Thread 2 ishlamoqda (T1 kutyapti)"}</span>
                </div>
              ` : `
                <div class="tw-core-track"><span>CPU Core 1:</span><span class="tw-core-pill t1">Thread 1 ishlamoqda (Ayni damda!)</span></div>
                <div class="tw-core-track" style="margin-top:6px"><span>CPU Core 2:</span><span class="tw-core-pill t2">Thread 2 ham ishlamoqda (Bir vaqtda!)</span></div>
              `}
            </div>
          </div>
        </div>
      `;
    }

    // 5B: BOOT VM PIPELINE
    renderBootVmWidget() {
      const stages = [
        { icon: "🪟", title: "1. Host + VirtualBox", cmd: "VirtualBox: 2GB RAM, 2 vCPU, 20GB VDI, NAT", desc: "Type-2 Hypervisor (VirtualBox) asosiy Windows ustida Debian uchun izolyatsiyalangan VM yaratadi." },
        { icon: "🔌", title: "2. Virtual BIOS/ROM", cmd: "Bootstrap from debian-13.2.0-amd64-netinst.iso", desc: "Firmware diskning MBR/EFI yuklash sektorini o'qiydi va GRUB2 ni ishga tushiradi." },
        { icon: "📜", title: "3. GRUB2 (1024x768)", cmd: "GRUB_GFXMODE=1024x768 && sudo update-grub", desc: "GRUB da 'c' -> `videoinfo` orqali ruxsat aniqlanadi va kernel ekran parametrlari saqlanadi." },
        { icon: "🐧", title: "4. Kernel + Headers", cmd: "sudo apt update && sudo apt install build-essential dkms linux-headers-$(uname -r)", desc: "W10 #36: `apt update` ro'yxatni yangilaydi; `apt install` Guest Additions modullari uchun kompilyatorlarni o'rnatadi!" },
        { icon: "⌨️", title: "5. CLI Server + sudo", cmd: "usermod -aG sudo student && sudo ./VBoxLinuxAdditions.run --nox11", desc: "Grafikasiz Debian CLI atigi ~150 MB RAM ishlatadi; `--nox11` GUI yo'qligini bildiradi." }
      ];
      const cur = this.bootState.step;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 5B · DEBIAN LAB + W10 #36</div>
              <h4 class="tw-anim-title">VirtualBox + Debian 13 Yuklanish &amp; Sozlash Zanjiri</h4>
            </div>
            <button class="tw-pill-btn play" data-action="boot-play">▶ Auto Yuklash</button>
          </div>
          <div class="tw-boot-steps">
            ${stages.map((s, i) => `
              <button class="tw-boot-node ${i === cur ? "active" : (i < cur ? "done" : "")}" data-action="boot-step" data-idx="${i}">
                <div class="tw-boot-icon">${s.icon}</div>
                <div class="tw-boot-label">${s.title}</div>
              </button>
            `).join("")}
          </div>
          <div class="tw-boot-detail">
            <div class="tw-boot-cmd"><code>$ ${stages[cur].cmd}</code></div>
            <div class="tw-boot-desc">${stages[cur].desc}</div>
          </div>
        </div>
      `;
    }

    // 6A: FHS TREE EXPLORER
    renderFhsWidget() {
      const nodes = {
        "/": { label: "/ (Root)", role: "Butun Linux fayl tizimining yagona ildizi.", sample: "bin/  etc/  home/  mnt/  root/  tmp/  usr/  var/", tip: "Hamma disklar va USB lar shu yagona daraxt shoxlariga ulanadi." },
        "/home/student": { label: "/home/student (~)", role: "Oddiy foydalanuvchining shaxsiy uy papkasi.", sample: "Documents/  Downloads/  readme.txt  .bashrc", tip: "`cd ~` yoki `cd` har doim shu yerga qaytaradi." },
        "/root": { label: "/root", role: "Administrator (superuser) ning shaxsiy uyi.", sample: ".profile  admin_scripts/", tip: "Diqqat! `/root` va `/` ikki xil katalogdir." },
        "/etc": { label: "/etc", role: "Tizim konfiguratsiya fayllari.", sample: "passwd  group  fstab  default/grub", tip: "Sozlamalarni tahrirlash uchun shu papkaga kiriladi." },
        "/var/log": { label: "/var/log", role: "Server va tizim jurnallari (loglar).", sample: "syslog  auth.log  dpkg.log", tip: "Xatolarni `tail -F /var/log/syslog` bilan kuzatasiz." },
        "/tmp": { label: "/tmp", role: "Vaqtinchalik fayllar (hamma yoza oladi).", sample: "sess_91a8.tmp", tip: "Reboot da tozalanishi mumkin — muhim narsa saqlamang!" },
        "/usr/bin": { label: "/usr/bin & /bin", role: "Linux buyruqlari va dasturlar.", sample: "ls  find  cat  less  wc", tip: "`which find` buyruqning shu papkadagi joyini ko'rsatadi." },
        "/mnt/cdrom": { label: "/mnt", role: "Tashqi disk / ISO ulash nuqtasi.", sample: "VBoxLinuxAdditions.run", tip: "`sudo mount /dev/cdrom /mnt/cdrom` bilan ulanadi." }
      };
      const sel = nodes[this.fhsState.selected] || nodes["/"];

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 6A · FHS DARAXTI</div>
              <h4 class="tw-anim-title">Linux FHS Kataloglari &amp; <code>cd</code> Yo'l Simulyatori</h4>
            </div>
            <div class="tw-cwd-badge">pwd: <code>${this.fhsState.cwd}</code></div>
          </div>
          <div class="tw-fhs-grid">
            <div class="tw-fhs-tree">
              ${Object.keys(nodes).map(p => `
                <button class="tw-fhs-btn ${this.fhsState.selected === p ? "active" : ""} ${this.fhsState.cwd === p ? "is-cwd" : ""}" data-action="fhs-select" data-path="${p}">
                  <span>${nodes[p].label}</span>
                  ${this.fhsState.cwd === p ? `<span class="tw-cwd-pin">📍 Hozirgi joy</span>` : ""}
                </button>
              `).join("")}
            </div>
            <div class="tw-fhs-inspector">
              <div class="tw-fhs-card">
                <div class="tw-fhs-card-title">📂 ${sel.label}</div>
                <p class="tw-fhs-role">${sel.role}</p>
                <div class="tw-fhs-sample"><code>${sel.sample}</code></div>
                <div class="tw-fhs-tip">💡 ${sel.tip}</div>
              </div>
              <div class="tw-anim-controls">
                <button class="tw-pill-btn" data-action="fhs-cd" data-target="/var/log">cd /var/log</button>
                <button class="tw-pill-btn" data-action="fhs-cd" data-target="..">cd ..</button>
                <button class="tw-pill-btn" data-action="fhs-cd" data-target="~">cd ~</button>
                <button class="tw-pill-btn" data-action="fhs-cd" data-target="-">cd -</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // 6B: W12 QUESTION 9 & SEC A #6 — PERMISSIONS (FILE vs DIRECTORY rwx) LAB
    renderPermissionsLabWidget() {
      const { dir, file, lastCmd, lastAllowed } = this.permState;
      const fmt = (o) => `${o.r ? "r" : "-"}${o.w ? "w" : "-"}${o.x ? "x" : "-"}`;
      const oct = (o) => (o.r ? 4 : 0) + (o.w ? 2 : 0) + (o.x ? 1 : 0);

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 6B · W12 MOCK EXAM Q9 (6 BALL!) &amp; W10 #34</div>
              <h4 class="tw-anim-title">Linux <code>rwx</code> Ruxsatlar Lab: Katalog vs Skript Fayl</h4>
            </div>
            <button class="tw-pill-btn play" data-action="perm-preset-w12">🎯 W12 Q9 Ideal Holati (r-x / r-x)</button>
          </div>

          <div class="tw-perm-grid">
            <div class="tw-io-panel">
              <div class="tw-col-title">📁 Ota Katalog: <code>lab_dir/</code> (Group: labteam)</div>
              <div class="tw-perm-readout"><code>d???${fmt(dir)}---</code> (Octal: <code>${oct(dir)}</code>)</div>
              <div class="tw-anim-controls" style="margin-top:8px">
                <button class="tw-pill-btn ${dir.r ? "active" : ""}" data-action="perm-toggle" data-who="dir" data-bit="r">r (ls ro'yxat)</button>
                <button class="tw-pill-btn ${dir.w ? "active" : ""}" data-action="perm-toggle" data-who="dir" data-bit="w">w (rm / yaratish)</button>
                <button class="tw-pill-btn ${dir.x ? "active" : ""}" data-action="perm-toggle" data-who="dir" data-bit="x">x (kirish / traverse)</button>
              </div>
            </div>

            <div class="tw-io-panel">
              <div class="tw-col-title">📜 Ichidagi Skript: <code>lab_dir/run.sh</code> (Group: labteam)</div>
              <div class="tw-perm-readout"><code>-???${fmt(file)}---</code> (Octal: <code>${oct(file)}</code>)</div>
              <div class="tw-anim-controls" style="margin-top:8px">
                <button class="tw-pill-btn ${file.r ? "active" : ""}" data-action="perm-toggle" data-who="file" data-bit="r">r (o'qish)</button>
                <button class="tw-pill-btn ${file.w ? "active" : ""}" data-action="perm-toggle" data-who="file" data-bit="w">w (tahrirlash)</button>
                <button class="tw-pill-btn ${file.x ? "active" : ""}" data-action="perm-toggle" data-who="file" data-bit="x">x (ishga tushirish)</button>
              </div>
            </div>
          </div>

          <div class="tw-subhead" style="margin-top:12px">Guruh a'zosi sifatida quyidagi amallarni sinab ko'ring:</div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn" data-action="perm-test" data-op="ls">1. ls lab_dir/</button>
            <button class="tw-pill-btn" data-action="perm-test" data-op="run">2. ./lab_dir/run.sh</button>
            <button class="tw-pill-btn" data-action="perm-test" data-op="edit">3. echo 'hack' &gt;&gt; lab_dir/run.sh</button>
            <button class="tw-pill-btn danger" data-action="perm-test" data-op="rm">4. rm lab_dir/run.sh</button>
          </div>

          <div class="tw-anim-caption" style="border-left-color:${lastAllowed ? "#2dd4bf" : "#f43f5e"}">${lastCmd}</div>
        </div>
      `;
    }

    // 7A: ls -l ANATOMY & INODE / LINK LAB
    renderInodeWidget() {
      const lsParts = [
        { token: "drwx------", title: "1. Turi & Ruxsatlar", desc: "`d` = katalog, `-` = fayl, `l` = symlink. Keyingi 9 ta belgi: User, Group, Others uchun `rwx`." },
        { token: "2", title: "2. Hard Linklar Soni", desc: "Ushbu Inode ga nechta nom bog'langanini ko'rsatadi." },
        { token: "dm", title: "3. Egasi (UID)", desc: "Fayl egasi nomi." },
        { token: "dm", title: "4. Guruh (GID)", desc: "Fayl guruhi nomi." },
        { token: "4096", title: "5. Hajm (Bytes)", desc: "Hajmi baytlarda (`-lh` da KB/MB)." },
        { token: "May 8 2025", title: "6. Sana", desc: "Oxirgi o'zgartirilgan sana." },
        { token: "Downloads", title: "7. Nomi", desc: "Fayl/katalog nomi (Case-sensitive)." }
      ];
      const activeLs = lsParts[this.lsSelectedPart];
      const { hasOrig, hasHard, hasSoft, lastResult } = this.inodeState;
      const linkCount = (hasOrig ? 1 : 0) + (hasHard ? 1 : 0);
      const dataAlive = linkCount > 0;

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 7A · INODE &amp; LINK LAB</div>
              <h4 class="tw-anim-title"><code>ls -l</code> 7-Ustun Anatomiyasi &amp; Hard vs Soft Link Simulyatori</h4>
            </div>
          </div>

          <div class="tw-ls-anatomy-box">
            <div class="tw-ls-line">
              ${lsParts.map((p, i) => `<button class="tw-ls-tok ${i === this.lsSelectedPart ? "active" : ""}" data-action="ls-part" data-idx="${i}">${p.token}</button>`).join("")}
            </div>
            <div class="tw-ls-explain"><strong>${activeLs.title}:</strong> ${activeLs.desc}</div>
          </div>

          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${hasHard ? "done" : ""}" data-action="inode-op" data-op="ln">1. ln orig.txt hard.txt</button>
            <button class="tw-pill-btn ${hasSoft ? "done" : ""}" data-action="inode-op" data-op="lns">2. ln -s orig.txt soft.txt</button>
            <button class="tw-pill-btn danger ${!hasOrig ? "done" : ""}" data-action="inode-op" data-op="rm">3. rm orig.txt</button>
            <button class="tw-pill-btn" data-action="inode-op" data-op="cathard">4. cat hard.txt</button>
            <button class="tw-pill-btn" data-action="inode-op" data-op="catsoft">5. cat soft.txt</button>
            <button class="tw-pill-btn" data-action="inode-op" data-op="reset">↺ Reset</button>
          </div>

          <div class="tw-inode-diagram">
            <div class="tw-inode-col">
              <div class="tw-col-title">📁 Directory Table</div>
              <div class="tw-dir-entry ${hasOrig ? "alive" : "dead"}"><span>orig.txt</span><span>${hasOrig ? "→ Inode #4821" : "✕ o'chirildi"}</span></div>
              <div class="tw-dir-entry ${hasHard ? "alive" : "missing"}"><span>hard.txt</span><span>${hasHard ? "→ Inode #4821" : "— yo'q —"}</span></div>
              <div class="tw-dir-entry ${hasSoft ? (hasOrig ? "soft" : "broken") : "missing"}"><span>soft.txt</span><span>${hasSoft ? (hasOrig ? "→ 'orig.txt' (#9012)" : "⚠ BROKEN!") : "— yo'q —"}</span></div>
            </div>
            <div class="tw-inode-col">
              <div class="tw-col-title">🧠 Inode #4821</div>
              <div class="tw-inode-core ${dataAlive ? "alive" : "dead"}">
                <div><strong>Links Count:</strong> <span class="tw-link-count">${linkCount}</span></div>
                <div><strong>Status:</strong> ${dataAlive ? "🟢 Ma'lumot tirik" : "🔴 Bo'shatilgan"}</div>
              </div>
            </div>
            <div class="tw-inode-col">
              <div class="tw-col-title">💾 Disk Sector</div>
              <div class="tw-disk-block ${dataAlive ? "alive" : "dead"}">${dataAlive ? `"OS Week 1 Data"<br><small>Links = 0 da o'chadi</small>` : `[Bo'shatilgan]`}</div>
            </div>
          </div>
          <div class="tw-anim-caption">${lastResult}</div>
        </div>
      `;
    }

    // 7B: LOG STREAM
    renderLogWidget() {
      const { mode, lines, filterN } = this.logState;
      let out = [];
      let exp = "";
      if (mode === "head") {
        out = lines.slice(0, filterN);
        exp = `<code>head -n ${filterN}</code> — faqat fayl boshidagi ${filterN} qatorni oladi.`;
      } else if (mode === "tail_f") {
        out = lines.slice(-filterN);
        exp = `<code>tail -F -n ${filterN}</code> — oxirgi ${filterN} qatorni ko'rsatadi va log rotation da ham uzilmaydi!`;
      } else if (mode === "wc") {
        const w = lines.join(" ").trim().split(/\s+/).length;
        const b = lines.join("\n").length;
        out = [`${lines.length} qator   ${w} so'z   ${b} bayt   /var/log/syslog`];
        exp = `<code>wc</code> — qator (-l), so'z (-w) va bayt (-c) larni hisoblaydi.`;
      } else {
        out = lines;
        exp = `<code>less</code> — katta faylni RAM ga birdan yuklamaydi! (<code>Shift+F</code> = jonli rejim, <code>/</code> = qidirish).`;
      }

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 7B · LOG ANALITIKASI</div>
              <h4 class="tw-anim-title"><code>head</code>, <code>tail -F</code>, <code>less</code>, <code>wc</code> Simulyatori</h4>
            </div>
            <button class="tw-pill-btn play" data-action="log-append">+ Jonli Log Qo'shish</button>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${mode === "head" ? "active" : ""}" data-action="log-mode" data-val="head">head -n 3</button>
            <button class="tw-pill-btn ${mode === "tail_f" ? "active" : ""}" data-action="log-mode" data-val="tail_f">tail -F -n 3</button>
            <button class="tw-pill-btn ${mode === "less" ? "active" : ""}" data-action="log-mode" data-val="less">less (Lazy)</button>
            <button class="tw-pill-btn ${mode === "wc" ? "active" : ""}" data-action="log-mode" data-val="wc">wc -lwc</button>
          </div>
          <div class="tw-log-terminal">
            <div class="tw-log-term-head">/var/log/syslog (${lines.length} qator)</div>
            <pre class="tw-log-pre">${out.map(l => `<div class="tw-log-row">${l}</div>`).join("")}</pre>
          </div>
          <div class="tw-anim-caption">${exp}</div>
        </div>
      `;
    }

    // 8A: FIND & SAFETY
    renderFindWidget() {
      const files = [
        { id: "f1", path: "/var/log/syslog", type: "f", sizeMB: 12, daysAgo: 1 },
        { id: "f2", path: "/var/log/auth.log", type: "f", sizeMB: 180, daysAgo: 3 },
        { id: "f3", path: "/var/log/old_2024.log", type: "f", sizeMB: 240, daysAgo: 45 },
        { id: "f4", path: "/home/student/notes.txt", type: "f", sizeMB: 1, daysAgo: 2 },
        { id: "f5", path: "/home/student/cache.tmp", type: "f", sizeMB: 4, daysAgo: 14 },
        { id: "f6", path: "/var/log/nginx (papka)", type: "d", sizeMB: 0, daysAgo: 5 }
      ].filter(f => !this.findState.deletedIds.includes(f.id));

      const p = this.findState.preset;
      const cmds = {
        mtime_minus: "find / -name '*.log' -mtime -7 2>/dev/null",
        mtime_plus: "find / -name '*.log' -mtime +7 2>/dev/null",
        size_big: "find / -type f -size +100M 2>/dev/null",
        tmp_ls: "find /home -name '*.tmp' -ls"
      };
      const match = (f) => {
        if (p === "mtime_minus") return f.path.endsWith(".log") && f.daysAgo < 7;
        if (p === "mtime_plus") return f.path.endsWith(".log") && f.daysAgo > 7;
        if (p === "size_big") return f.type === "f" && f.sizeMB > 100;
        if (p === "tmp_ls") return f.path.endsWith(".tmp");
        return false;
      };

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 8A · FIND &amp; XAVFSIZLIK</div>
              <h4 class="tw-anim-title"><code>find</code> Rekursiv Qidiruv, <code>-mtime</code> &amp; <code>-ls -> -delete</code></h4>
            </div>
            <button class="tw-pill-btn" data-action="find-reset">↺ Tiklash</button>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${p === "mtime_minus" ? "active" : ""}" data-action="find-preset" data-val="mtime_minus">-mtime -7</button>
            <button class="tw-pill-btn ${p === "mtime_plus" ? "active" : ""}" data-action="find-preset" data-val="mtime_plus">-mtime +7</button>
            <button class="tw-pill-btn ${p === "size_big" ? "active" : ""}" data-action="find-preset" data-val="size_big">-size +100M</button>
            <button class="tw-pill-btn ${p === "tmp_ls" ? "active" : ""}" data-action="find-preset" data-val="tmp_ls">-name '*.tmp' -ls</button>
            ${p === "tmp_ls" ? `<button class="tw-pill-btn danger" data-action="find-delete">⚠ Endi -delete</button>` : ""}
          </div>
          <div class="tw-boot-cmd"><code>$ ${cmds[p]}</code></div>
          <div class="tw-find-grid">
            ${files.map(f => `<div class="tw-find-node ${match(f) ? "hit" : "miss"}"><div class="tw-find-path">${match(f) ? "✅" : "⬜"} <code>${f.path}</code></div><div class="tw-find-meta">${f.type === "d" ? "Dir" : "File"} · ${f.sizeMB}MB · ${f.daysAgo} kun</div></div>`).join("")}
          </div>
        </div>
      `;
    }

    // 8B: BACKGROUND EXECUTION (&, jobs, kill %1)
    renderBgJobsWidget() {
      const { running, background, pid, terminalLocked, note } = this.bgState;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">ANIMATSIYA 8B · SEMINAR PART H</div>
              <h4 class="tw-anim-title">Foreground vs Background (<code>&amp;</code>), <code>jobs</code> va <code>kill %1</code></h4>
            </div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn" data-action="bg-op" data-op="fg">1. tail -F syslog (Foreground)</button>
            <button class="tw-pill-btn play" data-action="bg-op" data-op="bg">2. tail -F syslog &amp; (Background)</button>
            <button class="tw-pill-btn" data-action="bg-op" data-op="jobs">3. jobs</button>
            <button class="tw-pill-btn danger" data-action="bg-op" data-op="kill">4. kill %1</button>
          </div>
          <div class="tw-log-terminal">
            <div class="tw-log-term-head">Shell Holati: ${terminalLocked ? "🔴 TERMINAL BAND (Ctrl+C kutyapti)" : "🟢 TERMINAL BO'SH (Yangi buyruq kiritish mumkin!)"}</div>
            <pre class="tw-log-pre"><code>${running ? (background ? `[1] Running   tail -F /var/log/syslog &   (PID: ${pid})\nstudent@debian:~$ _` : `tail -F /var/log/syslog (Kutyapti... boshqa buyruq yozib bo'lmaydi!)`) : `student@debian:~$ _`}</code></pre>
          </div>
          <div class="tw-anim-caption">${note}</div>
        </div>
      `;
    }

    renderQuickQuiz() {
      const quiz = this.data.quickQuiz || [];
      return `
        <div class="tw-quiz-card">
          <div class="tw-anim-kicker">W10 &amp; W12 MOCK EXAM KALIBRATSIYASI</div>
          <h3 class="tw-quiz-title">🐧 Professor Turing Yakuniy Bilim Tekshiruvi (${quiz.length} ta Asosiy Savol)</h3>
          ${quiz.map((item, qIdx) => {
            const picked = this.quizAnswers[qIdx];
            const answered = picked !== undefined;
            return `
              <div class="tw-quiz-q">
                <div class="tw-quiz-prompt">${qIdx + 1}. ${item.q}</div>
                <div class="tw-quiz-opts">
                  ${item.options.map((opt, oIdx) => {
                    let cls = "tw-quiz-opt";
                    if (answered) {
                      if (oIdx === item.correct) cls += " correct";
                      else if (oIdx === picked) cls += " wrong";
                    }
                    return `<button class="${cls}" data-action="quiz-pick" data-q="${qIdx}" data-o="${oIdx}">${opt}</button>`;
                  }).join("")}
                </div>
                ${answered ? `<div class="tw-quiz-explain">${picked === item.correct ? "✅ To'g'ri!" : "❌ Noto'g'ri."} ${item.explain}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    // ------------------------------------------------------------------------
    // EVENT DELEGATION
    // ------------------------------------------------------------------------
    bindWorkspaceEvents() {
      this.theoryEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-action]");
        if (!btn) return;
        const action = btn.dataset.action;

        if (action === "select-module") {
          this.clearAllAnimations();
          this.activeModuleIdx = parseInt(btn.dataset.idx, 10) || 0;
          this.renderTheoryWorkspace();
          this.theoryEl.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (action === "prev-module") {
          this.clearAllAnimations();
          if (this.activeModuleIdx > 0) this.activeModuleIdx--;
          this.renderTheoryWorkspace();
          this.theoryEl.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (action === "next-module") {
          this.clearAllAnimations();
          if (this.activeModuleIdx < this.data.modules.length - 1) this.activeModuleIdx++;
          this.renderTheoryWorkspace();
          this.theoryEl.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (action === "go-practice") {
          this.applyMode("amaliy", true);
        }

        // 1A: Layers
        else if (action === "layer-select") {
          this.layerState.activeLayer = btn.dataset.val;
          this.refreshWidget("os_layers");
        } else if (action === "layer-trace") {
          this.clearAllAnimations();
          this.layerState.reqStep = 0;
          this.refreshWidget("os_layers");
          this.layerState.timer = setInterval(() => {
            if (this.layerState.reqStep < 7) {
              this.layerState.reqStep++;
              this.refreshWidget("os_layers");
            } else {
              this.layerState.reqStep = -1;
              clearInterval(this.layerState.timer);
              this.layerState.timer = null;
              this.refreshWidget("os_layers");
            }
          }, 550);
        }

        // 1B: History
        else if (action === "hist-era") {
          this.historyEra = btn.dataset.val;
          this.refreshWidget("os_history");
        }

        // 2A: Dual Mode
        else if (action === "dual-scenario") {
          this.clearAllAnimations();
          this.dualModeState.scenario = btn.dataset.val;
          this.dualModeState.step = 0;
          this.refreshWidget("dual_mode");
        } else if (action === "dual-step") {
          const maxLen = this.dualModeState.scenario === "syscall" ? 4 : 3;
          this.dualModeState.step = (this.dualModeState.step + 1) % maxLen;
          this.refreshWidget("dual_mode");
        } else if (action === "dual-play") {
          this.clearAllAnimations();
          this.dualModeState.step = 0;
          this.refreshWidget("dual_mode");
          const maxLen = this.dualModeState.scenario === "syscall" ? 4 : 3;
          this.dualModeState.timer = setInterval(() => {
            if (this.dualModeState.step < maxLen - 1) {
              this.dualModeState.step++;
              this.refreshWidget("dual_mode");
            } else {
              clearInterval(this.dualModeState.timer);
              this.dualModeState.timer = null;
            }
          }, 1150);
        }

        // 2B: Driver Isolation (W12 Q8)
        else if (action === "drv-mode") {
          this.driverState.mode = btn.dataset.val;
          this.driverState.status = "ok";
          this.driverState.log = btn.dataset.val === "kernel"
            ? "Kernel-Mode tanlandi: tezkor, ammo drayver xatosi butun OS ni buzadi!"
            : "User-Space tanlandi: alohida virtual xotirada ishlaydi (crash OS ga o'tmaydi, lekin IPC/context switch narxi bor).";
          this.refreshWidget("driver_isolation");
        } else if (action === "drv-crash") {
          this.driverState.status = "crashed";
          this.driverState.log = this.driverState.mode === "kernel"
            ? "💀 KERNEL PANIC! Drayver xatosi yadro xotirasini buzdi — butun kompyuter o'chib qoldi (Reboot shart)!"
            : "🛡 Audio drayver jarayoni to'xtadi, lekin IZOLYATSIYA tufayli Linux Kernel tirik qoldi! Endi Supervisor qayta ishga tushira oladi.";
          this.refreshWidget("driver_isolation");
        } else if (action === "drv-restart") {
          this.driverState.status = "recovered";
          this.driverState.log = "🔄 Supervisor user-space audio drayverini muvaffaqiyatli qayta tushirdi — kompyuter o'chmadi!";
          this.refreshWidget("driver_isolation");
        } else if (action === "drv-reset") {
          this.driverState.status = "ok";
          this.driverState.log = "Audio drayver normal ishlamoqda.";
          this.refreshWidget("driver_isolation");
        }

        // 3A: Interrupt I/O
        else if (action === "io-mode") {
          this.ioState.mode = btn.dataset.val;
          this.ioState.step = 0;
          this.refreshWidget("interrupt_io");
        } else if (action === "io-step") {
          this.ioState.step = (this.ioState.step + 1) % 3;
          this.refreshWidget("interrupt_io");
        }

        // 3B: DMA Race
        else if (action === "dma-mode") {
          this.clearAllAnimations();
          this.dmaState.transferType = btn.dataset.val;
          this.dmaState.progress = 0;
          this.refreshWidget("dma_race");
        } else if (action === "dma-run") {
          this.clearAllAnimations();
          this.dmaState.progress = 0;
          const step = this.dmaState.transferType === "dma" ? 20 : 10;
          this.dmaState.timer = setInterval(() => {
            this.dmaState.progress = Math.min(100, this.dmaState.progress + step);
            this.refreshWidget("dma_race");
            if (this.dmaState.progress >= 100) {
              clearInterval(this.dmaState.timer);
              this.dmaState.timer = null;
            }
          }, 200);
        }

        // 4A: Storage Pyramid
        else if (action === "storage-level") {
          this.dmaState.activeLevel = parseInt(btn.dataset.idx, 10) || 0;
          this.refreshWidget("storage_pyramid");
        } else if (action === "mig-step") {
          this.dmaState.migrateStep = (this.dmaState.migrateStep + 1) % 4;
          this.refreshWidget("storage_pyramid");
        }

        // 4B: SMP & Cluster
        else if (action === "clu-mode") {
          this.clusterState.mode = btn.dataset.val;
          this.clusterState.node1Down = false;
          this.refreshWidget("smp_cluster");
        } else if (action === "clu-fail") {
          this.clusterState.node1Down = !this.clusterState.node1Down;
          this.refreshWidget("smp_cluster");
        }

        // 5A: Thread Memory
        else if (action === "thr-mode") {
          this.threadState.execMode = btn.dataset.val;
          this.refreshWidget("thread_memory");
        } else if (action === "thr-step") {
          this.threadState.tick++;
          this.refreshWidget("thread_memory");
        }

        // 5B: Boot Pipeline
        else if (action === "boot-step") {
          this.clearAllAnimations();
          this.bootState.step = parseInt(btn.dataset.idx, 10) || 0;
          this.refreshWidget("boot_vm");
        } else if (action === "boot-play") {
          this.clearAllAnimations();
          this.bootState.step = 0;
          this.refreshWidget("boot_vm");
          this.bootState.timer = setInterval(() => {
            if (this.bootState.step < 4) {
              this.bootState.step++;
              this.refreshWidget("boot_vm");
            } else {
              clearInterval(this.bootState.timer);
              this.bootState.timer = null;
            }
          }, 1150);
        }

        // 6A: FHS
        else if (action === "fhs-select") {
          this.fhsState.selected = btn.dataset.path;
          this.refreshWidget("fhs_explorer");
        } else if (action === "fhs-cd") {
          const target = btn.dataset.target;
          const cur = this.fhsState.cwd;
          const prev = this.fhsState.prevCwd || "/var/log";
          if (target === "~") {
            this.fhsState.prevCwd = cur;
            this.fhsState.cwd = "/home/student";
          } else if (target === "-") {
            this.fhsState.cwd = prev;
            this.fhsState.prevCwd = cur;
          } else if (target === "..") {
            const parts = cur.split("/").filter(Boolean);
            parts.pop();
            this.fhsState.prevCwd = cur;
            this.fhsState.cwd = "/" + parts.join("/");
          } else {
            this.fhsState.prevCwd = cur;
            this.fhsState.cwd = target;
          }
          this.fhsState.selected = (this.fhsState.cwd === "/var" || this.fhsState.cwd === "/home") ? "/" : this.fhsState.cwd;
          this.refreshWidget("fhs_explorer");
        }

        // 6B: Permissions Lab (W12 Q9!)
        else if (action === "perm-toggle") {
          const who = btn.dataset.who;
          const bit = btn.dataset.bit;
          this.permState[who][bit] = !this.permState[who][bit];
          this.refreshWidget("permissions_lab");
        } else if (action === "perm-preset-w12") {
          this.permState.dir = { r: true, w: false, x: true };
          this.permState.file = { r: true, w: false, x: true };
          this.permState.lastCmd = "🎯 W12 Q9 Ideal Holat: Katalog = r-x (5), Skript = r-x (5). Ro'yxat + Ishga tushirish OK, Tahrir + O'chirish BLOKLANGAN!";
          this.permState.lastAllowed = true;
          this.refreshWidget("permissions_lab");
        } else if (action === "perm-test") {
          const op = btn.dataset.op;
          const { dir, file } = this.permState;
          if (op === "ls") {
            const ok = dir.r;
            this.permState.lastAllowed = ok;
            this.permState.lastCmd = ok
              ? "✅ `ls lab_dir/` RUXSAT ETILDI -> `run.sh` (Sabab: katalogda `r` biti bor)."
              : "❌ `ls lab_dir/` -> Permission denied! (Sabab: katalog nomlarini o'qish uchun `r` kerak).";
          } else if (op === "run") {
            const ok = dir.x && file.r && file.x;
            this.permState.lastAllowed = ok;
            if (!dir.x) this.permState.lastCmd = "❌ `./lab_dir/run.sh` -> Permission denied! (Sabab: yo'lni kesib o'tish uchun KATALOGDA `x` kerak!).";
            else if (!file.x || !file.r) this.permState.lastCmd = "❌ `./lab_dir/run.sh` -> Permission denied! (Sabab: oddiy shell skript uchun faylda BOTH `r` va `x` shart!).";
            else this.permState.lastCmd = "✅ `./lab_dir/run.sh` BAJARILDI! (Katalogda `x` + Skriptda `r` va `x` bor).";
          } else if (op === "edit") {
            const ok = dir.x && file.w;
            this.permState.lastAllowed = ok;
            this.permState.lastCmd = ok
              ? "✅ Fayl tahrirlandi! (Faylda `w` bor)."
              : "❌ `echo >> run.sh` -> Permission denied! (W12 Sec A #6: faylda `r` bo'lishi `w` ruxsatini BERMAYDI!).";
          } else if (op === "rm") {
            const ok = dir.x && dir.w;
            this.permState.lastAllowed = ok;
            this.permState.lastCmd = ok
              ? "⚠ `rm lab_dir/run.sh` O'CHIRILDI! (Sabab: Katalogda `w` va `x` bor edi — faylning o'zidagi ruxsat to'xtata olmadi!)."
              : "❌ `rm lab_dir/run.sh` -> Permission denied! (W12 Q9c: Faylni o'chirish uchun ota KATALOGDA `w` bit kerak — faqat `r-x` yetarli emas!).";
          }
          this.refreshWidget("permissions_lab");
        }

        // 7A: ls -l & Inodes
        else if (action === "ls-part") {
          this.lsSelectedPart = parseInt(btn.dataset.idx, 10) || 0;
          this.refreshWidget("inode_links");
        } else if (action === "inode-op") {
          const op = btn.dataset.op;
          if (op === "reset") {
            this.inodeState = { hasOrig: true, hasHard: false, hasSoft: false, lastResult: "Boshlang'ich holat: orig.txt fayli Inode #4821 ga bog'langan." };
          } else if (op === "ln") {
            if (!this.inodeState.hasOrig) this.inodeState.lastResult = "❌ orig.txt yo'q! Avval Reset bosing.";
            else {
              this.inodeState.hasHard = true;
              this.inodeState.lastResult = "✅ `ln orig.txt hard.txt`: Bir xil Inode #4821, Link Count = 2!";
            }
          } else if (op === "lns") {
            this.inodeState.hasSoft = true;
            this.inodeState.lastResult = "🔗 `ln -s orig.txt soft.txt`: Yangi Inode #9012, ichida faqat 'orig.txt' yo'li saqlanadi.";
          } else if (op === "rm") {
            if (!this.inodeState.hasOrig) this.inodeState.lastResult = "orig.txt allaqachon o'chirilgan.";
            else {
              this.inodeState.hasOrig = false;
              this.inodeState.lastResult = this.inodeState.hasHard
                ? "🗑 `rm orig.txt`: hard.txt borligi uchun Link Count = 1 va ma'lumot SAQLANDI!"
                : "🗑 `rm orig.txt`: Link Count = 0 -> disk bloki bo'shatildi! soft.txt endi Broken Link.";
            }
          } else if (op === "cathard") {
            this.inodeState.lastResult = this.inodeState.hasHard
              ? "🟢 `cat hard.txt` -> \"OS Week 1 Data\" (Inode #4821 orqali o'qildi!)"
              : "Avval `ln orig.txt hard.txt` bosing.";
          } else if (op === "catsoft") {
            if (!this.inodeState.hasSoft) this.inodeState.lastResult = "Avval `ln -s orig.txt soft.txt` bosing.";
            else if (this.inodeState.hasOrig) this.inodeState.lastResult = "🟢 `cat soft.txt` -> \"OS Week 1 Data\"";
            else this.inodeState.lastResult = "🔴 `cat soft.txt` -> No such file or directory! (Broken / Dangling Link!)";
          }
          this.refreshWidget("inode_links");
        }

        // 7B: Log Stream
        else if (action === "log-mode") {
          this.logState.mode = btn.dataset.val;
          this.refreshWidget("log_stream");
        } else if (action === "log-append") {
          const evs = ["sshd[812]: Connection closed", "systemd[1]: Daily upgrade OK", "nginx[705]: POST /api 201"];
          const ts = new Date().toTimeString().slice(0, 8);
          this.logState.lines.push(`${ts} ${evs[this.logState.lines.length % evs.length]}`);
          this.refreshWidget("log_stream");
        }

        // 8A: Find
        else if (action === "find-preset") {
          this.findState.preset = btn.dataset.val;
          this.refreshWidget("find_timeline");
        } else if (action === "find-delete") {
          this.findState.deletedIds.push("f5");
          this.refreshWidget("find_timeline");
        } else if (action === "find-reset") {
          this.findState.deletedIds = [];
          this.refreshWidget("find_timeline");
        }

        // 8B: Background Jobs
        else if (action === "bg-op") {
          const op = btn.dataset.op;
          if (op === "fg") {
            this.bgState = { running: true, background: false, pid: 1482, terminalLocked: true, note: "🔴 Foreground rejim: `tail -F` terminalni band qilib qo'ydi — yangi buyruq bera olmaysiz!" };
          } else if (op === "bg") {
            this.bgState = { running: true, background: true, pid: 1482, terminalLocked: false, note: "🟢 Background `&`: buyruq fonda ishlamoqda, terminal darhol bo'shadi!" };
          } else if (op === "jobs") {
            this.bgState.note = this.bgState.running && this.bgState.background
              ? "📋 `jobs` chiqishi: `[1]+ Running tail -F /var/log/syslog &` (Job ID = %1)"
              : "Fonda ishlayotgan jarayon yo'q. Avval 2-tugmani (`&`) bosing.";
          } else if (op === "kill") {
            if (this.bgState.running) {
              this.bgState = { running: false, background: false, pid: 1482, terminalLocked: false, note: "🛑 `kill %1` fon jarayonini muvaffaqiyatli to'xtatdi (Terminated)." };
            } else {
              this.bgState.note = "To'xtatish uchun faol jarayon yo'q.";
            }
          }
          this.refreshWidget("bg_jobs");
        }

        // Quiz
        else if (action === "quiz-pick") {
          this.quizAnswers[parseInt(btn.dataset.q, 10)] = parseInt(btn.dataset.o, 10);
          this.renderTheoryWorkspace();
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.w1TheoryController = new W1TheoryController();
  });
})();
