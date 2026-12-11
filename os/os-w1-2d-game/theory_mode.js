// ============================================================================
// WIUT OPERATING SYSTEMS (5COSC041C) — WEEK 1 NAZARIY MODE & 24 ANIMATED LABS
// Inline Concept Cards (Nima -> Qanday Ishlaydi -> Misol -> Savol Qolmaydi)
// + 24 ta Jonli Interaktiv Simulyator va Diagramma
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

      // Interactive States for all 24 widgets
      this.layerState = { activeLayer: "kernel", reqStep: -1, timer: null };
      this.viewpointDevice = "server";
      this.historyEra = "multi";
      this.ossLicense = "gpl";
      this.dualModeState = { scenario: "syscall", step: 0, timer: null };
      this.timerLoopState = { useTimer: true, tick: 3, infiniteRunning: false, msg: "Boshlash uchun 'while(true) Ishga Tushirish' tugmasini bosing!", timer: null };
      this.driverState = { mode: "kernel", status: "ok", log: "Audio drayver normal ishlamoqda. 'Drayverda Xato Chiqarish' tugmasini bosing!" };
      this.secState = { uid: 1000, action: "read_own", sudoActive: false, msg: "Oddiy foydalanuvchi (UID=1000) holati. Quyidagi amallardan birini tanlang." };
      this.busState = { phase: "fetch", activeUnit: "cpu", step: 0, timer: null };
      this.ioState = { mode: "async", step: 0 };
      this.dmaState = { activeLevel: 2, transferType: "dma", progress: 0, timer: null, migrateStep: 0, coherentFixed: true };
      this.clusterState = { mode: "smp", node1Down: false };
      this.procState = { state: "READY", pc: "0x1040", log: "Jarayon RAM ga yuklandi (READY). Dispetcher navbatini kutmoqda." };
      this.threadState = { execMode: "concurrent", tick: 0 };
      this.kernelDsType = "rbtree";
      this.virtMode = "virt";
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
        return raw ? new Set(JSON.parse(raw)) : new Set(["m1_os_foundations"]);
      } catch (e) {
        return new Set(["m1_os_foundations"]);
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
      [this.layerState, this.dualModeState, this.timerLoopState, this.busState, this.dmaState, this.bootState].forEach(st => {
        if (st && st.timer) {
          clearInterval(st.timer);
          st.timer = null;
        }
      });
    }

    // ------------------------------------------------------------------------
    // MAIN WORKSPACE RENDER (INLINE CONCEPT CARDS + INLINE WIDGETS!)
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
        const wCount = (m.sections || []).filter(s => s.widget).length;
        return `
          <button class="tw-nav-item ${isActive ? "active" : ""} ${isRead ? "done" : ""}" data-action="select-module" data-idx="${idx}">
            <span class="tw-nav-num">${m.num}</span>
            <span class="tw-nav-text">
              <span class="tw-nav-title">${m.title}</span>
              <span class="tw-nav-meta">${m.duration} · ${wCount} Animatsiya · ${isRead ? "✓" : "Yangi"}</span>
            </span>
          </button>
        `;
      }).join("");

      const sectionsHtml = mod.sections.map(sec => `
        <article class="tw-concept-card">
          <h3 class="tw-section-title">${sec.heading}</h3>
          ${sec.intro ? `<p class="tw-concept-intro">${sec.intro}</p>` : ""}

          ${sec.howItWorks ? `
            <div class="tw-how-box">
              <div class="tw-box-label">⚙️ Qanday Ishlaydi? (Qadamma-qadam Mexanizmi)</div>
              <ul class="tw-bullet-list">
                ${sec.howItWorks.map(step => `<li>${step}</li>`).join("")}
              </ul>
            </div>
          ` : ""}

          ${sec.bullets ? `
            <ul class="tw-bullet-list">
              ${sec.bullets.map(b => `<li>${b}</li>`).join("")}
            </ul>
          ` : ""}

          ${sec.realExample || sec.clearDoubt ? `
            <div class="tw-deep-row">
              ${sec.realExample ? `<div class="tw-example-box"><div class="tw-box-label">💡 Real Hayot / Server Misoli</div><div>${sec.realExample}</div></div>` : ""}
              ${sec.clearDoubt ? `<div class="tw-doubt-box"><div class="tw-box-label">❓ Savol Qolmasligi Uchun Muhim Nuqta</div><div>${sec.clearDoubt}</div></div>` : ""}
            </div>
          ` : ""}

          ${sec.widget ? `<div class="tw-inline-widget" id="twWidget_${sec.widget}">${this.renderWidget(sec.widget)}</div>` : ""}
        </article>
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
              <div class="tw-cta-hint">24 ta jonli animatsiya + W10/W12 Mock Exam poydevori!</div>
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
        os_viewpoints: () => this.renderOsViewpointsWidget(),
        os_history: () => this.renderOsHistoryWidget(),
        gnu_oss_compare: () => this.renderGnuOssWidget(),
        dual_mode: () => this.renderDualModeWidget(),
        timer_loop: () => this.renderTimerLoopWidget(),
        driver_isolation: () => this.renderDriverIsolationWidget(),
        protection_security: () => this.renderProtectionSecurityWidget(),
        von_neumann_bus: () => this.renderVonNeumannBusWidget(),
        interrupt_io: () => this.renderInterruptIoWidget(),
        dma_race: () => this.renderDmaRaceWidget(),
        storage_pyramid: () => this.renderStoragePyramidWidget(),
        smp_cluster: () => this.renderSmpClusterWidget(),
        process_states: () => this.renderProcessStatesWidget(),
        thread_memory: () => this.renderThreadMemoryWidget(),
        kernel_ds: () => this.renderKernelDsWidget(),
        virt_vs_emu: () => this.renderVirtVsEmuWidget(),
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
    // MODULE 01 WIDGETS (4 ANIMATIONS)
    // ------------------------------------------------------------------------
    renderOsLayersWidget() {
      const layers = [
        { id: "apps", idx: 0, title: "4. Application Programs", ex: "Chrome, VS Code, Python, Compiler", desc: "Foydalanuvchi dasturi. Apparatga bevosita kira olmaydi — System Call orqali quyi qatlamga murojaat qiladi." },
        { id: "sys", idx: 1, title: "3. System Programs & Middleware", ex: "bash, ls, systemctl, DB & Grafika kutubxonalari", desc: "OS bilan keladi lekin Kernel emas! Dasturchilarga tayyor interfeys beradi." },
        { id: "kernel", idx: 2, title: "2. Operating System KERNEL", ex: "Linux Kernel — 24/7 RAM da yashovchi yadro", desc: "CPU, RAM va I/O ni boshqaruvchi haqiqiy resurs taqsimlovchi va nazorat dasturi." },
        { id: "hw", idx: 3, title: "1. Hardware (Apparat)", ex: "CPU Cores, DRAM RAM, SSD/HDD, Disk Controller", desc: "Jismoniy chiplar — elektr signallari va mashina buyruqlarini bajaradi." }
      ];
      const active = layers.find(l => l.id === this.layerState.activeLayer) || layers[2];
      const rs = this.layerState.reqStep;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 1.1 · 4 QATLAMLI ARXITEKTURA</div><h4 class="tw-anim-title">Foydalanuvchi Dasturidan Apparatgacha Jonli Sayohat</h4></div>
            <button class="tw-pill-btn play" data-action="layer-trace">▶ "Fayl O'qish" So'rovini Yuborish</button>
          </div>
          <div class="tw-stack-box">
            ${layers.map(l => {
              const flowHit = rs === l.idx || (rs >= 4 && rs === 7 - l.idx);
              return `
                <button class="tw-stack-tier ${l.id === this.layerState.activeLayer ? "active" : ""} ${flowHit ? "flowing" : ""}" data-action="layer-select" data-val="${l.id}">
                  <div class="tw-stack-head"><strong>${l.title}</strong><span class="tw-stack-ex">${l.ex}</span></div>
                  ${flowHit ? `<span class="tw-flow-badge">${rs < 4 ? "⬇ So'rov pastga" : "⬆ Javob tepaga"}</span>` : ""}
                </button>`;
            }).join("")}
          </div>
          <div class="tw-anim-caption"><strong>${active.title}:</strong> ${active.desc}</div>
        </div>
      `;
    }

    renderOsViewpointsWidget() {
      const views = {
        desktop: { title: "Workstation / Laptop (1 Foydalanuvchi)", conv: 95, util: 30, batt: 55, ui: "Boy GUI + Tezkor javob", desc: "Bitta odam uchun mo'ljallangan: OS go'zal interfeys va tezlikka urgu beradi, CPU ko'pincha 70% bo'sh tursa ham muammo emas." },
        server: { title: "Mainframe / Server (1000+ Foydalanuvchi)", conv: 40, util: 98, batt: 10, ui: "No-GUI CLI / SSH", desc: "Resurs unumdorligi hammadan muhim! GUI o'chiriladi, har bir MB RAM va CPU sikli foydalanuvchilarga adolatli bo'linadi." },
        mobile: { title: "Smartfon (iOS / Android)", conv: 92, util: 70, batt: 98, ui: "Touch, GPS, Ovoz, Energiya tejash", desc: "Kichik RAM va batareya sababli fon ilovalari uyquga ketadi, quvvat tejash bosh maqsadga aylanadi." },
        embedded: { title: "Embedded (Avtomobil / Kir yuvish mashinasi)", conv: 10, util: 90, batt: 80, ui: "Deyarli UI yo'q (Avtomatik)", desc: "Inson aralashuvisiz belgilangan millisekundlar ichida barqaror boshqaruvni amalga oshiradi." }
      };
      const v = views[this.viewpointDevice];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 1.2 · USER VIEW VS SYSTEM VIEW</div><h4 class="tw-anim-title">Har Xil Qurilmalarda OS Prioritetlari</h4></div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.viewpointDevice === "desktop" ? "active" : ""}" data-action="vp-pick" data-val="desktop">💻 Desktop PC</button>
            <button class="tw-pill-btn ${this.viewpointDevice === "server" ? "active" : ""}" data-action="vp-pick" data-val="server">🖥 Shared Server</button>
            <button class="tw-pill-btn ${this.viewpointDevice === "mobile" ? "active" : ""}" data-action="vp-pick" data-val="mobile">📱 Smartfon</button>
            <button class="tw-pill-btn ${this.viewpointDevice === "embedded" ? "active" : ""}" data-action="vp-pick" data-val="embedded">🚗 Embedded</button>
          </div>
          <div class="tw-meter-grid">
            <div class="tw-meter-row"><span>Qulaylik (Convenience):</span><div class="tw-meter-bar"><div class="tw-meter-fill c" style="width:${v.conv}%">${v.conv}%</div></div></div>
            <div class="tw-meter-row"><span>Resurs Unumdorligi (Utilization):</span><div class="tw-meter-bar"><div class="tw-meter-fill e" style="width:${v.util}%">${v.util}%</div></div></div>
            <div class="tw-meter-row"><span>Batareya / Avtonomiya:</span><div class="tw-meter-bar"><div class="tw-meter-fill a" style="width:${v.batt}%">${v.batt}%</div></div></div>
          </div>
          <div class="tw-anim-caption"><strong>${v.title} (${v.ui}):</strong> ${v.desc}</div>
        </div>
      `;
    }

    renderOsHistoryWidget() {
      const eras = {
        noos: { title: "1940s: OS Yo'q (ENIAC)", cpu: "15% band", blocks: ["J1 (Setup)", "IDLE (Karta almashtirish)", "IDLE", "J2 (Ish)", "IDLE"], note: "Odam perfokarta qo'yib bo'lguncha qimmatbaho CPU bo'sh qotib o'tirardi." },
        batch: { title: "1950s: Batch OS (IBM 7094)", cpu: "45% band", blocks: ["Job 1 CPU", "IDLE (Tape I/O)", "Job 2 CPU", "IDLE (Tape I/O)", "Job 3 CPU"], note: "OS keyingi ishga avtomatik o'tadi, lekin bitta ish I/O kutsa CPU hali ham kutadi." },
        multi: { title: "1960s: Multiprogramming", cpu: "85% band", blocks: ["Job 1", "Job 2 (J1 I/O da!)", "Job 3 (J2 I/O da!)", "Job 1", "Job 2"], note: "RAM da bir nechta ish turadi: biri I/O ga ketishi bilan CPU zudlik bilan boshqasiga o'tadi!" },
        time: { title: "1969+: Time-Sharing (UNIX / Linux)", cpu: "95% interaktiv", blocks: ["User1 (2ms)", "User2 (2ms)", "User3 (2ms)", "User1 (2ms)", "User2 (2ms)"], note: "Har bir foydalanuvchi 1 sekunddan kam vaqtda CPU bo'lagini oladi — jonli muloqot paydo bo'ldi!" }
      };
      const cur = eras[this.historyEra];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 1.3 · OS EVOLYUTSIYASI</div><h4 class="tw-anim-title">CPU Bekor Qolishidan (15%) Zamonaviy Multitasking (95%) gacha</h4></div>
            <div class="tw-cwd-badge">CPU Bandligi: <strong>${cur.cpu}</strong></div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.historyEra === "noos" ? "active" : ""}" data-action="hist-era" data-val="noos">1. No OS (1940s)</button>
            <button class="tw-pill-btn ${this.historyEra === "batch" ? "active" : ""}" data-action="hist-era" data-val="batch">2. Batch (1950s)</button>
            <button class="tw-pill-btn ${this.historyEra === "multi" ? "active" : ""}" data-action="hist-era" data-val="multi">3. Multiprogramming</button>
            <button class="tw-pill-btn ${this.historyEra === "time" ? "active" : ""}" data-action="hist-era" data-val="time">4. Time-Sharing (UNIX)</button>
          </div>
          <div class="tw-cpu-bar">${cur.blocks.map(b => `<div class="tw-cpu-slot ${b.includes("IDLE") ? "idle" : "busy"}">${b}</div>`).join("")}</div>
          <div class="tw-anim-caption"><strong>${cur.title}:</strong> ${cur.note}</div>
        </div>
      `;
    }

    renderGnuOssWidget() {
      const map = {
        gpl: { title: "GNU General Public License (GPL — Copyleft)", src: "Ochiq (100% Manba Kodi Ko'rinadi)", ex: "Linux Kernel, Debian GNU/Linux, GCC", rule: "Kodni o'rganish va o'zgartirish mumkin, ammo hosila mahsulot ham OCHIQ kodda tarqatilishi shart!" },
        bsd: { title: "BSD / MIT Permissive Litsenziyasi", src: "Ochiq Manba Kodi", ex: "FreeBSD, macOS (Darwin/BSD qismi)", rule: "Kodni ochiq holda olish hamda yopiq tijoriy mahsulot (macOS/PlayStation OS) ichida ishlatish ham mumkin." },
        prop: { title: "Proprietary / Closed-Source (DRM)", src: "Yopiq (Faqat Binary .exe/.dll)", ex: "Microsoft Windows, eski UNIX lar", rule: "Ichki kodni ko'rish yoki o'zgartirish litsenziya bilan taqiqlangan — tizimni 'qora quti' sifatida ishlatasiz." }
      };
      const cur = map[this.ossLicense];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 1.4 · L01 SLIDES 75–76</div><h4 class="tw-anim-title">Open-Source (GPL / BSD) vs Closed-Source (Proprietary) Solishtirmasi</h4></div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.ossLicense === "gpl" ? "active" : ""}" data-action="oss-pick" data-val="gpl">🐧 GNU/GPL (Linux)</button>
            <button class="tw-pill-btn ${this.ossLicense === "bsd" ? "active" : ""}" data-action="oss-pick" data-val="bsd">🍎 BSD (macOS Asosi)</button>
            <button class="tw-pill-btn ${this.ossLicense === "prop" ? "active" : ""}" data-action="oss-pick" data-val="prop">🔒 Closed-Source (Windows)</button>
          </div>
          <div class="tw-io-panel">
            <strong>${cur.title}</strong><br>
            <span>📂 Kodga kirish: <code>${cur.src}</code></span> · <span>📦 Misollar: <code>${cur.ex}</code></span>
            <p style="margin:6px 0 0">${cur.rule}</p>
          </div>
        </div>
      `;
    }

    // ------------------------------------------------------------------------
    // MODULE 02 WIDGETS (4 ANIMATIONS)
    // ------------------------------------------------------------------------
    renderDualModeWidget() {
      const sc = this.dualModeState.scenario;
      const st = this.dualModeState.step;
      const scenarios = {
        syscall: [
          { ring: "USER (Mode Bit = 1)", activeNode: "app", pkt: "18%", log: "1-qadam: Oddiy dastur User Mode da fayl o'qish uchun `read()` System Call ni chaqirdi." },
          { ring: "TRAP -> KERNEL (Mode Bit = 0)", activeNode: "trap", pkt: "50%", log: "2-qadam: Software Trap CPU Mode Bit ni `1 -> 0` (Kernel Mode) ga o'tkazdi." },
          { ring: "KERNEL EXECUTES (Mode Bit = 0)", activeNode: "kernel", pkt: "82%", log: "3-qadam: Kernel Mode ruxsatlarni tekshirib, diskdan ma'lumotni RAM buferiga o'qidi." },
          { ring: "RETURN -> USER (Mode Bit = 1)", activeNode: "app", pkt: "18%", log: "4-qadam: Natija dasturga qaytdi va Mode Bit yana `1` ga tushirildi." }
        ],
        illegal: [
          { ring: "USER (Mode Bit = 1)", activeNode: "app", pkt: "18%", log: "1-qadam: Dastur User Mode da turib bevosita `HLT` / disk I/O port buyrug'ini bermoqchi!" },
          { ring: "HARDWARE EXCEPTION TRAP!", activeNode: "trap", pkt: "50%", log: "2-qadam: CPU tekshiradi: Mode Bit == 1! Privileged buyruq BLOKLANDI -> Trap!" },
          { ring: "KERNEL TERMINATES (Mode Bit = 0)", activeNode: "kernel", pkt: "82%", log: "3-qadam: Kernel boshqa jarayonlarni saqlab qolish uchun qoidabuzar dasturni o'ldirdi." }
        ]
      };
      const frames = scenarios[sc] || scenarios.syscall;
      const cur = frames[Math.min(st, frames.length - 1)];
      const isKernel = cur.ring.includes("= 0");
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 2.1 · DUAL-MODE HARDWARE BIT</div><h4 class="tw-anim-title">CPU Mode Bit (<code>1 ↔ 0</code>) &amp; System Call O'tishi</h4></div>
            <div class="tw-mode-bit-pill ${isKernel ? "kernel" : "user"}">CPU MODE BIT: <strong>${isKernel ? "0 (KERNEL)" : "1 (USER)"}</strong></div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${sc === "syscall" ? "active" : ""}" data-action="dual-scenario" data-val="syscall">📄 1. Qonuniy System Call</button>
            <button class="tw-pill-btn ${sc === "illegal" ? "active" : ""}" data-action="dual-scenario" data-val="illegal">🛡 2. Taqiqlangan Buyruq</button>
            <button class="tw-pill-btn play" data-action="dual-play">▶ Jonli Animatsiya</button>
            <button class="tw-pill-btn" data-action="dual-step">Qadam (${st + 1}/${frames.length}) ⏭</button>
          </div>
          <div class="tw-dual-stage">
            <div class="tw-ring-box ${cur.activeNode === "app" ? "glow-cyan" : ""}">
              <div class="tw-ring-badge">USER SPACE · Mode Bit = 1</div><div class="tw-ring-name">📱 User Application</div><div class="tw-ring-sub">Privileged buyruqlar taqiqlangan</div>
            </div>
            <div class="tw-bus-track">
              <div class="tw-bus-line"></div>
              <div class="tw-bus-packet ${isKernel ? "kernel-pkt" : ""}" style="left:${cur.pkt}">⚡</div>
              <div class="tw-ring-box mid ${cur.activeNode === "trap" ? "glow-amber" : ""}"><div class="tw-ring-name">🚪 Trap Gate</div><div class="tw-ring-sub">${cur.ring}</div></div>
            </div>
            <div class="tw-ring-box kernel-box ${cur.activeNode === "kernel" ? "glow-emerald" : ""}">
              <div class="tw-ring-badge kernel">KERNEL SPACE · Mode Bit = 0</div><div class="tw-ring-name">🐧 Linux Kernel</div><div class="tw-ring-sub">To'liq apparat huquqi</div>
            </div>
          </div>
          <div class="tw-anim-caption">${cur.log}</div>
        </div>
      `;
    }

    renderTimerLoopWidget() {
      const { useTimer, tick, infiniteRunning, msg } = this.timerLoopState;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 2.2 · HARDWARE TIMER</div><h4 class="tw-anim-title">Cheksiz Sikl (<code>while(true)</code>) dan Taymer Qanday Qutqaradi?</h4></div>
            <div class="tw-cwd-badge">Timer Counter: <strong>${useTimer ? tick + " ms" : "O'CHIRILGAN ∞"}</strong></div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${useTimer ? "active" : ""}" data-action="tl-mode" data-val="on">⏱ Hardware Timer YOQILGAN</button>
            <button class="tw-pill-btn ${!useTimer ? "active" : ""}" data-action="tl-mode" data-val="off">🚫 Taymersiz (1960s usuli)</button>
            <button class="tw-pill-btn play" data-action="tl-run">${infiniteRunning ? "⏳ Sikl ishlamoqda..." : "▶ while(true) Ishga Tushirish"}</button>
          </div>
          <div class="tw-anim-caption" style="border-left-color:${!useTimer && tick === 0 ? "#f43f5e" : "#2dd4bf"}">${msg}</div>
        </div>
      `;
    }

    renderDriverIsolationWidget() {
      const { mode, status, log } = this.driverState;
      const isUser = mode === "userspace";
      const crashed = status === "crashed";
      const recovered = status === "recovered";
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 2.3 · W12 MOCK EXAM Q8 (6 BALL!)</div><h4 class="tw-anim-title">Kernel-Mode vs User-Space Isolated Driver (Crash Test)</h4></div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${!isUser ? "active" : ""}" data-action="drv-mode" data-val="kernel">1. Kernel-Mode Audio Driver</button>
            <button class="tw-pill-btn ${isUser ? "active" : ""}" data-action="drv-mode" data-val="userspace">2. User-Space Audio Driver</button>
            <button class="tw-pill-btn danger" data-action="drv-crash">💥 Drayverda Xato Chiqarish</button>
            ${isUser && crashed ? `<button class="tw-pill-btn play" data-action="drv-restart">🔄 Supervisor Qayta Ishga Tushirsin</button>` : ""}
            <button class="tw-pill-btn" data-action="drv-reset">↺ Reset</button>
          </div>
          <div class="tw-dual-stage">
            <div class="tw-ring-box ${!isUser ? "missing" : (crashed ? "broken-box" : "glow-cyan")}">
              <div class="tw-ring-badge">USER SPACE · Virtual Address Isolation</div>
              <div class="tw-ring-name">${isUser ? (crashed ? "🔊 Audio Driver CRASHED ❌" : (recovered ? "🔊 Audio RESTARTED ✅" : "🔊 Audio Driver Service")) : "💻 Oddiy Ilovalar"}</div>
              <div class="tw-ring-sub">${isUser ? "IPC + Context Switch narxi bor, lekin OS ga zarar yetkazmaydi" : "Audio driver bu yerda emas — Kernel ichida"}</div>
            </div>
            <div class="tw-ring-box mid"><div class="tw-ring-name">🛡 Protection Boundary</div><div class="tw-ring-sub">${isUser ? "Xotira izolyatsiyasi bor ✓" : "Chegara yo'q! 1 xato -> Kernel Panic!"}</div></div>
            <div class="tw-ring-box ${!isUser && crashed ? "broken-box" : "glow-emerald"}">
              <div class="tw-ring-badge kernel">KERNEL SPACE · Mode Bit = 0</div>
              <div class="tw-ring-name">${!isUser && crashed ? "💀 KERNEL PANIC (OS O'LDI)" : "🐧 OS Kernel TIRIK ✅"}</div>
              <div class="tw-ring-sub">${!isUser ? "To'g'ridan-to'g'ri kernel xotirasini buzdi" : "Supervisor drayverni qayta yoqa oladi"}</div>
            </div>
          </div>
          <div class="tw-anim-caption">${log}</div>
        </div>
      `;
    }

    renderProtectionSecurityWidget() {
      const { uid, sudoActive, msg } = this.secState;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 2.4 · L01 SLIDE 53</div><h4 class="tw-anim-title">UID / GID Protection &amp; <code>sudo</code> Privilege Escalation</h4></div>
            <div class="tw-cwd-badge">Effective UID: <strong>${sudoActive ? "0 (root — sudo!)" : uid + " (student)"}</strong></div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn" data-action="sec-act" data-val="own">📄 O'z faylini o'qish</button>
            <button class="tw-pill-btn danger" data-action="sec-act" data-val="shadow">🔒 /etc/shadow (root fayli) ga kirish</button>
            <button class="tw-pill-btn play" data-action="sec-act" data-val="sudo">🔑 sudo bilan huquqni oshirish</button>
            <button class="tw-pill-btn" data-action="sec-act" data-val="reset">↺ Oddiy userga qaytish</button>
          </div>
          <div class="tw-anim-caption">${msg}</div>
        </div>
      `;
    }

    // ------------------------------------------------------------------------
    // MODULE 03 WIDGETS (5 ANIMATIONS)
    // ------------------------------------------------------------------------
    renderVonNeumannBusWidget() {
      const steps = [
        { unit: "rom", text: "1. Bootstrap (ROM Firmware): Kompyuter yonganda BIOS/UEFI apparatni tekshirib Kernel ni diskdan RAM ga yuklaydi." },
        { unit: "cpu", text: "2. FETCH: CPU Program Counter (PC) manzilidagi navbatdagi buyruqni Common Bus orqali RAM dan oladi." },
        { unit: "ram", text: "3. DECODE & EXECUTE: CPU buyruqni tahlil qilib bajaradi va kerakli ma'lumotni RAM bilan almashadi." },
        { unit: "ctrl", text: "4. DEVICE CONTROLLER: Disk/USB kontrolleri o'z local bufferiga ma'lumot yig'ib Driver orqali OS ga uzatadi." }
      ];
      const cur = steps[this.busState.step];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 3.1 · COMMON SYSTEM BUS &amp; BOOTSTRAP</div><h4 class="tw-anim-title">Von Neumann Sikli, Device Controllers &amp; ROM Bootstrap</h4></div>
            <button class="tw-pill-btn play" data-action="bus-step">Keyingi Bosqich (${this.busState.step + 1}/4) ⏭</button>
          </div>
          <div class="tw-cluster-grid">
            <div class="tw-io-panel ${cur.unit === "rom" ? "glow-emerald" : ""}"><strong>🔌 ROM Firmware</strong><br>Bootstrap Program (BIOS/UEFI)</div>
            <div class="tw-io-panel ${cur.unit === "cpu" ? "glow-emerald" : ""}"><strong>🧠 CPU + PC</strong><br>Fetch → Decode → Execute</div>
            <div class="tw-io-panel ${cur.unit === "ctrl" ? "glow-emerald" : ""}"><strong>💾 Device Controllers</strong><br>Local Buffer + OS Drivers</div>
          </div>
          <div class="tw-io-panel ${cur.unit === "ram" ? "glow-emerald" : ""}" style="margin-top:8px; text-align:center"><strong>⚡ COMMON SYSTEM BUS ↔ MAIN MEMORY (RAM)</strong></div>
          <div class="tw-anim-caption">${cur.text}</div>
        </div>
      `;
    }

    renderInterruptIoWidget() {
      const m = this.ioState.mode;
      const st = this.ioState.step;
      const syncSteps = [
        "1. Dastur `read()` I/O ni boshladi -> Disk kontroller ishga tushdi.",
        "2. CPU `Wait loop` ichida qimirlamay kutyapti (Idle)! Boshqa dastur ishlay olmaydi.",
        "3. Disk tugadi -> Interrupt! Endigina boshqaruv user dasturga qaytdi."
      ];
      const asyncSteps = [
        "1. Dastur I/O ni boshladi -> OS `Device-Status Table` da Disk = BUSY yozdi va CPU darhol boshqa dasturga o'tdi!",
        "2. Disk tugab Interrupt berdi -> CPU darhol joriy `PC (Program Counter) va Registrlar` ni saqladi! (L01 SmartArt & W12 Q1c)",
        "3. ISR bajarilib jadval READY bo'ldi va saqlangan `PC & Registrlar` tiklanib dastur to'xtagan nuqtasidan davom etdi!"
      ];
      const list = m === "sync" ? syncSteps : asyncSteps;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 3.2 · L01 SMARTART &amp; W12 Q1c</div><h4 class="tw-anim-title">Sync vs Async I/O, Device-Status Table &amp; PC Saqlash</h4></div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "sync" ? "active" : ""}" data-action="io-mode" data-val="sync">⏳ Synchronous (Wait Loop)</button>
            <button class="tw-pill-btn ${m === "async" ? "active" : ""}" data-action="io-mode" data-val="async">⚡ Asynchronous + Interrupt &amp; PC Save</button>
            <button class="tw-pill-btn play" data-action="io-step">Qadam (${st + 1}/3) ⏭</button>
          </div>
          <div class="tw-io-grid">
            <div class="tw-io-panel">
              <div class="tw-col-title">🖥 CPU &amp; Saqlangan Kontekst</div>
              <div class="tw-io-badge">${m === "sync" && st === 1 ? "😴 CPU KUTMOQDA (Idle)" : "⚡ CPU FAOL"}</div>
              <div class="tw-pc-box"><strong>PC:</strong> <code>${st === 1 && m === "async" ? "0x40A8 [SAQLANDI ✓]" : "0x40A8"}</code> · <strong>Regs:</strong> <code>${st >= 1 && m === "async" ? "Stackda ✓" : "Faol"}</code></div>
            </div>
            <div class="tw-io-panel">
              <div class="tw-col-title">📋 OS Device-Status Table</div>
              <table class="tw-mini-table">
                <tr><th>Qurilma</th><th>Manzil</th><th>Holat</th></tr>
                <tr><td>Disk SDA</td><td>0x1F0</td><td><span class="tw-status ${st === 2 ? "ok" : "busy"}">${st === 2 ? "READY ✓" : "BUSY"}</span></td></tr>
                <tr><td>Keyboard</td><td>0x060</td><td><span class="tw-status ok">IDLE</span></td></tr>
              </table>
            </div>
          </div>
          <div class="tw-anim-caption">${list[st]}</div>
        </div>
      `;
    }

    renderDmaRaceWidget() {
      const isDma = this.dmaState.transferType === "dma";
      const prog = this.dmaState.progress;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 3.3 · W10 MOCK #12</div><h4 class="tw-anim-title">DMA Controller (1 Interrupt) vs CPU Polling (4,096 Interrupt)</h4></div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${isDma ? "active" : ""}" data-action="dma-mode" data-val="dma">⚡ DMA (Blok uchun 1 Interrupt)</button>
            <button class="tw-pill-btn ${!isDma ? "active" : ""}" data-action="dma-mode" data-val="pio">🐢 CPU Polling (Har baytda Interrupt)</button>
            <button class="tw-pill-btn play" data-action="dma-run">▶ 4 KB Blok Ko'chirish</button>
          </div>
          <div class="tw-dma-box">
            <div class="tw-dma-row">
              <div class="tw-dma-node">💾 SSD Buffer</div>
              <div class="tw-dma-pipe"><div class="tw-dma-fill ${isDma ? "dma" : "pio"}" style="width:${prog}%"></div></div>
              <div class="tw-dma-node">🧠 Main Memory (RAM)</div>
            </div>
            <div class="tw-dma-metrics">
              <span>Ko'chirildi: <strong>${prog}%</strong></span>
              <span>CPU bandligi: <strong>${isDma ? "0% — CPU boshqa vazifalarni bajarayapti!" : "100% — CPU bayt tashish bilan band!"}</strong></span>
              <span>Interruptlar: <strong>${prog === 0 ? "0" : (isDma ? (prog === 100 ? "1 ta ✓" : "0 (DMA ishlamoqda)") : Math.round(prog * 40.96) + " ta")}</strong></span>
            </div>
          </div>
        </div>
      `;
    }

    renderStoragePyramidWidget() {
      const levels = [
        { name: "1. CPU Registers", tech: "CMOS", size: "~1 KB", speed: "0.25–0.5 ns", vol: "Volatile", width: "30%", color: "#f43f5e", desc: "Eng tez va qimmat xotira (CPU ichida)." },
        { name: "2. Cache (L1–L3)", tech: "SRAM", size: "4–64 MB", speed: "0.5–25 ns", vol: "Volatile", width: "46%", color: "#f59e0b", desc: "Issiq ma'lumotlar keshlanadi (Hardware boshqaradi)." },
        { name: "3. Main Memory (RAM)", tech: "DRAM", size: "8–64 GB", speed: "80–250 ns", vol: "Volatile (O'chadi!)", width: "64%", color: "#38bdf8", desc: "CPU to'g'ridan-to'g'ri murojaat qiladigan yagona katta xotira!" },
        { name: "4. SSD", tech: "NAND Flash", size: "512 GB–4 TB", speed: "0.05 ms", vol: "Non-Volatile", width: "82%", color: "#2dd4bf", desc: "Elektr o'chsa ham saqlanadi, HDD dan ~100x tez." },
        { name: "5. HDD", tech: "Magnetic Platters", size: "1–20 TB", speed: "5 ms", vol: "Non-Volatile", width: "98%", color: "#a855f7", desc: "RAM dan ~50,000x sekin, tracks & sectors!" }
      ];
      const active = levels[this.dmaState.activeLevel];
      const ms = this.dmaState.migrateStep;
      const migChain = ["💾 Disk (A=10)", "🧠 RAM (A=10)", "⚡ Cache (A=10)", "🔥 Register (A=11) + Coherency ✓"];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 3.4 · L01 SLIDES 33–35 &amp; 51</div><h4 class="tw-anim-title">Xotira Piramidasi, Data <code>A</code> Migratsiyasi &amp; Cache Coherency</h4></div>
            <button class="tw-pill-btn play" data-action="mig-step">▶ "A = A + 1" Migratsiyasi (${ms + 1}/4)</button>
          </div>
          <div class="tw-pyramid-col">
            ${levels.map((lv, i) => `<button class="tw-pyr-tier ${i === this.dmaState.activeLevel ? "active" : ""}" style="width:${lv.width}; border-color:${lv.color}" data-action="storage-level" data-idx="${i}"><span>${lv.name}</span><span>${lv.speed}</span></button>`).join("")}
            <div class="tw-pyr-detail" style="border-left-color:${active.color}"><strong>${active.name}</strong> (${active.tech}) · <code>${active.size}</code> · <code>${active.speed}</code> · <em>${active.vol}</em><br>${active.desc}</div>
          </div>
          <div class="tw-mig-bar">${migChain.map((c, idx) => `<div class="tw-mig-node ${idx === ms ? "active" : (idx < ms ? "done" : "")}">${c}</div>`).join("")}</div>
        </div>
      `;
    }

    renderSmpClusterWidget() {
      const m = this.clusterState.mode;
      const down = this.clusterState.node1Down;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 3.5 · L01 SLIDES 58–63</div><h4 class="tw-anim-title">SMP vs AMP, NUMA &amp; Clustered Systems Failover</h4></div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "smp" ? "active" : ""}" data-action="clu-mode" data-val="smp">⚖️ SMP</button>
            <button class="tw-pill-btn ${m === "amp" ? "active" : ""}" data-action="clu-mode" data-val="amp">👑 AMP</button>
            <button class="tw-pill-btn ${m === "numa" ? "active" : ""}" data-action="clu-mode" data-val="numa">🔀 NUMA</button>
            <button class="tw-pill-btn ${m === "cluster" ? "active" : ""}" data-action="clu-mode" data-val="cluster">🔗 Cluster Failover</button>
            ${m === "cluster" ? `<button class="tw-pill-btn danger" data-action="clu-fail">${down ? "✅ Server-1 Tiklash" : "💥 Server-1 Yiqitish"}</button>` : ""}
          </div>
          <div class="tw-cluster-grid">
            ${m === "smp" ? `<div class="tw-io-panel"><strong>CPU 0</strong><br>Hamma OS/User ishi</div><div class="tw-io-panel"><strong>CPU 1</strong><br>Teng huquqli CPU</div><div class="tw-io-panel"><strong>Shared RAM</strong><br>Umumiy xotira</div>` :
              m === "amp" ? `<div class="tw-io-panel"><strong>CPU 0 (Master)</strong><br>Boshqaruvchi yadro</div><div class="tw-io-panel"><strong>CPU 1 (Worker)</strong><br>Faqat maxsus vazifa</div><div class="tw-io-panel"><strong>Kamchiligi</strong><br>Master band bo'lsa kutadi</div>` :
              m === "numa" ? `<div class="tw-io-panel glow-emerald"><strong>CPU 0 ↔ Local RAM</strong><br>⚡ Juda tez (1-qo'l)</div><div class="tw-io-panel"><strong>Interconnect</strong><br>Shina orqali o'tish</div><div class="tw-io-panel"><strong>CPU 0 → Remote RAM</strong><br>🐢 Sekinroq kirish</div>` :
              `<div class="tw-io-panel ${down ? "broken-box" : "glow-emerald"}"><strong>Node A</strong><br>${down ? "❌ OFFLINE" : "🟢 ACTIVE"}</div><div class="tw-io-panel ${down ? "glow-emerald" : "glow-cyan"}"><strong>Node B (Hot-Standby / DLM)</strong><br>${down ? "🚀 FAILOVER! Ishni oldi!" : "🛡 Zaxira tayyor"}</div><div class="tw-io-panel"><strong>SAN Shared Disk</strong><br>Ma'lumot saqlandi!</div>`}
          </div>
        </div>
      `;
    }

    // ------------------------------------------------------------------------
    // MODULE 04 WIDGETS (3 ANIMATIONS)
    // ------------------------------------------------------------------------
    renderProcessStatesWidget() {
      const { state, pc, log } = this.procState;
      const states = ["NEW", "READY", "RUNNING", "WAITING", "TERMINATED"];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 4.1 · W10 #2 &amp; W12 SEC A #1, Q1</div><h4 class="tw-anim-title">Jarayon Holatlari Mashinasi (Process State Transitions)</h4></div>
            <div class="tw-cwd-badge">Holat: <strong>${state}</strong> · PC: <code>${pc}</code></div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn play" data-action="ps-ev" data-val="dispatch">1. Dispatch (Ready → Running)</button>
            <button class="tw-pill-btn" data-action="ps-ev" data-val="io">2. Disk I/O So'rovi (→ Waiting)</button>
            <button class="tw-pill-btn" data-action="ps-ev" data-val="quantum">3. Time Quantum Tugadi (→ Ready)</button>
            <button class="tw-pill-btn" data-action="ps-ev" data-val="iodone">4. I/O Tugadi (Waiting → Ready)</button>
            <button class="tw-pill-btn danger" data-action="ps-ev" data-val="exit">5. Exit (→ Terminated)</button>
            <button class="tw-pill-btn" data-action="ps-ev" data-val="reset">↺ Reset</button>
          </div>
          <div class="tw-boot-steps">
            ${states.map(s => `<div class="tw-boot-node ${state === s ? "active" : ""}"><div class="tw-boot-label">${s}</div></div>`).join("")}
          </div>
          <div class="tw-anim-caption">${log}</div>
        </div>
      `;
    }

    renderThreadMemoryWidget() {
      const em = this.threadState.execMode;
      const tick = this.threadState.tick;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 4.2 · W10 #3, #14 &amp; W12 Q3</div><h4 class="tw-anim-title">Thread Xotira Xaritasi &amp; Concurrency vs Parallelism</h4></div>
            <button class="tw-pill-btn play" data-action="thr-step">▶ CPU Takti (${tick + 1})</button>
          </div>
          <div class="tw-thread-layout">
            <div class="tw-io-panel">
              <div class="tw-col-title">📦 Shared vs Private Thread Xotirasi</div>
              <div class="tw-shared-mem"><strong>UMUMIY (Shared):</strong> <code>Code</code> · <code>Globals</code> · <code>Heap</code> · <code>Open Files</code></div>
              <div class="tw-priv-row">
                <div class="tw-priv-box"><strong>Thread 1</strong><br><code>Stack 1</code> + <code>PC/Regs 1</code></div>
                <div class="tw-priv-box"><strong>Thread 2</strong><br><code>Stack 2</code> + <code>PC/Regs 2</code></div>
              </div>
            </div>
            <div class="tw-io-panel">
              <div class="tw-col-title">⚡ Concurrency (1 Core) vs Parallelism (2 Cores)</div>
              <div class="tw-anim-controls">
                <button class="tw-pill-btn ${em === "concurrent" ? "active" : ""}" data-action="thr-mode" data-val="concurrent">Concurrency (1 Core)</button>
                <button class="tw-pill-btn ${em === "parallel" ? "active" : ""}" data-action="thr-mode" data-val="parallel">Parallelism (2 Cores)</button>
              </div>
              ${em === "concurrent" ? `<div class="tw-core-track"><span>Core 1:</span><span class="tw-core-pill ${tick % 2 === 0 ? "t1" : "t2"}">${tick % 2 === 0 ? "Thread 1 (T2 kutyapti)" : "Thread 2 (T1 kutyapti)"}</span></div>` :
                `<div class="tw-core-track"><span>Core 1:</span><span class="tw-core-pill t1">Thread 1 (Bir vaqtda!)</span></div><div class="tw-core-track" style="margin-top:6px"><span>Core 2:</span><span class="tw-core-pill t2">Thread 2 (Bir vaqtda!)</span></div>`}
            </div>
          </div>
        </div>
      `;
    }

    renderKernelDsWidget() {
      const ds = {
        rbtree: { title: "Balanced Binary Search Tree (Red-Black Tree — <linux/rbtree.h>)", perf: "O(lg n) kafolatlangan", ex: "[vruntime=12] ← [25] → [40] (Chap <= O'ng, doim muvozanatda)", desc: "Linux CFS CPU Scheduler navbatdagi jarayonni daraxtdan O(lg n) tezlikda topadi." },
        list: { title: "Circular Doubly Linked List (<linux/list.h>)", perf: "O(1) qo'shish/o'chirish", ex: "HEAD ⇄ [Task A] ⇄ [Task B] ⇄ [Task C] ⇄ HEAD", desc: "Ready queue va barcha kernel jarayonlari `task_struct` ro'yxatida bog'langan." },
        bitmap: { title: "Bitmap (Bitlar Massivi)", perf: "O(1) xotira ixchamligi", ex: "[ 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 ]  (1=Band, 0=Bo'sh)", desc: "Millionlab disk bloklari yoki Inode larning band/bo'shligini atigi 1 bitda saqlaydi!" },
        hash: { title: "Hash Map", perf: "O(1) o'rtacha izlash", ex: "hash(PID=1042) -> bucket[18] -> task_struct*", desc: "PID yoki kesh sahifalarini bir zumda topish uchun." }
      };
      const cur = ds[this.kernelDsType];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 4.3 · L01 SLIDES 77–80</div><h4 class="tw-anim-title">Linux Yadro Ma'lumot Tuzilmalari (<code>&lt;linux/list.h&gt;</code>)</h4></div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.kernelDsType === "rbtree" ? "active" : ""}" data-action="kds-pick" data-val="rbtree">🌲 Red-Black Tree</button>
            <button class="tw-pill-btn ${this.kernelDsType === "list" ? "active" : ""}" data-action="kds-pick" data-val="list">🔗 Circular List</button>
            <button class="tw-pill-btn ${this.kernelDsType === "bitmap" ? "active" : ""}" data-action="kds-pick" data-val="bitmap">🟩 Bitmap</button>
            <button class="tw-pill-btn ${this.kernelDsType === "hash" ? "active" : ""}" data-action="kds-pick" data-val="hash">#️⃣ Hash Map</button>
          </div>
          <div class="tw-io-panel">
            <strong>${cur.title}</strong> · Tezlik: <code>${cur.perf}</code><br>
            <div class="tw-boot-cmd" style="margin:8px 0"><code>${cur.ex}</code></div>
            <span>${cur.desc}</span>
          </div>
        </div>
      `;
    }

    // ------------------------------------------------------------------------
    // MODULES 05–08 WIDGETS
    // ------------------------------------------------------------------------
    renderVirtVsEmuWidget() {
      const m = this.virtMode;
      const map = {
        virt: { title: "Virtualization (VirtualBox / VMware / KVM)", speed: "95% Native Tezlik", how: "Host x86 ↔ Guest x86 (Bir xil CPU -> buyruqlar to'g'ridan-to'g'ri ishlaydi!)", use: "Cloud (AWS EC2), Debian Server Lab." },
        emu: { title: "Emulation (ARM / PowerPC -> x86)", speed: "10–25% Sekin", how: "Har bir begona CPU mashina buyrug'i dasturiy tarjima qilinadi.", use: "Eski konsol o'yinlari yoki ARM emulyatorlari." },
        interp: { title: "Interpretation (Python / JS)", speed: "O'rtacha (Bytecode -> CPU)", how: "Kod oldindan kompilyatsiya qilinmagan — qatorma-qator tarjima qilinadi.", use: "Python skriptlar, Bash shell." }
      };
      const cur = map[m];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 5.1 · L01 SLIDE 54</div><h4 class="tw-anim-title">Virtualization vs Emulation vs Interpretation</h4></div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "virt" ? "active" : ""}" data-action="virt-pick" data-val="virt">⚡ Virtualization</button>
            <button class="tw-pill-btn ${m === "emu" ? "active" : ""}" data-action="virt-pick" data-val="emu">🐢 Emulation</button>
            <button class="tw-pill-btn ${m === "interp" ? "active" : ""}" data-action="virt-pick" data-val="interp">📜 Interpretation</button>
          </div>
          <div class="tw-io-panel"><strong>${cur.title}</strong> · Tezlik: <code>${cur.speed}</code><br>${cur.how}<br><em>Qayerda: ${cur.use}</em></div>
        </div>
      `;
    }

    renderBootVmWidget() {
      const stages = [
        { icon: "🪟", title: "1. VirtualBox VMM", cmd: "2GB RAM, 2 vCPU, 20GB VDI, NAT", desc: "Type-2 Hypervisor Debian uchun virtual apparat yaratadi." },
        { icon: "🔌", title: "2. Virtual BIOS", cmd: "Boot debian-13.2.0-amd64-netinst.iso", desc: "Firmware MBR/EFI sektoridan yuklovchini chaqiradi." },
        { icon: "📜", title: "3. GRUB2 (1024x768)", cmd: "GRUB_GFXMODE=1024x768 && sudo update-grub", desc: "GRUB da 'c' -> `videoinfo` orqali ekran o'lchami sozlanadi." },
        { icon: "🐧", title: "4. Kernel + DKMS", cmd: "sudo apt update && sudo apt install build-essential dkms linux-headers-$(uname -r)", desc: "W10 #36: `apt update` ro'yxatni yangilaydi; `apt install` Guest Additions uchun kompilyator o'rnatadi!" },
        { icon: "⌨️", title: "5. CLI + Guest Add", cmd: "usermod -aG sudo student && sudo ./VBoxLinuxAdditions.run --nox11", desc: "No-GUI tezkor server (~150 MB RAM)." }
      ];
      const cur = this.bootState.step;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 5.2 · DEBIAN SERVER &amp; W10 #36</div><h4 class="tw-anim-title">Debian 13 VM Yuklanish va Sozlash Zanjiri</h4></div>
            <button class="tw-pill-btn play" data-action="boot-play">▶ Auto Yuklash</button>
          </div>
          <div class="tw-boot-steps">${stages.map((s, i) => `<button class="tw-boot-node ${i === cur ? "active" : (i < cur ? "done" : "")}" data-action="boot-step" data-idx="${i}"><div class="tw-boot-icon">${s.icon}</div><div class="tw-boot-label">${s.title}</div></button>`).join("")}</div>
          <div class="tw-boot-detail"><div class="tw-boot-cmd"><code>$ ${stages[cur].cmd}</code></div><div class="tw-boot-desc">${stages[cur].desc}</div></div>
        </div>
      `;
    }

    renderFhsWidget() {
      const nodes = {
        "/": { label: "/ (Root)", role: "Butun Linux daraxtining yagona ildizi.", sample: "bin/  etc/  home/  mnt/  root/  tmp/  usr/  var/", tip: "Barcha disklar shu yagona daraxtga ulanadi." },
        "/home/student": { label: "/home/student (~)", role: "Oddiy foydalanuvchining shaxsiy uy papkasi.", sample: "Documents/  Downloads/  readme.txt  .bashrc", tip: "`cd ~` har doim shu yerga qaytaradi." },
        "/root": { label: "/root", role: "Administrator (superuser) uyi.", sample: ".profile  admin_scripts/", tip: "Diqqat! `/root` va `/` ikki xil katalog!" },
        "/etc": { label: "/etc", role: "Konfiguratsiya fayllari.", sample: "passwd  group  fstab  default/grub", tip: "Sozlamalarni o'zgartirish shu yerda." },
        "/var/log": { label: "/var/log", role: "Tizim jurnallari (loglar).", sample: "syslog  auth.log  dpkg.log", tip: "`tail -F /var/log/syslog`." },
        "/tmp": { label: "/tmp", role: "Vaqtinchalik fayllar.", sample: "sess_91a8.tmp", tip: "Reboot da tozalanishi mumkin." },
        "/usr/bin": { label: "/usr/bin & /bin", role: "Buyruqlar va dasturlar.", sample: "ls  find  cat  less  wc", tip: "`which find` shu papkani ko'rsatadi." },
        "/mnt/cdrom": { label: "/mnt", role: "CD-ROM / USB ulash nuqtasi.", sample: "VBoxLinuxAdditions.run", tip: "`sudo mount /dev/cdrom /mnt/cdrom`." }
      };
      const sel = nodes[this.fhsState.selected] || nodes["/"];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 6.1 · LINUX FHS</div><h4 class="tw-anim-title">FHS Daraxti &amp; <code>cd</code> Simulyatori</h4></div>
            <div class="tw-cwd-badge">pwd: <code>${this.fhsState.cwd}</code></div>
          </div>
          <div class="tw-fhs-grid">
            <div class="tw-fhs-tree">${Object.keys(nodes).map(p => `<button class="tw-fhs-btn ${this.fhsState.selected === p ? "active" : ""} ${this.fhsState.cwd === p ? "is-cwd" : ""}" data-action="fhs-select" data-path="${p}"><span>${nodes[p].label}</span>${this.fhsState.cwd === p ? `<span class="tw-cwd-pin">📍</span>` : ""}</button>`).join("")}</div>
            <div class="tw-fhs-inspector">
              <div class="tw-fhs-card"><div class="tw-fhs-card-title">📂 ${sel.label}</div><p class="tw-fhs-role">${sel.role}</p><div class="tw-fhs-sample"><code>${sel.sample}</code></div><div class="tw-fhs-tip">💡 ${sel.tip}</div></div>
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

    renderPermissionsLabWidget() {
      const { dir, file, lastCmd, lastAllowed } = this.permState;
      const fmt = (o) => `${o.r ? "r" : "-"}${o.w ? "w" : "-"}${o.x ? "x" : "-"}`;
      const oct = (o) => (o.r ? 4 : 0) + (o.w ? 2 : 0) + (o.x ? 1 : 0);
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div><div class="tw-anim-kicker">ANIMATSIYA 6.2 · W12 Q9 (6 BALL!) &amp; SEC A #6</div><h4 class="tw-anim-title">Linux <code>rwx</code> Ruxsatlar Lab: Katalog vs Skript</h4></div>
            <button class="tw-pill-btn play" data-action="perm-preset-w12">🎯 W12 Q9 Ideal Holati (r-x / r-x)</button>
          </div>
          <div class="tw-perm-grid">
            <div class="tw-io-panel">
              <div class="tw-col-title">📁 Ota Katalog: <code>lab_dir/</code></div>
              <div class="tw-perm-readout"><code>d???${fmt(dir)}---</code> (Octal: <code>${oct(dir)}</code>)</div>
              <div class="tw-anim-controls" style="margin-top:8px">
                <button class="tw-pill-btn ${dir.r ? "active" : ""}" data-action="perm-toggle" data-who="dir" data-bit="r">r (ls)</button>
                <button class="tw-pill-btn ${dir.w ? "active" : ""}" data-action="perm-toggle" data-who="dir" data-bit="w">w (rm/yaratish)</button>
                <button class="tw-pill-btn ${dir.x ? "active" : ""}" data-action="perm-toggle" data-who="dir" data-bit="x">x (kirish)</button>
              </div>
            </div>
            <div class="tw-io-panel">
              <div class="tw-col-title">📜 Skript: <code>lab_dir/run.sh</code></div>
              <div class="tw-perm-readout"><code>-???${fmt(file)}---</code> (Octal: <code>${oct(file)}</code>)</div>
              <div class="tw-anim-controls" style="margin-top:8px">
                <button class="tw-pill-btn ${file.r ? "active" : ""}" data-action="perm-toggle" data-who="file" data-bit="r">r (o'qish)</button>
                <button class="tw-pill-btn ${file.w ? "active" : ""}" data-action="perm-toggle" data-who="file" data-bit="w">w (tahrirlash)</button>
                <button class="tw-pill-btn ${file.x ? "active" : ""}" data-action="perm-toggle" data-who="file" data-bit="x">x (bajarish)</button>
              </div>
            </div>
          </div>
          <div class="tw-anim-controls" style="margin-top:10px">
            <button class="tw-pill-btn" data-action="perm-test" data-op="ls">1. ls lab_dir/</button>
            <button class="tw-pill-btn" data-action="perm-test" data-op="run">2. ./lab_dir/run.sh</button>
            <button class="tw-pill-btn" data-action="perm-test" data-op="edit">3. echo &gt;&gt; run.sh</button>
            <button class="tw-pill-btn danger" data-action="perm-test" data-op="rm">4. rm lab_dir/run.sh</button>
          </div>
          <div class="tw-anim-caption" style="border-left-color:${lastAllowed ? "#2dd4bf" : "#f43f5e"}">${lastCmd}</div>
        </div>
      `;
    }

    renderInodeWidget() {
      const lsParts = [
        { token: "drwx------", title: "1. Turi & Ruxsatlar", desc: "`d` katalog, `-` fayl, `l` symlink + User/Group/Others rwx." },
        { token: "2", title: "2. Hard Linklar Soni", desc: "Shu Inode ga nechta nom bog'langan." },
        { token: "dm", title: "3. Egasi", desc: "UID egasi." },
        { token: "dm", title: "4. Guruh", desc: "GID guruhi." },
        { token: "4096", title: "5. Hajm", desc: "Baytlarda (`-lh` da KB/MB)." },
        { token: "May 8 2025", title: "6. Sana", desc: "Oxirgi o'zgartirish." },
        { token: "Downloads", title: "7. Nomi", desc: "Fayl nomi." }
      ];
      const activeLs = lsParts[this.lsSelectedPart];
      const { hasOrig, hasHard, hasSoft, lastResult } = this.inodeState;
      const linkCount = (hasOrig ? 1 : 0) + (hasHard ? 1 : 0);
      const dataAlive = linkCount > 0;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 7.1 · INODE &amp; LINKS</div><h4 class="tw-anim-title"><code>ls -l</code> Anatomiyasi &amp; Hard vs Soft Link</h4></div></div>
          <div class="tw-ls-anatomy-box">
            <div class="tw-ls-line">${lsParts.map((p, i) => `<button class="tw-ls-tok ${i === this.lsSelectedPart ? "active" : ""}" data-action="ls-part" data-idx="${i}">${p.token}</button>`).join("")}</div>
            <div class="tw-ls-explain"><strong>${activeLs.title}:</strong> ${activeLs.desc}</div>
          </div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${hasHard ? "done" : ""}" data-action="inode-op" data-op="ln">1. ln orig hard</button>
            <button class="tw-pill-btn ${hasSoft ? "done" : ""}" data-action="inode-op" data-op="lns">2. ln -s orig soft</button>
            <button class="tw-pill-btn danger ${!hasOrig ? "done" : ""}" data-action="inode-op" data-op="rm">3. rm orig</button>
            <button class="tw-pill-btn" data-action="inode-op" data-op="cathard">4. cat hard</button>
            <button class="tw-pill-btn" data-action="inode-op" data-op="catsoft">5. cat soft</button>
            <button class="tw-pill-btn" data-action="inode-op" data-op="reset">↺ Reset</button>
          </div>
          <div class="tw-inode-diagram">
            <div class="tw-inode-col"><div class="tw-col-title">📁 Directory</div><div class="tw-dir-entry ${hasOrig ? "alive" : "dead"}"><span>orig.txt</span><span>${hasOrig ? "→ #4821" : "✕"}</span></div><div class="tw-dir-entry ${hasHard ? "alive" : "missing"}"><span>hard.txt</span><span>${hasHard ? "→ #4821" : "—"}</span></div><div class="tw-dir-entry ${hasSoft ? (hasOrig ? "soft" : "broken") : "missing"}"><span>soft.txt</span><span>${hasSoft ? (hasOrig ? "→ 'orig.txt'" : "⚠ BROKEN") : "—"}</span></div></div>
            <div class="tw-inode-col"><div class="tw-col-title">🧠 Inode #4821</div><div class="tw-inode-core ${dataAlive ? "alive" : "dead"}">Links: <span class="tw-link-count">${linkCount}</span><br>${dataAlive ? "🟢 Tirik" : "🔴 Bo'sh"}</div></div>
            <div class="tw-inode-col"><div class="tw-col-title">💾 Disk</div><div class="tw-disk-block ${dataAlive ? "alive" : "dead"}">${dataAlive ? `"OS W1 Data"` : `[O'chirilgan]`}</div></div>
          </div>
          <div class="tw-anim-caption">${lastResult}</div>
        </div>
      `;
    }

    renderLogWidget() {
      const { mode, lines, filterN } = this.logState;
      let out = mode === "head" ? lines.slice(0, filterN) : mode === "tail_f" ? lines.slice(-filterN) : mode === "wc" ? [`${lines.length} qator  ${lines.join(" ").trim().split(/\s+/).length} so'z  ${lines.join("\n").length} bayt`] : lines;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 7.2 · LOGLAR</div><h4 class="tw-anim-title"><code>head</code>, <code>tail -F</code>, <code>less</code>, <code>wc</code></h4></div><button class="tw-pill-btn play" data-action="log-append">+ Log Qo'shish</button></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${mode === "head" ? "active" : ""}" data-action="log-mode" data-val="head">head -n 3</button>
            <button class="tw-pill-btn ${mode === "tail_f" ? "active" : ""}" data-action="log-mode" data-val="tail_f">tail -F -n 3</button>
            <button class="tw-pill-btn ${mode === "less" ? "active" : ""}" data-action="log-mode" data-val="less">less</button>
            <button class="tw-pill-btn ${mode === "wc" ? "active" : ""}" data-action="log-mode" data-val="wc">wc -lwc</button>
          </div>
          <div class="tw-log-terminal"><pre class="tw-log-pre">${out.map(l => `<div class="tw-log-row">${l}</div>`).join("")}</pre></div>
        </div>
      `;
    }

    renderFindWidget() {
      const files = [
        { id: "f1", path: "/var/log/syslog", type: "f", sizeMB: 12, daysAgo: 1 },
        { id: "f2", path: "/var/log/auth.log", type: "f", sizeMB: 180, daysAgo: 3 },
        { id: "f3", path: "/var/log/old_2024.log", type: "f", sizeMB: 240, daysAgo: 45 },
        { id: "f4", path: "/home/student/notes.txt", type: "f", sizeMB: 1, daysAgo: 2 },
        { id: "f5", path: "/home/student/cache.tmp", type: "f", sizeMB: 4, daysAgo: 14 },
        { id: "f6", path: "/var/log/nginx", type: "d", sizeMB: 0, daysAgo: 5 }
      ].filter(f => !this.findState.deletedIds.includes(f.id));
      const p = this.findState.preset;
      const cmds = { mtime_minus: "find / -name '*.log' -mtime -7 2>/dev/null", mtime_plus: "find / -name '*.log' -mtime +7 2>/dev/null", size_big: "find / -type f -size +100M 2>/dev/null", tmp_ls: "find /home -name '*.tmp' -ls" };
      const match = (f) => (p === "mtime_minus" && f.path.endsWith(".log") && f.daysAgo < 7) || (p === "mtime_plus" && f.path.endsWith(".log") && f.daysAgo > 7) || (p === "size_big" && f.type === "f" && f.sizeMB > 100) || (p === "tmp_ls" && f.path.endsWith(".tmp"));
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 8.1 · FIND</div><h4 class="tw-anim-title"><code>find</code> Rekursiv Qidiruv &amp; <code>-ls -> -delete</code></h4></div><button class="tw-pill-btn" data-action="find-reset">↺ Tiklash</button></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${p === "mtime_minus" ? "active" : ""}" data-action="find-preset" data-val="mtime_minus">-mtime -7</button>
            <button class="tw-pill-btn ${p === "mtime_plus" ? "active" : ""}" data-action="find-preset" data-val="mtime_plus">-mtime +7</button>
            <button class="tw-pill-btn ${p === "size_big" ? "active" : ""}" data-action="find-preset" data-val="size_big">-size +100M</button>
            <button class="tw-pill-btn ${p === "tmp_ls" ? "active" : ""}" data-action="find-preset" data-val="tmp_ls">-ls (Dry-run)</button>
            ${p === "tmp_ls" ? `<button class="tw-pill-btn danger" data-action="find-delete">⚠ Endi -delete</button>` : ""}
          </div>
          <div class="tw-boot-cmd"><code>$ ${cmds[p]}</code></div>
          <div class="tw-find-grid">${files.map(f => `<div class="tw-find-node ${match(f) ? "hit" : "miss"}"><div class="tw-find-path">${match(f) ? "✅" : "⬜"} <code>${f.path}</code></div><div class="tw-find-meta">${f.sizeMB}MB · ${f.daysAgo} kun</div></div>`).join("")}</div>
        </div>
      `;
    }

    renderBgJobsWidget() {
      const { running, background, pid, terminalLocked, note } = this.bgState;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 8.2 · BACKGROUND JOBS</div><h4 class="tw-anim-title"><code>&amp;</code>, <code>jobs</code> va <code>kill %1</code></h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn" data-action="bg-op" data-op="fg">1. tail -F syslog (Foreground)</button>
            <button class="tw-pill-btn play" data-action="bg-op" data-op="bg">2. tail -F syslog &amp; (Background)</button>
            <button class="tw-pill-btn" data-action="bg-op" data-op="jobs">3. jobs</button>
            <button class="tw-pill-btn danger" data-action="bg-op" data-op="kill">4. kill %1</button>
          </div>
          <div class="tw-log-terminal">
            <div class="tw-log-term-head">${terminalLocked ? "🔴 TERMINAL BAND" : "🟢 TERMINAL BO'SH"}</div>
            <pre class="tw-log-pre"><code>${running ? (background ? `[1] Running   tail -F /var/log/syslog &   (PID: ${pid})\nstudent@debian:~$ _` : `tail -F /var/log/syslog (Kutyapti...)`) : `student@debian:~$ _`}</code></pre>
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
    // EVENT DELEGATION FOR ALL 24 WIDGETS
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

        // M1
        else if (action === "layer-select") { this.layerState.activeLayer = btn.dataset.val; this.refreshWidget("os_layers"); }
        else if (action === "layer-trace") {
          this.clearAllAnimations(); this.layerState.reqStep = 0; this.refreshWidget("os_layers");
          this.layerState.timer = setInterval(() => {
            if (this.layerState.reqStep < 7) { this.layerState.reqStep++; this.refreshWidget("os_layers"); }
            else { this.layerState.reqStep = -1; clearInterval(this.layerState.timer); this.layerState.timer = null; this.refreshWidget("os_layers"); }
          }, 520);
        }
        else if (action === "vp-pick") { this.viewpointDevice = btn.dataset.val; this.refreshWidget("os_viewpoints"); }
        else if (action === "hist-era") { this.historyEra = btn.dataset.val; this.refreshWidget("os_history"); }
        else if (action === "oss-pick") { this.ossLicense = btn.dataset.val; this.refreshWidget("gnu_oss_compare"); }

        // M2
        else if (action === "dual-scenario") { this.clearAllAnimations(); this.dualModeState.scenario = btn.dataset.val; this.dualModeState.step = 0; this.refreshWidget("dual_mode"); }
        else if (action === "dual-step") { const max = this.dualModeState.scenario === "syscall" ? 4 : 3; this.dualModeState.step = (this.dualModeState.step + 1) % max; this.refreshWidget("dual_mode"); }
        else if (action === "dual-play") {
          this.clearAllAnimations(); this.dualModeState.step = 0; this.refreshWidget("dual_mode");
          const max = this.dualModeState.scenario === "syscall" ? 4 : 3;
          this.dualModeState.timer = setInterval(() => {
            if (this.dualModeState.step < max - 1) { this.dualModeState.step++; this.refreshWidget("dual_mode"); }
            else { clearInterval(this.dualModeState.timer); this.dualModeState.timer = null; }
          }, 1100);
        }
        else if (action === "tl-mode") { this.clearAllAnimations(); this.timerLoopState = { useTimer: btn.dataset.val === "on", tick: 3, infiniteRunning: false, msg: btn.dataset.val === "on" ? "Taymer yoqildi! Endi siklni ishga tushiring." : "Taymer o'chirildi! Siklni boshlasangiz nima bo'lishini ko'ring.", timer: null }; this.refreshWidget("timer_loop"); }
        else if (action === "tl-run") {
          this.clearAllAnimations();
          this.timerLoopState.tick = 3;
          this.timerLoopState.infiniteRunning = true;
          this.timerLoopState.msg = "while(true) CPU da ishlamoqda...";
          this.refreshWidget("timer_loop");
          this.timerLoopState.timer = setInterval(() => {
            if (this.timerLoopState.tick > 1) {
              this.timerLoopState.tick--;
              this.refreshWidget("timer_loop");
            } else {
              this.timerLoopState.tick = 0;
              this.timerLoopState.infiniteRunning = false;
              clearInterval(this.timerLoopState.timer);
              this.timerLoopState.timer = null;
              this.timerLoopState.msg = this.timerLoopState.useTimer
                ? "⚡ TIMER == 0 INTERRUPT! OS CPU boshqaruvini majburan qaytarib oldi — kompyuter qotmadi!"
                : "💀 TAYMER YO'Q! Jarayon CPU ni abadiy ushlab qoldi — butun tizim qotdi (System Hang)!";
              this.refreshWidget("timer_loop");
            }
          }, 650);
        }
        else if (action === "drv-mode") { this.driverState.mode = btn.dataset.val; this.driverState.status = "ok"; this.driverState.log = btn.dataset.val === "kernel" ? "Kernel-Mode tanlandi: tezkor, ammo crash butun OS ni qulatadi." : "User-Space tanlandi: alohida virtual xotirada xavfsiz izolyatsiya."; this.refreshWidget("driver_isolation"); }
        else if (action === "drv-crash") { this.driverState.status = "crashed"; this.driverState.log = this.driverState.mode === "kernel" ? "💀 KERNEL PANIC! Drayver xatosi yadroni buzdi -> Reboot shart!" : "🛡 Audio drayver o'ldi, lekin OS Kernel TIRIK qoldi! Supervisor qayta yoqa oladi."; this.refreshWidget("driver_isolation"); }
        else if (action === "drv-restart") { this.driverState.status = "recovered"; this.driverState.log = "🔄 Supervisor audio servisini reboot qilmasdan qayta ishga tushirdi!"; this.refreshWidget("driver_isolation"); }
        else if (action === "drv-reset") { this.driverState.status = "ok"; this.driverState.log = "Audio drayver normal ishlamoqda."; this.refreshWidget("driver_isolation"); }
        else if (action === "sec-act") {
          const v = btn.dataset.val;
          if (v === "own") this.secState.msg = "✅ Protection RUXSAT BERDI: Fayl egasi UID=1000 sizniki!";
          else if (v === "shadow") this.secState.msg = this.secState.sudoActive ? "✅ Effective UID=0 (sudo): `/etc/shadow` ga kirish ochildi!" : "❌ PROTECTION BLOKLADI: UID=1000 ga root fayli taqiqlangan!";
          else if (v === "sudo") { this.secState.sudoActive = true; this.secState.msg = "🔑 Privilege Escalation (`sudo`): Jarayon vaqtincha Effective UID=0 huquqini oldi!"; }
          else { this.secState.sudoActive = false; this.secState.msg = "Oddiy foydalanuvchi (UID=1000) holatiga qaytildi."; }
          this.refreshWidget("protection_security");
        }

        // M3
        else if (action === "bus-step") { this.busState.step = (this.busState.step + 1) % 4; this.refreshWidget("von_neumann_bus"); }
        else if (action === "io-mode") { this.ioState.mode = btn.dataset.val; this.ioState.step = 0; this.refreshWidget("interrupt_io"); }
        else if (action === "io-step") { this.ioState.step = (this.ioState.step + 1) % 3; this.refreshWidget("interrupt_io"); }
        else if (action === "dma-mode") { this.clearAllAnimations(); this.dmaState.transferType = btn.dataset.val; this.dmaState.progress = 0; this.refreshWidget("dma_race"); }
        else if (action === "dma-run") {
          this.clearAllAnimations(); this.dmaState.progress = 0;
          const step = this.dmaState.transferType === "dma" ? 20 : 10;
          this.dmaState.timer = setInterval(() => {
            this.dmaState.progress = Math.min(100, this.dmaState.progress + step);
            this.refreshWidget("dma_race");
            if (this.dmaState.progress >= 100) { clearInterval(this.dmaState.timer); this.dmaState.timer = null; }
          }, 200);
        }
        else if (action === "storage-level") { this.dmaState.activeLevel = parseInt(btn.dataset.idx, 10) || 0; this.refreshWidget("storage_pyramid"); }
        else if (action === "mig-step") { this.dmaState.migrateStep = (this.dmaState.migrateStep + 1) % 4; this.refreshWidget("storage_pyramid"); }
        else if (action === "clu-mode") { this.clusterState.mode = btn.dataset.val; this.clusterState.node1Down = false; this.refreshWidget("smp_cluster"); }
        else if (action === "clu-fail") { this.clusterState.node1Down = !this.clusterState.node1Down; this.refreshWidget("smp_cluster"); }

        // M4
        else if (action === "ps-ev") {
          const ev = btn.dataset.val;
          if (ev === "reset") this.procState = { state: "READY", pc: "0x1040", log: "Jarayon READY holatida." };
          else if (ev === "dispatch") { if (this.procState.state === "READY") { this.procState = { state: "RUNNING", pc: "0x1084", log: "✅ READY -> RUNNING: CPU jarayonni ishga tushirdi!" }; } else { this.procState.log = "⚠ W12 Sec A #1: Waiting dagi jarayon to'g'ridan-to'g'ri CPU ga tusha olmaydi — avval READY ga o'tishi shart!"; } }
          else if (ev === "io") { if (this.procState.state === "RUNNING") this.procState = { state: "WAITING", pc: "0x1088", log: "⏳ W10 #2: Disk I/O so'raldi -> RUNNING -> WAITING (Blocked)." }; else this.procState.log = "Avval RUNNING holatiga o'ting."; }
          else if (ev === "quantum") { if (this.procState.state === "RUNNING") this.procState = { state: "READY", pc: "0x109C [Saqlandi]", log: "🔄 W12 Q1a/c: Quantum tugadi -> RUNNING -> READY, va PC saqlandi!" }; else this.procState.log = "Avval RUNNING holatiga o'ting."; }
          else if (ev === "iodone") { if (this.procState.state === "WAITING") this.procState = { state: "READY", pc: "0x1088", log: "✅ W12 Q1b: I/O tugadi -> WAITING -> READY (endigi navbatni Scheduler beradi)." }; else this.procState.log = "Jarayon WAITING da emas."; }
          else if (ev === "exit") { this.procState = { state: "TERMINATED", pc: "—", log: "🏁 Jarayon tugadi va resurslari OS ga qaytarildi." }; }
          this.refreshWidget("process_states");
        }
        else if (action === "thr-mode") { this.threadState.execMode = btn.dataset.val; this.refreshWidget("thread_memory"); }
        else if (action === "thr-step") { this.threadState.tick++; this.refreshWidget("thread_memory"); }
        else if (action === "kds-pick") { this.kernelDsType = btn.dataset.val; this.refreshWidget("kernel_ds"); }

        // M5
        else if (action === "virt-pick") { this.virtMode = btn.dataset.val; this.refreshWidget("virt_vs_emu"); }
        else if (action === "boot-step") { this.clearAllAnimations(); this.bootState.step = parseInt(btn.dataset.idx, 10) || 0; this.refreshWidget("boot_vm"); }
        else if (action === "boot-play") {
          this.clearAllAnimations(); this.bootState.step = 0; this.refreshWidget("boot_vm");
          this.bootState.timer = setInterval(() => {
            if (this.bootState.step < 4) { this.bootState.step++; this.refreshWidget("boot_vm"); }
            else { clearInterval(this.bootState.timer); this.bootState.timer = null; }
          }, 1100);
        }

        // M6
        else if (action === "fhs-select") { this.fhsState.selected = btn.dataset.path; this.refreshWidget("fhs_explorer"); }
        else if (action === "fhs-cd") {
          const target = btn.dataset.target, cur = this.fhsState.cwd, prev = this.fhsState.prevCwd || "/var/log";
          if (target === "~") { this.fhsState.prevCwd = cur; this.fhsState.cwd = "/home/student"; }
          else if (target === "-") { this.fhsState.cwd = prev; this.fhsState.prevCwd = cur; }
          else if (target === "..") { const parts = cur.split("/").filter(Boolean); parts.pop(); this.fhsState.prevCwd = cur; this.fhsState.cwd = "/" + parts.join("/"); }
          else { this.fhsState.prevCwd = cur; this.fhsState.cwd = target; }
          this.fhsState.selected = (this.fhsState.cwd === "/var" || this.fhsState.cwd === "/home") ? "/" : this.fhsState.cwd;
          this.refreshWidget("fhs_explorer");
        }
        else if (action === "perm-toggle") { this.permState[btn.dataset.who][btn.dataset.bit] = !this.permState[btn.dataset.who][btn.dataset.bit]; this.refreshWidget("permissions_lab"); }
        else if (action === "perm-preset-w12") { this.permState.dir = { r: true, w: false, x: true }; this.permState.file = { r: true, w: false, x: true }; this.permState.lastAllowed = true; this.permState.lastCmd = "🎯 W12 Q9 Ideal: Katalog r-x, Skript r-x."; this.refreshWidget("permissions_lab"); }
        else if (action === "perm-test") {
          const op = btn.dataset.op, { dir, file } = this.permState;
          if (op === "ls") { this.permState.lastAllowed = dir.r; this.permState.lastCmd = dir.r ? "✅ `ls lab_dir/` OK (katalogda r bor)." : "❌ Permission denied (katalogda r yo'q)."; }
          else if (op === "run") { const ok = dir.x && file.r && file.x; this.permState.lastAllowed = ok; this.permState.lastCmd = ok ? "✅ `./lab_dir/run.sh` ISHLADI (katalog x + skript r va x)." : "❌ Permission denied (katalog x hamda skriptda r va x shart!)."; }
          else if (op === "edit") { const ok = dir.x && file.w; this.permState.lastAllowed = ok; this.permState.lastCmd = ok ? "✅ Fayl tahrirlandi." : "❌ Permission denied (`r` ruxsati `w` bermaydi!)."; }
          else if (op === "rm") { const ok = dir.x && dir.w; this.permState.lastAllowed = ok; this.permState.lastCmd = ok ? "⚠ O'CHIRILDI (katalogda `w` bor edi!)." : "❌ Permission denied (o'chirish uchun ota katalogda `w` kerak!)."; }
          this.refreshWidget("permissions_lab");
        }

        // M7 & M8
        else if (action === "ls-part") { this.lsSelectedPart = parseInt(btn.dataset.idx, 10) || 0; this.refreshWidget("inode_links"); }
        else if (action === "inode-op") {
          const op = btn.dataset.op;
          if (op === "reset") this.inodeState = { hasOrig: true, hasHard: false, hasSoft: false, lastResult: "Boshlang'ich holat: orig.txt -> Inode #4821." };
          else if (op === "ln") { if (this.inodeState.hasOrig) { this.inodeState.hasHard = true; this.inodeState.lastResult = "✅ `ln orig hard`: Link Count = 2, bir xil Inode #4821!"; } }
          else if (op === "lns") { this.inodeState.hasSoft = true; this.inodeState.lastResult = "🔗 `ln -s orig soft`: Yangi Inode #9012 -> 'orig.txt' yo'li."; }
          else if (op === "rm") { this.inodeState.hasOrig = false; this.inodeState.lastResult = this.inodeState.hasHard ? "🗑 orig o'chdi, hard.txt tufayli Link Count = 1, ma'lumot SAQLANDI!" : "🗑 Link Count = 0 -> bo'shatildi! soft.txt BROKEN."; }
          else if (op === "cathard") this.inodeState.lastResult = this.inodeState.hasHard ? "🟢 `cat hard` -> 'OS W1 Data'" : "Avval `ln` bosing.";
          else if (op === "catsoft") this.inodeState.lastResult = !this.inodeState.hasSoft ? "Avval `ln -s` bosing." : (this.inodeState.hasOrig ? "🟢 `cat soft` -> 'OS W1 Data'" : "🔴 `cat soft` -> No such file (BROKEN)!");
          this.refreshWidget("inode_links");
        }
        else if (action === "log-mode") { this.logState.mode = btn.dataset.val; this.refreshWidget("log_stream"); }
        else if (action === "log-append") { this.logState.lines.push(`${new Date().toTimeString().slice(0, 8)} nginx[705]: POST /api 201`); this.refreshWidget("log_stream"); }
        else if (action === "find-preset") { this.findState.preset = btn.dataset.val; this.refreshWidget("find_timeline"); }
        else if (action === "find-delete") { this.findState.deletedIds.push("f5"); this.refreshWidget("find_timeline"); }
        else if (action === "find-reset") { this.findState.deletedIds = []; this.refreshWidget("find_timeline"); }
        else if (action === "bg-op") {
          const op = btn.dataset.op;
          if (op === "fg") this.bgState = { running: true, background: false, pid: 1482, terminalLocked: true, note: "🔴 Foreground terminalni band qildi!" };
          else if (op === "bg") this.bgState = { running: true, background: true, pid: 1482, terminalLocked: false, note: "🟢 Background `&` fonda ishlayapti, terminal bo'sh!" };
          else if (op === "jobs") this.bgState.note = this.bgState.running && this.bgState.background ? "📋 `[1]+ Running tail -F /var/log/syslog &`" : "Fon ishi yo'q.";
          else if (op === "kill") this.bgState = { running: false, background: false, pid: 1482, terminalLocked: false, note: "🛑 `kill %1` fon jarayonini to'xtatdi." };
          this.refreshWidget("bg_jobs");
        }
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
