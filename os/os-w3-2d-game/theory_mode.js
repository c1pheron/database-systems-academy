// ============================================================================
// WIUT OPERATING SYSTEMS (5COSC041C) — WEEK 3 NAZARIY MODE & 16 ANIMATED LABS
// 2-Mode Controller (Nazariy Mode <-> Amaliy Mode) + Visual W3 Simulators
// ============================================================================

(function () {
  const MODE_STORAGE_KEY = "WIUT_OS_W3_ACTIVE_MODE";
  const READ_STORAGE_KEY = "WIUT_OS_W3_THEORY_READ";

  class W3TheoryController {
    constructor() {
      this.data = window.W3_THEORY_DATA || { modules: [], quickQuiz: [] };
      this.activeMode = this.resolveInitialMode();
      this.activeModuleIdx = 0;
      this.readModules = this.loadReadSet();

      // Interactive States (16 widgets)
      this.memSeg = "stack";
      this.pcbField = "pc";
      this.qStep = 0;
      this.ctxMode = "ios";
      this.forkStep = 0;
      this.termState = "normal";
      this.ipcMode = "shm";
      this.ipcBuffer = 2;
      this.mbMode = "direct";
      this.sendBlock = true;
      this.recvBlock = true;
      this.pipeType = "ordinary";
      this.shmSyncTab = "pipe";
      this.psCol = "STAT";
      this.jobState = { active: false, status: "NONE", pid: 2458, fg: false, msg: "Boshlash uchun `sleep 300 &` tugmasini bosing." };
      this.strictModeOn = true;
      this.strictCase = "unbound";
      this.mathOp = "div";
      this.testFile = "data";
      this.caseCmd = "start";
      this.arrTab = "indexed";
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
        return raw ? new Set(JSON.parse(raw)) : new Set(["m1_process_pcb"]);
      } catch (e) {
        return new Set(["m1_process_pcb"]);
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
              <h2 class="tw-sidebar-title">Week 3 Chuqur Nazariya</h2>
              <div class="tw-progress-row"><span>O'zlashtirish: <strong>${this.readModules.size} / ${modules.length}</strong> (${progressPct}%)</span></div>
              <div class="tw-progress-bar"><div class="tw-progress-fill" style="width:${progressPct}%"></div></div>
            </div>
            <div class="tw-nav-list">${sidebarHtml}</div>
            <div class="tw-sidebar-cta">
              <div class="tw-cta-hint">16 ta jonli animatsiya + Process/fork/IPC/Bash!</div>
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
            <div class="tw-exam-tip"><span class="tw-exam-badge">🎯 L03 &amp; W12 KALITI</span><span>${mod.examTip}</span></div>
            ${this.activeModuleIdx === modules.length - 1 ? this.renderQuickQuiz() : ""}
            <div class="tw-footer-nav">${prevBtn}<button class="btn tw-btn-try-terminal" data-action="go-practice">💻 Amaliy Terminalga O'tish</button>${nextBtn}</div>
          </div>
        </div>
      `;
    }

    renderWidget(wk) {
      const map = {
        proc_memory_layout: () => this.renderProcMem(),
        pcb_inspector: () => this.renderPcbInspector(),
        state_queues_sim: () => this.renderStateQueues(),
        ctx_switch_overhead: () => this.renderCtxOverhead(),
        fork_exec_animator: () => this.renderForkExec(),
        zombie_orphan_chrome: () => this.renderZombieOrphan(),
        ipc_models_sim: () => this.renderIpcModels(),
        mailbox_rendezvous: () => this.renderMailboxRendezvous(),
        pipes_vs_fifo: () => this.renderPipesVsFifo(),
        shm_vs_pipe: () => this.renderShmVsPipe(),
        ps_aux_inspector: () => this.renderPsAux(),
        job_signals_lab: () => this.renderJobSignals(),
        bash_strict_lab: () => this.renderBashStrict(),
        bash_math_regex: () => this.renderBashMath(),
        bash_tests_case: () => this.renderBashTestsCase(),
        bash_arrays_loops: () => this.renderBashArrays()
      };
      return map[wk] ? map[wk]() : "";
    }

    refreshWidget(wk) {
      const mount = document.getElementById(`twWidget_${wk}`);
      if (mount) mount.innerHTML = this.renderWidget(wk);
    }

    renderProcMem() {
      const segs = {
        stack: { title: "Stack (Tepadan pastga ↓)", c: "void foo(int a) { int local = 5; }", desc: "Funksiya parametrlari, qaytish manzillari (return address) va mahalliy (local) o'zgaruvchilar turadi. Har threadning o'z Stack i bor!" },
        heap: { title: "Heap (Pastdan tepaga ↑)", c: "int *p = malloc(1024);", desc: "Dastur ishlayotganda (runtime) dinamik ajratiladigan xotira." },
        data: { title: "Data Section", c: "int global_count = 100;", desc: "Global va statik o'zgaruvchilar saqlanadi." },
        text: { title: "Text Section (Code) + PC", c: "Bajariluvchi mashina kodi", desc: "Kompilyatsiya qilingan ko'rsatmalar (read-only) va Program Counter ko'rsatkichlari." }
      };
      const cur = segs[this.memSeg];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 1.1 · PROCESS XOTIRASI</div><h4 class="tw-anim-title">Jarayonning 4 Asosiy Xotira Qatlami (Stack ↓ vs Heap ↑)</h4></div></div>
          <div class="tw-stack-box">
            <button class="tw-stack-tier ${this.memSeg === "stack" ? "active" : ""}" data-action="mem-pick" data-val="stack"><strong>Stack (Yuqori manzil ↓ Pastga o'sadi)</strong><span class="tw-stack-ex">local vars, params, return addr</span></button>
            <button class="tw-stack-tier ${this.memSeg === "heap" ? "active" : ""}" data-action="mem-pick" data-val="heap"><strong>Heap (Pastdan ↑ Tepaga o'sadi)</strong><span class="tw-stack-ex">malloc() / new runtime xotira</span></button>
            <button class="tw-stack-tier ${this.memSeg === "data" ? "active" : ""}" data-action="mem-pick" data-val="data"><strong>Data</strong><span class="tw-stack-ex">global o'zgaruvchilar</span></button>
            <button class="tw-stack-tier ${this.memSeg === "text" ? "active" : ""}" data-action="mem-pick" data-val="text"><strong>Text (Code, 0x0000)</strong><span class="tw-stack-ex">instruktsiyalar &amp; PC</span></button>
          </div>
          <div class="tw-anim-caption"><strong>${cur.title}:</strong> <code>${cur.c}</code> — ${cur.desc}</div>
        </div>
      `;
    }

    renderPcbInspector() {
      const fields = {
        pc: "Program Counter (`pc`): Keyingi bajariladigan ko'rsatma manzilini saqlaydi (W12 Q1c: shuning uchun interrupt dan keyin davom etadi!).",
        pid: "Linux `pid_t pid` & `*parent / children`: Jarayon ID raqami, ota va bolalar daraxti ro'yxati.",
        regs: "CPU Registers & `time_slice`: Registrlar qiymati hamda CPU scheduling prioriteti.",
        mm: "`struct mm_struct *mm` & `struct files_struct *files`: Jarayonning RAM xaritasi (page tables) va ochiq fayllar jadvali."
      };
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 1.2 · LINUX task_struct (PCB)</div><h4 class="tw-anim-title">PCB Maydonlari Inspektori</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.pcbField === "pc" ? "active" : ""}" data-action="pcb-pick" data-val="pc">Program Counter (PC)</button>
            <button class="tw-pill-btn ${this.pcbField === "pid" ? "active" : ""}" data-action="pcb-pick" data-val="pid">pid / parent / children</button>
            <button class="tw-pill-btn ${this.pcbField === "regs" ? "active" : ""}" data-action="pcb-pick" data-val="regs">Registers &amp; Scheduling</button>
            <button class="tw-pill-btn ${this.pcbField === "mm" ? "active" : ""}" data-action="pcb-pick" data-val="mm">*mm &amp; *files</button>
          </div>
          <div class="tw-anim-caption">${fields[this.pcbField]}</div>
        </div>
      `;
    }

    renderStateQueues() {
      const steps = [
        { a: "RUNNING", b: "READY", c: "WAITING (Network)", log: "Boshlang'ich holat (W12 Q1): A CPU da ishlayapti, B Ready navbatda, C tarmoq operatsiyasini kutmoqda." },
        { a: "READY (PC saqlandi ✓)", b: "RUNNING", c: "WAITING (Network)", log: "1) A ning vaqt kvanti tugadi (Running → Ready, PC saqlandi!); CPU Scheduler B ni yubordi (Ready → Running)." },
        { a: "READY", b: "RUNNING", c: "READY (Navbatda ✓)", log: "2) B ishlayotganda C ning tarmoq ishi tugadi -> C WAITING → READY ga o'tdi (darhol Running ga EMAS — Scheduler tanlashini kutadi!)." }
      ];
      const s = steps[this.qStep];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 2.1 · W12 Q1 (6 BALL!)</div><h4 class="tw-anim-title">Ready Queue vs Wait Queue: A, B, C Jarayonlari Simulyatori</h4></div><button class="tw-pill-btn play" data-action="q-step">Qadam (${this.qStep + 1}/3) ⏭</button></div>
          <div class="tw-cluster-grid">
            <div class="tw-io-panel"><strong>Jarayon A</strong><br><code>${s.a}</code></div>
            <div class="tw-io-panel glow-cyan"><strong>Jarayon B</strong><br><code>${s.b}</code></div>
            <div class="tw-io-panel glow-emerald"><strong>Jarayon C</strong><br><code>${s.c}</code></div>
          </div>
          <div class="tw-anim-caption">${s.log}</div>
        </div>
      `;
    }

    renderCtxOverhead() {
      const m = this.ctxMode;
      const map = {
        ios: "<strong>Eski iOS (Apple):</strong> Bitta Foreground ilova + qat'iy cheklangan Background (qisqa bildirishnoma, audio ijro).",
        android: "<strong>Android (Google):</strong> Ham Foreground, ham Background ishlaydi; ilova muzlatilsa ham UI siz kichik <strong>Service</strong> fonda ishlayveradi.",
        hw: "<strong>Hardware Multi-Register Sets:</strong> Oddiy CPU da Context Switch sof overhead (foydali ish yo'q!); ba'zi CPU larda bir nechta registr to'plamlari bo'lgani uchun kontekst darhol almashadi."
      };
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 2.2 · L03 SLIDES 17–18</div><h4 class="tw-anim-title">Context Switch Overhead &amp; Mobile (iOS vs Android)</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "ios" ? "active" : ""}" data-action="ctx-pick" data-val="ios">📱 iOS Multitasking</button>
            <button class="tw-pill-btn ${m === "android" ? "active" : ""}" data-action="ctx-pick" data-val="android">🤖 Android Services</button>
            <button class="tw-pill-btn ${m === "hw" ? "active" : ""}" data-action="ctx-pick" data-val="hw">⚡ Context Switch Overhead</button>
          </div>
          <div class="tw-anim-caption">${map[m]}</div>
        </div>
      `;
    }

    renderForkExec() {
      const steps = [
        { p: "pid = fork() chaqirmoqda...", c: "(Hali yaratilmadi)", log: "1. Ota jarayon (PID 100) `fork()` tizim chaqiruvini boshladi." },
        { p: "pid = 101 (Bola PID i!) → wait(NULL)", c: "pid == 0 (Child!) → execlp('/bin/ls')", log: "2. `fork()` muvaffaqiyatli qaytdi: Otada `pid=101`, Bolada `pid=0`! Ota `wait()` qiladi, Bola `/bin/ls` ga aylanadi." },
        { p: "wait() tugadi! -> Child 101 done.", c: "`/bin/ls` chiqishni chop etib exit(0) qildi.", log: "3. Bola `ls` ni bajarib tugatdi; Ota `wait()` dan chiqib 'Parent: child pid=101' ni chop etdi." }
      ];
      const cur = steps[this.forkStep];
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 3.1 · L03 SLIDE 23 (fork.c)</div><h4 class="tw-anim-title"><code>fork()</code> + <code>execlp()</code> + <code>wait()</code> Jonli Kuzatuvi</h4></div><button class="tw-pill-btn play" data-action="fk-step">Qadam (${this.forkStep + 1}/3) ⏭</button></div>
          <div class="tw-io-grid">
            <div class="tw-io-panel glow-cyan"><strong>👨 Parent (PID 100)</strong><br><code>${cur.p}</code></div>
            <div class="tw-io-panel glow-emerald"><strong>👶 Child (PID 101)</strong><br><code>${cur.c}</code></div>
          </div>
          <div class="tw-anim-caption">${cur.log}</div>
        </div>
      `;
    }

    renderZombieOrphan() {
      const m = this.termState;
      const map = {
        normal: "<strong>Normal Tugatish:</strong> Bola `exit(0)` qiladi, Ota `wait(&status)` bilan qabul qiladi -> barcha yozuv va resurslar toza o'chiriladi.",
        zombie: "<strong>🧟 Zombie Process:</strong> Bola `exit()` qildi, lekin tirik Ota hali `wait()` chaqirmadi! Bolaning xotirasi bo'shatilgan, ammo PID jadvalda `Z` bo'lib qoldi.",
        orphan: "<strong>👶 Orphan Process:</strong> Ota jarayon `wait()` qilmasdan o'lib qoldi, Bola esa tirik! Linux da Uni darhol PID 1 (`systemd/init`) asrab oladi.",
        chrome: "<strong>🌐 Google Chrome Sandbox:</strong> Browser, har bir tab uchun izolyatsiyalangan Renderer va Plug-in alohida jarayon — 1 tab qulasa butun brauzer o'lmaydi!"
      };
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 3.2 · L03 SLIDES 25–27</div><h4 class="tw-anim-title">Zombie vs Orphan Jarayonlar &amp; Chrome Sandbox</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "normal" ? "active" : ""}" data-action="trm-pick" data-val="normal">✅ Normal wait()</button>
            <button class="tw-pill-btn ${m === "zombie" ? "active" : ""}" data-action="trm-pick" data-val="zombie">🧟 Zombie</button>
            <button class="tw-pill-btn ${m === "orphan" ? "active" : ""}" data-action="trm-pick" data-val="orphan">👶 Orphan</button>
            <button class="tw-pill-btn ${m === "chrome" ? "active" : ""}" data-action="trm-pick" data-val="chrome">🌐 Chrome Sandbox</button>
          </div>
          <div class="tw-anim-caption">${map[m]}</div>
        </div>
      `;
    }

    renderIpcModels() {
      const m = this.ipcMode;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 4.1 · L03 SLIDES 28–32</div><h4 class="tw-anim-title">Shared Memory vs Message Passing &amp; Bounded Buffer (Max 4)</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "shm" ? "active" : ""}" data-action="ipc-pick" data-val="shm">⚡ Shared Memory</button>
            <button class="tw-pill-btn ${m === "msg" ? "active" : ""}" data-action="ipc-pick" data-val="msg">✉ Message Passing</button>
            <button class="tw-pill-btn play" data-action="ipc-prod">+ Produce (${this.ipcBuffer}/4)</button>
            <button class="tw-pill-btn" data-action="ipc-cons">- Consume</button>
          </div>
          <div class="tw-anim-caption">
            ${m === "shm" ? "<strong>Shared Memory:</strong> Hudud ochilgach OS aralashmaydi — jarayonlar o'zi sinxronizatsiya qilishi shart!" : "<strong>Message Passing:</strong> <code>send()/receive()</code> OS Kernel orqali o'tadi — konflikt yo'q!"}<br>
            Bounded Buffer holati: <strong>${this.ipcBuffer} / 4</strong> ${this.ipcBuffer === 4 ? "(TO'LDI! Producer kutishi shart!)" : (this.ipcBuffer === 0 ? "(BO'SH! Consumer kutishi shart!)" : "(Joy bor)")}
          </div>
        </div>
      `;
    }

    renderMailboxRendezvous() {
      const isRendezvous = this.sendBlock && this.recvBlock;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 4.2 · L03 SLIDES 35–38</div><h4 class="tw-anim-title">Direct vs Mailbox &amp; Blocking (Rendezvous) Sinovchisi</h4></div><div class="tw-cwd-badge">${isRendezvous ? "🤝 RENDEZVOUS FAOL!" : "Asinxron Muloqot"}</div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.mbMode === "direct" ? "active" : ""}" data-action="mb-pick" data-val="direct">Direct: send(P, msg)</button>
            <button class="tw-pill-btn ${this.mbMode === "indirect" ? "active" : ""}" data-action="mb-pick" data-val="indirect">Indirect: Mailbox A</button>
            <button class="tw-pill-btn ${this.sendBlock ? "active" : ""}" data-action="mb-tgl" data-which="send">Blocking Send: ${this.sendBlock ? "ON" : "OFF"}</button>
            <button class="tw-pill-btn ${this.recvBlock ? "active" : ""}" data-action="mb-tgl" data-which="recv">Blocking Receive: ${this.recvBlock ? "ON" : "OFF"}</button>
          </div>
          <div class="tw-anim-caption">${isRendezvous ? "<strong>RENDEZVOUS!</strong> Ikkala `send` ham, `receive` ham blocking — yuboruvchi va qabul qiluvchi uchrashguncha kutadi." : "Kamida bitta tomon non-blocking (asinxron) — kutmasdan davom etadi (masalan receive `null` olishi mumkin)."}</div>
        </div>
      `;
    }

    renderPipesVsFifo() {
      const isOrd = this.pipeType === "ordinary";
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 5.1 · L03 SLIDES 39–43</div><h4 class="tw-anim-title">Ordinary Pipe (<code>|</code>) vs Named Pipe (<code>mkfifo</code>)</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${isOrd ? "active" : ""}" data-action="pip-pick" data-val="ordinary">Ordinary: ls | grep txt | wc -l</button>
            <button class="tw-pill-btn ${!isOrd ? "active" : ""}" data-action="pip-pick" data-val="named">Named: mkfifo mypipe</button>
          </div>
          <div class="tw-anim-caption">${isOrd ? "<strong>Ordinary Pipe:</strong> Bir tomonlama (Unidirectional), ota-bola munosabati SHART, faqat RAM da va avtomatik tozalanadi." : "<strong>Named Pipe (<code>mkfifo mypipe</code>):</strong> Ikki tomonlama bo'la oladi, begona jarayonlar ham (`cat mypipe` va `echo hello > mypipe`) ishlatadi, `rm` qilmaguncha saqlanadi!"}</div>
        </div>
      `;
    }

    renderShmVsPipe() {
      const isPipe = this.shmSyncTab === "pipe";
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 5.2 · L03 SLIDES 44–45</div><h4 class="tw-anim-title">Pipes vs <code>/dev/shm</code> (Built-in Sync vs Manual Sync)</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${isPipe ? "active" : ""}" data-action="smp-pick" data-val="pipe">Pipes (A → Kernel → B)</button>
            <button class="tw-pill-btn ${!isPipe ? "active" : ""}" data-action="smp-pick" data-val="shm">Shared Memory (A ↔ /dev/shm ↔ B)</button>
          </div>
          <div class="tw-anim-caption">${isPipe ? "<strong>Pipes:</strong> Ichki sinxronizatsiyaga EGA (built-in sync) va bir tomonlama." : "<strong>Shared Memory (<code>/dev/shm</code>):</strong> Ichki sinxronizatsiya YO'Q (race bo'lishi mumkin) va qo'lda <code>rm msg1</code> bilan tozalash shart!"}</div>
        </div>
      `;
    }

    renderPsAux() {
      const cols = {
        USER: "Jarayon egasi (root, student, www-data).",
        PID: "Process ID — `kill PID` da ishlatiladigan yagona raqam.",
        STAT: "Holat: `R` (Running), `S` (Sleeping/Waiting), `T` (Stopped Ctrl+Z), `Z` (Zombie!).",
        CMD: "Ishga tushirilgan buyruq va argumentlari."
      };
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 6.1 · MANUAL PART A</div><h4 class="tw-anim-title"><code>ps aux</code> Ustunlari &amp; <code>STAT</code> Kodlari</h4></div></div>
          <div class="tw-ls-line">
            ${Object.keys(cols).map(c => `<button class="tw-ls-tok ${this.psCol === c ? "active" : ""}" data-action="ps-col" data-val="${c}">${c}</button>`).join("")}
          </div>
          <div class="tw-anim-caption"><strong>${this.psCol}:</strong> ${cols[this.psCol]}</div>
        </div>
      `;
    }

    renderJobSignals() {
      const j = this.jobState;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 6.2 · JOB CONTROL &amp; SIGNALS</div><h4 class="tw-anim-title"><code>sleep 300 &amp;</code>, <code>Ctrl+Z</code>, <code>bg %1</code>, <code>kill %1</code> vs <code>kill -9</code></h4></div><div class="tw-cwd-badge">[1] ${j.status} (PID ${j.pid})</div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn play" data-action="jb-op" data-op="start">1. sleep 300 &amp;</button>
            <button class="tw-pill-btn" data-action="jb-op" data-op="fg">2. fg %1</button>
            <button class="tw-pill-btn" data-action="jb-op" data-op="ctrlz">3. Ctrl+Z (Pause)</button>
            <button class="tw-pill-btn" data-action="jb-op" data-op="bg">4. bg %1</button>
            <button class="tw-pill-btn danger" data-action="jb-op" data-op="kill">5. kill %1 (SIGTERM)</button>
          </div>
          <div class="tw-anim-caption">${j.msg}</div>
        </div>
      `;
    }

    renderBashStrict() {
      const s = this.strictModeOn;
      const c = this.strictCase;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 7.1 · STRICT MODE (set -euo pipefail)</div><h4 class="tw-anim-title">Xatolarni Darhol Ushlash &amp; <code>${"${1:-}"}</code> Himoyasi</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${s ? "active" : ""}" data-action="st-tgl" data-val="on">🛡 set -euo pipefail ON</button>
            <button class="tw-pill-btn ${!s ? "active" : ""}" data-action="st-tgl" data-val="off">⚠ Strict Mode OFF</button>
            <button class="tw-pill-btn ${c === "unbound" ? "active" : ""}" data-action="st-case" data-val="unbound">Bo'sh o'zgaruvchi ($UNSET)</button>
            <button class="tw-pill-btn ${c === "pipe" ? "active" : ""}" data-action="st-case" data-val="pipe">Pipe xatosi (false | echo OK)</button>
          </div>
          <div class="tw-anim-caption">${c === "unbound" ? (s ? "❌ `-u` xatoni darhol ushladi: `unbound variable`! Yechim: `${1:-}` ishlating." : "⚠ Xato sezilmadi — bo'sh qiymat bilan xavfli buyruq yurib ketdi!") : (s ? "❌ `-o pipefail` chapdagi `false` yiqilganini ushlab skriptni to'xtatdi!" : "⚠ Pipe oxirgi `echo OK` ga qarab xatoni yashirdi (`$?=0`)!")}</div>
        </div>
      `;
    }

    renderBashMath() {
      const m = this.mathOp;
      const map = {
        div: "$((10 / 3))  ->  3   (Kasr tashlanadi! Kasr uchun `bc` yoki `awk` kerak)",
        exp: "$((2 ** 3))  ->  8   (Darajaga ko'tarish) | $((10 % 3)) -> 1 (Qoldiq)",
        regex: '[[ ! "2004" =~ ^[0-9]{4}$ ]] -> 4 xonali yil tekshiruvi muvaffaqiyatli ✓'
      };
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 7.2 · ARIFMETIKA &amp; REGEX</div><h4 class="tw-anim-title">Bash <code>$((...))</code> Butun Sonlar Matematikasi</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${m === "div" ? "active" : ""}" data-action="mt-pick" data-val="div">$((10 / 3))</button>
            <button class="tw-pill-btn ${m === "exp" ? "active" : ""}" data-action="mt-pick" data-val="exp">$((2 ** 3)) &amp; %</button>
            <button class="tw-pill-btn ${m === "regex" ? "active" : ""}" data-action="mt-pick" data-val="regex">4-digit Year Regex</button>
          </div>
          <div class="tw-boot-cmd"><code>${map[m]}</code></div>
        </div>
      `;
    }

    renderBashTestsCase() {
      const files = {
        empty: "empty.txt (0 bayt): `-e` ROST ✓ | `-f` ROST ✓ | `-s` YOLG'ON ❌ (bo'sh!)",
        data: "data.txt (7 bayt): `-e` ROST ✓ | `-f` ROST ✓ | `-s` ROST ✓ (bo'sh emas!)",
        dir: "/var/log (papka): `-e` ROST ✓ | `-f` YOLG'ON ❌ | `-d` ROST ✓"
      };
      const cases = {
        start: "`./service_menu.sh start` -> start) tarmog'i -> 'Starting service...' ;;",
        pause: "`./service_menu.sh pause` -> *) default tarmog'i -> 'Usage: ...' & exit 1 ;;"
      };
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 8.1 · FILE TESTS &amp; CASE</div><h4 class="tw-anim-title"><code>-e / -f / -d / -s</code> &amp; <code>case ... esac</code></h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${this.testFile === "empty" ? "active" : ""}" data-action="tf-pick" data-val="empty">empty.txt</button>
            <button class="tw-pill-btn ${this.testFile === "data" ? "active" : ""}" data-action="tf-pick" data-val="data">data.txt</button>
            <button class="tw-pill-btn ${this.testFile === "dir" ? "active" : ""}" data-action="tf-pick" data-val="dir">/var/log (dir)</button>
            <button class="tw-pill-btn ${this.caseCmd === "start" ? "active" : ""}" data-action="cs-pick" data-val="start">case: start</button>
            <button class="tw-pill-btn ${this.caseCmd === "pause" ? "active" : ""}" data-action="cs-pick" data-val="pause">case: pause (*)</button>
          </div>
          <div class="tw-anim-caption">${files[this.testFile]}<br>${cases[this.caseCmd]}</div>
        </div>
      `;
    }

    renderBashArrays() {
      const a = this.arrTab;
      const code = a === "indexed"
        ? `fruits=("apple" "banana" "cherry"); fruits+=("melon")\necho "Soni: \${#fruits[@]}"   -> 4\nfor idx in "\${!fruits[@]}"; do echo "$idx = \${fruits[$idx]}"; done`
        : a === "assoc"
        ? `declare -A colours=([red]="#FF0000" [green]="#00FF00")\nfor name in "\${!colours[@]}"; do echo "$name: \${colours[$name]}"; done`
        : `while IFS= read -r ip; do\n  [[ -z "\${ip}" ]] && continue\n  echo "IP: \${ip}"\ndone < ips.txt`;
      return `
        <div class="tw-anim-card">
          <div class="tw-anim-header"><div><div class="tw-anim-kicker">ANIMATSIYA 8.2 · ARRAYS &amp; IFS READ</div><h4 class="tw-anim-title">Indexed/Associative Arrays &amp; Qatorma-Qator O'qish</h4></div></div>
          <div class="tw-anim-controls">
            <button class="tw-pill-btn ${a === "indexed" ? "active" : ""}" data-action="ar-pick" data-val="indexed">Indexed Array</button>
            <button class="tw-pill-btn ${a === "assoc" ? "active" : ""}" data-action="ar-pick" data-val="assoc">declare -A (Associative)</button>
            <button class="tw-pill-btn ${a === "readfile" ? "active" : ""}" data-action="ar-pick" data-val="readfile">while IFS= read -r</button>
          </div>
          <div class="tw-log-terminal"><pre class="tw-log-pre">${code}</pre></div>
        </div>
      `;
    }

    renderQuickQuiz() {
      const quiz = this.data.quickQuiz || [];
      return `
        <div class="tw-quiz-card">
          <div class="tw-anim-kicker">L03 + W3 MANUAL + W12 MOCK KALIBRATSIYASI</div>
          <h3 class="tw-quiz-title">🐧 Professor Turing Week 3 Yakuniy Tekshiruvi (${quiz.length} ta Savol)</h3>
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
        else if (action === "mem-pick") { this.memSeg = btn.dataset.val; this.refreshWidget("proc_memory_layout"); }
        else if (action === "pcb-pick") { this.pcbField = btn.dataset.val; this.refreshWidget("pcb_inspector"); }
        else if (action === "q-step") { this.qStep = (this.qStep + 1) % 3; this.refreshWidget("state_queues_sim"); }
        else if (action === "ctx-pick") { this.ctxMode = btn.dataset.val; this.refreshWidget("ctx_switch_overhead"); }
        else if (action === "fk-step") { this.forkStep = (this.forkStep + 1) % 3; this.refreshWidget("fork_exec_animator"); }
        else if (action === "trm-pick") { this.termState = btn.dataset.val; this.refreshWidget("zombie_orphan_chrome"); }
        else if (action === "ipc-pick") { this.ipcMode = btn.dataset.val; this.refreshWidget("ipc_models_sim"); }
        else if (action === "ipc-prod") { this.ipcBuffer = Math.min(4, this.ipcBuffer + 1); this.refreshWidget("ipc_models_sim"); }
        else if (action === "ipc-cons") { this.ipcBuffer = Math.max(0, this.ipcBuffer - 1); this.refreshWidget("ipc_models_sim"); }
        else if (action === "mb-pick") { this.mbMode = btn.dataset.val; this.refreshWidget("mailbox_rendezvous"); }
        else if (action === "mb-tgl") { if (btn.dataset.which === "send") this.sendBlock = !this.sendBlock; else this.recvBlock = !this.recvBlock; this.refreshWidget("mailbox_rendezvous"); }
        else if (action === "pip-pick") { this.pipeType = btn.dataset.val; this.refreshWidget("pipes_vs_fifo"); }
        else if (action === "smp-pick") { this.shmSyncTab = btn.dataset.val; this.refreshWidget("shm_vs_pipe"); }
        else if (action === "ps-col") { this.psCol = btn.dataset.val; this.refreshWidget("ps_aux_inspector"); }
        else if (action === "jb-op") {
          const op = btn.dataset.op;
          if (op === "start") this.jobState = { active: true, status: "Running &", pid: 2458, fg: false, msg: "✅ `[1] 2458` — `sleep 300 &` fonda ishga tushdi! Terminal erkin." };
          else if (op === "fg") this.jobState = { active: true, status: "Foreground", pid: 2458, fg: true, msg: "🔼 `fg %1`: ish oldinga chiqdi (terminal band). Endi `Ctrl+Z` bosib ko'ring!" };
          else if (op === "ctrlz") this.jobState = { active: true, status: "Stopped (T)", pid: 2458, fg: false, msg: "⏸ `Ctrl+Z`: jarayon o'lmadi — shunchaki `Stopped` holatida to'xtatildi!" };
          else if (op === "bg") this.jobState = { active: true, status: "Running &", pid: 2458, fg: false, msg: "▶ `bg %1`: to'xtab qolgan ish fonda qayta yurgizildi!" };
          else if (op === "kill") this.jobState = { active: false, status: "Terminated", pid: 2458, fg: false, msg: "🛑 `kill %1` (SIGTERM): test jarayon muloyim va xavfsiz yakunlandi!" };
          this.refreshWidget("job_signals_lab");
        }
        else if (action === "st-tgl") { this.strictModeOn = btn.dataset.val === "on"; this.refreshWidget("bash_strict_lab"); }
        else if (action === "st-case") { this.strictCase = btn.dataset.val; this.refreshWidget("bash_strict_lab"); }
        else if (action === "mt-pick") { this.mathOp = btn.dataset.val; this.refreshWidget("bash_math_regex"); }
        else if (action === "tf-pick") { this.testFile = btn.dataset.val; this.refreshWidget("bash_tests_case"); }
        else if (action === "cs-pick") { this.caseCmd = btn.dataset.val; this.refreshWidget("bash_tests_case"); }
        else if (action === "ar-pick") { this.arrTab = btn.dataset.val; this.refreshWidget("bash_arrays_loops"); }
        else if (action === "quiz-pick") { this.quizAnswers[parseInt(btn.dataset.q, 10)] = parseInt(btn.dataset.o, 10); this.renderTheoryWorkspace(); }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.w3TheoryController = new W3TheoryController();
  });
})();
