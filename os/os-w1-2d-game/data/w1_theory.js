// ============================================================================
// WIUT OPERATING SYSTEMS (5COSC041C) — WEEK 1 CHUQUR NAZARIY DARSLIK
// Manbalar: L01 (81 slayd + SmartArt), Debian Server Doc, S01 Student Manual,
// hamda W10 & W12 Mock Exam savollarining Week 1 ga tegishli barcha asoslari
// ============================================================================

window.W1_THEORY_DATA = {
  weekTitle: "Week 1: OS Arxitekturasi, Dual-Mode, Ruxsatlar va Linux Asoslari",
  subtitle: "Lecture 01 (81 slayd) + W10/W12 Mock Exam Poydevori + Debian Lab + Seminar 01",
  cwLink: "W10 va W12 Mock Exam larda Week 1 mavzularidan Dual-Mode Driver Izolyatsiyasi (6 ball), Linux rwx Fayl/Katalog Ruxsatlari (6 ball), DMA, System Call, PC saqlash va Concurrency/Threads to'g'ridan-to'g'ri tushadi!",
  modules: [
    {
      id: "m1_os_layers_history",
      num: "01",
      tag: "Lecture 1 · OS Mohiyati, Qatlamlari & Tarix",
      title: "Operatsion Tizim Nima? 4 Qatlam, Nuqtai Nazarlar va Evolyutsiya",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Davlat Boshqaruvi va Infratuzilma",
        text: "Kompyuterning apparati (CPU, RAM, SSD) — bu xom ashyo, yo'llar va elektr stansiyalari. Agar har bir fuqaro (dastur) elektr stansiyaga kirib simlarni o'zi ulasa, butun shahar yonib ketadi. Operatsion Tizim — bu barcha resurslarni adolatli taqsimlaydigan (Resource Allocator) va tartibni qo'riqlaydigan (Control Program) hukumat; Kernel esa 24/7 ishlaydigan bosh dispetcherlik markazidir."
      },
      widgets: ["os_layers", "os_history"],
      sections: [
        {
          heading: "1. Operatsion Tizim Ta'rifi va 4 Ta Tizim Qatlami",
          bullets: [
            "<strong>Nima bu?</strong> Operatsion Tizim (OS) — foydalanuvchi va apparat ta'minoti (Hardware) o'rtasida turuvchi vositachi dastur. Uning ikkita rasmiy vazifasi bor: <strong>Resource Allocator</strong> (CPU vaqti, RAM, disk, I/O qurilmalarni ziddiyatsiz taqsimlash) va <strong>Control Program</strong> (dasturlarni nazorat ostida bajarib, xato va suiiste'molliklarning oldini olish).",
            "<strong>1) Hardware (Apparat):</strong> CPU, Main Memory (RAM), I/O qurilmalar — xom hisoblash quvvatini beradi.",
            "<strong>2) Operating System (Kernel):</strong> Kompyuter yoqilganidan o'chguncha RAM da <u>doimiy ishlab turuvchi yagona dastur</u> — bu <strong>Kernel (Yadro)</strong>. Qolgan barcha dasturlar yadro emas!",
            "<strong>3) System Programs &amp; Middleware:</strong> OS bilan birga keladigan yordamchi dasturlar (<code>ls</code>, kompilatorlar, tarmoq utilitalari) hamda dasturchilarga tayyor servis beruvchi <strong>Middleware</strong> (ma'lumotlar bazasi, multimedia, grafika freymvorklari — masalan Android Runtime / Core Services).",
            "<strong>4) Application Programs:</strong> Foydalanuvchi muammosini hal qiluvchi dasturlar (brauzer, kod muharriri, o'yinlar)."
          ]
        },
        {
          heading: "2. Foydalanuvchi vs Tizim Nuqtai Nazari (User View vs System View)",
          bullets: [
            "<strong>Shaxsiy kompyuter / Ish stansiyasi:</strong> Foydalanuvchi qulaylik, tez javob va grafika xohlaydi — bitta odam ishlatgani uchun resurs tejamkorligiga uncha qaramaydi (lekin server bilan tarmoq orqali resurs almashadi).",
            "<strong>Shared Computer (Mainframe / Server):</strong> Yuzlab foydalanuvchi bitta serverga ulangan. OS barcha mijozlarni rozi qilish uchun CPU va RAM ni maksimal samaradorlikda bo'lishi shart.",
            "<strong>Mobil Qurilmalar (Smartfon / Planshet):</strong> Resursi cheklangan, asosiy maqsad — <strong>foydalanish qulayligi (touch/ovoz)</strong> va <strong>batareya umrini uzaytirish</strong>.",
            "<strong>Embedded (O'rnatilgan Tizimlar):</strong> Mashinalar, kir yuvish mashinasi, printerlarda foydalanuvchi interfeysi deyarli yo'q — dasturlar inson aralashuvisiz mustaqil ishlaydi."
          ]
        },
        {
          heading: "3. OS Tarixi: ENIAC dan Batch, Multiprogramming, UNIX va Linux gacha",
          bullets: [
            "<strong>1940–1950s (No OS — ENIAC):</strong> OS bo'lmagan; dasturlar perfokartalarda mashina kodida yozilib, bitta dastur butun kompyuterni egallagan.",
            "<strong>1950–1960s (Batch Processing — IBM 7094):</strong> Operator o'xshash vazifalarni to'plab bergan, OS bittasi tugashi bilan avtomatik keyingisiga o'tib CPU bo'sh qolishini (idle time) kamaytirgan.",
            "<strong>1960s (Multiprogramming — CTSS, IBM OS/360):</strong> RAM da bir nechta dastur ushlab turiladi; bittasi disk/I/O kutganda CPU darhol ikkinchisini bajaradi — CPU bandligi keskin oshadi!",
            "<strong>1969 (Time-Sharing &amp; UNIX):</strong> Bell Labs da <strong>Ken Thompson va Dennis Ritchie</strong> MULTICS dan soddaroq va modulli <strong>UNIX</strong> ni yaratdi. Interaktiv terminallar, CPU vaqt bo'lagi (time slice), himoyalangan foydalanuvchi hisoblari va fayl ierarxiyasi bugungi Linux, macOS, Android asosiga aylandi.",
            "<strong>1980s–Hozir (PC, Linux &amp; Open Source):</strong> CP/M, MS-DOS (1981), Mac OS (1984), Windows. <strong>1991-yilda Linus Torvalds</strong> bepul va ochiq kodli <strong>Linux</strong> ni yaratdi. Free Software Foundation (FSF) ning <strong>GPL ('copyleft')</strong> litsenziyasi kodni ochiq o'rganish va o'zgartirish huquqini beradi (Closed-source DRM va proprietary tizimlardan farqli o'laroq)."
          ]
        }
      ],
      examTip: "Imtihon uchun aniq farq: 'Kernel' bu doim RAM da ishlaydigan asosiy dastur; 'System program' OS tarkibida kelsa ham yadro ichida emas; 'Batch' da foydalanuvchi bilan jonli muloqot yo'q, 'Time-Sharing' da esa CPU tezkor almashib interaktivlik beradi."
    },
    {
      id: "m2_dualmode_isolation",
      num: "02",
      tag: "L01 + W10 #1 + W12 Q8 (6 Ball!)",
      title: "Dual-Mode (User ↔ Kernel), System Call va User-Space Driver Izolyatsiyasi",
      duration: "9 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Bank Mijozi vs Seyf Xonasi va Alohida Filial",
        text: "Oddiy dastur — bank mijozi (User Mode = 1): u to'g'ridan-to'g'ri seyfga kira olmaydi, kassirga ariza (System Call) beradi. Agar drayverni ham Bank Bosh Seyfi (Kernel Mode = 0) ichiga joylasangiz, drayver bitta xato qilsa butun bank yonadi! Lekin drayverni alohida kioskka (User-Space Driver) chiqarsangiz, u buzilsa ham bank qulamaydi — faqat kioskni qayta ishga tushirasiz!"
      },
      widgets: ["dual_mode", "driver_isolation"],
      sections: [
        {
          heading: "1. Dual-Mode Operation: Apparat Darajasidagi Himoya (Mode Bit)",
          bullets: [
            "OS o'zini va tizim komponentlarini xatoli yoki zararli dasturlardan himoyalash uchun CPU apparatida <strong>Mode Bit</strong> mavjud: <code>1 = User Mode</code> (oddiy cheklangan rejim), <code>0 = Kernel Mode</code> (to'liq vakolatli supervisor/system rejim).",
            "<strong>Privileged Instructions (Imtiyozli buyruqlar):</strong> Xotira chegaralarini o'zgartirish, I/O portlariga to'g'ri yozish, Interrupt larni o'chirish, Hardware Timer ni sozlash — bular <u>faqat Mode Bit = 0</u> da ishlaydi. Agar User Mode dasturi ularni bajarishga urinsa, CPU buni qabul qilmaydi va Hardware Exception (Trap) chiqarib, dasturni o'ldiradi.",
            "<strong>System Call (Tizim Chaqiruvi — W10 #1):</strong> Dastur himoyalangan faylni o'qimoqchi bo'lsa (<code>open/read</code>), to'g'ridan-to'g'ri Mode Bit ni 0 qila olmaydi (bu xavfsizlikni buzardi!). U maxsus <strong>System Call (software trap)</strong> yuboradi -> CPU avtomatik Mode Bit ni <code>1 -> 0</code> ga o'giradi -> Kernel fayl ruxsatini tekshirib o'qiydi -> qaytishda (return) Mode Bit yana <code>1</code> ga tushadi."
          ]
        },
        {
          heading: "2. Hardware Timer: Cheksiz Sikl (Infinite Loop) dan Himoya",
          bullets: [
            "Agar biror foydalanuvchi dasturi <code>while (true) {}</code> sikliga tushib qolsa yoki tizimga qaytishni istamasa, boshqa hech qaysi dastur navbat ololmasdan kompyuter qotib qolardi.",
            "Yechim: OS jarayonni ishga tushirishdan oldin (privileged instruction orqali) <strong>Hardware Timer</strong> hisoblagichini o'rnatadi (masalan, 10 ms). Fizik soat har taktda hisoblagichni kamaytiradi; hisoblagich <code>0</code> ga tushganda avtomatik <strong>Timer Interrupt</strong> chiqadi va boshqaruv yana Kernel ga qaytadi!"
          ]
        },
        {
          heading: "3. W12 Mock Exam Question 8 (6 Ball!): Kernel-Mode vs User-Space Driver",
          bullets: [
            "<strong>Savol stsenariysi:</strong> Ish stansiyasidagi audio drayver ba'zan ishdan chiqadi (crash). Muhandislar uni Kernel-Mode dan User-Space servisga ko'chirmoqchi. Farqi nimada?",
            "<strong>Imtiyoz va Xotira Izolyatsiyasi (3 ball):</strong> <em>Kernel-Mode driver</em> yadro rejimida (<code>Mode Bit = 0</code>) butun yadro xotirasiga to'g'ridan-to'g'ri kiradi — undagi bitta pointer xatosi butun OS ni buzishi mumkin (Kernel Panic / BSOD). <em>User-Space driver</em> esa oddiy rejimda (<code>Mode Bit = 1</code>) o'zining alohida virtual xotira maydonida ishlaydi — agar u qulasa ham, xato faqat shu drayver jarayoni bilan cheklanadi (OS tirik qoladi!).",
            "<strong>Qayta Tiklash va Ishlash Narxi (3 ball):</strong> 1) Nazoratchi jarayon (Supervisor, masalan <code>systemd</code>) user-space drayver to'xtaganini ko'rib, kompyuterni o'chirmasdan <strong>faqat drayver servisini qayta ishga tushirishi</strong> mumkin. 2) <strong>Salbiy narx (Overhead):</strong> Himoya chegarasi (protection boundary) orqali muloqot qilish qo'shimcha <strong>System Call lar, IPC (xabar/ma'lumot nusxalash) va Context Switch</strong> larni talab qiladi, bu esa to'g'ridan-to'g'ri kernel ichidagi chaqiruvdan sekinroq ishlaydi!"
          ]
        }
      ],
      examTip: "W12 Q8 da to'liq 6 ball olish uchun 4 ta kalit so'zni albatta yozing: (1) Kernel mode shared memory & panic risk vs User-space virtual memory isolation, (2) Supervisor restart recovery, (3) Crossing protection boundary cost: Context switches + IPC / extra data copies."
    },
    {
      id: "m3_architecture_io_dma",
      num: "03",
      tag: "L01 Slides 20–37 & SmartArt · W10 #12–13",
      title: "Von Neumann, Interruptlar, I/O Turlari, PC Saqlash va DMA",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Restoran Ofitsianti (Interrupt) vs Yuk Mashinasi (DMA)",
        text: "Sinxron I/O da ofitsiant ovqat pishguncha pechka oldida qimirlamay kutib turadi (CPU bo'sh!). Asinxron Interrupt-driven I/O da ofitsiant buyurtmani berib, boshqa mijozlarga xizmat qiladi — ovqat tayyor bo'lganda qo'ng'iroq chalinadi! DMA esa 1000 ta g'ishtni CPU qo'lida bittama-bitta tashish o'rniga, maxsus kran (DMA Controller) g'ishtlarni to'g'ridan-to'g'ri omborga (RAM ga) tushirib, tugaganda 1 marta signal berishidir."
      },
      widgets: ["interrupt_io", "dma_race"],
      sections: [
        {
          heading: "1. Kompyuter Tizimi Shina (Bus), Kontrollerlar va Bootstrap",
          bullets: [
            "<strong>Umumiy Shina (Common System Bus):</strong> Bitta yoki ko'p CPU lar hamda barcha qurilma kontrollerlari (Disk controller, USB controller, Video adapter) umumiy shina orqali asosiy xotira (RAM) ga ulangan va xotira sikllari uchun raqobatlashadi.",
            "<strong>Controller &amp; Device Driver:</strong> Har bir qurilma kontrollerida kichik <em>local buffer</em> (bufer xotira) va registrlar bor. OS ichida esa har bir kontroller turini tushunuvchi <strong>Device Driver</strong> yozilgan — u apparat va yadro o'rtasida yagona standart interfeys yaratadi.",
            "<strong>Bootstrap Program (Ishga tushish):</strong> Kompyuter yoqilganda ROM/EPROM (Firmware: BIOS/UEFI) dagi boshlang'ich dastur ishga tushadi -> tizimni tekshiradi -> diskdan OS Kernel ni topib RAM ga yuklaydi -> yadro tizim xizmatlarini (<em>system daemons</em>) ishga tushiradi."
          ]
        },
        {
          heading: "2. Interrupt Arxitekturasi: PC va Registrlarni Saqlash (L01 SmartArt & W12 Q1c)",
          bullets: [
            "Zamonaviy OS <strong>interrupt-driven</strong> (uzilishlar boshqaruvida) ishlaydi. Interrupt ikki xil bo'ladi: <strong>Hardware Interrupt</strong> (qurilma tayyor bo'lganda signal yuboradi) va <strong>Software Interrupt / Trap / Exception</strong> (xato, masalan 0 ga bo'lish yoki dasturning System Call so'rovi).",
            "<strong>Interrupt kelganda CPU nima qiladi?</strong> 1) CPU bajarayotgan ishini darhol to'xtatadi; 2) Qaytib kelish uchun <strong>uzilgan buyruqning manzilini (Program Counter — PC) va CPU registrlarini</strong> saqlab qo'yadi (*L01 SmartArt 1 &amp; W10 #13 &amp; W12 Q1c!*); 3) Interrupt turini aniqlab, mos <em>Interrupt Service Routine (ISR)</em> funksiyasiga sakraydi; 4) ISR tugagach saqlangan PC va registrlarni tiklab, dasturni to'xtagan nuqtasidan davom ettiradi!"
          ]
        },
        {
          heading: "3. I/O Bajarish Usullari: Synchronous vs Asynchronous & Device-Status Table",
          bullets: [
            "<strong>1) Synchronous (Waiting) I/O:</strong> I/O boshlangach, CPU foydalanuvchi dasturiga boshqaruvni bermay, I/O tugaguncha <code>wait loop</code> da kutib o'tiradi. Kamchiligi: bir vaqtda faqat 1 ta I/O bajariladi, CPU bekorga band bo'ladi.",
            "<strong>2) Asynchronous (Non-blocking) I/O:</strong> Dastur System Call bilan I/O ni boshlaydi va CPU darhol boshqa ishlarga qaytadi! OS har bir qurilma turi, manzili va holatini (Idle/Busy) maxsus <strong>Device-Status Table</strong> jadvalida kuzatib boradi. Qurilma ishini tugatgach Interrupt yuboradi va OS jadvalni yangilaydi."
          ]
        },
        {
          heading: "4. DMA (Direct Memory Access — W10 Mock #12)",
          bullets: [
            "<strong>Muammo:</strong> Klaviatura uchun har bir harfda (1 baytda) bitta interrupt chiqishi normal. Lekin tezkor SSD sekundiga millionlab bayt uzatganda har baytda CPU to'xtatilsa, CPU hech narsa hisoblay olmay qoladi!",
            "<strong>Yechim (DMA):</strong> CPU kontroller ga faqat boshlang'ich manzil va hajmni beradi. Shundan so'ng <strong>DMA Controller</strong> CPU aralashuvisiz butun ma'lumot blokini to'g'ridan-to'g'ri mahalliy buferdan <strong>RAM ga ko'chiradi</strong>. Faqat butun blok ko'chib bo'lgandagina <u>atigi 1 ta Interrupt</u> beriladi!"
          ]
        }
      ],
      examTip: "W10 Mock Exam #12 & #13 kaliti: DMA = controller dan RAM ga CPU nusxalashisiz blok uzatish; Context Switch & Interrupt da PC (Program Counter) va Registrlar saqlanmasligi — jarayon qaysi qatordan davom etishini yo'qotishiga olib keladi!"
    },
    {
      id: "m4_storage_smp_cluster",
      num: "04",
      tag: "L01 Slides 29–35, 50–74",
      title: "Xotira Ierarxiyasi, Keshlash, SMP/NUMA va Hisoblash Muhitlari",
      duration: "7 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Ish Stoli, Shkaf va Kutubxona Ombori",
        text: "Qo'lingizdagi daftar (Registers) — eng tez, lekin atigi 1 varaq sig'adi. Ish stolingiz (L1–L3 Cache) — tezkor, bir necha daftar qo'yasiz. Xonadagi shkaf (RAM) — katta va qulay, ammo elektr o'chsa (tizim yopilsa) stoldagi qog'ozlar supuriladi (volatile). Shahar arxivi (SSD/HDD) — ulkan va doimiy, lekin borib kelish uzoq vaqt oladi."
      },
      widgets: ["storage_pyramid", "smp_cluster"],
      sections: [
        {
          heading: "1. Saqlash Birliklari (Bit/Byte/Word) va 5 Qatlamli Xotira Ierarxiyasi",
          bullets: [
            "<strong>O'lchov birliklari:</strong> Eng kichik birlik = <strong>bit</strong> (<code>0</code> yoki <code>1</code>). <strong>1 Byte = 8 bits</strong> (CPU ko'pincha baytlar bilan ishlaydi). <strong>Word</strong> = arxitekturaning tabiiy ma'lumot birligi (64-bit CPU da 1 word = 64 bit = 8 bayt). Saqlashda: 1 KB = <code>1,024 B</code>, MB = <code>1024^2</code>, GB = <code>1024^3</code>, TB = <code>1024^4</code>, PB = <code>1024^5</code>. <u>Istisno:</u> Tarmoq tezligi bitlarda (<code>bps / Mbps</code>) beriladi!",
            "<strong>5 ta Asosiy Qatlam (Tezlik ↓ Narx ↓ Hajm ↑):</strong><br>1) <em>Registers:</em> 0.25–0.5 ns, CMOS, ~KB, Kompilyator boshqaradi.<br>2) <em>Cache (L1–L3):</em> 0.5–25 ns, SRAM, ~MB, Apparat boshqaradi.<br>3) <em>Main Memory (RAM):</em> 80–250 ns, DRAM, ~GB, OS boshqaradi (<strong>volatile</strong> — elektr o'chsa o'chadi; CPU bevosita o'qiydigan yagona katta xotira!).<br>4) <em>SSD:</em> ~50,000 ns (0.05 ms), NAND Flash, ~TB, <strong>non-volatile</strong>.<br>5) <em>HDD:</em> ~5,000,000 ns (5 ms), magnit plastinalar (tracks/sectors), ~TB — RAM dan ~50,000 marta sekin!"
          ]
        },
        {
          heading: "2. Caching, Data 'A' Migratsiyasi va Cache Coherency",
          bullets: [
            "<strong>Caching Tamoyili:</strong> Ma'lumot sekin xotiradan vaqtincha tez xotiraga ko'chiriladi. Dastur so'raganda avval kesh tekshiriladi: bor bo'lsa (<em>Cache Hit</em>) — darhol olinadi; yo'q bo'lsa (<em>Cache Miss</em>) — pastdan keshga ko'chirib olinadi. RAM ham disk uchun kesh vazifasini bajaradi!",
            "<strong>Data Migration &amp; Coherency:</strong> Masalan <code>A = A + 1</code> bajarilganda, <code>A</code> diskdan RAM -> Cache -> CPU Register ga ko'chadi va o'zgaradi. Ko'p yadroli (Multiprocessor) tizimda agar CPU-1 o'z keshida <code>A</code> ni o'zgartirsa, CPU-2 keshidagi eski qiymat bilan to'qnashmaslik uchun apparat darajasida <strong>Cache Coherency</strong> (barcha yadrolar eng yangi qiymatni ko'rishi) ta'minlanishi shart!"
          ]
        },
        {
          heading: "3. Ko'p Protsessorli Tizimlar (SMP vs AMP, NUMA) va Klasterlar",
          bullets: [
            "<strong>Multiprocessor Afzalliklari:</strong> 1) Yuqori o'tkazuvchanlik (Throughput), 2) Iqtisodiy samaradorlik (Economy of scale — umumiy RAM/disk ulashish), 3) Ishonchlilik (<em>Graceful degradation</em> — 1 CPU ishdan chiqsa qolganlari sekinroq bo'lsa ham ishlashda davom etadi).",
            "<strong>AMP vs SMP:</strong> <em>Asymmetric Multiprocessing (AMP)</em> — xo'jayin-ishchi modeli, har bir CPU ga bitta maxsus vazifa yuklanadi. <em>Symmetric Multiprocessing (SMP)</em> — barcha CPU lar teng huquqli bo'lib, hamma vazifani bajaradi (Linux/Windows shu usulda!). <strong>Multi-core</strong> = bitta chipda ko'p yadro. <strong>NUMA</strong> da CPU o'z mahalliy RAM siga boshqa CPU RAM idan tezroq kiradi.",
            "<strong>Clustered Systems:</strong> Alohida kompyuterlar SAN tarmoq diskini bo'lishib <em>High Availability</em> beradi. <em>Asymmetric cluster</em> da 1 server faol, 2-si <strong>hot-standby</strong> zaxirada kutadi; <em>Symmetric</em> da hammasi birga ishlaydi va umumiy faylga urilmaslik uchun <strong>Distributed Lock Manager (DLM)</strong> ishlatiladi.",
            "<strong>Cloud Computing:</strong> Public, Private, Hybrid bulutlar; 3 xizmat modeli: <strong>SaaS</strong> (tayyor dastur, masalan Google Docs), <strong>PaaS</strong> (tayyor platforma/DB), <strong>IaaS</strong> (virtual serverlar va disklar, AWS EC2)."
          ]
        }
      ],
      examTip: "Har doim farqlang: RAM volatile (~100 ns) va CPU to'g'ridan-to'g'ri murojaat qiladigan yagona katta xotira; HDD esa ~5 ms va magnit trek/sektorlardan iborat. SMP da barcha CPU teng, AMP da har birida alohida vazifa bor."
    },
    {
      id: "m5_process_threads_debian",
      num: "05",
      tag: "L01 + Debian Lab · W10 #2, #3, #14, #36 & W12 Q1, Q3",
      title: "Jarayonlar, Threadlar, Concurrency vs Parallelism va Debian VM",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Oshpazlar Guruhi (Threads) vs Alohida Oshxonalar (Processes)",
        text: "Dastur (Program) — qog'ozdagi retsept (passiv). Jarayon (Process) — retsept asosida ovqat pishirayotgan alohida oshxona (o'z devori, xom ashyosi va jihozi bor; bittasi yonsa boshqasi buzilmaydi!). Threadlar esa bitta oshxona ichidagi bir nechta oshpazlar: ular muzlatgich va qozonni (Code, Global Data, Heap, Open Files) bo'lishadi, lekin har birining qo'lidagi pichoq va retseptdagi qaysi qadamda turgani (Stack va Register/PC) ALOHIDA!"
      },
      widgets: ["thread_memory", "boot_vm"],
      sections: [
        {
          heading: "1. Multiprogramming vs Multitasking & Jarayon Holatlari (W10 #2 & W12 Q1)",
          bullets: [
            "<strong>Program vs Process:</strong> Program — diskda yotgan passiv bajariluvchi fayl. <strong>Process</strong> — RAM da faol bajarilayotgan dastur birligi; unga CPU, xotira, ochiq fayllar va kelgusi buyruq manzilini ko'rsatuvchi <strong>Program Counter (PC)</strong> kerak.",
            "<strong>W10 #2 &amp; W12 Q1 Holat O'tishlari (State Transitions):</strong><br>• Jarayon disk/tarmoq I/O so'rasa va darhol tugamasa: <strong>Running → Waiting (Blocked)</strong>.<br>• Time-sharing tizimda vaqt kvanti (time quantum) tugasa: <strong>Running → Ready</strong> (pre-emptive scheduling, W12 Sec A #3!).<br>• I/O/tarmoq operatsiyasi tugagach: <strong>Waiting → Ready</strong> (darhol CPU ga emas, Ready navbatiga — chunki CPU ni <strong>Dispatcher / Scheduler</strong> tanlaydi!).<br>• Tayyor jarayon tanlanganda: <strong>Ready → Running</strong>."
          ]
        },
        {
          heading: "2. Threadlar va Concurrency vs Parallelism (W10 #3, #14 & W12 Sec A #2, Q3)",
          bullets: [
            "<strong>Bitta Jarayon Ichidagi Threadlar Nimani Almashadi? (W12 Q3 &amp; W10 #3):</strong><br>• <strong>UMUMIY (Shared):</strong> Dastur kodi (Executable Code/Text), Global o'zgaruvchilar (Data), Dinamik xotira (Heap) va ochiq fayllar jadvali (Open-file table).<br>• <strong>ALOHIDA (Private per thread):</strong> Har bir threadning o'z <strong>Stack</strong> i (mahalliy o'zgaruvchilar va funksiya chaqiruvlari uchun) hamda o'z <strong>Register konteksti va Program Counter (PC)</strong> i bo'ladi! (<em>W12 Sec A #2: Yes — ikkita thread har xil stack ga ega bo'la oladi!</em>).",
            "<strong>Alohida Process vs Thread Afzalligi (W12 Q3c):</strong> Agar ishchi (worker) alohida <em>Process</em> da yursa va qulasa (crash), asosiy dastur omon qoladi (xotira izolyatsiyasi). Lekin natijani orqaga uzatish uchun IPC/Serializatsiya kerak bo'lgani uchun sekinroq/qimmatroq bo'ladi!",
            "<strong>Concurrency vs Parallelism (W10 #14):</strong> <em>Concurrency</em> — bitta CPU yadrosida ikki threadni tez-tez navbatlashib (interleaving) bajarish, shunda ikkalasi bir vaqtda ilgarilab borayotgandek ko'rinadi. <em>Parallelism</em> — ko'p yadroli CPU da ikki ko'rsatmaning aynan bir soniyada jismonan yonma-yon bajarilishi."
          ]
        },
        {
          heading: "3. I/O Subtizimi, Kernel Tuzilmalari, Virtualizatsiya va Debian 13 Server Lab",
          bullets: [
            "<strong>I/O Subtizimi 3 ta tushunchasi:</strong> <em>Buffering</em> (uzatishda vaqtincha yig'ish), <em>Caching</em> (tez xotirada nusxa ushlash), <em>Spooling</em> (sekin qurilma, masalan printer uchun navbat yozish).",
            "<strong>Kernel Ma'lumot Tuzilmalari (`&lt;linux/list.h&gt;`):</strong> Singly/Doubly/Circular Linked List, Binary Search Tree &amp; Red-Black Balanced Tree (<code>O(lg n)</code>), Hash Map (O(1) izlash), Bitmap (<code>n</code> ta resurs band/bo'sh holatini bitlarda saqlash).",
            "<strong>Virtualization vs Emulation:</strong> Boshqa CPU arxitekturasini tarjima qilish = <em>Emulation</em> (sekin). Bir xil x86 CPU da VMM (Hypervisor: VirtualBox) orqali Guest OS ni to'g'ridan-to'g'ri yurgizish = <em>Virtualization</em>.",
            "<strong>Debian 13 Server (No GUI) Lab (W10 #36!):</strong> <code>debian-13.2.0-amd64-netinst.iso</code>, 2 GB RAM, 2 vCPU, 20 GB VDI, NAT.<br>• Paket ro'yxatini yangilash: <code>sudo apt update</code>; Paket o'rnatish (W10 #36): <code>sudo apt install build-essential dkms linux-headers-$(uname -r)</code>.<br>• Guest Additions ISO: <code>sudo mkdir -p /mnt/cdrom && sudo mount /dev/cdrom /mnt/cdrom && sudo ./VBoxLinuxAdditions.run --nox11</code>.<br>• Agar <code>sudo</code> yo'q bo'lsa: <code>apt install sudo -y && usermod -aG sudo &lt;user&gt;</code>; GRUB ekran o'lchami: <code>GRUB_GFXMODE=1024x768</code> + <code>sudo update-grub</code>."
          ]
        }
      ],
      examTip: "Imtihonlarda doimiy tushadi: Threadlar Code/Globals/Open-files ni BO'LISHADI, Stack va Registers/PC esa HAR BIRIDA ALOHIDA! `sudo apt update` faqat ro'yxatni yangilaydi, o'rnatish uchun `sudo apt install ...` ishlatiladi."
    },
    {
      id: "m6_fhs_permissions",
      num: "06",
      tag: "S01 Part D + W10 #34 + W12 Sec A #6 & Q9 (6 Ball!)",
      title: "Linux FHS Katalog Daraxti va Fayl/Katalog Ruxsatlari (r, w, x)",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Xona Eshigi (Directory) vs Xonadagi Kitob (File)",
        text: "Katalog — bu hujjatlar turadigan xona. Fayl esa — stol ustidagi kitob. Kitobni o'qish uchun (File `r`) avval xonaga kirish kaliti (Directory `x`) kerak! Kitobni stol ustidan olib tashlab axlatga otish (`rm`) esa kitobning o'ziga emas, xona inventariga o'zgartirish kiritishdir — shuning uchun faylni o'chirishga ruxsat Faylda emas, XONANING `w` (Directory write) ruxsatida turadi!"
      },
      widgets: ["fhs_explorer", "permissions_lab"],
      sections: [
        {
          heading: "1. Linux FHS (Filesystem Hierarchy Standard) va Navigatsiya",
          bullets: [
            "Windows dagi <code>C:\\</code>, <code>D:\\</code> o'rniga Linux da yagona ildiz <code>/</code> (Root) mavjud. Barcha papka va fayl nomlari <strong>Case-Sensitive</strong> (<code>Test.txt</code> va <code>test.txt</code> — har xil fayl!).",
            "<strong>Muhim Kataloglar:</strong> <code>/</code> (Root ildiz) | <code>/home/&lt;user&gt;</code> (<code>~</code> oddiy foydalanuvchi uyi) | <code>/root</code> (Admin uyi — <code>/</code> emas!) | <code>/etc</code> (tizim konfiguratsiyalari: <code>passwd, fstab, default/grub</code>) | <code>/var/log</code> (server va kernel loglari: <code>syslog, auth.log</code>) | <code>/tmp</code> (hamma yoza oladigan vaqtinchalik joy) | <code>/bin &amp; /usr/bin</code> (buyruqlar) | <code>/mnt</code> (CD-ROM/disk ulash nuqtasi).",
            "<strong>Yo'llar va Navigatsiya:</strong> <em>Absolyut yo'l</em> <code>/</code> dan boshlanadi (<code>/var/log/syslog</code>); <em>Nisbiy yo'l</em> joriy joyga tayanadi (<code>../docs</code>). Buyruqlar: <code>pwd</code>, <code>cd .</code> (shu yer), <code>cd ..</code> (yuqoriga), <code>cd ~</code> (uyga), <code>cd -</code> (oldingi katalogga qaytish!), <code>man &lt;cmd&gt;</code> (<code>/qidiruv</code>, <code>n</code>, <code>q</code>)."
          ]
        },
        {
          heading: "2. Fayl vs Katalog Ruxsatlari (r, w, x) — W12 Sec A #6 & Question 9 (6 Ball!)",
          bullets: [
            "Har bir fayl/katalogda 3 ta toifa uchun ruxsatlar bor: <strong>Owner (u)</strong>, <strong>Group (g)</strong>, <strong>Others (o)</strong>. Har toifada 3 bit: <code>r</code> (4 = Read), <code>w</code> (2 = Write), <code>x</code> (1 = Execute).",
            "<strong>ODDIY FAYLDA nimani anglatadi?</strong><br>• <code>r</code> — fayl matnini o'qish (<code>cat</code>, <code>less</code>). <em>W12 Sec A #6:</em> Read ruxsati avtomatik ravishda tahrirlash (<code>w</code>) ruxsatini BERMAYDI!<br>• <code>w</code> — fayl tarkibini o'zgartirish (edit).<br>• <code>x</code> — faylni dastur sifatida ishga tushirish. <strong>MUHIM (W12 Q9b!):</strong> Oddiy <u>shell skript</u> ni yo'li bilan ishga tushirish uchun <strong>BOTH <code>r</code> va <code>x</code></strong> (<code>r-x = 5</code>) shart, chunki shell avval skript qatorlarini <em>o'qishi</em>, kernel esa <code>x</code> ni ruxsat berishi kerak!",
            "<strong>KATALOGDA (Directory) nimani anglatadi? (W12 Q9a!):</strong><br>• <code>r</code> — katalog ichidagi fayllar nomini o'qish (<code>ls</code>).<br>• <code>x</code> — katalog ichidan o'tish (traverse / <code>cd</code> qilish va nom orqali inode ga yetib borish).<br>• <code>w</code> — katalog jadvaliga <u>yangi fayl qo'shish, nomini o'zgartirish yoki faylni O'CHIRISH (<code>rm</code> / unlink)</u>!",
            "<strong>W12 Question 9c (2 ballik oltin qoida):</strong> Agar guruh (<code>labteam</code>) katalogda <code>r-x</code> va skriptda <code>r-x</code> ruxsatiga ega bo'lsa, ular katalogni ko'radi va skriptni ishga tushiradi, lekin skriptni o'chira/almashtira olmaydi — chunki o'chirish uchun <strong>katalogning o'zida <code>w</code> bit</strong> kerak!"
          ]
        }
      ],
      examTip: "W12 Mock Q9 to'liq javobi: Directory group bits = `r-x` (`r` list uchun, `x` traverse uchun; `w` yo'q!). Script group bits = `r-x` (`r` interpreter o'qishi uchun, `x` ishga tushirish uchun). O'chira olmaslik sababi: unlink/replace operatsiyasi katalogda `w` talab qiladi!"
    },
    {
      id: "m7_inodes_links_logs",
      num: "07",
      tag: "Seminar 01 · Part E & F & Task 4",
      title: "ls -l, Inodelar, Hard vs Soft Linklar va Log Tahlili (less, tail -F)",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Kutubxona Javon Raqami (Inode) vs Qog'oz Eslatma (Symlink)",
        text: "Kutubxona omborida noyob kitob bitta javonda yotibdi (Inode #4821). <strong>Hard Link</strong> — bu katalogda o'sha javon #4821 ga to'g'ridan-to'g'ri yo'llovchi ikkinchi bir xil indeks kartochkasi; birinchisini yirtsangiz ham kitob saqlanadi! <strong>Soft Link</strong> esa 'falon nomli kartochkaga qarang' degan ko'rsatma. Asl kartochka yo'qolsa, soft link havoda osilib qoladi (Broken Link)!"
      },
      widgets: ["inode_links", "log_stream"],
      sections: [
        {
          heading: "1. ls -l 7-Ustuni, Inode Tuzilishi va Hard vs Soft Linklar",
          bullets: [
            "<code>ls</code> bayroqlari: <code>-la</code> (yashirin <code>.bashrc</code> lar), <code>-lh</code> (KB/MB), <code>-ltr</code> (eng yangi fayl eng pastda), <code>-lhS</code> (hajm bo'yicha kattadan kichikka), <code>-i</code> (inode raqami).",
            "<strong>Inode (Index Node):</strong> Linux fayl nomini ma'lumot ichida saqlamaydi! Katalog shunchaki <code>[Nomi → Inode #]</code> jadvalidir. Haqiqiy metama'lumot (ruxsatlar, UID/GID, hajm, sana, <em>link count</em> va disk blok manzillari) <strong>Inode</strong> da turadi.",
            "<strong>Hard Link (<code>ln orig hard</code>):</strong> Xuddi o'sha Inode # ga yangi nom qo'shadi (<code>Link Count = 2</code>). <code>rm orig</code> qilinsa ham fayl o'chmaydi — Link Count <code>1</code> bo'ladi; ma'lumot diskdan faqat <strong>Link Count = 0</strong> bo'lgandagina tozalanadi. Cheklovi: papkalarga va turli partitionlarga qo'yib bo'lmaydi.",
            "<strong>Soft / Symbolic Link (<code>ln -s orig soft</code>):</strong> Yangi Inode bilan <code>l</code> turidagi kichik fayl yaratadi va ichida faqat <em>matnli manzil</em> ni saqlaydi. Asl fayl o'chirilsa <strong>Dangling / Broken Link</strong> ga aylanadi. Kataloglar va partitionlar aro ishlaydi!"
          ]
        },
        {
          heading: "2. Fayl Boshqaruvi (CRUD) va Katta Loglarni Ko'rish",
          bullets: [
            "<code>mkdir -p a/b/c</code> (ichma-ich papkalar), <code>rmdir</code> (faqat bo'sh papka), <code>touch -d '2024-01-01' f</code> (vaqt tamg'asini o'rnatish). <code>cat &gt; f</code> (ustidan yozish) vs <code>cat &gt;&gt; f</code> (oxiriga qo'shish!). <code>cp -r</code>, <code>mv</code> (ko'chirish/qayta nomlash), <code>-i</code> (so'rab tasdiqlash himoyasi).",
            "<strong>Katta Loglarda Xavfsiz O'qish:</strong> <code>cat</code> 5 GB faylni ekranga otib RAM/terminalni qotiradi! O'rniga: <code>head -n 10</code> (boshi), <code>tail -n 20</code> (oxiri), <code>tail -f</code> (inode bo'yicha kuzatish) vs <code>tail -F</code> (nom bo'yicha kuzatish — log rotation dan keyin ham uzilmaydi!).",
            "<strong><code>less</code> vs <code>more</code>:</strong> <code>less</code> faylni to'liq RAM ga yuklamaydi (lazy paging): <code>Space/b</code>, <code>&lt;/&gt;</code> (boshi/oxiri), <code>/so'z</code> (pastga qidiruv), <code>?so'z</code> (tepaga), <code>n</code> (keyingi), <code>Shift+F</code> (jonli tail), <code>q</code> (chiqish). <code>wc -l/-w/-c</code> — qator, so'z va bayt sanash."
          ]
        }
      ],
      examTip: "Seminar Task 4 klassik test: `ln a b` + `ln -s a c` -> `rm a` dan keyin `cat b` ishlaydi (Inode tirik, Links=1), `cat c` esa 'No such file or directory' beradi!"
    },
    {
      id: "m8_find_jobs_mockcheck",
      num: "08",
      tag: "Seminar 01 Part G & H + W10/W12 Mock Tayyorgarlik",
      title: "find Chuqur Qidiruv, Xavfsizlik, Background Jobs & Imtihon Testi",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Avval Ko'z Bilan Ko'r (-ls), Keyin Qaychi Ishlat (-delete)",
        text: "<code>find</code> — butun fayl daraxtining har bir burchagiga kirib chiquvchi robot. Agar shartni sal xato yozib darrov <code>-delete</code> qo'shsangiz, robot muhim fayllarni ham o'chirib yuboradi! Shuning uchun xavfsizlik qoidasi: birinchi marta <code>-ls</code> bilan natijani ko'zdan kechiring, keyin <code>-exec rm -i {} \\;</code> yoki <code>-delete</code> bajaring."
      },
      widgets: ["find_timeline", "bg_jobs"],
      sections: [
        {
          heading: "1. find Qidiruv Qolipi va Bash Wildcard Tuzog'i",
          bullets: [
            "Umumiy shakl: <code>find &lt;boshlash_papkasi&gt; &lt;filtrlar&gt; &lt;amal&gt;</code>. Masalan: <code>find /var/log -name '*.log' 2&gt;/dev/null</code>.",
            "<strong>Nega <code>'*.log'</code> ni qo'shtirnoqda yozish shart?</strong> Agar qo'shtirnoq qo'ymasangiz, Bash shell avval joriy papkadagi fayllarga kengaytirib (globbing) yuboradi va <code>find</code> noto'g'ri ishlaydi! <code>-iname</code> esa katta-kichik harfni ajratmaydi.",
            "<strong>Turi, Hajmi va Xato Yashirish:</strong> <code>-type f</code> (oddiy fayl), <code>-type d</code> (papka), <code>-type l</code> (symlink). <code>-size +100M</code> (100 MB dan katta; <code>-10k</code> kichik). <code>2&gt;/dev/null</code> — tizim papkalarida chiqadigan <em>Permission denied</em> xatolarini (stderr stream 2) axlat qutisiga yo'naltiradi.",
            "<strong>Vaqt (-mtime) va Mantiq:</strong> <code>-mtime -7</code> (oxirgi 7 kun ichida o'zgargan yangi fayllar), <code>-mtime +7</code> (7 kundan oldingi eski fayllar), <code>-mtime 7</code> (aynan 7 kun oldin). <code>-user</code>, <code>-o</code> (OR), <code>!</code> (NOT)."
          ]
        },
        {
          heading: "2. Xavfsiz O'chirish (-ls / -exec) va Background Execution (&, jobs, kill)",
          bullets: [
            "<strong>Dry-Run Oltin Qoidasi:</strong> <code>-delete</code> dan oldin doim <code>find . -name '*.tmp' -ls</code> bajaring. Yoki har bir fayl uchun tasdiq so'raydigan <code>find . -name '*.tmp' -exec rm -i {} \\;</code> dan foydalaning (<code>{}</code> — topilgan fayl; <code>\\;</code> — exec buyrug'ining yakuni).",
            "<strong>Background Execution (Part H):</strong> Uzilmay ishlaydigan buyruq (masalan <code>tail -F /var/log/syslog &amp;</code>) oxiriga <code>&amp;</code> qo'yilsa u <strong>fonda (background)</strong> ishlaydi va terminal sizga darhol bo'shaydi! <code>jobs</code> buyrug'i fon ishlarini (<code>[1] Running</code>) ko'rsatadi; <code>kill %1</code> (yoki <code>kill &lt;PID&gt;</code>) bilan uni to'xtatasiz."
          ]
        }
      ],
      examTip: "Quyidagi 10 ta yakuniy savol aynan W10 va W12 Mock Exam hamda Seminar 1 ning eng nozik nuqtalarini tekshiradi — hammasidan 10/10 olishga harakat qiling!"
    }
  ],

  quickQuiz: [
    {
      q: "[W10 #1] Dastur himoyalangan faylni o'qimoqchi bo'lganda Kernel xizmatini qaysi mexanizm orqali so'raydi?",
      options: [
        "User-space o'zgaruvchini o'zgartirish orqali",
        "System Call (software trap) orqali CPU Mode Bit ni 1 -> 0 ga o'tkazib",
        "CPU scheduling quantum ni kichraytirib",
        "Page-replacement siyosati orqali"
      ],
      correct: 1,
      explain: "System call foydalanuvchi rejimidan (Mode Bit = 1) yadro rejimiga (Mode Bit = 0) xavfsiz o'tishni ta'minlaydi; Kernel esa jarayon ruxsatlarini tekshirgach ma'lumotni beradi."
    },
    {
      q: "[W12 Q8] Audio drayverni Kernel-Mode dan User-Space servisga ko'chirishning eng katta AFZALLIGI va KAMCHILIGI nima?",
      options: [
        "Drayver tezroq ishlaydi, lekin RAM ko'proq yeydi",
        "Drayver qulaganda izolyatsiya tufayli OS buzilmaydi va supervisor uni qayta tushira oladi; lekin himoya chegarasidan o'tish IPC va context-switch kechikishini oshiradi",
        "User-space drayver avtomatik Kernel huquqiga ega bo'ladi",
        "User-space da drayver hech qachon ishdan chiqmaydi"
      ],
      correct: 1,
      explain: "W12 Mock Q8 (6 ball): User-space driver alohida virtual xotirada ishlaydi (crash bo'lsa butun OS qulamaydi va supervisor qayta tushiradi), ammo protection boundary kesib o'tilgani uchun IPC, nusxalash va context-switch xarajati qo'shiladi."
    },
    {
      q: "[W10 #12] Tezkor SSD kontrolleri CPU ishtirokisiz butun blokni to'g'ridan-to'g'ri RAM ga ko'chirib, faqat blok tugaganda 1 marta interrupt berishi nima?",
      options: [
        "Programmed Polling",
        "File Indexing",
        "DMA (Direct Memory Access)",
        "Spooling"
      ],
      correct: 2,
      explain: "DMA kontrolleri CPU sozlashidan so'ng katta ma'lumot blokini to'g'ridan-to'g'ri RAM ga ko'chiradi va CPU ni har baytda bezovta qilmaydi."
    },
    {
      q: "[W10 #2 & W12 Q1] Ishlab turgan jarayon (Running) sekin disk o'qishini kutib qolsa va time quantumi tugaganda qayerga o'tadi?",
      options: [
        "I/O da Running -> Waiting; Quantum tugaganda Running -> Ready",
        "Ikkala holatda ham Running -> Terminated",
        "I/O da Running -> Ready; Quantum tugaganda Running -> Waiting",
        "Ready -> Waiting"
      ],
      correct: 0,
      explain: "Hodisa (disk/tarmoq) kutayotgan jarayon Waiting (Blocked) ga tushadi; vaqt kvanti tugaganda esa u hali ham bajarishga tayyor bo'lgani uchun Ready navbatiga qaytadi."
    },
    {
      q: "[W10 #3 & W12 Sec A #2] Bitta jarayondagi ikkita Thread nimalarni BO'LISHADI va qaysi resurs HAR BIRIDA ALOHIDA?",
      options: [
        "Stack va PC ni bo'lishadi; Code alohida",
        "Hamma narsa alohida, hech narsa bo'lishilmaydi",
        "Code, Global Data, Heap va Open Files umumiy; har bir threadning o'z Stack i va Register/PC konteksti ALOHIDA",
        "Faqat Open Files umumiy"
      ],
      correct: 2,
      explain: "Har bir thread alohida funksiyalar zanjiri va ijro nuqtasiga ega bo'lgani uchun Stack hamda Register/Program Counter i alohida, qolgan jarayon xotirasi esa umumiy bo'ladi."
    },
    {
      q: "[W10 #14] Bitta CPU yadrosida ikki thread navbatlashib (interleaving) bajarilishi nima deb ataladi?",
      options: [
        "Haqiqiy Parallelism",
        "Concurrency (bir vaqtda ilgarilab borish, lekin bir soniyada bitta instruktsiya)",
        "Deadlock",
        "Thrashing"
      ],
      correct: 1,
      explain: "1 yadroda navbatlashib ishlash — Concurrency. Haqiqiy Parallelism (bir vaqtning o'zida ikki instruktsiya bajarilishi) uchun kamida 2 ta CPU yadrosi kerak."
    },
    {
      q: "[W12 Sec A #6 & Q9] Oddiy faylda `r` (Read) ruxsati bor guruh uni o'zgartira oladimi? Qaysi ruxsat faylni `rm` bilan o'chirishni boshqaradi?",
      options: [
        "Ha o'zgartira oladi; faylning x biti o'chirishni boshqaradi",
        "Yo'q (`r` tahrirlash bermaydi!); faylni o'chirish uchun uning ota KATALOGIda `w` (write) ruxsati kerak",
        "Faylning `r` biti o'chirishga ruxsat beradi",
        "Faqat `x` biti o'chirishni hal qiladi"
      ],
      correct: 1,
      explain: "W12 Mock Q9: `r` faqat o'qish beradi. Faylni yaratish, qayta nomlash va o'chirish (`rm`) esa katalog tarkibini o'zgartirish bo'lgani uchun ota katalogdagi `w` bitiga bog'liq!"
    },
    {
      q: "[W12 Q9a-b] `labteam` guruhiga katalogni ko'rish (`ls`) va ichidagi shell skriptni ishga tushirish kerak, lekin tahrirlash/o'chirish TAQIQLANADI. Minimal ruxsatlar qanday?",
      options: [
        "Katalog: rwx (7), Skript: --x (1)",
        "Katalog: r-x (5), Skript: r-x (5)",
        "Katalog: r-- (4), Skript: rwx (7)",
        "Katalog: -wx (3), Skript: r-- (4)"
      ],
      correct: 1,
      explain: "Katalogda `r` (ro'yxatni ko'rish) + `x` (kirib inode ga o'tish), `w` yo'q (o'chira olmaslik uchun). Oddiy shell skriptda esa `r` (shell o'qishi uchun) + `x` (bajarish uchun) shart!"
    },
    {
      q: "[W10 #36] Debian da `sudo apt update` bajarilgandan so'ng `build-essential` paketini o'rnatish buyrug'i qaysi?",
      options: [
        "sudo mkdir build-essential",
        "sudo apt install build-essential",
        "sudo mount build-essential",
        "sudo apt update build-essential"
      ],
      correct: 1,
      explain: "`apt update` faqat paketlar indeksini yangilaydi; paketni yuklab o'rnatish uchun `sudo apt install <paket>` ishlatiladi."
    },
    {
      q: "[Seminar 01] `ln data.txt hlink.txt` va `ln -s data.txt slink.txt` bajarilgach `rm data.txt` qilinsa qaysi biri ishlaydi?",
      options: [
        "Ikkalasi ham ishlamaydi",
        "Faqat slink.txt ishlaydi",
        "hlink.txt ishlaydi (Link Count = 1, Inode saqlanadi); slink.txt broken link bo'ladi",
        "Ikkalasi ham ishlaydi"
      ],
      correct: 2,
      explain: "Hard link to'g'ridan-to'g'ri o'sha Inode # ga bog'langani uchun ma'lumot Link Count 0 ga tushmaguncha diskda saqlanadi; Soft link esa nomi o'chgan yo'lga qarab qolgani uchun ishlamaydi."
    }
  ]
};
