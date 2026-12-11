// ============================================================================
// WIUT OPERATING SYSTEMS (5COSC041C) — WEEK 1 NAZARIY MODE & ANIMATED LABS
// 2-Mode Controller (Nazariy Mode <-> Amaliy Mode) + 7 Interactive Diagrams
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

      // Interactive Widget States
      this.dualModeState = { scenario: "syscall", step: 0, timer: null };
      this.dmaState = { activeLevel: 2, transferType: "dma", progress: 0, timer: null };
      this.bootState = { step: 0, timer: null };
      this.fhsState = { selected: "/etc", cwd: "/home/student", prevCwd: "/var/log" };
      this.inodeState = { hasOrig: true, hasHard: false, hasSoft: false, lastResult: "Boshlang'ich holat: orig.txt fayli Inode #4821 ga bog'langan." };
      this.lsSelectedPart = 0;
      this.logState = { mode: "tail_f", lines: [
        "12:01:02 sshd[410]: Accepted publickey for student",
        "12:01:05 systemd[1]: Started Debian Apache Server",
        "12:01:09 kernel: eth0 link up (1000Mbps Full)",
        "12:01:14 cron[512]: (root) CMD (/usr/bin/backup.sh)",
        "12:01:19 sudo: student : TTY=pts/0 ; USER=root",
        "12:01:24 auth[609]: Failed password for invalid user admin",
        "12:01:28 nginx[702]: GET /api/status 200 OK"
      ], liveTimer: null, filterN: 3 };
      this.findState = { preset: "mtime_minus", step: -1, timer: null, deletedIds: [] };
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
        const urlParams = new URLSearchParams(window.location.search);
        const param = urlParams.get("mode");
        if (param === "amaliy" || param === "nazariy") return param;
        const saved = localStorage.getItem(MODE_STORAGE_KEY);
        if (saved === "amaliy" || saved === "nazariy") return saved;
      } catch (e) {}
      return "nazariy";
    }

    loadReadSet() {
      try {
        const raw = localStorage.getItem(READ_STORAGE_KEY);
        return raw ? new Set(JSON.parse(raw)) : new Set(["m1_kernel_dualmode"]);
      } catch (e) {
        return new Set(["m1_kernel_dualmode"]);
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
      if (this.btnNazariy) {
        this.btnNazariy.addEventListener("click", () => this.applyMode("nazariy", true));
      }
      if (this.btnAmaliy) {
        this.btnAmaliy.addEventListener("click", () => this.applyMode("amaliy", true));
      }
    }

    applyMode(mode, persist = true) {
      this.activeMode = mode === "amaliy" ? "amaliy" : "nazariy";
      if (persist) {
        try {
          localStorage.setItem(MODE_STORAGE_KEY, this.activeMode);
        } catch (e) {}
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
      [this.dualModeState, this.dmaState, this.bootState, this.findState].forEach(st => {
        if (st && st.timer) {
          clearInterval(st.timer);
          st.timer = null;
        }
      });
      if (this.logState.liveTimer) {
        clearInterval(this.logState.liveTimer);
        this.logState.liveTimer = null;
      }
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
              <span class="tw-nav-meta">${m.duration} · ${isRead ? "O'qildi ✓" : "Yangi"}</span>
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
              <h2 class="tw-sidebar-title">Week 1 Nazariy Darslik</h2>
              <div class="tw-progress-row">
                <span>O'zlashtirish: <strong>${this.readModules.size} / ${modules.length}</strong> (${progressPct}%)</span>
              </div>
              <div class="tw-progress-bar">
                <div class="tw-progress-fill" style="width:${progressPct}%"></div>
              </div>
            </div>

            <div class="tw-nav-list">
              ${sidebarHtml}
            </div>

            <div class="tw-sidebar-cta">
              <div class="tw-cta-hint">Nazariyani tugatdingizmi?</div>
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

            <div class="tw-widget-container" id="twWidgetMount">
              ${this.renderWidget(mod.widget)}
            </div>

            <div class="tw-sections-grid">
              ${sectionsHtml}
            </div>

            <div class="tw-exam-tip">
              <span class="tw-exam-badge">🎯 EXAM &amp; VIVA ESLATMA</span>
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

    // ------------------------------------------------------------------------
    // 7 INTERACTIVE VISUAL WIDGETS / ANIMATIONS
    // ------------------------------------------------------------------------
    renderWidget(widgetKey) {
      switch (widgetKey) {
        case "dual_mode": return this.renderDualModeWidget();
        case "storage_dma": return this.renderStorageDmaWidget();
        case "boot_vm": return this.renderBootVmWidget();
        case "fhs_explorer": return this.renderFhsWidget();
        case "inode_links": return this.renderInodeWidget();
        case "log_stream": return this.renderLogWidget();
        case "find_timeline": return this.renderFindWidget();
        default: return "";
      }
    }

    // 1) DUAL-MODE & SYSTEM CALL ANIMATOR
    renderDualModeWidget() {
      const sc = this.dualModeState.scenario;
      const st = this.dualModeState.step;

      const scenarios = {
        syscall: [
          { ring: "USER (Mode Bit = 1)", activeNode: "app", pkt: "18%", log: "1-qadam: Oddiy dastur (Chrome/Python) User Mode da ishlayapti va fayl o'qish uchun `read()` System Call ni chaqiradi." },
          { ring: "TRAP -> KERNEL (Mode Bit = 0)", activeNode: "trap", pkt: "50%", log: "2-qadam: Hardware `trap` signali Mode Bit ni `1 -> 0` (Kernel Mode) ga o'giradi. Apparat himoyasi kalitini faqat shu yo'l bilan ochadi!" },
          { ring: "KERNEL + DISK DRIVER (Mode Bit = 0)", activeNode: "kernel", pkt: "82%", log: "3-qadam: Linux Kernel Disk Driver orqali sektorni o'qiydi va RAM buferiga joylaydi (Privileged Instruction ruxsat etilgan)." },
          { ring: "RETURN -> USER (Mode Bit = 1)", activeNode: "app", pkt: "18%", log: "4-qadam: Natija tayyor! Kernel `return` qilib Mode Bit ni qayta `1` (User Mode) ga tushiradi." }
        ],
        illegal: [
          { ring: "USER (Mode Bit = 1)", activeNode: "app", pkt: "18%", log: "1-qadam: Zararli yoki xatoli dastur User Mode da turib bevosita disk portiga (`HLT / IN`) tegmoqchi." },
          { ring: "HARDWARE GUARD BLOCK!", activeNode: "trap", pkt: "50%", log: "2-qadam: CPU tekshiradi: Mode Bit == 1! Privileged instruction taqiqlangan -> Exception / Trap generatsiya qilinadi!" },
          { ring: "KERNEL INTERVENTION (Mode Bit = 0)", activeNode: "kernel", pkt: "82%", log: "3-qadam: Kernel boshqaruvni oladi va butun tizim qulamasligi uchun bu jarayonni darhol o'ldiradi (`SIGSEGV / Killed`)." }
        ],
        timer: [
          { ring: "USER INFINITE LOOP (Mode Bit = 1)", activeNode: "app", pkt: "18%", log: "1-qadam: Dastur `while(true)` cheksiz siklga tushib qoldi. Hardware Timer `3ms -> 1ms` sanamoqda..." },
          { ring: "TIMER == 0 INTERRUPT! (Mode Bit = 0)", activeNode: "trap", pkt: "50%", log: "2-qadam: Timer `0` ga tushdi! Apparat majburiy Hardware Interrupt berib Mode Bit ni `0` (Kernel) ga o'tkazadi." },
          { ring: "SCHEDULER SWITCH (Mode Bit = 0)", activeNode: "kernel", pkt: "82%", log: "3-qadam: OS bu jarayonni to'xtatib, CPU ni navbatdagi boshqa dasturga beradi. Kompyuter qotib qolmaydi!" }
        ]
      };

      const frames = scenarios[sc];
      const cur = frames[Math.min(st, frames.length - 1)];
      const isKernel = cur.ring.includes("= 0");

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">INTERAKTIV ANIMATSIYA 01</div>
              <h4 class="tw-anim-title">CPU Dual-Mode (Mode Bit 1 ↔ 0) &amp; System Call Simulyatori</h4>
            </div>
            <div class="tw-mode-bit-pill ${isKernel ? "kernel" : "user"}">
              CPU MODE BIT: <strong>${isKernel ? "0 (KERNEL)" : "1 (USER)"}</strong>
            </div>
          </div>

          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${sc === "syscall" ? "active" : ""}" data-action="dual-scenario" data-val="syscall">📄 1. System Call (read)</button>
            <button class="tw-pill-btn ${sc === "illegal" ? "active" : ""}" data-action="dual-scenario" data-val="illegal">🛡️ 2. Taqiqlangan Buyruq</button>
            <button class="tw-pill-btn ${sc === "timer" ? "active" : ""}" data-action="dual-scenario" data-val="timer">⏱️ 3. Timer Interrupt</button>
            <button class="tw-pill-btn play" data-action="dual-play">▶ Jonli Animatsiya</button>
            <button class="tw-pill-btn" data-action="dual-step">Qadam (${st + 1}/${frames.length}) ⏭</button>
          </div>

          <div class="tw-dual-stage">
            <div class="tw-ring-box ${cur.activeNode === "app" ? "glow-cyan" : ""}">
              <div class="tw-ring-badge">USER SPACE · Mode Bit = 1</div>
              <div class="tw-ring-name">📱 User Application</div>
              <div class="tw-ring-sub">Cheklangan xotira va buyruqlar</div>
            </div>

            <div class="tw-bus-track">
              <div class="tw-bus-line"></div>
              <div class="tw-bus-packet ${isKernel ? "kernel-pkt" : ""}" style="left: ${cur.pkt};">⚡</div>
              <div class="tw-ring-box mid ${cur.activeNode === "trap" ? "glow-amber" : ""}">
                <div class="tw-ring-name">🚪 Trap / Interrupt Gate</div>
                <div class="tw-ring-sub">${cur.ring}</div>
              </div>
            </div>

            <div class="tw-ring-box kernel-box ${cur.activeNode === "kernel" ? "glow-emerald" : ""}">
              <div class="tw-ring-badge kernel">KERNEL SPACE · Mode Bit = 0</div>
              <div class="tw-ring-name">🐧 Linux Kernel + Hardware</div>
              <div class="tw-ring-sub">Disk Driver, Timer, RAM Scheduler</div>
            </div>
          </div>

          <div class="tw-anim-caption">${cur.log}</div>
        </div>
      `;
    }

    // 2) STORAGE HIERARCHY & DMA ANIMATOR
    renderStorageDmaWidget() {
      const levels = [
        { name: "1. CPU Registers", tech: "CMOS", size: "~1 KB", speed: "0.25–0.5 ns", bw: "50 GB/s", vol: "Volatile (O'chadi)", width: "26%", color: "#f43f5e", desc: "Eng tez va eng qimmat xotira — to'g'ridan-to'g'ri CPU yadrosi ichida." },
        { name: "2. Cache (L1–L3)", tech: "SRAM", size: "4–64 MB", speed: "0.5–25 ns", bw: "10 GB/s", vol: "Volatile (O'chadi)", width: "42%", color: "#f59e0b", desc: "RAM dan tez-tez olinadigan ma'lumot nusxasini saqlaydi (Hardware boshqaradi)." },
        { name: "3. Main Memory (RAM)", tech: "DRAM", size: "8–64 GB", speed: "80–250 ns", bw: "5 GB/s", vol: "Volatile (O'chadi)", width: "60%", color: "#38bdf8", desc: "CPU bevosita murojaat qila oladigan yagona katta asosiy xotira!" },
        { name: "4. Solid-State Disk (SSD)", tech: "NAND Flash", size: "512 GB–4 TB", speed: "50,000 ns (0.05 ms)", bw: "3.5 GB/s", vol: "Non-Volatile (Saqlanadi)", width: "78%", color: "#2dd4bf", desc: "Mexanik qismlarsiz doimiy xotira. OS va fayllar shu yerda saqlanadi." },
        { name: "5. Magnetic Disk (HDD)", tech: "Platters & Sectors", size: "1–20 TB", speed: "5,000,000 ns (5 ms)", bw: "150 MB/s", vol: "Non-Volatile (Saqlanadi)", width: "96%", color: "#a855f7", desc: "Arzon va katta hajmli, lekin RAM dan ~50,000 marta sekin!" }
      ];
      const active = levels[this.dmaState.activeLevel];
      const isDma = this.dmaState.transferType === "dma";
      const prog = this.dmaState.progress;

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">INTERAKTIV ANIMATSIYA 02</div>
              <h4 class="tw-anim-title">Xotira Piramidasi (Click) &amp; DMA vs CPU Interrupt Taqqoslash</h4>
            </div>
          </div>

          <div class="tw-storage-grid">
            <div class="tw-pyramid-col">
              <div class="tw-subhead">Qatlamni bosing (Tezlik ↔ Hajm):</div>
              ${levels.map((lv, i) => `
                <button class="tw-pyr-tier ${i === this.dmaState.activeLevel ? "active" : ""}" style="width:${lv.width}; border-color:${lv.color}" data-action="storage-level" data-idx="${i}">
                  <span>${lv.name}</span>
                  <span>${lv.speed}</span>
                </button>
              `).join("")}
              <div class="tw-pyr-detail" style="border-left-color:${active.color}">
                <strong>${active.name}</strong> (${active.tech}) · Hajm: <code>${active.size}</code> · Tezlik: <code>${active.speed}</code> · <em>${active.vol}</em><br>
                <span>${active.desc}</span>
              </div>
            </div>

            <div class="tw-dma-col">
              <div class="tw-subhead">4 KB Blok Ko'chirish Simulyatori:</div>
              <div class="tw-anim-controls">
                <button class="tw-pill-btn ${isDma ? "active" : ""}" data-action="dma-mode" data-val="dma">⚡ DMA Usuli (1 Interrupt)</button>
                <button class="tw-pill-btn ${!isDma ? "active" : ""}" data-action="dma-mode" data-val="pio">🐢 CPU Polling (4,096 Interrupt)</button>
                <button class="tw-pill-btn play" data-action="dma-run">▶ Ko'chirishni Boshlash</button>
              </div>
              <div class="tw-dma-box">
                <div class="tw-dma-row">
                  <div class="tw-dma-node">💾 Disk Controller Buffer</div>
                  <div class="tw-dma-pipe">
                    <div class="tw-dma-fill ${isDma ? "dma" : "pio"}" style="width:${prog}%"></div>
                  </div>
                  <div class="tw-dma-node">🧠 Main Memory (RAM)</div>
                </div>
                <div class="tw-dma-metrics">
                  <span>Holat: <strong>${prog}%</strong> ko'chirildi</span>
                  <span>CPU bandligi: <strong>${isDma ? "0% (Erkin hisoblamoqda!)" : "100% (Har baytda to'xtab qolgan!)"}</strong></span>
                  <span>Interruptlar soni: <strong>${prog === 0 ? "0" : (isDma ? (prog === 100 ? "1 ta (Blok tugadi)" : "0 (Kutilyapti...)") : Math.round(prog * 40.96) + " ta")}</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // 3) HYPERVISOR & DEBIAN BOOT PIPELINE
    renderBootVmWidget() {
      const stages = [
        { icon: "🪟", title: "1. Host OS + VirtualBox VMM", cmd: "VirtualBox: 2 GB RAM, 2 vCPU, 20 GB VDI, NAT", desc: "Asosiy Windows ustida Type-2 Hypervisor (VirtualBox) Debian uchun izolyatsiyalangan virtual apparat muhiti yaratadi." },
        { icon: "🔌", title: "2. Virtual BIOS / Firmware", cmd: "POST -> Boot from debian-13.2.0-amd64-netinst.iso / VDI", desc: "ROM/Firmware dastlabki tekshiruvni (Bootstrap) o'tkazib, diskning MBR/EFI sektoridan yuklovchini chaqiradi." },
        { icon: "📜", title: "3. GRUB2 Bootloader", cmd: "GRUB_GFXMODE=1024x768 -> sudo update-grub", desc: "GRUB menyusida 'c' bosib `videoinfo` ko'riladi, so'ng Kernel qaysi ekran o'lchami va parametr bilan yuklanishi tanlanadi." },
        { icon: "🐧", title: "4. Linux Kernel + DKMS Drivers", cmd: "apt install build-essential dkms linux-headers-$(uname -r)", desc: "Kernel RAM ga yuklanadi va VirtualBox Guest Additions (`./VBoxLinuxAdditions.run --nox11`) modullari bilan ishlaydi." },
        { icon: "⌨️", title: "5. systemd + No-GUI Text Console", cmd: "usermod -aG sudo student && apt update", desc: "Grafikasiz tezkor Debian CLI Server ishga tushadi (~150 MB RAM). `sudo` guruhi orqali admin buyruqlari bajariladi." }
      ];
      const cur = this.bootState.step;

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">INTERAKTIV ANIMATSIYA 03</div>
              <h4 class="tw-anim-title">VirtualBox + Debian 13 Yuklanish Zanjiri (Boot Pipeline)</h4>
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

    // 4) INTERACTIVE FHS TREE EXPLORER & PATH TRACER
    renderFhsWidget() {
      const nodes = {
        "/": { label: "/ (Root)", role: "Butun Linux daraxtining yagona ildizi.", sample: "bin/  etc/  home/  mnt/  root/  tmp/  usr/  var/", tip: "Windows dagi C:\\ va D:\\ o'rniga hamma narsa `/` dan boshlanadi." },
        "/home/student": { label: "/home/student (~)", role: "Oddiy foydalanuvchining shaxsiy uy papkasi.", sample: "Documents/  Downloads/  readme.txt  .bashrc", tip: "`cd ~` yoki shunchaki `cd` sizni har doim shu yerga qaytaradi." },
        "/root": { label: "/root", role: "Administrator (superuser) ning shaxsiy uyi.", sample: ".profile  admin_scripts/", tip: "Diqqat! `/root` va `/` ikki xil katalogdir." },
        "/etc": { label: "/etc", role: "Tizim konfiguratsiya fayllari ombori.", sample: "passwd  group  fstab  default/grub  ssh/sshd_config", tip: "Dastur sozlamalarini o'zgartirish kerak bo'lsa — `/etc` ga kiring." },
        "/var/log": { label: "/var/log", role: "Tizim va serverlarning jonli jurnallari (loglar).", sample: "syslog  auth.log  dpkg.log  apt/history.log", tip: "Server xatolarini tekshirish uchun `tail -F /var/log/syslog` ishlatiladi." },
        "/tmp": { label: "/tmp", role: "Vaqtinchalik fayllar (barcha foydalanuvchilar yoza oladi).", sample: "sess_91a8.tmp  vbox_install.log", tip: "Kompyuter o'chib yonganda tozalanishi mumkin — muhim fayl saqlamang!" },
        "/usr/bin": { label: "/usr/bin & /bin", role: "Bajariladigan dasturlar va Linux buyruqlari.", sample: "ls  find  cat  grep  python3  less", tip: "`which ls` desangiz buyruqning aynan shu papkadagi joyini ko'rsatadi." },
        "/mnt/cdrom": { label: "/mnt", role: "Tashqi disk yoki Guest Additions ISO ulash nuqtasi.", sample: "VBoxLinuxAdditions.run", tip: "`sudo mount /dev/cdrom /mnt/cdrom` orqali vaqtincha ulanadi." }
      };

      const sel = nodes[this.fhsState.selected] || nodes["/"];

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">INTERAKTIV ANIMATSIYA 04</div>
              <h4 class="tw-anim-title">Linux FHS Daraxt Xaritasi &amp; <code>cd</code> Yo'l Simulyatori</h4>
            </div>
            <div class="tw-cwd-badge">pwd: <code>${this.fhsState.cwd}</code></div>
          </div>

          <div class="tw-fhs-grid">
            <div class="tw-fhs-tree">
              ${Object.keys(nodes).map(path => `
                <button class="tw-fhs-btn ${this.fhsState.selected === path ? "active" : ""} ${this.fhsState.cwd === path ? "is-cwd" : ""}" data-action="fhs-select" data-path="${path}">
                  <span class="tw-fhs-path">${nodes[path].label}</span>
                  ${this.fhsState.cwd === path ? `<span class="tw-cwd-pin">📍 Turgan joyingiz</span>` : ""}
                </button>
              `).join("")}
            </div>

            <div class="tw-fhs-inspector">
              <div class="tw-fhs-card">
                <div class="tw-fhs-card-title">📂 ${sel.label}</div>
                <p class="tw-fhs-role">${sel.role}</p>
                <div class="tw-fhs-sample"><strong>Ichidagi namunaviy fayllar:</strong><br><code>${sel.sample}</code></div>
                <div class="tw-fhs-tip">💡 ${sel.tip}</div>
              </div>

              <div class="tw-path-tracer">
                <div class="tw-subhead">Tezkor Navigatsiyani Sinab Ko'ring:</div>
                <div class="tw-anim-controls">
                  <button class="tw-pill-btn" data-action="fhs-cd" data-target="/var/log">cd /var/log (Absolyut)</button>
                  <button class="tw-pill-btn" data-action="fhs-cd" data-target="..">cd .. (Yuqoriga)</button>
                  <button class="tw-pill-btn" data-action="fhs-cd" data-target="~">cd ~ (Uyga)</button>
                  <button class="tw-pill-btn" data-action="fhs-cd" data-target="-">cd - (Oldingisiga)</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // 5) ls -l ANATOMY + HARD vs SOFT LINK INODE ANIMATOR
    renderInodeWidget() {
      const lsParts = [
        { token: "drwx------", title: "1. Fayl Turi & Ruxsatlar", desc: "Birinchi belgi turi: `d` = directory, `-` = fayl, `l` = symlink. Keyingi 9 belgi (rwx) egasi, guruh va boshqalarning huquqini bildiradi." },
        { token: "2", title: "2. Hard Linklar Soni", desc: "Ushbu Inode ga nechta katalog yozuvi (link) ko'rsatib turganini bildiradi." },
        { token: "dm", title: "3. Egasi (Owner)", desc: "Faylni yaratgan foydalanuvchi nomi (UID)." },
        { token: "dm", title: "4. Guruh (Group)", desc: "Fayl biriktirilgan foydalanuvchi guruhi (GID)." },
        { token: "4096", title: "5. Hajmi (Bytes)", desc: "Fayl o'lchami baytlarda (`ls -lh` da KB/MB ko'rinadi)." },
        { token: "May 8 2025", title: "6. Oxirgi O'zgarish Sanasi", desc: "Fayl oxirgi marta tahrirlangan sana va vaqt." },
        { token: "Downloads", title: "7. Fayl / Papka Nomi", desc: "Foydalanuvchiga ko'rinadigan nom (katta-kichik harfga sezgir)." }
      ];
      const activeLs = lsParts[this.lsSelectedPart];
      const { hasOrig, hasHard, hasSoft, lastResult } = this.inodeState;
      const linkCount = (hasOrig ? 1 : 0) + (hasHard ? 1 : 0);
      const dataAlive = linkCount > 0;

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">INTERAKTIV ANIMATSIYA 05</div>
              <h4 class="tw-anim-title"><code>ls -l</code> 7-Ustun Anatomiyasi &amp; Inode / Link Simulyatori</h4>
            </div>
          </div>

          <div class="tw-ls-anatomy-box">
            <div class="tw-subhead">Istalgan ustunni bosing:</div>
            <div class="tw-ls-line">
              ${lsParts.map((p, i) => `
                <button class="tw-ls-tok ${i === this.lsSelectedPart ? "active" : ""}" data-action="ls-part" data-idx="${i}">${p.token}</button>
              `).join("")}
            </div>
            <div class="tw-ls-explain">
              <strong>${activeLs.title}:</strong> ${activeLs.desc}
            </div>
          </div>

          <div class="tw-inode-lab">
            <div class="tw-subhead">Jonli Inode Lab (Seminar Task 4 Tajribasi):</div>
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
                <div class="tw-col-title">📁 Directory Table (Nomlar)</div>
                <div class="tw-dir-entry ${hasOrig ? "alive" : "dead"}">
                  <span>orig.txt</span>
                  <span>${hasOrig ? "→ Inode #4821" : "✕ (o'chirildi)"}</span>
                </div>
                <div class="tw-dir-entry ${hasHard ? "alive hard" : "missing"}">
                  <span>hard.txt</span>
                  <span>${hasHard ? "→ Inode #4821" : "— yaratilmagan —"}</span>
                </div>
                <div class="tw-dir-entry ${hasSoft ? (hasOrig ? "alive soft" : "broken") : "missing"}">
                  <span>soft.txt</span>
                  <span>${hasSoft ? (hasOrig ? "→ 'orig.txt' (Inode #9012)" : "⚠ BROKEN -> 'orig.txt' yo'q!") : "— yaratilmagan —"}</span>
                </div>
              </div>

              <div class="tw-inode-col center">
                <div class="tw-col-title">🧠 Inode #4821 (Metama'lumot)</div>
                <div class="tw-inode-core ${dataAlive ? "alive" : "dead"}">
                  <div><strong>Inode:</strong> #4821</div>
                  <div><strong>Links Count:</strong> <span class="tw-link-count">${linkCount}</span></div>
                  <div><strong>Perms:</strong> <code>-rw-r--r--</code></div>
                  <div><strong>Status:</strong> ${dataAlive ? "🟢 Faol" : "🔴 Bo'shatilgan"}</div>
                </div>
              </div>

              <div class="tw-inode-col">
                <div class="tw-col-title">💾 Disk Data Block</div>
                <div class="tw-disk-block ${dataAlive ? "alive" : "dead"}">
                  ${dataAlive ? `"WIUT OS Week 1 Secret Data!"<br><small>Ma'lumot linklar = 0 bo'lmaguncha saqlanadi</small>` : `[Ma'lumot diskdan o'chirildi]`}
                </div>
              </div>
            </div>

            <div class="tw-anim-caption">${lastResult}</div>
          </div>
        </div>
      `;
    }

    // 6) LOG STREAM SIMULATOR (head, tail -F, less, wc)
    renderLogWidget() {
      const { mode, lines, filterN } = this.logState;
      let outputLines = [];
      let explanation = "";

      if (mode === "head") {
        outputLines = lines.slice(0, filterN);
        explanation = `<code>head -n ${filterN} syslog</code> — faqat boshidagi birinchi ${filterN} ta qatorni chiqaradi.`;
      } else if (mode === "tail_f") {
        outputLines = lines.slice(-filterN);
        explanation = `<code>tail -F -n ${filterN} syslog</code> — eng oxirgi ${filterN} ta qatorni ko'rsatadi va yangi yozuv kelganda jonli yangilanadi!`;
      } else if (mode === "wc") {
        const words = lines.join(" ").trim().split(/\s+/).length;
        const bytes = lines.join("\n").length;
        outputLines = [`  ${lines.length} qator   ${words} so'z   ${bytes} bayt   /var/log/syslog`];
        explanation = `<code>wc syslog</code> — jami qatorlar (<code>-l</code>: ${lines.length}), so'zlar (<code>-w</code>: ${words}) va baytlarni (<code>-c</code>: ${bytes}) sanaydi.`;
      } else {
        outputLines = lines;
        explanation = `<code>less /var/log/syslog</code> — butun faylni RAM ga yuklamaydi! Klaviaturada: <code>/auth</code> (qidiruv), <code>Shift+F</code> (jonli), <code>q</code> (chiqish).`;
      }

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">INTERAKTIV ANIMATSIYA 06</div>
              <h4 class="tw-anim-title">Log Oqimi Simulyatori: <code>head</code>, <code>tail -F</code>, <code>less</code>, <code>wc</code></h4>
            </div>
            <button class="tw-pill-btn play" data-action="log-append">+ Yangi Log Qatori Qo'shish</button>
          </div>

          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${mode === "head" ? "active" : ""}" data-action="log-mode" data-val="head">head -n 3</button>
            <button class="tw-pill-btn ${mode === "tail_f" ? "active" : ""}" data-action="log-mode" data-val="tail_f">tail -F -n 3 (Live)</button>
            <button class="tw-pill-btn ${mode === "less" ? "active" : ""}" data-action="log-mode" data-val="less">less (Lazy View)</button>
            <button class="tw-pill-btn ${mode === "wc" ? "active" : ""}" data-action="log-mode" data-val="wc">wc -lwc</button>
          </div>

          <div class="tw-log-terminal">
            <div class="tw-log-term-head">/var/log/syslog (Jami: ${lines.length} qator)</div>
            <pre class="tw-log-pre">${outputLines.map((l, i) => `<div class="tw-log-row">${l}</div>`).join("")}</pre>
          </div>

          <div class="tw-anim-caption">${explanation}</div>
        </div>
      `;
    }

    // 7) FIND TREE & -mtime TIMELINE ANIMATOR
    renderFindWidget() {
      const files = [
        { id: "f1", path: "/var/log/syslog", type: "f", sizeMB: 12, daysAgo: 1 },
        { id: "f2", path: "/var/log/auth.log", type: "f", sizeMB: 180, daysAgo: 3 },
        { id: "f3", path: "/var/log/old_2024.log", type: "f", sizeMB: 240, daysAgo: 45 },
        { id: "f4", path: "/home/student/notes.txt", type: "f", sizeMB: 1, daysAgo: 2 },
        { id: "f5", path: "/home/student/cache.tmp", type: "f", sizeMB: 4, daysAgo: 14 },
        { id: "f6", path: "/var/log/nginx (papka)", type: "d", sizeMB: 0, daysAgo: 5 }
      ].filter(f => !this.findState.deletedIds.includes(f.id));

      const preset = this.findState.preset;
      const cmds = {
        mtime_minus: "find / -name '*.log' -mtime -7 2>/dev/null",
        mtime_plus: "find / -name '*.log' -mtime +7 2>/dev/null",
        size_big: "find / -type f -size +100M 2>/dev/null",
        tmp_ls: "find /home -name '*.tmp' -ls"
      };

      const matchesFn = (f) => {
        if (preset === "mtime_minus") return f.path.endsWith(".log") && f.daysAgo < 7;
        if (preset === "mtime_plus") return f.path.endsWith(".log") && f.daysAgo > 7;
        if (preset === "size_big") return f.type === "f" && f.sizeMB > 100;
        if (preset === "tmp_ls") return f.path.endsWith(".tmp");
        return false;
      };

      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header">
            <div>
              <div class="tw-anim-kicker">INTERAKTIV ANIMATSIYA 07</div>
              <h4 class="tw-anim-title"><code>find</code> Rekursiv Qidiruv, <code>-mtime</code> &amp; <code>-ls</code> Dry-Run Simulyatori</h4>
            </div>
            <button class="tw-pill-btn" data-action="find-reset">↺ Fayllarni Tiklash</button>
          </div>

          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${preset === "mtime_minus" ? "active" : ""}" data-action="find-preset" data-val="mtime_minus">-mtime -7 (Oxirgi 7 kun)</button>
            <button class="tw-pill-btn ${preset === "mtime_plus" ? "active" : ""}" data-action="find-preset" data-val="mtime_plus">-mtime +7 (7 kundan eski)</button>
            <button class="tw-pill-btn ${preset === "size_big" ? "active" : ""}" data-action="find-preset" data-val="size_big">-size +100M</button>
            <button class="tw-pill-btn ${preset === "tmp_ls" ? "active" : ""}" data-action="find-preset" data-val="tmp_ls">-name '*.tmp' -ls (Dry-run)</button>
            ${preset === "tmp_ls" ? `<button class="tw-pill-btn danger" data-action="find-delete">⚠ Endi -delete Bajarish</button>` : ""}
          </div>

          <div class="tw-boot-cmd"><code>$ ${cmds[preset]}</code></div>

          <div class="tw-find-grid">
            ${files.map(f => {
              const hit = matchesFn(f);
              return `
                <div class="tw-find-node ${hit ? "hit" : "miss"}">
                  <div class="tw-find-path">${hit ? "✅" : "⬜"} <code>${f.path}</code></div>
                  <div class="tw-find-meta">Turi: ${f.type === "d" ? "Directory" : "File"} · Hajmi: ${f.sizeMB} MB · Yoshi: ${f.daysAgo} kun oldin</div>
                </div>
              `;
            }).join("")}
          </div>

          <div class="tw-anim-caption">
            ${preset === "mtime_minus" ? "<strong>-mtime -7:</strong> Bugundan 7 kun orqagacha (0–6 kun) o'zgargan <code>.log</code> fayllarni ajratib berdi." : ""}
            ${preset === "mtime_plus" ? "<strong>-mtime +7:</strong> 7 kundan ancha oldin (45 kun!) o'zgargan eski arxiv logni topdi." : ""}
            ${preset === "size_big" ? "<strong>-size +100M 2&gt;/dev/null:</strong> Faqat 100 MB dan katta fayllarni topdi va 'Permission denied' xatolarini yashirdi." : ""}
            ${preset === "tmp_ls" ? "<strong>Oltin Qoida (-ls birinchi):</strong> O'chirishdan avval ro'yxatni ko'rdingiz! Endi xavfsiz <code>-delete</code> bosishingiz mumkin." : ""}
          </div>
        </div>
      `;
    }

    // QUICK THEORY CHECK QUIZ
    renderQuickQuiz() {
      const quiz = this.data.quickQuiz || [];
      return `
        <div class="tw-quiz-card">
          <div class="tw-anim-kicker">YAKUNIY NAZARIY TEKSHIRUV</div>
          <h3 class="tw-quiz-title">🐧 Professor Turing Mini-Viktorinasi (5 ta Asosiy Imtihon Savoli)</h3>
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
    // EVENT DELEGATION FOR ALL THEORY CONTROLS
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

        // Widget 1: Dual Mode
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
          }, 1250);
        }

        // Widget 2: Storage & DMA
        else if (action === "storage-level") {
          this.dmaState.activeLevel = parseInt(btn.dataset.idx, 10) || 0;
          this.refreshWidget("storage_dma");
        } else if (action === "dma-mode") {
          this.clearAllAnimations();
          this.dmaState.transferType = btn.dataset.val;
          this.dmaState.progress = 0;
          this.refreshWidget("storage_dma");
        } else if (action === "dma-run") {
          this.clearAllAnimations();
          this.dmaState.progress = 0;
          const speedStep = this.dmaState.transferType === "dma" ? 20 : 10;
          this.dmaState.timer = setInterval(() => {
            this.dmaState.progress = Math.min(100, this.dmaState.progress + speedStep);
            this.refreshWidget("storage_dma");
            if (this.dmaState.progress >= 100) {
              clearInterval(this.dmaState.timer);
              this.dmaState.timer = null;
            }
          }, 220);
        }

        // Widget 3: Boot Pipeline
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
          }, 1200);
        }

        // Widget 4: FHS Explorer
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
          if (this.fhsState.cwd === "/var" || this.fhsState.cwd === "/home") {
            this.fhsState.selected = "/";
          } else {
            this.fhsState.selected = this.fhsState.cwd;
          }
          this.refreshWidget("fhs_explorer");
        }

        // Widget 5: ls -l & Inodes
        else if (action === "ls-part") {
          this.lsSelectedPart = parseInt(btn.dataset.idx, 10) || 0;
          this.refreshWidget("inode_links");
        } else if (action === "inode-op") {
          const op = btn.dataset.op;
          if (op === "reset") {
            this.inodeState = { hasOrig: true, hasHard: false, hasSoft: false, lastResult: "Boshlang'ich holat: orig.txt fayli Inode #4821 ga bog'langan." };
          } else if (op === "ln") {
            if (!this.inodeState.hasOrig) {
              this.inodeState.lastResult = "❌ orig.txt mavjud emas! Avval Reset bosing.";
            } else {
              this.inodeState.hasHard = true;
              this.inodeState.lastResult = "✅ `ln orig.txt hard.txt`: Ikkalasi ham bir xil Inode #4821 ga bog'landi! Link Count = 2.";
            }
          } else if (op === "lns") {
            this.inodeState.hasSoft = true;
            this.inodeState.lastResult = "🔗 `ln -s orig.txt soft.txt`: Yangi Inode #9012 yaratildi, ichida faqat 'orig.txt' yo'li saqlanadi.";
          } else if (op === "rm") {
            if (!this.inodeState.hasOrig) {
              this.inodeState.lastResult = "orig.txt allaqachon o'chirilgan.";
            } else {
              this.inodeState.hasOrig = false;
              this.inodeState.lastResult = this.inodeState.hasHard
                ? "🗑 `rm orig.txt`: orig.txt o'chirildi, lekin hard.txt mavjudligi uchun Link Count = 1 va ma'lumot SAQLANDI!"
                : "🗑 `rm orig.txt`: Link Count = 0 ga tushdi -> disk bloki bo'shatildi! Agar soft.txt bo'lsa u endi Broken Link!";
            }
          } else if (op === "cathard") {
            if (this.inodeState.hasHard) {
              this.inodeState.lastResult = "🟢 `cat hard.txt` -> \"WIUT OS Week 1 Secret Data!\" (Inode #4821 orqali muvaffaqiyatli o'qildi!)";
            } else {
              this.inodeState.lastResult = "Avval `ln orig.txt hard.txt` tugmasini bosing.";
            }
          } else if (op === "catsoft") {
            if (!this.inodeState.hasSoft) {
              this.inodeState.lastResult = "Avval `ln -s orig.txt soft.txt` tugmasini bosing.";
            } else if (this.inodeState.hasOrig) {
              this.inodeState.lastResult = "🟢 `cat soft.txt` -> \"WIUT OS Week 1 Secret Data!\" (orig.txt borligi uchun o'qidi!)";
            } else {
              this.inodeState.lastResult = "🔴 `cat soft.txt` -> cat: soft.txt: No such file or directory! (Dangling / Broken Link!)";
            }
          }
          this.refreshWidget("inode_links");
        }

        // Widget 6: Log Stream
        else if (action === "log-mode") {
          this.logState.mode = btn.dataset.val;
          this.refreshWidget("log_stream");
        } else if (action === "log-append") {
          const sampleEvents = [
            "sshd[812]: Connection closed by 10.0.2.15",
            "systemd[1]: Daily apt upgrade check finished",
            "kernel: EXT4-fs (sda1): clean check OK",
            "nginx[705]: POST /api/submit 201 Created"
          ];
          const now = new Date();
          const ts = now.toTimeString().slice(0, 8);
          const pick = sampleEvents[this.logState.lines.length % sampleEvents.length];
          this.logState.lines.push(`${ts} ${pick}`);
          this.refreshWidget("log_stream");
        }

        // Widget 7: Find & Safety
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

        // Mini Quiz
        else if (action === "quiz-pick") {
          const q = parseInt(btn.dataset.q, 10);
          const o = parseInt(btn.dataset.o, 10);
          this.quizAnswers[q] = o;
          this.renderTheoryWorkspace();
        }
      });
    }

    refreshWidget(widgetKey) {
      const mount = document.getElementById("twWidgetMount");
      if (mount) {
        mount.innerHTML = this.renderWidget(widgetKey);
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.w1TheoryController = new W1TheoryController();
  });
})();
