// ============================================================================
// WIUT OPERATING SYSTEMS (5COSC041C) — WEEK 2 NAZARIY MODE & 21 ANIMATED LABS
// 2-Mode Controller (Nazariy Mode <-> Amaliy Mode) + Visual W2 Simulators
// ============================================================================

(function () {
  const MODE_STORAGE_KEY = "WIUT_OS_W2_ACTIVE_MODE";
  const READ_STORAGE_KEY = "WIUT_OS_W2_THEORY_READ";

  class W2TheoryController {
    constructor() {
      this.data = window.W2_THEORY_DATA || { modules: [], quickQuiz: [] };
      this.activeMode = this.resolveInitialMode();
      this.activeModuleIdx = 0;
      this.readModules = this.loadReadSet();

      // Interactive Widget States (21 animations)
      this.svcPick = "exec";
      this.shellMode = "external";
      this.syscallState = { mode: "posix", step: 0, timer: null };
      this.paramMethod = "block";
      this.linkerStep = 0;
      this.abiTarget = "exe_linux";
      this.policyPick = "rr_10";
      this.archPick = "microkernel";
      this.bootStep = 0;
      this.dumpKind = "core";
      this.traceTool = "strace";
      this.userInspect = "passwd";
      this.skelStep = 0;
      this.stickyOn = true;
      this.stickyResult = "Sticky Bit YOQILGAN (1775). Alice o'z faylini o'chira oladi, lekin Bob ning faylini o'chira OLMAYDI!";
      this.umaskVal = "002";
      this.ioRoute = "split";
      this.bashArg = "syslog";
      this.grepPreset = "top_ip";
      this.pipeTool = "awk_sum";
      this.tarOp = "create";
      this.vimState = { mode: "NORMAL", text: "GRUB_GFXMODE=1024x768", note: "Vim Normal rejimida ochildi. Yozish uchun `i` bosing yoki chiqish uchun `:q!`." };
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
        return raw ? new Set(JSON.parse(raw)) : new Set(["m1_services_syscalls"]);
      } catch (e) {
        return new Set(["m1_services_syscalls"]);
      }
    }

    saveReadSet() {
      try { localStorage.setItem(READ_STORAGE_KEY, JSON.stringify([...this.readModules])); } catch (e) {}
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
      if (this.syscallState.timer) {
        clearInterval(this.syscallState.timer);
        this.syscallState.timer = null;
      }
    }

    // ------------------------------------------------------------------------
    // WORKSPACE RENDER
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
              <ul class="tw-bullet-list">${sec.howItWorks.map(step => `<li>${step}</li>`).join("")}</ul>
            </div>
          ` : ""}
          ${sec.realExample || sec.clearDoubt ? `
            <div class="tw-deep-row">
              ${sec.realExample ? `<div class="tw-example-box"><div class="tw-box-label">💡 Real Hayot / Server Misoli</div><div>${sec.realExample}</div></div>` : ""}
              ${sec.clearDoubt ? `<div class="tw-doubt-box"><div class="tw-box-label">❓ Savol Qolmasligi Uchun Nuqta</div><div>${sec.clearDoubt}</div></div>` : ""}
            </div>
          ` : ""}
          ${sec.widget ? `<div class="tw-inline-widget" id="twWidget_${sec.widget}">${this.renderWidget(sec.widget)}</div>` : ""}
        </article>
      `).join("");

      const prevBtn = this.activeModuleIdx > 0 ? `<button class="btn tw-btn-nav" data-action="prev-module">← Oldingi Mavzu</button>` : `<span></span>`;
      const nextBtn = this.activeModuleIdx < modules.length - 1
        ? `<button class="btn btn-primary tw-btn-nav" data-action="next-module">Keyingi Mavzu →</button>`
        : `<button class="btn tw-btn-practice" data-action="go-practice">💻 Amaliy Mode ga O'tish (150 Mashq) →</button>`;

      this.theoryEl.innerHTML = `
        <div class="tw-shell">
          <aside class="tw-sidebar">
            <div class="tw-sidebar-head">
              <div class="tw-sidebar-kicker">PENGUIN KERNEL ACADEMY</div>
              <h2 class="tw-sidebar-title">Week 2 Chuqur Nazariya</h2>
              <div class="tw-progress-row"><span>O'zlashtirish: <strong>${this.readModules.size} / ${modules.length}</strong> (${progressPct}%)</span></div>
              <div class="tw-progress-bar"><div class="tw-progress-fill" style="width:${progressPct}%"></div></div>
            </div>
            <div class="tw-nav-list">${sidebarHtml}</div>
            <div class="tw-sidebar-cta">
              <div class="tw-cta-hint">21 ta jonli animatsiya + Bash skripting nazariyasi!</div>
              <button class="btn tw-btn-practice-full" data-action="go-practice">💻 Terminalda Sinash (Amaliy Mode)</button>
            </div>
          </aside>
          <div class="tw-content">
            <div class="tw-hero">
              <div class="tw-hero-top"><span class="tw-tag">${mod.tag}</span><span class="tw-duration">⏱ ${mod.duration}</span></div>
              <h1 class="tw-title">${mod.num}. ${mod.title}</h1>
              <p class="tw-subtitle">${this.data.subtitle}</p>
            </div>
            <div class="tw-analogy-box">
              <div class="tw-analogy-icon">🐧</div>
              <div><div class="tw-analogy-title">${mod.analogy.title}</div><div class="tw-analogy-text">${mod.analogy.text}</div></div>
            </div>
            <div class="tw-sections-grid">${sectionsHtml}</div>
            <div class="tw-exam-tip"><span class="tw-exam-badge">🎯 L02 &amp; S02 KALITI</span><span>${mod.examTip}</span></div>
            ${this.activeModuleIdx === modules.length - 1 ? this.renderQuickQuiz() : ""}
            <div class="tw-footer-nav">${prevBtn}<button class="btn tw-btn-try-terminal" data-action="go-practice">💻 Amaliy Terminalga O'tish</button>${nextBtn}</div>
          </div>
        </div>
      `;
    }

    renderWidget(wk) {
      const map = {
        os_services_map: () => this.renderOsServicesMap(),
        shell_vs_kernel: () => this.renderShellVsKernel(),
        syscall_table: () => this.renderSyscallTable(),
        param_passing: () => this.renderParamPassing(),
        linker_loader: () => this.renderLinkerLoader(),
        api_vs_abi: () => this.renderApiVsAbi(),
        policy_mech: () => this.renderPolicyMech(),
        os_structures: () => this.renderOsStructures(),
        kernel_build_boot: () => this.renderKernelBuildBoot(),
        debug_dumps: () => this.renderDebugDumps(),
        tracing_ebpf: () => this.renderTracingEbpf(),
        user_lifecycle: () => this.renderUserLifecycle(),
        skel_repair: () => this.renderSkelRepair(),
        sticky_bit_lab: () => this.renderStickyBitLab(),
        umask_calc: () => this.renderUmaskCalc(),
        io_streams: () => this.renderIoStreams(),
        bash_script_trace: () => this.renderBashTrace(),
        grep_regex_lab: () => this.renderGrepRegexLab(),
        cut_sed_awk: () => this.renderCutSedAwk(),
        tar_disk_sim: () => this.renderTarDiskSim(),
        vim_modal_sim: () => this.renderVimModalSim()
      };
      return map[wk] ? map[wk]() : "";
    }

    refreshWidget(wk) {
      const mount = document.getElementById(`twWidget_${wk}`);
      if (mount) mount.innerHTML = this.renderWidget(wk);
    }

    // ------------------------------------------------------------------------
    // M1 WIDGETS (4)
    // ------------------------------------------------------------------------
    renderOsServicesMap() {
      const svcs = {
        exec: { cat: "User-Helpful", title: "Program Execution", whyNot: "Oddiy dastur o'ziga va boshqalarga CPU vaqtini adolatli taqsimlashga ishonib bo'lmaydi — bitta dastur hammani to'xtatib qo'yishi mumkin." },
        io: { cat: "User-Helpful", title: "I/O Operations", whyNot: "User dasturiga to'g'ridan-to'g'ri disk/kontroller registrlarini ochib bersangiz, u ruxsatsiz boshqaning ma'lumotini ham o'qib oladi." },
        fs: { cat: "User-Helpful", title: "File-System Manipulation", whyNot: "User dastur fayl ochish/o'chirishda faqat bo'sh bloklarni belgilash va boshqa foydalanuvchi ruxsatini himoyalashga kafolat bera olmaydi." },
        ipc: { cat: "User-Helpful", title: "Communications (Shared Mem / Msg Passing)", whyNot: "User dastur tarmoq kartasini boshqarsa, boshqa jarayonlarga tegishli paketlarni ham o'g'irlab o'qib olishi mumkin edi." },
        err: { cat: "User-Helpful", title: "Error Detection & Allocation/Logging/Protection", whyNot: "Disk buzilishi kabi global xatolarni har bir ilova alohida hal qila olmaydi; OS global nazoratchi bo'lishi shart!" }
      };
      const cur = svcs[this.svcPick];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 1.1 · S02 REVIEW Q2</div><h4 class="tw-anim-title">OS Servislari &amp; "Nega User Dasturlar Buni Qila Olmaydi?"</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.svcPick === "exec" ? "active" : ""}" data-action="svc-pick" data-val="exec">▶ Program Exec</button>
            <button class="tw-pill-btn ${this.svcPick === "io" ? "active" : ""}" data-action="svc-pick" data-val="io">💾 I/O Ops</button>
            <button class="tw-pill-btn ${this.svcPick === "fs" ? "active" : ""}" data-action="svc-pick" data-val="fs">📂 File-System</button>
            <button class="tw-pill-btn ${this.svcPick === "ipc" ? "active" : ""}" data-action="svc-pick" data-val="ipc">📡 IPC / Comms</button>
            <button class="tw-pill-btn ${this.svcPick === "err" ? "active" : ""}" data-action="svc-pick" data-val="err">🛡 Error / Protection</button>
          </div>
          <div class="tw-io-panel"><strong>${cur.cat}: ${cur.title}</strong><br>${cur.whyNot}</div>
        </div>
      `;
    }

    renderShellVsKernel() {
      const m = this.shellMode;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 1.2 · L02 SLIDE 9 &amp; S02 Q7</div><h4 class="tw-anim-title">Shell (CLI) Ishlash Mantiqi: Built-in vs External Dastur</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "builtin" ? "active" : ""}" data-action="sh-pick" data-val="builtin">1. Built-in buyruq: cd /home</button>
            <button class="tw-pill-btn ${m === "external" ? "active" : ""}" data-action="sh-pick" data-val="external">2. External buyruq: ls -l /var</button>
          </div>
          <div class="tw-io-panel">
            ${m === "builtin"
              ? "<strong>Built-in Buyruq (<code>cd</code>):</strong> Shell yangi jarayon ochmaydi — to'g'ridan-to'g'ri o'z ichidagi funksiya bilan joriy katalog ko'rsatkichini o'zgartiradi."
              : "<strong>External Program (<code>/bin/ls</code>):</strong> Shell <code>fork()</code> bilan nusxa ochib <code>exec('/bin/ls')</code> ni yurgizadi! Shu sababli tizimga minglab yangi buyruq qo'shsangiz ham Shell ni qayta kompilyatsiya qilish shart emas!"}
          </div>
        </div>
      `;
    }

    renderSyscallTable() {
      const m = this.syscallState.mode;
      const st = this.syscallState.step;
      const posix = [
        "1. App POSIX `open('in.txt', O_RDONLY)` chaqirdi -> Runtime Library (glibc)",
        "2. System-Call Interface: jadvaldan Syscall #257 (`openat`) topildi -> Mode Bit 1→0 (Kernel)",
        "3. Kernel `open`/`read`/`write` bajarib natijani qaytardi -> Mode Bit 0→1 (User)"
      ];
      const wine = [
        "1. Windows `.exe` ilova `Win32 ReadFile()` API sini chaqirdi",
        "2. WINE qatlami Windows API ni ushlab, Linux `read()` System Call ga tarjima qildi!",
        "3. Linux Kernel o'z `ksys_read()` kodini bajarib Windows ilovaga javob qaytardi (Emulyatsiyasiz!)."
      ];
      const list = m === "wine" ? wine : posix;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 1.3 · L02 SLIDES 12–17</div><h4 class="tw-anim-title">API → System-Call Table → Kernel &amp; WINE Tarjimoni</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "posix" ? "active" : ""}" data-action="sc-mode" data-val="posix">🐧 Standard POSIX (C/Linux)</button>
            <button class="tw-pill-btn ${m === "wine" ? "active" : ""}" data-action="sc-mode" data-val="wine">🍷 WINE (Win32 → Linux)</button>
            <button class="tw-pill-btn play" data-action="sc-step">Qadam (${st + 1}/3) ⏭</button>
          </div>
          <div class="tw-boot-steps" style="grid-template-columns: repeat(3, 1fr);">
            <div class="tw-boot-node ${st === 0 ? "active" : "done"}"><div class="tw-boot-label">${m === "wine" ? "1. Win32 API (ReadFile)" : "1. POSIX API (open/read)"}</div></div>
            <div class="tw-boot-node ${st === 1 ? "active" : (st > 1 ? "done" : "")}"><div class="tw-boot-label">${m === "wine" ? "2. WINE → Linux Syscall" : "2. Syscall Table [#idx]"}</div></div>
            <div class="tw-boot-node ${st === 2 ? "active" : ""}"><div class="tw-boot-label">3. Linux Kernel ksys_read()</div></div>
          </div>
          <div class="tw-anim-caption">${list[st]}</div>
        </div>
      `;
    }

    renderParamPassing() {
      const p = this.paramMethod;
      const map = {
        reg: { title: "1. Registers Usuli", limit: "Cheklangan (o'rin oz)", desc: "Parametrlar to'g'ridan-to'g'ri CPU registrlariga (RDI, RSI...) yoziladi. Eng tez, lekin ko'p argumentlar sig'maydi." },
        block: { title: "2. Memory Block / Table (Linux & Solaris!)", limit: "Cheklanmagan! (✓)", desc: "Barcha parametrlar RAM dagi jadvalga qo'yiladi, CPU registriga esa faqat jadval manzili (X) uzatiladi!" },
        stack: { title: "3. Stack Usuli", limit: "Cheklanmagan! (✓)", desc: "Dastur parametrlarni Stack ga PUSH qiladi, OS esa POP qilib oladi." }
      };
      const cur = map[p];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 1.4 · L02 SLIDES 18–19</div><h4 class="tw-anim-title">System Call ga Parametr Uzatishning 3 Usuli</h4></div><div class="tw-cwd-badge">Sig'im: <strong>${cur.limit}</strong></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${p === "reg" ? "active" : ""}" data-action="pm-pick" data-val="reg">1. Registers</button>
            <button class="tw-pill-btn ${p === "block" ? "active" : ""}" data-action="pm-pick" data-val="block">2. Memory Block/Table (Linux)</button>
            <button class="tw-pill-btn ${p === "stack" ? "active" : ""}" data-action="pm-pick" data-val="stack">3. Stack (Push/Pop)</button>
          </div>
          <div class="tw-io-panel"><strong>${cur.title}</strong><br>${cur.desc}</div>
        </div>
      `;
    }

    // ------------------------------------------------------------------------
    // M2 WIDGETS (4)
    // ------------------------------------------------------------------------
    renderLinkerLoader() {
      const stages = [
        { name: "1. Source (main.c)", desc: "Inson yozadigan C/C++ kodi (`printf`, logika)." },
        { name: "2. Compiler → .o", desc: "Mashina kodiga tarjima qilinadi, lekin kutubxona manzillari hali bo'sh (Relocatable Object File)." },
        { name: "3. Linker → ELF / EXE", desc: "Obyekt fayllarni yagona bajariluvchi faylga (Linux: ELF, Windows: PE/EXE) birlashtiradi va `.so`/`.dll` bog'lamlarini belgilaydi." },
        { name: "4. Loader → RAM (Relocation)", desc: "Dastur ishga tushganda Loader ELF ni RAM ga joylaydi, shared library (`.so`) ni bir marta ulaydi va yakuniy manzillarni bog'laydi!" }
      ];
      const st = this.linkerStep;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 2.1 · L02 SLIDES 31–33</div><h4 class="tw-anim-title">Compiler → Linker → ELF Executable → Loader → RAM</h4></div><button class="tw-pill-btn play" data-action="lnk-step">Keyingi Bosqich (${st + 1}/4) ⏭</button></div>
          <div class="tw-boot-steps" style="grid-template-columns: repeat(4, 1fr);">
            ${stages.map((s, i) => `<button class="tw-boot-node ${i === st ? "active" : (i < st ? "done" : "")}" data-action="lnk-set" data-idx="${i}"><div class="tw-boot-label">${s.name}</div></button>`).join("")}
          </div>
          <div class="tw-anim-caption">${stages[st].desc}</div>
        </div>
      `;
    }

    renderApiVsAbi() {
      const m = this.abiTarget;
      const map = {
        exe_linux: { ok: false, msg: "❌ `app.exe` (Windows) → Linux: ISHLAMAYDI! Sababi ABI, fayl formati (PE vs ELF) va Win32 syscall raqamlari butunlay boshqa." },
        java_vm: { ok: true, msg: "✅ Java (`.class` Bytecode) → JVM (Windows/Linux/macOS): ISHLAYDI! Virtual Machine ABI farqini o'z zimmasiga oladi." },
        c_recomp: { ok: true, msg: "✅ Standard C + POSIX API → Har bir OS da qayta kompilyatsiya: ISHLAYDI! Chunki API bir xil, har kompilyator o'z OS i uchun mos ELF/EXE yasaydi." }
      };
      const cur = map[m];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 2.2 · L02 SLIDE 34</div><h4 class="tw-anim-title">API (Source) vs ABI (Binary) &amp; Portativlik Testi</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "exe_linux" ? "active" : ""}" data-action="abi-pick" data-val="exe_linux">1. Windows app.exe → Linux</button>
            <button class="tw-pill-btn ${m === "java_vm" ? "active" : ""}" data-action="abi-pick" data-val="java_vm">2. Java Bytecode → JVM</button>
            <button class="tw-pill-btn ${m === "c_recomp" ? "active" : ""}" data-action="abi-pick" data-val="c_recomp">3. Standard C → Recompile</button>
          </div>
          <div class="tw-anim-caption" style="border-left-color:${cur.ok ? "#2dd4bf" : "#f43f5e"}">${cur.msg}</div>
        </div>
      `;
    }

    renderPolicyMech() {
      const p = this.policyPick;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 2.3 · L02 SLIDE 36</div><h4 class="tw-anim-title">Policy ("NIMA?") vs Mechanism ("QANDAY?")</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${p === "rr_10" ? "active" : ""}" data-action="pol-pick" data-val="rr_10">Policy A: Har 10ms da almashtir</button>
            <button class="tw-pill-btn ${p === "rr_100" ? "active" : ""}" data-action="pol-pick" data-val="rr_100">Policy B: Har 100s da interrupt</button>
          </div>
          <div class="tw-io-grid">
            <div class="tw-io-panel glow-cyan"><strong>Mechanism (O'ZGARMAS — Qanday?)</strong><br>Hardware Timer registri va Interrupt handler mexanizmi bir xil qoladi.</div>
            <div class="tw-io-panel glow-emerald"><strong>Policy (MOSLASHUVCHAN — Nima?)</strong><br>${p === "rr_10" ? "10ms vaqt kvanti (interaktiv Desktop uchun)" : "100s interval (L02 Slide 36 misoli!)"} — faqat qiymat o'zgaradi!</div>
          </div>
        </div>
      `;
    }

    renderOsStructures() {
      const map = {
        mono: { name: "Monolithic (Original UNIX)", ex: "UNIX / Linux asosi", pro: "Juda tez! Hamma servislar bir kernel space da to'g'ridan-to'g'ri chaqiriladi.", con: "Katta yadrodagi 1 xato butun tizimni qulatishi mumkin." },
        layered: { name: "Layered (Layer 0..N)", ex: "THE / OS/2", pro: "Toza abstraksiya va testlash/debugging juda oson.", con: "Qat'iy qatlamlash kechikish (overhead) qo'shadi va tartib topish qiyin." },
        microkernel: { name: "Microkernel (Mach)", ex: "Mach, QNX, macOS asosi", pro: "FS va drayverlar User Space da -> juda xavfsiz, ishonchli va portativ! (W12 Q8!)", con: "User ↔ Kernel o'rtasida Message Passing (IPC) kechikishi bor." },
        lkm: { name: "Modular (Loadable Kernel Modules)", ex: "Zamonaviy Linux, Solaris", pro: "Monolit tezligi + obyektli dinamik modullarni (`insmod`) yadroga qayta yig'masdan ulash!", con: "Modullar baribir Kernel space da ishlagani uchun ishonchli bo'lishi shart." },
        hybrid: { name: "Hybrid (macOS Darwin & Android)", ex: "macOS (Mach+BSD+Aqua), Android (Linux+ART/Dalvik)", pro: "Tezlik va xavfsizlikni birlashtiradi (macOS da Mach + BSD + I/O Kit; Android da Linux + Power Mgmt + Dalvik).", con: "Arxitekturasi murakkabroq." }
      };
      const cur = map[this.archPick];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 2.4 · L02 SLIDES 38–51</div><h4 class="tw-anim-title">5 Ta OS Arxitekturasini Solishtirish</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.archPick === "mono" ? "active" : ""}" data-action="arch-pick" data-val="mono">Monolithic</button>
            <button class="tw-pill-btn ${this.archPick === "layered" ? "active" : ""}" data-action="arch-pick" data-val="layered">Layered</button>
            <button class="tw-pill-btn ${this.archPick === "microkernel" ? "active" : ""}" data-action="arch-pick" data-val="microkernel">Microkernel (Mach)</button>
            <button class="tw-pill-btn ${this.archPick === "lkm" ? "active" : ""}" data-action="arch-pick" data-val="lkm">Modular (LKMs)</button>
            <button class="tw-pill-btn ${this.archPick === "hybrid" ? "active" : ""}" data-action="arch-pick" data-val="hybrid">Hybrid (macOS/Android)</button>
          </div>
          <div class="tw-io-panel">
            <strong>${cur.name}</strong> (Misol: <code>${cur.ex}</code>)<br>
            ✅ <strong>Afzalligi:</strong> ${cur.pro}<br>
            ⚠ <strong>Kamchiligi / Xarajati:</strong> ${cur.con}
          </div>
        </div>
      `;
    }

    // ------------------------------------------------------------------------
    // M3 WIDGETS (3)
    // ------------------------------------------------------------------------
    renderKernelBuildBoot() {
      const steps = [
        { k: "1. make menuconfig", d: "kernel.org manba kodi uchun apparat parametrlarini sozlash." },
        { k: "2. make (vmlinuz)", d: "Asosiy Linux yadro tasviri (`vmlinuz`) va `make modules` ni yig'ish." },
        { k: "3. UEFI / BIOS Firmware", d: "Elektr yoqilganda ROM/EEPROM kodi apparatni tekshirib yuklash sektorini topadi." },
        { k: "4. GRUB Bootloader → Linux", d: "GRUB yadroni (yoki recovery Single-User Mode ni) RAM ga yuklaydi va tizim ishga tushadi!" }
      ];
      const cur = steps[this.bootStep];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 3.1 · L02 SLIDES 52–54</div><h4 class="tw-anim-title">Kernel Yig'ish (<code>vmlinuz</code>) → BIOS/UEFI → GRUB</h4></div><button class="tw-pill-btn play" data-action="b2-step">Qadam (${this.bootStep + 1}/4) ⏭</button></div>
          <div class="tw-boot-steps" style="grid-template-columns: repeat(4, 1fr);">
            ${steps.map((s, i) => `<button class="tw-boot-node ${i === this.bootStep ? "active" : (i < this.bootStep ? "done" : "")}" data-action="b2-set" data-idx="${i}"><div class="tw-boot-label">${s.k}</div></button>`).join("")}
          </div>
          <div class="tw-anim-caption">${cur.d}</div>
        </div>
      `;
    }

    renderDebugDumps() {
      const m = this.dumpKind;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 3.2 · L02 SLIDES 55–56</div><h4 class="tw-anim-title">Core Dump vs Crash Dump &amp; Profiling</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "core" ? "active" : ""}" data-action="dmp-pick" data-val="core">💥 Ilova qulashi (Core Dump)</button>
            <button class="tw-pill-btn ${m === "crash" ? "active" : ""}" data-action="dmp-pick" data-val="crash">💀 OS Kernel qulashi (Crash Dump)</button>
            <button class="tw-pill-btn ${m === "prof" ? "active" : ""}" data-action="dmp-pick" data-val="prof">📊 Profiling &amp; top</button>
          </div>
          <div class="tw-anim-caption">
            ${m === "core" ? "<strong>Core Dump:</strong> Oddiy dastur (masalan Chrome/C kodi) xato bilan qulaganda <u>o'sha jarayon xotirasi</u> faylga yoziladi." :
              m === "crash" ? "<strong>Crash Dump:</strong> OS yadrosining o'zi qulaganda butun <u>Kernel xotirasi</u> diagnostika uchun saqlanadi." :
              "<strong>Profiling & top:</strong> Tizim qotmasa ham sekin ishlasa, periodic IP sampling (Profiling) va <code>top</code> orqali bottleneck topiladi."}
          </div>
        </div>
      `;
    }

    renderTracingEbpf() {
      const map = {
        strace: "<code>strace ./app</code> — jarayon chaqirayotgan barcha System Call lar (`openat, read, write`) va ENOENT xatolarini ko'rsatadi.",
        gdb: "<code>gdb ./app</code> — dasturni manba kodi satrida to'xtatib (breakpoint) o'zgaruvchilarni tekshiradi.",
        perf: "<code>perf top</code> — CPU sikllari va kesh xatolarini o'lchab unumdorlik bottleneck ini topadi.",
        tcpdump: "<code>tcpdump -i eth0</code> — tarmoqdan o'tayotgan jonli TCP/IP paketlarni ushlab tahlil qiladi.",
        bcc: "<code>BCC / eBPF (disksnoop.py) &amp; DTrace</code> — User va Kernel space o'rtasidagi hodisalarni jonli ravishda tizimni to'xtatmay kuzatadi!"
      };
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 3.3 · L02 SLIDES 57–59</div><h4 class="tw-anim-title">Linux Tracing Qurollari Tanlagichi</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.traceTool === "strace" ? "active" : ""}" data-action="tr-pick" data-val="strace">strace</button>
            <button class="tw-pill-btn ${this.traceTool === "gdb" ? "active" : ""}" data-action="tr-pick" data-val="gdb">gdb</button>
            <button class="tw-pill-btn ${this.traceTool === "perf" ? "active" : ""}" data-action="tr-pick" data-val="perf">perf</button>
            <button class="tw-pill-btn ${this.traceTool === "tcpdump" ? "active" : ""}" data-action="tr-pick" data-val="tcpdump">tcpdump</button>
            <button class="tw-pill-btn ${this.traceTool === "bcc" ? "active" : ""}" data-action="tr-pick" data-val="bcc">BCC / eBPF</button>
          </div>
          <div class="tw-anim-caption">${map[this.traceTool]}</div>
        </div>
      `;
    }

    // ------------------------------------------------------------------------
    // M4–M8 WIDGETS (10)
    // ------------------------------------------------------------------------
    renderUserLifecycle() {
      const files = {
        passwd: "alice:x:1001:1001::/home/alice:/bin/bash  (Hamma o'qiydi, parol bu yerda EMAS 'x')",
        shadow: "alice:$y$j9T$...encrypted_hash...:19842:0:99999:7:::  (Faqat root o'qiydi!)",
        group: "sudo:x:27:student,alice  (Guruh a'zolari ro'yxati)",
        skel: ".bashrc  .profile  .bash_logout  (Yangi foydalanuvchi yaratilganda ko'chiriladigan andoza)"
      };
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 4.1 · S02 USER MANAGEMENT</div><h4 class="tw-anim-title"><code>/etc/passwd</code>, <code>/etc/shadow</code>, <code>/etc/group</code> &amp; <code>/etc/skel</code></h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.userInspect === "passwd" ? "active" : ""}" data-action="usr-pick" data-val="passwd">/etc/passwd</button>
            <button class="tw-pill-btn ${this.userInspect === "shadow" ? "active" : ""}" data-action="usr-pick" data-val="shadow">/etc/shadow</button>
            <button class="tw-pill-btn ${this.userInspect === "group" ? "active" : ""}" data-action="usr-pick" data-val="group">/etc/group</button>
            <button class="tw-pill-btn ${this.userInspect === "skel" ? "active" : ""}" data-action="usr-pick" data-val="skel">/etc/skel</button>
          </div>
          <div class="tw-boot-cmd"><code>${files[this.userInspect]}</code></div>
        </div>
      `;
    }

    renderSkelRepair() {
      const steps = [
        "1. sudo mkdir /home/bob   (Bob uchun uy papkasini ochish)",
        "2. sudo cp -a /etc/skel/. /home/bob/   (`.bashrc` kabi yashirin fayllar bilan ko'chirish!)",
        "3. sudo chown -R bob:bob /home/bob   (Egalikni root dan bob ga qaytarish)",
        "4. sudo usermod -s /bin/bash bob && sudo usermod -aG devteam bob   (Shell + guruhga qo'shish!)"
      ];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 4.2 · S02 CASE STUDY 2 (BOB)</div><h4 class="tw-anim-title">Uy Papkasisiz Qolgan Bob Akkauntini 4 Qadamda Tiklash</h4></div><button class="tw-pill-btn play" data-action="sk-step">Keyingi Qadam (${this.skelStep + 1}/4) ⏭</button></div>
          <div class="tw-boot-cmd"><code>$ ${steps[this.skelStep]}</code></div>
        </div>
      `;
    }

    renderStickyBitLab() {
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 5.1 · S02 CASE STUDY 3</div><h4 class="tw-anim-title">Sticky Bit (<code>chmod 1775 /srv/project</code>) Tajribasi</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.stickyOn ? "active" : ""}" data-action="stk-toggle" data-val="on">🛡 Sticky Bit ON (chmod 1775 → rwxrwxr-t)</button>
            <button class="tw-pill-btn ${!this.stickyOn ? "active" : ""}" data-action="stk-toggle" data-val="off">⚠ Sticky Bit OFF (chmod 0775 → rwxrwxr-x)</button>
            <button class="tw-pill-btn" data-action="stk-test" data-op="alice_own">Alice: rm alice_file.txt</button>
            <button class="tw-pill-btn danger" data-action="stk-test" data-op="alice_bob">Alice: rm bob_file.txt</button>
          </div>
          <div class="tw-anim-caption">${this.stickyResult}</div>
        </div>
      `;
    }

    renderUmaskCalc() {
      const m = this.umaskVal;
      const calcOct = (base, mask) => {
        let res = "";
        for (let i = 0; i < 3; i++) res += String(parseInt(base[i], 10) & (~parseInt(mask[i], 10) & 7));
        return res;
      };
      const fOct = calcOct("666", m);
      const dOct = calcOct("777", m);
      const toRwx = (octStr) => [...octStr].map(d => { const n = parseInt(d, 10); return (n & 4 ? "r" : "-") + (n & 2 ? "w" : "-") + (n & 1 ? "x" : "-"); }).join("");
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 5.2 · UMASK KALKULYATORI</div><h4 class="tw-anim-title"><code>umask</code>: Fayl (666) va Katalog (777) Ruxsati</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "022" ? "active" : ""}" data-action="umk-pick" data-val="022">umask 022 (Standart)</button>
            <button class="tw-pill-btn ${m === "002" ? "active" : ""}" data-action="umk-pick" data-val="002">umask 002 (Jamoa — S02 Q3!)</button>
            <button class="tw-pill-btn ${m === "027" ? "active" : ""}" data-action="umk-pick" data-val="027">umask 027 (Maxfiy)</button>
            <button class="tw-pill-btn ${m === "077" ? "active" : ""}" data-action="umk-pick" data-val="077">umask 077 (Faqat egasi)</button>
          </div>
          <div class="tw-io-grid">
            <div class="tw-io-panel"><strong>📄 Yangi Fayl (<code>touch</code>):</strong> <code>${fOct}</code> (<code>-${toRwx(fOct)}</code>)<br><small>Baza 666 dan mask ${m} ayirildi</small></div>
            <div class="tw-io-panel"><strong>📁 Yangi Katalog (<code>mkdir</code>):</strong> <code>${dOct}</code> (<code>d${toRwx(dOct)}</code>)<br><small>Baza 777 dan mask ${m} ayirildi</small></div>
          </div>
        </div>
      `;
    }

    renderIoStreams() {
      const routes = {
        split: { cmd: "cat auth.log yoq_fayl > out.txt 2> errors.txt", res: "1 (stdout) → out.txt ga yozildi | 2 (stderr: No such file) → errors.txt ga yozildi!" },
        nullerr: { cmd: "find /var -name '*.log' 2>/dev/null", res: "Permission denied xatolari (2) axlat qutisiga ketdi, ekranda faqat toza natija (1) qoldi!" },
        merge: { cmd: "cat auth.log yoq_fayl > full.txt 2>&1", res: "Ikkala oqim (1 va 2) BITTA `full.txt` fayliga birlashtirildi (`&> full.txt` ekvivalenti)." }
      };
      const cur = routes[this.ioRoute];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 6.1 · REDIRECTION</div><h4 class="tw-anim-title"><code>stdin (0)</code>, <code>stdout (1)</code>, <code>stderr (2)</code> Yo'naltirgich</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.ioRoute === "split" ? "active" : ""}" data-action="io2-pick" data-val="split">&gt; out 2&gt; err</button>
            <button class="tw-pill-btn ${this.ioRoute === "nullerr" ? "active" : ""}" data-action="io2-pick" data-val="nullerr">2&gt;/dev/null</button>
            <button class="tw-pill-btn ${this.ioRoute === "merge" ? "active" : ""}" data-action="io2-pick" data-val="merge">&gt; file 2&gt;&amp;1 (&amp;&gt;)</button>
          </div>
          <div class="tw-boot-cmd"><code>$ ${cur.cmd}</code></div>
          <div class="tw-anim-caption">${cur.res}</div>
        </div>
      `;
    }

    renderBashTrace() {
      const a = this.bashArg;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 6.2 · BASH SKRIPTLASH</div><h4 class="tw-anim-title"><code>#!/bin/bash</code>, <code>$1</code>, <code>$?</code> va <code>if [ -f ]</code></h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${a === "syslog" ? "active" : ""}" data-action="bsh-arg" data-val="syslog">./check.sh syslog (Mavjud fayl)</button>
            <button class="tw-pill-btn ${a === "missing" ? "active" : ""}" data-action="bsh-arg" data-val="missing">./check.sh yoq.log (Topilmadi)</button>
          </div>
          <div class="tw-boot-cmd"><code>#!/bin/bash<br>FILE="$1"<br>if [ -f "/var/log/$FILE" ]; then echo "BOR"; exit 0; else echo "YOQ"; exit 1; fi</code></div>
          <div class="tw-anim-caption">${a === "syslog" ? "✅ `$1 = syslog` -> Natija: `BOR`, Exit Code `$? = 0` (Muvaffaqiyat!)" : "❌ `$1 = yoq.log` -> Natija: `YOQ`, Exit Code `$? = 1` (Xato kodi!)"}</div>
        </div>
      `;
    }

    renderGrepRegexLab() {
      const samples = {
        top_ip: { cmd: `grep -oE "^[0-9.]+" apache.log | sort | uniq -c | sort -nr | head -5`, out: "  142 83.149.9.216\n   98 78.173.140.106\n   54 66.249.73.135" },
        ctx: { cmd: `grep -B 2 -A 2 'HTTP/1.1" 500' apache.log`, out: "... 200 GET /style.css\n... 200 POST /login\n... 500 GET /api/crash  <-- MATCH!\n... 200 GET /retry" },
        img: { cmd: `grep -E "\\.(png|jpg|gif)" apache.log`, out: "GET /logo.png 200\nGET /banner.jpg 200" }
      };
      const cur = samples[this.grepPreset];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 7.1 · S02 APACHE LOG FORENSIKASI</div><h4 class="tw-anim-title"><code>grep -E</code> &amp; <code>sort | uniq -c</code> Jonli Natijalari</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.grepPreset === "top_ip" ? "active" : ""}" data-action="grp-pick" data-val="top_ip">Top IPs Pipeline</button>
            <button class="tw-pill-btn ${this.grepPreset === "ctx" ? "active" : ""}" data-action="grp-pick" data-val="ctx">-B 2 -A 2 (500 Error)</button>
            <button class="tw-pill-btn ${this.grepPreset === "img" ? "active" : ""}" data-action="grp-pick" data-val="img">-E "\\.(png|jpg|gif)"</button>
          </div>
          <div class="tw-boot-cmd"><code>$ ${cur.cmd}</code></div>
          <div class="tw-log-terminal"><pre class="tw-log-pre">${cur.out}</pre></div>
        </div>
      `;
    }

    renderCutSedAwk() {
      const map = {
        cut: { cmd: `cut -d: -f1,7 /etc/passwd`, out: "root:/bin/bash\nstudent:/bin/bash\nalice:/bin/bash" },
        sed: { cmd: `sed -i 's/error/WARN/g' server.log`, out: "Line 1: WARN disk slow (barcha 'error' lar o'zgardi!)" },
        awk_sum: { cmd: `awk '$3 > 50 {sum+=$3} END {print "Total:", sum}' scores.txt`, out: "Total: 245  (Faqat 50 dan katta qiymatlar yig'ildi!)" }
      };
      const cur = map[this.pipeTool];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 7.2 · CUT, SED, AWK</div><h4 class="tw-anim-title">Ustun Kesish va Oqim Transformatsiyasi</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.pipeTool === "cut" ? "active" : ""}" data-action="csa-pick" data-val="cut">cut -d: -f1,7</button>
            <button class="tw-pill-btn ${this.pipeTool === "sed" ? "active" : ""}" data-action="csa-pick" data-val="sed">sed -i 's/old/new/g'</button>
            <button class="tw-pill-btn ${this.pipeTool === "awk_sum" ? "active" : ""}" data-action="csa-pick" data-val="awk_sum">awk '$3 &gt; 50 {sum+=$3}'</button>
          </div>
          <div class="tw-boot-cmd"><code>$ ${cur.cmd}</code></div>
          <div class="tw-log-terminal"><pre class="tw-log-pre">${cur.out}</pre></div>
        </div>
      `;
    }

    renderTarDiskSim() {
      const ops = {
        create: { cmd: `tar -cvzf backup.tar.gz *.txt`, desc: "c=Create, v=Verbose, z=Gzip siqish, f=Fayl nomi (har doim oxirida!)." },
        extract: { cmd: `tar -xvzf backup.tar.gz -C /home/docs`, desc: "x=Extract (chiqarish), -C=ko'rsatilgan papka ichiga ochish." },
        disk: { cmd: `df -h && du -sh /var/* | sort -h`, desc: "df bo'limlarni ko'rsatadi; du -sh papkalar hajmini o'lchab sort -h bilan kichikdan kattaga saralaydi." }
      };
      const cur = ops[this.tarOp];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 8.1 · DISK &amp; TAR</div><h4 class="tw-anim-title"><code>df / du</code> &amp; <code>tar -cvzf / -xvzf</code></h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.tarOp === "create" ? "active" : ""}" data-action="tar-pick" data-val="create">📦 tar -cvzf (Yaratish)</button>
            <button class="tw-pill-btn ${this.tarOp === "extract" ? "active" : ""}" data-action="tar-pick" data-val="extract">📂 tar -xvzf -C (Ochish)</button>
            <button class="tw-pill-btn ${this.tarOp === "disk" ? "active" : ""}" data-action="tar-pick" data-val="disk">💾 df / du Emergency</button>
          </div>
          <div class="tw-boot-cmd"><code>$ ${cur.cmd}</code></div>
          <div class="tw-anim-caption">${cur.desc}</div>
        </div>
      `;
    }

    renderVimModalSim() {
      const { mode, text, note } = this.vimState;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 8.2 · VIM MODAL EDITOR</div><h4 class="tw-anim-title">Vim: Normal Mode vs Insert Mode (Qamalib Qolmaslik!)</h4></div><div class="tw-cwd-badge">Mode: <strong>-- ${mode} --</strong></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${mode === "INSERT" ? "active" : ""}" data-action="vim-op" data-op="i">i (Insert Mode)</button>
            <button class="tw-pill-btn" data-action="vim-op" data-op="esc">ESC (Normal Mode)</button>
            <button class="tw-pill-btn" data-action="vim-op" data-op="yy">yy + p (Nusxa)</button>
            <button class="tw-pill-btn play" data-action="vim-op" data-op="wq">:wq (Saqlab chiqish)</button>
            <button class="tw-pill-btn danger" data-action="vim-op" data-op="q">:q! (Saqlamay chiqish)</button>
          </div>
          <div class="tw-log-terminal"><pre class="tw-log-pre">${text}</pre></div>
          <div class="tw-anim-caption">${note}</div>
        </div>
      `;
    }

    renderQuickQuiz() {
      const quiz = this.data.quickQuiz || [];
      return `
        <div class="tw-quiz-card">
          <div class="tw-anim-kicker">L02 + S02 YAKUNIY BILIM TEKSHIRUVI</div>
          <h3 class="tw-quiz-title">🐧 Professor Turing Week 2 Imtihon Viktorinasi (${quiz.length} ta Savol)</h3>
          ${quiz.map((item, qIdx) => {
            const picked = this.quizAnswers[qIdx];
            const answered = picked !== undefined;
            return `
              <div class="tw-quiz-q">
                <div class="tw-quiz-prompt">${qIdx + 1}. ${item.q}</div>
                <div class="tw-quiz-opts">${item.options.map((opt, oIdx) => {
                  let cls = "tw-quiz-opt";
                  if (answered) { if (oIdx === item.correct) cls += " correct"; else if (oIdx === picked) cls += " wrong"; }
                  return `<button class="${cls}" data-action="quiz-pick" data-q="${qIdx}" data-o="${oIdx}">${opt}</button>`;
                }).join("")}</div>
                ${answered ? `<div class="tw-quiz-explain">${picked === item.correct ? "✅ To'g'ri!" : "❌ Noto'g'ri."} ${item.explain}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    bindWorkspaceEvents() {
      this.theoryEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-action]");
        if (!btn) return;
        const action = btn.dataset.action;

        if (action === "select-module") { this.activeModuleIdx = parseInt(btn.dataset.idx, 10) || 0; this.renderTheoryWorkspace(); this.theoryEl.scrollIntoView({ behavior: "smooth", block: "start" }); }
        else if (action === "prev-module") { if (this.activeModuleIdx > 0) this.activeModuleIdx--; this.renderTheoryWorkspace(); this.theoryEl.scrollIntoView({ behavior: "smooth", block: "start" }); }
        else if (action === "next-module") { if (this.activeModuleIdx < this.data.modules.length - 1) this.activeModuleIdx++; this.renderTheoryWorkspace(); this.theoryEl.scrollIntoView({ behavior: "smooth", block: "start" }); }
        else if (action === "go-practice") { this.applyMode("amaliy", true); }
        else if (action === "svc-pick") { this.svcPick = btn.dataset.val; this.refreshWidget("os_services_map"); }
        else if (action === "sh-pick") { this.shellMode = btn.dataset.val; this.refreshWidget("shell_vs_kernel"); }
        else if (action === "sc-mode") { this.syscallState.mode = btn.dataset.val; this.syscallState.step = 0; this.refreshWidget("syscall_table"); }
        else if (action === "sc-step") { this.syscallState.step = (this.syscallState.step + 1) % 3; this.refreshWidget("syscall_table"); }
        else if (action === "pm-pick") { this.paramMethod = btn.dataset.val; this.refreshWidget("param_passing"); }
        else if (action === "lnk-step") { this.linkerStep = (this.linkerStep + 1) % 4; this.refreshWidget("linker_loader"); }
        else if (action === "lnk-set") { this.linkerStep = parseInt(btn.dataset.idx, 10) || 0; this.refreshWidget("linker_loader"); }
        else if (action === "abi-pick") { this.abiTarget = btn.dataset.val; this.refreshWidget("api_vs_abi"); }
        else if (action === "pol-pick") { this.policyPick = btn.dataset.val; this.refreshWidget("policy_mech"); }
        else if (action === "arch-pick") { this.archPick = btn.dataset.val; this.refreshWidget("os_structures"); }
        else if (action === "b2-step") { this.bootStep = (this.bootStep + 1) % 4; this.refreshWidget("kernel_build_boot"); }
        else if (action === "b2-set") { this.bootStep = parseInt(btn.dataset.idx, 10) || 0; this.refreshWidget("kernel_build_boot"); }
        else if (action === "dmp-pick") { this.dumpKind = btn.dataset.val; this.refreshWidget("debug_dumps"); }
        else if (action === "tr-pick") { this.traceTool = btn.dataset.val; this.refreshWidget("tracing_ebpf"); }
        else if (action === "usr-pick") { this.userInspect = btn.dataset.val; this.refreshWidget("user_lifecycle"); }
        else if (action === "sk-step") { this.skelStep = (this.skelStep + 1) % 4; this.refreshWidget("skel_repair"); }
        else if (action === "stk-toggle") {
          this.stickyOn = btn.dataset.val === "on";
          this.stickyResult = this.stickyOn ? "🛡 Sticky Bit YOQILGAN (`1775`). Faqat fayl egasi o'z faylini o'chira oladi!" : "⚠ Sticky Bit O'CHIRILGAN (`0775`). Papkada `w` bo'lgan hamma istalgan faylni o'chira oladi!";
          this.refreshWidget("sticky_bit_lab");
        }
        else if (action === "stk-test") {
          this.stickyResult = btn.dataset.op === "alice_own"
            ? "✅ `rm alice_file.txt` RUXSAT ETILDI (Alice faylning o'z egasi!)."
            : (this.stickyOn ? "❌ `rm bob_file.txt` BLOKLANDI! (Sticky Bit tufayli Alice Bob ning faylini o'chira olmaydi!)" : "⚠ `rm bob_file.txt` O'CHIRILDI! (Sticky Bit bo'lmagani uchun Alice birovning faylini o'chirib yubordi!).");
          this.refreshWidget("sticky_bit_lab");
        }
        else if (action === "umk-pick") { this.umaskVal = btn.dataset.val; this.refreshWidget("umask_calc"); }
        else if (action === "io2-pick") { this.ioRoute = btn.dataset.val; this.refreshWidget("io_streams"); }
        else if (action === "bsh-arg") { this.bashArg = btn.dataset.val; this.refreshWidget("bash_script_trace"); }
        else if (action === "grp-pick") { this.grepPreset = btn.dataset.val; this.refreshWidget("grep_regex_lab"); }
        else if (action === "csa-pick") { this.pipeTool = btn.dataset.val; this.refreshWidget("cut_sed_awk"); }
        else if (action === "tar-pick") { this.tarOp = btn.dataset.val; this.refreshWidget("tar_disk_sim"); }
        else if (action === "vim-op") {
          const op = btn.dataset.op;
          if (op === "i") this.vimState = { mode: "INSERT", text: "GRUB_GFXMODE=1024x768\nGRUB_GFXPAYLOAD_LINUX=keep", note: "INSERT rejimi: Endi matn yoza olasiz! Chiqish uchun ESC bosing." };
          else if (op === "esc") this.vimState.mode = "NORMAL", this.vimState.note = "NORMAL rejimi: Endi `:wq` yoki `:q!` buyruqlarini berishingiz mumkin.";
          else if (op === "yy") this.vimState = { mode: "NORMAL", text: "GRUB_GFXMODE=1024x768\nGRUB_GFXMODE=1024x768", note: "`yy` + `p`: Qator nusxalandi va pastga qo'yildi!" };
          else if (op === "wq") this.vimState.mode = "NORMAL", this.vimState.note = "✅ `:wq` -> O'zgarishlar saqlandi va Vim dan chiqildi!";
          else if (op === "q") this.vimState = { mode: "NORMAL", text: "GRUB_GFXMODE=1024x768", note: "🚫 `:q!` -> Hech narsa saqlanmasdan majburan chiqildi!" };
          this.refreshWidget("vim_modal_sim");
        }
        else if (action === "quiz-pick") {
          this.quizAnswers[parseInt(btn.dataset.q, 10)] = parseInt(btn.dataset.o, 10);
          this.renderTheoryWorkspace();
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.w2TheoryController = new W2TheoryController();
  });
})();
