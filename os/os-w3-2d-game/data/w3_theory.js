// ============================================================================
// WIUT OPERATING SYSTEMS (5COSC041C) — WEEK 3 MUKAMMAL NAZARIY DARSLIK
// Manbalar: L03 Processes (46 slayd), Student Manual Week 03 (21 bet),
// hamda W10 (#2, #13) va W12 (Sec A #1, #3, Q1, Q3c) Mock Exam asoslari
// ============================================================================

window.W3_THEORY_DATA = {
  weekTitle: "Week 3: Jarayonlar (Processes), PCB, fork()/exec(), IPC, Pipes & Bash Scripting",
  subtitle: "Lecture 03 (46 slayd) + W10/W12 Process Savollari + Week 03 Linux Lab (21 bet)",
  cwLink: "W12 Mock Exam da Sec A #1, #3 va Question 1 (6 ball) to'g'ridan-to'g'ri Week 3 Process States, Scheduler va Program Counter saqlashdan tushadi; W10 #2 va #13 ham aynan shu mavzu!",
  modules: [
    // ========================================================================
    // MODUL 01: PROCESS CONCEPT, MEMORY LAYOUT & PCB (task_struct)
    // ========================================================================
    {
      id: "m1_process_pcb",
      num: "01",
      tag: "L03 Slides 4–12 · Jarayon Anatomiyasi & Linux task_struct",
      title: "Jarayon (Process), Xotira Bo'limlari (Stack/Heap/Data/Text) va PCB",
      duration: "10 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Qog'ozdagi Retsept (Program) vs Faol Oshxona (Process) & Ish Jurnali (PCB)",
        text: "Diskdagi <code>chrome.exe</code> fayli — bu kitobdagi retsept (Program — passiv!). Siz ikki marta bosib uni RAM ga yuklaganingizda oshxona ishga tushadi — endi u <strong>Process</strong> (faol!). Agar bir retseptdan 2 ta oyna ochsangiz, 2 ta mustaqil oshxona (2 ta Process) paydo bo'ladi. Har birining o'z ish daftarida (<strong>PCB</strong>) 'hozir nechanchi qadamda turibman (PC), qo'limda nima bor (Registers)' yozib boriladi!"
      },
      sections: [
        {
          heading: "1.1 Program vs Process va Jarayonning 5 Ta Xotira Bo'limi",
          intro: "<strong>Process</strong> — bu bajarilish holatidagi dastur (<em>a program in execution</em>). Bitta jarayon ichida ko'rsatmalar ketma-ket (sequential) bajariladi. Diskdagi bajariluvchi fayl (passiv) GUI klik yoki terminal buyrug'i bilan RAM ga yuklanganda faol Process ga aylanadi. Bitta dasturdan bir nechta mustaqil jarayonlar (masalan, bir necha foydalanuvchi <code>bash</code> yoki brauzer ochishi) yaratilishi mumkin.",
          howItWorks: [
            "<strong>1) Text Section (Code):</strong> Kompilyatsiya qilingan bajariluvchi mashina ko'rsatmalari (o'zgarmas / read-only).",
            "<strong>2) Program Counter (PC) &amp; CPU Registers:</strong> Hozirgi faollik — navbatdagi bajariladigan buyruq manzili va protsessor registrlari qiymati.",
            "<strong>3) Stack (Tepadan pastga o'sadi ↓):</strong> Vaqtinchalik ma'lumotlar — funksiya parametrlari, qaytish manzillari (return addresses) va mahalliy o'zgaruvchilar (local variables).",
            "<strong>4) Data Section:</strong> Global va statik o'zgaruvchilar.",
            "<strong>5) Heap (Pastdan tepaga o'sadi ↑):</strong> Dastur ishlayotgan vaqtda dinamik ajratiladigan xotira (<code>malloc / new</code>)."
          ],
          realExample: "C dasturida <code>int g = 5;</code> (global) -> <strong>Data</strong>; <code>malloc(100)</code> -> <strong>Heap</strong>; funksiya ichidagi <code>int x = 1;</code> (local) -> <strong>Stack</strong> bo'limida saqlanadi!",
          clearDoubt: "<strong>Savol:</strong> <em>'Stack va Heap bir-biriga qarab o'ssa, to'qnashib ketmaydimi?'</em><br><strong>Javob:</strong> Ular orasida katta bo'sh virtual xotira maydoni turadi; agar cheksiz rekursiya Stack ni to'ldirib yuborsa <em>Stack Overflow</em> xatosi chiqadi.",
          widget: "proc_memory_layout"
        },
        {
          heading: "1.2 Process Control Block (PCB) & Linux C Strukturası (task_struct)",
          intro: "Operatsion tizim har bir jarayonni boshqarishi va keyin to'xtagan joyidan davom ettirishi uchun barcha ma'lumotlarni <strong>PCB (Process Control Block / Task Control Block)</strong> da saqlaydi. Linux yadrosida u C tilidagi mashhur <strong><code>struct task_struct</code></strong> (<code>&lt;linux/sched.h&gt;</code>) sifatida yozilgan.",
          howItWorks: [
            "<strong>PCB ning 7 Ta Majburiy Maydoni (L03 Slide 10):</strong> 1) <em>Process state</em> (Running, Waiting...); 2) <em>Program counter</em> (keyingi buyruq manzili — W12 Q1c!); 3) <em>CPU registers</em>; 4) <em>CPU scheduling info</em> (prioritet, navbat ko'rsatkichlari); 5) <em>Memory-management info</em> (page tables / manzil chegaralari); 6) <em>Accounting info</em> (sarflangan CPU vaqti, vaqt limitlari); 7) <em>I/O status info</em> (ochiq fayllar ro'yxati, biriktirilgan qurilmalar).",
            "<strong>Linux <code>task_struct</code> Maydonlari (Slide 12):</strong> <code>pid_t pid</code> (jarayon ID), <code>long state</code>, <code>unsigned int time_slice</code>, <code>struct task_struct *parent</code>, <code>struct list_head children</code>, <code>struct files_struct *files</code> (ochiq fayllar), <code>struct mm_struct *mm</code> (xotira xaritasi).",
            "<strong>Threads eslatmasi (Slide 11):</strong> Agar jarayon ko'p oqimli (multithreaded) bo'lsa, PCB da har bir thread uchun alohida Program Counter va registr joylari saqlanadi."
          ],
          realExample: "Linux da ikkita jarayon bir vaqtda navbatlashib ishlaganda Kernel shunchaki <code>task_struct</code> dan ikkinchisining <code>*mm</code>, <code>pid</code> va saqlangan registrlarini CPU ga yuklaydi.",
          clearDoubt: "<strong>Muhim:</strong> PCB oddiy foydalanuvchi xotirasida EMAS, faqat <strong>Kernel Space</strong> da saqlanadi — aks holda oddiy dastur o'zining PCB sidagi prioritet yoki xotira chegarasini o'zgartirib tizimni buzardi!",
          widget: "pcb_inspector"
        }
      ],
      examTip: "Modul 01 Kaliti: Stack = local vars & function params; Data = global vars; Heap = runtime malloc/new; Linux PCB = C `task_struct`."
    },

    // ========================================================================
    // MODUL 02: 5-STATE DIAGRAM, QUEUES, CONTEXT SWITCH & MOBILE MULTITASKING
    // ========================================================================
    {
      id: "m2_states_context_mobile",
      num: "02",
      tag: "L03 Slides 8–18 · W10 #2, #13 & W12 Sec A #1, #3, Q1 (6 Ball!)",
      title: "5-Holat Diagrammasi, Ready/Wait Navbatlari, Context Switch & Mobile",
      duration: "11 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Shifoxona Qabuli (Ready Queue) va Tekshiruv Kutish Zali (Wait Queue)",
        text: "Bemor shifokor xonasida (<strong>Running</strong>) ko'rikdan o'tayotganda rentgen qog'ozi (Disk/Network I/O) kerak bo'lib qolsa, u xonada qimirlamay o'tirsa boshqalar qolib ketadi! Shuning uchun u rentgen kutish zaliga (<strong>Waiting</strong>) chiqadi. Rentgen tayyor bo'lgach ham to'g'ri xonaga bostirib kirmaydi — avval umumiy navbatga (<strong>Ready Queue</strong>) qaytib, navbatchi shifokor (<strong>CPU Scheduler</strong>) chaqirishini kutadi!"
      },
      sections: [
        {
          heading: "2.1 5-Holat Diagrammasi, Navbatlar va W12 Mock Exam Q1 (6 Ball!)",
          intro: "Jarayon hayoti davomida 5 ta holat o'rtasida ko'chib yuradi: <strong>New</strong> (yaratilmoqda), <strong>Ready</strong> (RAM da tayyor, CPU kutmoqda), <strong>Running</strong> (CPU da buyruqlarni bajarmoqda), <strong>Waiting</strong> (I/O yoki hodisa kutmoqda), <strong>Terminated</strong> (bajarishni tugatdi).",
          howItWorks: [
            "<strong>W10 #2 &amp; W12 Q1a (3 ta klassik o'tish):</strong><br>• Jarayon A ning vaqt kvanti (time quantum) tugasa (Pre-emptive scheduling — <em>W12 Sec A #3: Yes!</em>): <strong>Running → Ready</strong>.<br>• Tayyor B jarayon CPU ga yuborilsa (dispatched): <strong>Ready → Running</strong>.<br>• C jarayoni kutayotgan tarmoq/disk ishi tugasa: <strong>Waiting → Ready</strong> (hech qachon to'g'ridan-to'g'ri Running ga emas — <em>W12 Sec A #1: No!</em>).",
            "<strong>W12 Q1b (2 ball) — Nega C Darhol Bajarilmaydi &amp; Qaysi Komponent Tanlaydi?</strong> Chunki tarmoq operatsiyasi tugagan paytda CPU da boshqa jarayon (B) ishlayotgan bo'lishi mumkin; C avval <strong>Ready Queue</strong> ga qo'yiladi. Keyingi jarayonni esa <strong>CPU Scheduler (Process Scheduler)</strong> tanlaydi!",
            "<strong>W12 Q1c (1 ball) — Nega A ning Program Counter ini Saqlash Shart?</strong> Keyinchalik A yana CPU olganda, dastur boshidan emas, <u>aynan to'xtagan keyingi ko'rsatmasidan</u> davom etishi uchun!"
          ],
          realExample: "OS ikki xil asosiy navbat saqlaydi: RAM da CPU kutuvchilar uchun <strong>Ready Queue</strong> va har bir I/O qurilma uchun alohida <strong>Wait Queues</strong>. Jarayon hayoti davomida shu navbatlar orasida ko'chib yuradi.",
          clearDoubt: "<strong>Qat'iy Imtihon Qoidasi (W12 Sec A #1):</strong> Waiting holatidagi jarayon o'zi kutayotgan hodisa tugamasdan oldin CPU ga yuborilishi MUMKINMI? -> <strong>NO!</strong> Hodisa tugagach ham avval Ready ga o'tadi.",
          widget: "state_queues_sim"
        },
        {
          heading: "2.2 Context Switch (W10 #13) & Mobile Multitasking (iOS vs Android)",
          intro: "CPU bir jarayondan boshqasiga o'tganida tizim eski jarayonning holatini uning PCB siga saqlab, yangi jarayonning PCB sidagi holatni CPU ga yuklashi <strong>Context Switch</strong> deyiladi.",
          howItWorks: [
            "<strong>Pure Overhead (Sof Yo'qotish — Slide 17):</strong> Context switch paytida tizim foydali foydalanuvchi ishini BAJARMAYDI — bu vaqt sof xarajat! OS va PCB qancha murakkab bo'lsa, context switch shuncha uzoq davom etadi (ba'zi zamonaviy protsessorlarda bir nechta registr to'plamlari borligi uchun bu tezlashadi).",
            "<strong>Mobile Multitasking (Slide 18 — iOS vs Android):</strong> Ekran kichikligi va batareya sababli dastlabki iOS bitta <em>Foreground</em> jarayon va cheklangan <em>Background</em> jarayonlarga (qisqa vazifa, bildirishnoma, audio ijro) ruxsat bergan. <strong>Android</strong> esa ham foreground, ham background jarayonlarni kamroq cheklov bilan yurgizadi va <strong>Service</strong> komponentidan foydalanadi: background ilova muzlatilsa (suspended) ham, uning UI siz kichik xotirali <em>Service</em> i fonda ishlayveradi!"
          ],
          realExample: "W10 #13: <em>'During a context switch, the operating system saves execution context so that a process can later resume.'</em> -> <strong>TRUE!</strong> (PC va registrlar PCB da saqlanadi).",
          clearDoubt: "<strong>Eslab qoling:</strong> Agar Round Robin kvanti juda kichik qilinsa (masalan Context-switch vaqtiga teng — W10 #5!), CPU vaqtining katta qismi foydasiz Context Switch ga ketib qoladi.",
          widget: "ctx_switch_overhead"
        }
      ],
      examTip: "Modul 02 Kaliti: W12 Q1 (6 ball) = A: Running->Ready (PC save), B: Ready->Running, C: Waiting->Ready (CPU Scheduler tanlaydi); Context switch = pure overhead!"
    },

    // ========================================================================
    // MODUL 03: PROCESS CREATION (fork/exec/wait), TERMINATION & ZOMBIE/ORPHAN
    // ========================================================================
    {
      id: "m3_fork_exec_zombie",
      num: "03",
      tag: "L03 Slides 19–27 · fork(), exec(), wait(), Zombie vs Orphan",
      title: "Jarayon Yaratish (fork/exec/wait), Tugatish (Zombie/Orphan) & Chrome",
      duration: "11 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Klonlash (fork), Kasb Almashtirish (exec) va Ota Kutishi (wait)",
        text: "<code>fork()</code> — ota jarayonning o'zidan aynan bir xil egizak bola (Child) yaratishi (hamma kodi va xotirasi nusxa!). Keyin bola <code>exec()</code> chaqirsa, u o'zining eski miyasini butunlay tozalab, o'rniga yangi dasturni (masalan <code>/bin/ls</code>) yuklaydi! Agar bola o'lib ota <code>wait()</code> bilan uning 'o'lim guvohnomasi' (exit status) ni olmasa — bola <strong>Zombi (Zombie)</strong> bo'lib qoladi!"
      },
      sections: [
        {
          heading: "3.1 Process Tree (pstree -p), fork(), exec(), wait() Mexanizmi",
          intro: "Har bir jarayon boshqa jarayon (ota — parent) tomonidan yaratiladi va daraxt hosil qiladi (<code>pstree -p</code> bilan ko'riladi; Linux da eng bosh ildiz PID=1 <code>systemd</code>/<code>init</code>). UNIX/Linux da yangi dastur yurgizish ikki qadamdan iborat: <strong><code>fork()</code> + <code>exec()</code></strong>.",
          howItWorks: [
            "<strong>1) <code>pid = fork();</code> (1 marta chaqiriladi, 2 marta qaytadi!):</strong><br>• <code>pid &lt; 0</code> -> Fork muvaffaqiyatsiz (xato);<br>• <code>pid == 0</code> -> Biz ayni damda <strong>Bola (Child) jarayon</strong> ichidamiz!;<br>• <code>pid &gt; 0</code> -> Biz <strong>Ota (Parent) jarayon</strong> ichidamiz va qaytarilgan son bu bolaning haqiqiy PID si!",
            "<strong>2) <code>execlp(\"/bin/ls\", \"ls\", NULL);</code>:</strong> Bola jarayonning butun xotira maydonini yangi dastur (<code>ls</code>) bilan almashtiradi! Muvaffaqiyatli bo'lsa <code>exec()</code> dan keyingi qatorlar umuman bajarilmaydi.",
            "<strong>3) <code>wait(&amp;status);</code>:</strong> Ota jarayon bola tugaguncha to'xtab kutadi va bolaning yakuniy exit statusini hamda PID sini oladi (yoki ota-bola parallel — <em>concurrently</em> yurishi ham mumkin)."
          ],
          realExample: "Bash terminalda <code>ls</code> yozganingizda ham xuddi shu narsa sodir bo'ladi: Bash <code>fork()</code> qiladi -> bola Bash <code>exec('/bin/ls')</code> qilib natijani chiqaradi -> ota Bash <code>wait()</code> qilib yana <code>$</code> promptni qaytaradi!",
          clearDoubt: "<strong>Nega <code>fork()</code> ichida <code>pid == 0</code> va <code>pid &gt; 0</code> ikkalasi ham ishlaydi?</strong> Chunki <code>fork()</code> dan keyin XOTIRADA 2 ta alohida jarayon yuguradi: ota jarayonga bolaning PID si qaytadi, bola jarayonning o'ziga esa `0` qaytadi!",
          widget: "fork_exec_animator"
        },
        {
          heading: "3.2 exit() vs abort(), Cascading Termination, Zombie vs Orphan & Chrome",
          intro: "Jarayon oxirgi satrini tugatgach OS ga <strong><code>exit()</code></strong> tizim chaqiruvini berib o'zini o'chirishni so'raydi va barcha resurslari bo'shatiladi. Ota esa bolani <strong><code>abort()</code></strong> bilan majburan to'xtatishi mumkin (agar bola limitdan oshsa, vazifasi kerak bo'lmay qolsa yoki ota tugayotgan bo'lsa).",
          howItWorks: [
            "<strong>Cascading Termination:</strong> Ba'zi OS larda ota jarayon o'lsa uning bolalari qolishiga ruxsat berilmaydi — OS avtomatik ravishda barcha bolalar, nabiralarni zanjirdek tugatadi.",
            "<strong>Zombie Process 🧟:</strong> Bola jarayon <code>exit()</code> bilan tugadi, lekin uning ota jarayoni hali <code>wait()</code> chaqirib exit statusini olmadi! Bola xotirasi bo'shatilgan bo'lsa ham, uning PID va status yozuvi jarayonlar jadvalida <code>Z (Zombie)</code> bo'lib osilib qoladi.",
            "<strong>Orphan Process 👶:</strong> Ota jarayon <code>wait()</code> qilmasdan o'zi tugab (o'lib) qoldi, lekin bola hali tirik! UNIX/Linux da bunday yetim jarayonni darhol PID=1 (<code>init/systemd</code>) asrab oladi.",
            "<strong>Google Chrome 3-Process Arxitekturasi (Slide 27 — W12 Q3c bilan bog'liq!):</strong> Eski brauzerlarda 1 ta sayt qulasa butun brauzer o'lardi. Chrome esa 3 turdagi alohida jarayonga bo'lgan: <em>Browser Process</em> (UI + disk/tarmoq), har bir tab uchun izolyatsiyalangan <em>Renderer Process</em> (HTML/JS + sandbox!), va <em>Plug-in Process</em>!"
          ],
          realExample: "Chrome da bitta tab 'Aw, Snap!' deb qulasa ham qolgan 10 ta tabingiz va yuklanayotgan fayllaringiz omon qolishi — aynan alohida jarayonlar (Multi-process sandbox) tufaylidir!",
          clearDoubt: "<strong>Zombie vs Orphan aniq farqi:</strong> <em>Zombi</em> — BOLA o'lgan, lekin ota tirik va `wait()` qilmagan; <em>Orphan</em> — OTA o'lgan, lekin bola hali tirik!",
          widget: "zombie_orphan_chrome"
        }
      ],
      examTip: "Modul 03 Kaliti: `fork()` bolada `0`, otada `child PID` qaytaradi; `exec()` xotirani yangi dasturga almashtiradi; Zombie = ota `wait()` qilmagan o'lik bola; Orphan = otasi o'lgan tirik bola."
    },

    // ========================================================================
    // MODUL 04: INTERPROCESS COMMUNICATION (IPC), MAILBOXES & RENDEZVOUS
    // ========================================================================
    {
      id: "m4_ipc_shared_message",
      num: "04",
      tag: "L03 Slides 28–38 · Shared Memory vs Message Passing & Rendezvous",
      title: "Jarayonlararo Muloqot (IPC): Shared Memory vs Message Passing",
      duration: "10 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Umumiy Doska (Shared Memory) vs Pochta Bo'limi (Message Passing)",
        text: "Ikki kishi axborot almashishining 2 yo'li bor: <strong>Shared Memory</strong> — bitta xonadagi umumiy doskaga ikkalasi ham xohlagan payt yozib o'qishi (juda tez, lekin bir vaqtda yozishsa xat yozuvlari aralashib ketadi — o'zlari navbatlashishi shart!). <strong>Message Passing</strong> — pochta qutisi (Kernel) orqali xat yuborish (pochta tartibni saqlaydi, lekin har xat pochta orqali o'tgani uchun sal sekinroq)."
      },
      sections: [
        {
          heading: "4.1 Cooperating Processes, Producer-Consumer va 2 Ta IPC Modeli",
          intro: "Tizimdagi jarayonlar mustaqil (<em>Independent</em>) yoki hamkorlik qiluvchi (<em>Cooperating</em> — boshqalarga ta'sir qiluvchi / ma'lumot almashuvchi) bo'ladi. Hamkorlik nega kerak? 4 sabab: <strong>Information sharing, Computation speedup (ko'p yadroda bo'lish), Modularity, Convenience</strong>.",
          howItWorks: [
            "<strong>1) Shared Memory Model:</strong> Jarayonlar umumiy xotira hududini biriktiradi. Hudud ochilgandan so'ng <u>muloqotni OS emas, jarayonlarning O'ZI boshqaradi</u> — tezlik RAM tezligidek juda yuqori! <strong>Muammosi:</strong> Sinxronizatsiya muammosini (race condition) foydalanuvchi kodining o'zi hal qilishi shart!",
            "<strong>2) Message Passing Model:</strong> Umumiy o'zgaruvchilarsiz <code>send(message)</code> va <code>receive(message)</code> tizim chaqiruvlari (OS Kernel) orqali ishlaydi. Kichik ma'lumotlar va tarmoqdagi turli kompyuterlar uchun ideal (konflikt kam!).",
            "<strong>Producer-Consumer Muammosi (Slide 30):</strong> <em>Unbounded-buffer</em> da bufer cheksiz (Producer hech kutmaydi, Consumer bo'shda kutadi). <em>Bounded-buffer</em> da esa o'lcham cheklangan (Producer to'lgan buferda kutadi, Consumer bo'sh buferda kutadi!)."
          ],
          realExample: "Video tahrirlovchi katta kadrlarni (GB lab ma'lumot) tez uzatish uchun Shared Memory ishlatadi; Microservices yoki Chrome tablari esa xavfsiz qisqa xabarlar uchun Message Passing tanlaydi.",
          clearDoubt: "<strong>Savol:</strong> <em>'Shared Memory da har safar yozganda OS ga System Call ketadimi?'</em><br><strong>Javob:</strong> YO'Q! Faqat xotira hududini yaratish/ulashda syscall ketadi; keyin o'qish-yozish oddiy RAM xotirasidek to'g'ridan-to'g'ri Kernel aralashuvisiz bajariladi.",
          widget: "ipc_models_sim"
        },
        {
          heading: "4.2 Direct vs Indirect (Mailbox) & Blocking vs Non-Blocking (Rendezvous)",
          intro: "Message Passing tizimida aloqa kanali mantiqan qanday qurilishi va qachon kutishi (Synchronization) bo'yicha muhim turlar bor:",
          howItWorks: [
            "<strong>Direct Communication:</strong> Jarayonlar bir-birining ismini aniq aytadi: <code>send(P, msg)</code> / <code>receive(Q, msg)</code>. Aloqa avtomatik ochiladi va har bir juftlik orasida <u>aynan bitta link</u> bo'ladi.",
            "<strong>Indirect Communication (Mailboxes / Ports):</strong> Xabarlar noyob ID li <strong>Mailbox (Port)</strong> ga yuboriladi: <code>send(A, msg)</code> / <code>receive(A, msg)</code>. Bir nechta jarayon bitta mailbox ni bo'lishishi va bir necha linkka ega bo'lishi mumkin!",
            "<strong>Blocking (Synchronous) vs Non-Blocking (Asynchronous — Slide 38):</strong><br>• <em>Blocking send:</em> Yuboruvchi xabar qabul qilinguncha to'xtab kutadi; <em>Blocking receive:</em> Qabul qiluvchi xabar kelguncha kutadi.<br>• <em>Non-blocking send:</em> Yuboradi va darhol ishida davom etadi; <em>Non-blocking receive:</em> Mavjud xabarni yoki <code>null</code> oladi.<br>• <strong>RENDEZVOUS:</strong> Agar HAM <code>send</code>, HAM <code>receive</code> blocking bo'lsa, ikkala tomon uchrashguncha bir-birini kutadi — bu <strong>Rendezvous</strong> deyiladi!"
          ],
          realExample: "Telefon qo'ng'irog'i = <strong>Rendezvous</strong> (ikkalangiz ham bir vaqtda go'shakni ushlab turishingiz kerak); SMS/Telegram = <strong>Non-blocking send</strong> (yuborib telefoningizni cho'ntakka solasiz!).",
          clearDoubt: "<strong>Imtihon ta'rifi (L03 Slide 38):</strong> 'If both send and receive are blocking, we have a ___' -> <strong>Rendezvous!</strong>",
          widget: "mailbox_rendezvous"
        }
      ],
      examTip: "Modul 04 Kaliti: Shared Memory = user-controlled, tez, lekin sinxronizatsiya kerak; Message Passing = OS Kernel orqali, konfliktsiz; Both blocking = Rendezvous!"
    },

    // ========================================================================
    // MODUL 05: PIPES (ORDINARY vs NAMED) & LINUX SHARED MEMORY (/dev/shm)
    // ========================================================================
    {
      id: "m5_pipes_shm",
      num: "05",
      tag: "L03 Slides 39–45 · Ordinary Pipes, mkfifo & /dev/shm",
      title: "Quvurlar (Ordinary vs Named Pipes) va Linux /dev/shm Solishtirmasi",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Yopiq Suv Quvuri (Pipe) vs Umumiy Doska (/dev/shm)",
        text: "<strong>Ordinary Pipe (<code>|</code>)</strong> — ota va bola o'rtasidagi bir tomonlama truba: bir tomondan quyiladi, narigi tomondan ichiladi; ish tugashi bilan truba g'oyib bo'ladi. <strong>Named Pipe (<code>mkfifo</code>)</strong> — papkada manzili bor doimiy truba: bir-biriga begona dasturlar ham undan foydalana oladi!"
      },
      sections: [
        {
          heading: "5.1 Ordinary Pipes (ls | grep) vs Named Pipes (mkfifo mypipe)",
          intro: "UNIX va Linux da ikki jarayonni bog'lashning eng qulay usuli — <strong>Pipes</strong> (quvurlar). L03 39–43-slaydlari ularni ikki turga ajratadi:",
          howItWorks: [
            "<strong>1) Ordinary Pipes (<code>ls | grep txt | wc -l</code>):</strong><br>• <em>Bir tomonlama (Unidirectional):</em> Producer write-end ga yozadi, Consumer read-end dan o'qiydi (ikki tomonlama uchun 2 ta quvur kerak).<br>• <strong>Ota-bola aloqasi SHART (Parent-child required!):</strong> Tashqaridagi begona jarayon unga kira olmaydi.<br>• Vaqtinchalik — faqat RAM da yashaydi va jarayonlar tugashi bilan avtomatik tozalanadi (automatic cleanup).",
            "<strong>2) Named Pipes / FIFO (<code>mkfifo mypipe</code>):</strong><br>• <em>Begona jarayonlar ham ishlatadi (NO parent-child needed!):</em> Diskda fayl nomi ko'rinishida turadi.<br>• Bir nechta jarayon foydalanishi va ikki tomonlama muloqot qilishi mumkin.<br>• <strong>Doimiy (Persistent):</strong> Siz <code>rm mypipe</code> bilan o'chirmaguningizcha fayl tizimida qoladi!"
          ],
          realExample: "L03 Slide 43 tajribasi: 1-terminalda <code>mkfifo mypipe && cat mypipe</code> desangiz kutib turadi; 2-terminalda <code>echo \"hello\" &gt; mypipe</code> berishingiz bilan 1-terminalda <code>hello</code> chiqadi!",
          clearDoubt: "<strong>Muhim:</strong> Named pipe (<code>mkfifo</code>) diskda nom sifatida ko'rinsa ham, uning ichidan o'tuvchi ma'lumotlar diskka emas, baribir tez Kernel RAM buferi orqali o'tadi!",
          widget: "pipes_vs_fifo"
        },
        {
          heading: "5.2 Pipes vs Linux Shared Memory (/dev/shm) Taqqoslash (L03 Slides 44–45)",
          intro: "L03 44–45-slaydlari Pipes hamda Linux RAM-diski <code>/dev/shm</code> (Shared Memory) o'rtasidagi arxitektura va sinxronizatsiya farqini yaqqol ko'rsatadi:",
          howItWorks: [
            "<strong>Pipes (<code>Process A → Kernel Buffer → Process B</code>):</strong> Ichki <strong>o'rnatilgan sinxronizatsiyaga EGA (built-in sync)</strong> — ma'lumot kelmasa o'quvchi avtomatik kutadi, bufer to'lsa yozuvchi kutadi! Bir tomonlama (read yoki write).",
            "<strong>Shared Memory (<code>Process A ↔ /dev/shm ↔ Process B</code>):</strong> Ichki sinxronizatsiyasi <strong>YO'Q (no built-in sync)</strong> — ikkala jarayon ham istalgan vaqtda o'qishi/yozishi mumkin (shuning uchun race condition bo'lmasligi uchun dasturchi o'zi qulf qo'yishi shart!). Shuningdek <code>rm /dev/shm/msg1</code> bilan qo'lda tozalash (manual cleanup) kerak!"
          ],
          realExample: "<code>echo \"message1\" &gt; /dev/shm/msg1</code> yozilgan ma'lumot hard diskda emas, to'g'ridan-to'g'ri operativ xotira (RAM tmpfs) da turadi — chaqmoqdek tez, lekin reboot da o'chadi!",
          clearDoubt: "<strong>Imtihon taqqoslashi (Slide 45):</strong> Qaysi birida <em>built-in synchronization</em> bor? -> <strong>Pipes!</strong> Qaysi birida <em>manual cleanup</em> va tashqi sinxronizatsiya kerak? -> <strong>Shared Memory!</strong>",
          widget: "shm_vs_pipe"
        }
      ],
      examTip: "Modul 05 Kaliti: Ordinary pipe = unidirectional, parent-child shart, auto cleanup; Named pipe (`mkfifo`) = parent-child shart emas, persistent; Pipes = built-in sync, Shared Memory = no built-in sync."
    },

    // ========================================================================
    // MODUL 06: LINUX PROCESS & JOB CONTROL LAB (ps, top, Ctrl+Z, bg/fg, kill)
    // ========================================================================
    {
      id: "m6_ps_signals_jobs",
      num: "06",
      tag: "Student Manual Week 03 Part A · Pages 4–6, 21",
      title: "Linux Jarayonlar Boshqaruvi: ps aux, top, Ctrl+Z, bg/fg & Signallar",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Yo'l Politsiyasi Ruxsatli To'xtatish (SIGTERM) vs Favqulodda Tormoz (SIGKILL -9)",
        text: "<code>kill PID</code> (SIGTERM = 15) — bu haydovchiga 'iltimos chetga to'xtang, hujjatlaringizni yig'ishtirib dvigatelni o'chiring' deyish (jarayon fayllarini xavfsiz saqlab yopiladi!). <code>kill -9 PID</code> (SIGKILL = 9) esa — mashinaning elektr simini uzib tashlash: u darhol to'xtaydi, lekin saqlanmagan ma'lumotlar kuyib ketishi mumkin! Shu bois <code>kill -9</code> faqat oxirgi chora."
      },
      sections: [
        {
          heading: "6.1 Jarayonlarni Ko'rish (ps, ps aux, top, pstree -p, pgrep -a)",
          intro: "Student Manual W3 ning birinchi amaliy qismi Linux da ayni damda nimalar ishlayotganini aniqlash va ularning PID hamda holatini o'qishni o'rgatadi.",
          howItWorks: [
            "<code>ps</code> — faqat joriy terminalga bog'langan jarayonlar (PID, TTY, TIME, CMD).",
            "<code>ps aux | head -n 10</code> — tizimdagi BARCHA foydalanuvchilar jarayonlari: <code>USER</code> (egasi), <code>PID</code> (raqami), <code>%CPU</code>, <code>%MEM</code>, <code>STAT</code> (holati: <code>R</code>=Running, <code>S</code>=Sleeping/Waiting, <code>T</code>=Stopped Ctrl+Z, <code>Z</code>=Zombie!), <code>COMMAND</code>.",
            "<code>top</code> — jonli yangilanib turadigan monitor (chiqish uchun <code>q</code>).",
            "<code>pstree -p | head -n 20</code> — ota-bola daraxtini PID lar bilan chizadi; <code>pgrep -a bash</code> — nomi bo'yicha PID ni topadi."
          ],
          realExample: "<code>ps aux</code> da STAT ustunida <code>Z</code> ko'rsangiz — bu ota jarayoni <code>wait()</code> qilmagan Zombie jarayondir!",
          clearDoubt: "<strong>Muhim ogohlantirish (Manual Page 3):</strong> Hech qachon notanish tizim jarayonlariga <code>kill</code> bermang; faqat o'zingiz yaratgan test jarayoniga (masalan <code>sleep 300</code>) ishlating!",
          widget: "ps_aux_inspector"
        },
        {
          heading: "6.2 Job Control (sleep 300 &, Ctrl+Z, bg/fg) va Signallar (SIGTERM vs SIGKILL -9)",
          intro: "Shell bitta terminal ichida bir vaqtda bir nechta ishlarni (jobs) to'xtatib, fonga otib yoki oldinga chiqarib boshqara oladi.",
          howItWorks: [
            "<code>sleep 300 &amp;</code> — fonda ishga tushirish -> chiqish <code>[1] 2458</code> (bu yerda <code>%1</code> — Job ID, <code>2458</code> — PID!).",
            "<code>fg %1</code> — 1-ishni oldinga (foreground) olib chiqish (terminal band bo'ladi).",
            "<strong><code>Ctrl+Z</code>:</strong> Oldinda turgan jarayonni o'ldirmaydi — shunchaki <strong>vaqtincha to'xtatadi (Stopped / Suspended)</strong>!",
            "<code>bg %1</code> — <code>Ctrl+Z</code> bilan to'xtab qolgan ishni fonda qayta yurgizish (`jobs -l` bilan tekshiring).",
            "<strong>Signallar (<code>kill PID</code>, <code>kill %1</code>, <code>pkill</code>, <code>killall</code>):</strong> Oddiy <code>kill %1</code> — muloyim <strong>SIGTERM</strong> yuboradi (tozalab chiqishga imkon beradi). <code>kill -9</code> (<strong>SIGKILL</strong>) esa hech narsani so'ramay Kernel darajasida shafqatsiz o'chiradi — faqat qotib qolgan jarayonlarda oxirgi chora!"
          ],
          realExample: "Farqi: <code>%1</code> — faqat joriy terminaldagi Job raqami (`jobs -l`); <code>2458</code> esa butun OS dagi noyob PID (`kill %1` ham, `kill 2458` ham ishlaydi!).",
          clearDoubt: "<strong>Eng keng tarqalgan xato:</strong> Ko'pchilik `Ctrl+Z` jarayonni yopadi deb o'ylaydi — YO'Q, `Ctrl+C` (SIGINT) yopadi, `Ctrl+Z` (SIGTSTP) esa uni xotirada `Stopped` holatida ushlab qoladi!",
          widget: "job_signals_lab"
        }
      ],
      examTip: "Manual Part A Kaliti: `Ctrl+Z` = pause (Stopped), `bg %1` = fonda davom ettirish, `kill PID/%job` = muloyim SIGTERM, `kill -9` = oxirgi chora SIGKILL."
    },

    // ========================================================================
    // MODUL 07: BASH STRICT MODE, VARIABLES, READ & INTEGER ARITHMETIC
    // ========================================================================
    {
      id: "m7_bash_strict_vars",
      num: "07",
      tag: "Student Manual Week 03 Part B · Pages 7–10",
      title: "Bash Strict Mode (set -euo pipefail), O'zgaruvchilar & Arifmetika",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Samolyot Uchishidan Oldingi Qat'iy Xavfsizlik Tizimi (set -euo pipefail)",
        text: "Oddiy Bash skript xatoni sezsa ham indamay keyingi qatorni bajarib ketaveradi (hatto bo'sh o'zgaruvchi bilan <code>rm -rf /$DIR</code> qilib yuborishi mumkin!). <code>set -euo pipefail</code> — bu xavfli nosozlik aniqlanishi bilan skriptni darhol to'xtatib falokatdan saqlaydigan avtomatik qulflardir."
      },
      sections: [
        {
          heading: "7.1 Shebang (#!/usr/bin/env bash), Strict Mode va Debug (bash -n / bash -x)",
          intro: "Student Manual W3 barcha skriptlarda xatosiz va professional kod yozish uchun 4 ta standart talabni qo'yadi:",
          howItWorks: [
            "<strong>Shebang (1-qator):</strong> <code>#!/usr/bin/env bash</code> — tizimdan Bash qayerda bo'lsa ham topib ishga tushirishni so'raydi. Skriptga <code>chmod +x file.sh</code> berib <code>./file.sh</code> bilan yurgiziladi.",
            "<strong><code>set -euo pipefail</code> nimani anglatadi?</strong><br>• <code>-e</code> (errexit): Biror buyruq xato qaytarsa (`!=0`), skript darhol to'xtaydi.<br>• <code>-u</code> (nounset): Qiymat berilmagan (<em>unbound variable</em>) o'zgaruvchi ishlatilsa darhol xato beradi! (Xavfsiz default yozish: <code>file=\"${1:-}\"</code>).<br>• <code>-o pipefail</code>: <code>cmd1 | cmd2</code> zanjirida chapdagi buyruq yiqilsa ham xatoni yashirmay ko'rsatadi!",
            "<strong>Tekshirish &amp; Kuzatish:</strong> <code>bash -n script.sh</code> — bajarmasdan faqat sintaksisni tekshiradi (hech narsa chiqmasa = sintaksis toza!). <code>bash -x script.sh</code> — har bir qatorni bajarishdan oldin qiymatlari bilan chop etib debug qiladi."
          ],
          realExample: "Agar Word/Docs dan skript ko'chirilsa egri qo'shtirnoq (<code>“hello”</code>) tushib qolib g'alati xato beradi — doim to'g'ri ASCII <code>\"</code> va <code>'</code> ishlating (Troubleshooting Manual Page 19)!",
          clearDoubt: "<strong><code>unbound variable</code> xatosi chiqsa nima qilish kerak?</strong> <code>set -u</code> faolligida <code>$1</code> bo'sh bo'lsa xato beradi; shuning uchun boshida <code>arg=\"${1:-}\"</code> deb xavfsiz default bering.",
          widget: "bash_strict_lab"
        },
        {
          heading: "7.2 O'zgaruvchilar, Maxsus Parametrlar ($0, $1, $#, $?), read va Arifmetika $((...))",
          intro: "Bash da o'zgaruvchi yaratish, foydalanuvchidan matn olish va butun sonlar ustida hisoblash qoidalari:",
          howItWorks: [
            "<strong>O'zgaruvchi &amp; Argumentlar:</strong> <code>COURSE=\"Operating Systems\"</code> (<code>=</code> yonida bo'sh joy YO'Q!). O'qish: <code>\"${STUDENT_NAME}\"</code> (qo'shtirnoq bo'sh joyli nomlarni bitta bo'lakda ushlaydi). Maxsuslar: <code>$0</code> (skript nomi), <code>$1, $2</code> (argumentlar), <code>$#</code> (argumentlar soni), <code>$?</code> (oxirgi buyruq exit statusi: 0=OK).",
            "<strong>Foydalanuvchi Kirishi &amp; Command Substitution:</strong> <code>read -r -p \"Yilni kiriting: \" birth_year</code>; <code>current_year=$(date +%Y)</code>.",
            "<strong>Butun Son Arifmetikasi <code>$((...))</code>:</strong> <code>$((5 + 3)) -> 8</code>, <code>$((10 - 4)) -> 6</code>, <code>$((6 * 7)) -> 42</code>, <code>$((10 % 3)) -> 1</code>, <code>$((2 ** 3)) -> 8</code>. <strong>MUHIM:</strong> <code>$((10 / 3)) -> 3</code> — Bash butun son bo'lishida kasr qismini tashlab yuboradi (kasr uchun <code>bc</code> yoki <code>awk</code> kerak)!"
          ],
          realExample: "Manual Activity 6 (`age.sh`): avval <code>if [[ ! \"${birth_year}\" =~ ^[0-9]{4}$ ]]; then exit 1; fi</code> bilan 4 xonali yil ekanini tekshirib, so'ng <code>age=$((current_year - birth_year))</code> hisoblanadi.",
          clearDoubt: "<strong><code>$((...))</code> vs <code>((...))</code> farqi:</strong> <code>$((...))</code> hisoblangan qiymatni qaytaradi (masalan <code>x=$((a+b))</code>); <code>((i += 1))</code> esa to'g'ridan-to'g'ri o'zgaruvchini yangilash yoki shartda son solishtirish uchun ishlatiladi!",
          widget: "bash_math_regex"
        }
      ],
      examTip: "Manual Part B Kaliti: `set -euo pipefail`, `${1:-}` unbound variable dan saqlaydi, `$((10/3))` = 3 (butun son!), `bash -n` sintaksisni tekshiradi."
    },

    // ========================================================================
    // MODUL 08: BASH DECISIONS, FILE TESTS, CASE, LOOPS, ARRAYS & EXAM QUIZ
    // ========================================================================
    {
      id: "m8_bash_flow_arrays_quiz",
      num: "08",
      tag: "Student Manual Week 03 Part B · Pages 10–21 + W3 Yakuniy Quiz",
      title: "Bash Shartlari ([[ ]] / (( ))), File Tests, Case, Sikllar & Massivlar",
      duration: "9 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Matn Tarozisi ([[ ]]) vs Raqam Tarozisi ((( )))",
        text: "Bash da <code>\"9\" &lt; \"10\"</code> matn kabi solishtirilsa alifbo bo'yicha <code>'9' &gt; '1'</code> chiqib xato natija berishi mumkin! Shuning uchun Bash da <strong>matn va fayllar</strong> uchun <code>[[ ... ]]</code> (bo'sh joylar shart!), <strong>raqamlarni matematik solishtirish</strong> uchun esa <code>(( number &gt;= 20 ))</code> ishlatiladi!"
      },
      sections: [
        {
          heading: "8.1 if/elif/else, [[ ]] vs (( )), File Tests (-e/-f/-d/-s/-L) va case",
          intro: "Skript foydalanuvchi kirishi va fayl holatiga qarab aqlli qaror qabul qilishi uchun shart operatorlari ishlatiladi.",
          howItWorks: [
            "<strong>Solishtirish Qoidalari (Manual Page 11):</strong><br>• <em>Matn (String)</em>: <code>[[ \"$a\" == \"b\" ]]</code>, <code>!=</code>, <code>-z</code> (bo'sh), <code>-n</code> (bo'sh emas). (<code>[[</code> dan keyin va <code>]]</code> dan oldin BO'SH JOY shart!).<br>• <em>Son (Integer)</em>: <code>(( a &lt;= b &amp;&amp; c &gt; 0 ))</code> yoki <code>[[ ]]</code> ichida <code>-eq, -ne, -lt, -le, -gt, -ge</code>.<br>• <em>Fayl Testlari (Activity 8)</em>: <code>-e</code> (mavjud), <code>-f</code> (oddiy fayl), <code>-d</code> (katalog), <code>-s</code> (mavjud va bo'sh EMAS!), <code>-L</code> (symbolic link).",
            "<strong>Ko'p Tanlovli <code>case ... esac</code> (Activity 9):</strong> <code>case \"${action}\" in start) ... ;; stop) ... ;; *) exit 1 ;; esac</code> — har bir tarmoq <code>;;</code> bilan, blok esa teskari <code>esac</code> bilan yopiladi."
          ],
          realExample: "Activity 8 (`filecheck.sh`): <code>touch empty.txt</code> uchun <code>-e</code> va <code>-f</code> rost, lekin <code>-s</code> YOLG'ON chiqadi (chunki hajmi 0 bayt!).",
          clearDoubt: "<strong>Eng mashhur sintaksis xatosi:</strong> <code>[[\"$x\"==\"y\"]]</code> yoki <code>fi</code> / <code>;;</code> ni unutish! Doim qavslar ichida bo'sh joy qo'ying: <code>[[ \"$x\" == \"y\" ]]</code>.",
          widget: "bash_tests_case"
        },
        {
          heading: "8.2 Sikllar (for/while, break/continue, IFS= read -r) & Massivlar (Indexed / -A)",
          intro: "Takrorlanuvchi ishlarni avtomatlashtirish, faylni qatorma-qator xavfsiz o'qish va ma'lumotlarni massivlarda (Arrays) saqlash:",
          howItWorks: [
            "<strong><code>for</code> &amp; <code>while</code> + <code>break/continue</code>:</strong> C-uslubida <code>for ((i=1; i&lt;=limit; i++)); do ... done</code>; <code>break</code> sikldan butunlay chiqadi, <code>continue</code> esa joriy qadamni tashlab keyingisiga o'tadi.",
            "<strong>Faylni Qatorma-Qator O'qish (Activity 10.3):</strong> <code>while IFS= read -r ip; do ... done &lt; ips.txt</code> — <code>IFS=</code> bosh/oxirgi bo'sh joylarni saqlaydi, <code>-r</code> esa backslash ni buzmaydi.",
            "<strong>Indexed &amp; Associative Arrays (Activity 11):</strong><br>• Indexed (0 dan): <code>fruits=(\"apple\" \"banana\")</code>, qo'shish: <code>fruits+=(\"melon\")</code>, soni: <code>${#fruits[@]}</code>, barcha elementlar: <code>\"${fruits[@]}\"</code>, indekslar: <code>\"${!fruits[@]}\"</code>!<br>• Associative (Kalit-Qiymat): <code>declare -A colours=([red]=\"#FF0000\")</code>.",
            "<strong>Guruhlangan Redirect (Activity 18):</strong> <code>{ echo \"REPORT\"; ps aux --sort=-%mem | head -n 6; } &gt; \"${output}\"</code> — figurali qavs ichidagi barcha buyruqlar chiqishini bitta faylga yo'naltiradi."
          ],
          realExample: "<code>${#fruits[@]}</code> — nechta element borligini bersa, <code>${!fruits[@]}</code> — sikl uchun element indekslari (<code>0 1 2</code>) yoki associative massiv kalitlarini beradi!",
          clearDoubt: "<strong>Nega <code>${fruits[*]}</code> emas <code>\"${fruits[@]}\"</code>?</strong> Qo'shtirnoqli <code>\"${array[@]}\"</code> ichida bo'sh joyi bor elementlarni ham alohida-alohida saqlab qoladi!",
          widget: "bash_arrays_loops"
        }
      ],
      examTip: "Quyidagi 10 ta yakuniy savol W3 dagi Process/PCB/fork/IPC/Pipes hamda W10/W12 Mock savollarini va Bash scripting qoidalarini birga tekshiradi!"
    }
  ],

  quickQuiz: [
    {
      q: "[W12 Sec A #1 & Q1] Jarayon (Waiting holatida) tarmoq operatsiyasini kutib bo'lgach to'g'ridan-to'g'ri CPU da ishlab ketadimi?",
      options: [
        "Ha, Waiting dan to'g'ri Running ga o'tadi",
        "Yo'q! Waiting -> Ready ga o'tadi; keyingi qaysi tayyor jarayon yurishini CPU Scheduler tanlaydi",
        "Waiting dan Terminated ga o'tadi",
        "Ready dan Waiting ga o'tadi"
      ],
      correct: 1,
      explain: "W12 Sec A #1 ('No') va Q1b: I/O yoki tarmoq hodisasi tugaganda jarayon avval Ready navbatiga qo'yiladi va CPU Scheduler tomonidan tanlanishini kutadi."
    },
    {
      q: "C dasturidagi lokal o'zgaruvchilar (local variables), global o'zgaruvchilar va `malloc()` xotirasi jarayonning qaysi bo'limlarida saqlanadi?",
      options: [
        "Text, Heap, Stack",
        "Stack (lokal), Data (global), Heap (malloc dinamik)",
        "PCB, Kernel, Cache",
        "Hammasi Stack da"
      ],
      correct: 1,
      explain: "L03 Slide 4–7: Stack = funksiya parametrlari, return manzili, lokal o'zgaruvchilar; Data = global o'zgaruvchilar; Heap = runtime dinamik xotira."
    },
    {
      q: "[W10 #13 & L03 Slide 17] Context Switch paytida OS nima qiladi va uning tezlikka ta'siri qanday?",
      options: [
        "Eski jarayonni o'chirib yuboradi, foydali ish qiladi",
        "Eski jarayon holatini (PC, registrlar) uning PCB siga saqlaydi va yangi jarayon PCB sidan yuklaydi; bu vaqt sof overhead (foydali ish qilinmaydi)",
        "Faqat Heap ni ko'chiradi",
        "Context switch nol vaqt oladi"
      ],
      correct: 1,
      explain: "W10 #13 (True) & L03 Slide 17: Context-switch time is pure overhead — tizim almashayotganda foydali hisoblash bajarmaydi."
    },
    {
      q: "UNIX/Linux C kodida `pid = fork();` muvaffaqiyatli bajarilgach, Bola (Child) va Ota (Parent) jarayonlarda `pid` qanday qiymat oladi?",
      options: [
        "Ikkalasida ham 0",
        "Bolada `pid == 0`, Otada `pid > 0` (bolaning haqiqiy PID si)",
        "Bolada -1, Otada 0",
        "Ikkalasida ham bir xil PID"
      ],
      correct: 1,
      explain: "L03 Slide 23: `fork()` bolaga `0`, otaga esa yaratilgan bolaning musbat PID raqamini qaytaradi."
    },
    {
      q: "Zombie va Orphan jarayonlar o'rtasidagi aniq farq qaysi?",
      options: [
        "Ikkalasi ham bir xil narsa",
        "Zombie: bola tugagan lekin ota `wait()` qilmagan; Orphan: ota `wait()` qilmay o'lib qolgan, bola esa tirik (PID 1 asrab oladi)",
        "Orphan o'lgan bola, Zombie tirik bola",
        "Zombie faqat Windows da bo'ladi"
      ],
      correct: 1,
      explain: "L03 Slide 26: No parent waiting (`wait()`) -> Zombie; Parent terminated without `wait()` -> Orphan."
    },
    {
      q: "IPC da Agar HAM `send`, HAM `receive` blocking (sinxron) bo'lsa, bu holat qanday ataladi?",
      options: [
        "Deadlock",
        "Rendezvous",
        "Spooling",
        "Race condition"
      ],
      correct: 1,
      explain: "L03 Slide 38: If both send and receive are blocking, we have a Rendezvous."
    },
    {
      q: "Ordinary Pipe (`|`) vs Named Pipe (`mkfifo`) va Shared Memory (`/dev/shm`) haqida to'g'ri fikr qaysi?",
      options: [
        "Ordinary pipe begona jarayonlarni bog'laydi; Shared Memory da built-in sinxronizatsiya bor",
        "Ordinary pipe parent-child talab qiladi va auto-cleanup bo'ladi; Named pipe begona jarayonlarni ham bog'laydi; Shared Memory da built-in sync YO'Q",
        "Named pipe o'zi o'chib ketadi",
        "Pipes faqat Windows API da bor"
      ],
      correct: 1,
      explain: "L03 Slides 40–45: Ordinary pipes = unidirectional, parent-child, auto cleanup; Named pipes = no parent-child needed, persistent; Pipes have built-in sync, Shared Memory does not."
    },
    {
      q: "Terminalda oldinda (foreground) ishlayotgan test jarayonida `Ctrl+Z` bosilganda nima sodir bo'ladi va uni qanday o'ldirish afzal?",
      options: [
        "Ctrl+Z butunlay o'chiradi; doim `kill -9` ishlatish shart",
        "Ctrl+Z jarayonni vaqtincha to'xtatadi (Stopped -> `bg %1` bilan davom ettirish mumkin); o'chirishda muloyim `kill %1` (SIGTERM) afzal",
        "Ctrl+Z faylni saqlaydi",
        "`kill -9` faqat to'xtatib turadi"
      ],
      correct: 1,
      explain: "Manual Pages 6 & 21: `Ctrl+Z` pauses the job; normal `kill` sends TERM politely allowing cleanup, whereas `kill -9` is a last resort."
    },
    {
      q: "Bash skript boshidagi `set -euo pipefail` va `file=\"${1:-}\"` nimani ta'minlaydi?",
      options: [
        "Skriptni sekinlashtiradi va barcha xatolarni yashiradi",
        "Buyruq xatosida (`-e`), tayinlanmagan o'zgaruvchida (`-u`) va pipe ichidagi xatoda (`pipefail`) to'xtaydi; `${1:-}` esa argument bo'sh bo'lganda unbound variable xatosidan saqlaydi",
        "Fayllarni avtomatik arxivlaydi",
        "Faqat root uchun ishlaydi"
      ],
      correct: 1,
      explain: "Manual Pages 7 & 19: `set -euo pipefail` is strict mode, and `${1:-}` provides a safe empty default under `set -u`."
    },
    {
      q: "Bash da `$((10 / 3))` natijasi, `-s` fayl testi va `[[ ! -e path ]]` nimani bildiradi?",
      options: [
        "3.33, symlink borligi, fayl bo'shligi",
        "3 (butun son bo'lishi!), fayl mavjud va bo'sh EMASligi (`-s`), yo'l umuman mavjud EMASligi (`! -e`)",
        "1, papka ekanligi, xato",
        "30, oddiy fayl, ruxsat borligi"
      ],
      correct: 1,
      explain: "Manual Pages 9–12: Bash integer division drops fractions (`10/3 -> 3`), `-s` checks exists and non-empty, `-e` checks path existence."
    }
  ]
};
