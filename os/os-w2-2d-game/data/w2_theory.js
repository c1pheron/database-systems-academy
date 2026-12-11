// ============================================================================
// WIUT OPERATING SYSTEMS (5COSC041C) — WEEK 2 MUKAMMAL NAZARIY DARSLIK
// Manbalar: L02 OS Services (60 slayd + Summary), S02 Linux Scripting + Answers,
// hamda W10/W12 Mock Exam va Case Studylarga bog'langan chuqur tushuntirishlar
// ============================================================================

window.W2_THEORY_DATA = {
  weekTitle: "Week 2: OS Servislari, System Calls, OS Tuzilmalari, Debugging va Linux Skriptlash",
  subtitle: "Lecture 02 (60 slayd) + Seminar 02 (424 qator) + Jonli Interaktiv Animatsiyalar",
  cwLink: "L02 dagi Monolithic vs Microkernel/Hybrid tuzilmalar W12 Q8 (Driver izolyatsiyasi) bilan bevosita bog'liq; S02 dagi useradd, sticky bit (1775), umask, grep/sed/awk va redirection esa barcha Linux lab va skripting asosidir.",
  modules: [
    // ========================================================================
    // MODUL 01: OS SERVISLARI, SHELL vs GUI, SYSTEM CALLS & PARAMETR UZATISH
    // ========================================================================
    {
      id: "m1_services_syscalls",
      num: "01",
      tag: "L02 Slides 5–26 + S02 Review Q1–Q7",
      title: "OS Servislari, Shell vs Kernel, System Call Jadvali va Parametr Uzatish",
      duration: "12 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Mehmonxona Resepsheni (API & Syscall) vs Xizmat Bo'limlari",
        text: "Siz mehmonxonada xonangizni tozalatish yoki nonushta olish uchun (User Application) to'g'ridan-to'g'ri oshxonaga bostirib kirmaysiz — siz ichki telefonda qisqa raqam berasiz (System Call Number!). Resepshen (System-Call Interface) raqamga qarab qaysi xodim (Kernel Service) borishini topadi, bajaradi va sizga 'OK' yoki 'Xato' javobini qaytaradi."
      },
      sections: [
        {
          heading: "1.1 OS ning 2 Guruh Servislari va Nega Ularni User Dasturga Topshirib Bo'lmaydi?",
          intro: "Operatsion Tizim dasturlar ishlashi uchun muhit va xizmatlar taqdim etadi. L02 5–7-slaydlari va S02 2-savoli bu servislarni ikki guruhga ajratadi: <strong>Foydalanuvchiga yordam beruvchi (User-Helpful)</strong> va <strong>Tizimning o'zi samarali/xavfsiz ishlashini ta'minlovchi (System-Efficiency)</strong> servislar.",
          howItWorks: [
            "<strong>1) User-Helpful (6 ta servis):</strong> <em>User Interface</em> (CLI, GUI, Touch, Batch); <em>Program Execution</em> (RAM ga yuklash, normal/abnormally yakunlash); <em>I/O Operations</em> (fayl/qurilmalarga past darajali murojaat); <em>File-System Manipulation</em> (yaratish, o'chirish, qidirish, ruxsat boshqarish); <em>Communications / IPC</em> (bir kompyuterda yoki tarmoqda <strong>Shared Memory</strong> yoki <strong>Message Passing</strong> orqali almashish); <em>Error Detection</em> (CPU, RAM, disk, dastur xatolarini tutish va debugging).",
            "<strong>2) System-Efficiency (3 ta servis):</strong> <em>Resource Allocation</em> (CPU sikllari, RAM, disk, I/O ni ko'p jarayonlar o'rtasida taqsimlash); <em>Logging / Accounting</em> (kim qancha resurs ishlatganini hisobga olish); <em>Protection &amp; Security</em> (ichki kirish nazorati + tashqi autentifikatsiya).",
            "<strong>S02 Review Q2 — Nega User-Level Dasturlar Bu 5 Servisni Bera Olmaydi?</strong> Oddiy foydalanuvchi dasturlariga: (a) CPU vaqtini adolatli bo'lishga ishonib bo'lmaydi; (b) disk/tarmoq qurilmalariga faqat ruxsati bor paytda tegishiga kafolat yo'q; (c) fayl o'chirishda bo'sh disk bloklarini to'g'ri ozod qilish va ruxsatlarni tekshirishni bajara olmaydi; (d) tarmoq paketlarini boshqa jarayonlarga tegmay marshrutlay olmaydi; (e) disk buzilishi kabi jarayondan tashqari global xatolarni hal qila olmaydi!"
          ],
          realExample: "Brauzerni ochish = <em>Program Execution</em>; PDF saqlash = <em>File-System Manipulation</em>; Printerga chiqarish = <em>I/O Operation</em>; Telegram xabar yuborish = <em>Communications</em>; <code>chmod</code> = <em>Protection</em>.",
          clearDoubt: "<strong>Eslab qoling:</strong> Agar xatolarni har bir oddiy dastur o'zi ushlashi kerak bo'lganida, har bitta kichkina kodga ham minglab qator disk-xato tekshiruvchi kod yozishga to'g'ri kelardi. OS buni markazlashtirib beradi!",
          widget: "os_services_map"
        },
        {
          heading: "1.2 Command Line Interpreter (Shell) vs GUI & Nega Shell Kernel dan Tashqarida?",
          intro: "Foydalanuvchi OS bilan asosan ikki interfeys orqali muloqot qiladi: <strong>CLI (Command Line Interpreter / Shell)</strong> — masalan <code>Bash</code>, <code>Zsh</code>, <code>PowerShell</code>, <code>Command Prompt</code>; hamda <strong>GUI (Graphical User Interface)</strong> — Xerox PARC da ixtiro qilingan, deraza/ikonka/sichqoncha asosida (Windows Desktop, macOS <em>Aqua</em>, Linux <em>GNOME/KDE</em>).",
          howItWorks: [
            "<strong>Shell Buyruqlarni Qanday Bajaradi?</strong> Shell foydalanuvchidan buyruqni oladi va uni ikki usuldan biri bilan bajaradi: (1) <em>Built-in</em> (buyruq kodi Shell ning o'z ichida, masalan <code>cd</code>, <code>export</code>), yoki (2) <em>External Program</em> (buyruq alohida fayl, masalan <code>/bin/ls</code> — Shell yangi jarayon ochib uni ishga tushiradi). External usulning kuchi: yangi buyruq qo'shish uchun Shell ning o'zini o'zgartirish shart emas!",
            "<strong>S02 Review Q7 — Nega Shell Odatda Kernel Ichida Emas, Tashqarisida Yoziladi?</strong><br>1) <em>Security &amp; Stability:</em> Shell murakkab matn tahlil qiladi; unda bug chiqsa butun Kernel qulamaydi.<br>2) <em>Flexibility:</em> Foydalanuvchi xohlagan Shell ni tanlay oladi (Bash, Zsh, Fish) — yadroni qayta kompilyatsiya qilmasdan.<br>3) <em>Simplicity:</em> Kernel faqat asosiy ishlarni qilib kichik va toza qoladi; buyruq interfeysi esa tez-tez yangilanishi mumkin."
          ],
          realExample: "GUI va CLI ikkalasi ham ostidagi aynan bir xil OS Kernel servislariga ulanadi. GUI interaktiv o'rganishga oson, CLI esa skriptlash, avtomatlashtirish va server boshqaruvida tengsiz!",
          clearDoubt: "<strong>Qiziq fakt (L02 Slide 11):</strong> macOS chiroyli 'Aqua' GUI bilan kelsa-da, uning ostida haqiqiy UNIX yadrosi va Terminal shell yotadi; Linux esa asosiy CLI bo'lib, KDE/GNOME kabi ixtiyoriy GUI qo'shish mumkin.",
          widget: "shell_vs_kernel"
        },
        {
          heading: "1.3 API (Win32, POSIX, Java), System-Call Table, WINE & File-Copy Sikli",
          intro: "Dasturchilar odatda to'g'ridan-to'g'ri yalang'och System Call larni chaqirmaydi — buning o'rniga qulay <strong>API (Application Programming Interface)</strong> kutubxonalaridan foydalanadi. Uchta eng mashhur API: <strong>Win32 API</strong> (Windows), <strong>POSIX API</strong> (UNIX, Linux, macOS) va <strong>Java API</strong> (JVM uchun).",
          howItWorks: [
            "<strong>API → Runtime Library → System-Call Interface:</strong> Masalan, C dasturda <code>printf()</code> chaqirsangiz, standart C kutubxonasi (glibc) uni <code>write()</code> tizim chaqiruviga aylantiradi. Har bir system call ga noyob <strong>raqam (system-call number)</strong> berilgan (Linux da <code>read=0, write=1, open=2</code>). <em>System-Call Interface</em> shu raqam bo'yicha ichki jadvaldan Kernel funksiyasini topib chaqiradi va status qaytaradi.",
            "<strong>Fayl Nusxalash (<code>cp a b</code>) Ortidagi O'nlab Syscall lar (L02 Slide 13):</strong> Oddiygina nusxalash aslida: manba nomini olish -> nishon nomini olish -> <code>open(source)</code> (yo'q bo'lsa xato!) -> <code>open/create(dest)</code> (bor bo'lsa so'rash/tozalash) -> sikl ichida <code>read()</code> va <code>write()</code> -> nihoyat <code>close()</code> zanjiridir!",
            "<strong>WINE Qanday Ishlaydi? (L02 Slide 15):</strong> Windows dasturi Linux da ishlashi uchun: <code>Win App → Win32 API call (ReadFile) → WINE tarjimoni → Linux Syscall (read) → Linux Kernel</code>! WINE emulyator emas — u Windows API chaqiruvlarini to'g'ridan-to'g'ri Linux tizim chaqiruvlariga o'giradi."
          ],
          realExample: "Linux kernel kodida <code>fs/read_write.c</code> ichidagi <code>ksys_read(unsigned int fd, char __user *buf, size_t count)</code> funksiyasi Windows dagi <code>Win32 ReadFile()</code> bilan aynan bir xil vazifani bajaradi.",
          clearDoubt: "<strong>Nega API to'g'ridan-to'g'ri syscall dan yaxshi?</strong> Chunki API dasturingizni portativ qiladi (POSIX API da yozilgan kod Linux da ham, macOS da ham qayta kompilyatsiya bo'ladi) va murakkab past darajali detallarni yashiradi.",
          widget: "syscall_table"
        },
        {
          heading: "1.4 System Call ga Parametr Uzatishning 3 Usuli & 6 Turi",
          intro: "Kernel ga faqat 'fayl och' deyish yetarli emas — <em>qaysi fayl, qaysi rejimda, necha bayt?</em> kabi parametrlarni ham uzatish kerak. L02 18–26-slaydlari parametr uzatishning 3 ta usulini hamda tizim chaqiruvlarining 6 ta toifasini beradi.",
          howItWorks: [
            "<strong>1) Registers (Registrlar):</strong> Parametrlar to'g'ridan-to'g'ri CPU registrlariga qo'yiladi. Eng tez va sodda, lekin registrlar soni oz (masalan, 6 ta dan ko'p parametr sig'maydi).",
            "<strong>2) Block or Table in Memory (Xotiradagi Jadval):</strong> Ko'p parametrlar RAM dagi blok/jadvalga yoziladi va CPU registriga faqat <strong>shu blokning manzili (address)</strong> berib yuboriladi! <strong>Linux va Solaris</strong> aynan shu usulni ishlatadi (cheklov yo'q!).",
            "<strong>3) Stack:</strong> Dastur parametrlarni xotira stekiga <em>push</em> qiladi, OS esa stekdan <em>pop</em> qilib oladi (cheklov yo'q).",
            "<strong>6 Ta System Call Toifasi &amp; FreeBSD Ijrosi:</strong> Process control (<code>fork, exec, wait, exit</code>), File management (<code>open, read, write</code>), Device mgmt, Info maintenance (<code>time/date</code>), Communications (<code>pipe, socket, shm</code>), Protection (<code>chmod, chown</code>). Unix/FreeBSD da shell <code>fork()</code> bilan nusxa ochadi, <code>exec()</code> bilan yangi dasturni yuklaydi va <code>exit(0)</code> (xatosiz) yoki <code>exit(&gt;0)</code> (xato kodi) qaytaradi."
          ],
          realExample: "Linux x86_64 da <code>syscall</code> chaqirganda `RAX` ga raqam, `RDI, RSI, RDX` registrlariga esa ilk parametrlar qo'yiladi; agar katta struktur kerak bo'lsa (masalan <code>stat</code>), struktura RAM manzili (pointer) uzatiladi!",
          clearDoubt: "<strong>Imtihon savoli (L02 Slide 18):</strong> 'Qaysi ikki usul uzatiladigan parametrlar soni va uzunligini cheklamaydi?' -> <strong>Memory Block/Table</strong> va <strong>Stack</strong>!",
          widget: "param_passing"
        }
      ],
      examTip: "Modul 01 Kaliti: (1) Shell xavfsizlik/moslashuvchanlik uchun Kernel dan tashqarida; (2) Parametr uzatishda Linux Memory Block/Table va Registers ishlatadi; (3) WINE Win32 API ni Linux syscall ga tarjima qiladi."
    },

    // ========================================================================
    // MODUL 02: LINKER/LOADER, ABI, POLICY/MECHANISM VA 5 OS ARXITEKTURALARI
    // ========================================================================
    {
      id: "m2_linker_structures",
      num: "02",
      tag: "L02 Slides 27–51 · Arxitektura & W12 Q8 Asosi",
      title: "Linker, Loader (ELF), ABI va 5 Ta OS Arxitekturasi",
      duration: "13 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Monolit Zirhli Mashina vs Modulli Konstruktor (LKM / Microkernel)",
        text: "Monolithic Kernel (UNIX) — dvigateli, g'ildiragi va rulini bitta yaxlit metallga payvandlangan poyga mashinasi: juda tez yuradi, lekin bitta detal sinsa butun mashina to'xtaydi! Microkernel — tirkamali modul tizim: har bir xizmat alohida vagoncha (xavfsiz, almashtirish oson), lekin vagonlar orasida yuk tashish (IPC message passing) vaqt oladi!"
      },
      sections: [
        {
          heading: "2.1 System Daemons, Linker & Loader: Source (.c) dan RAM gacha (ELF vs EXE)",
          intro: "Kod yozib kompilyatsiya tugmasini bosganingizda dastur birdan RAM da ishlab ketmaydi! U <strong>Compiler → Linker → Secondary Storage Executable → Loader → Main Memory</strong> zanjiridan o'tishi shart. Shuningdek tizim yoqilganida fonda ishlab turuvchi servislar (<strong>Daemons / Services</strong>) user kontekstida ishga tushadi.",
          howItWorks: [
            "<strong>1) Relocatable Object Files (<code>.o</code>):</strong> Kompilyator manba kodini RAM ning istalgan joyiga moslashuvchan obyekt fayllarga aylantiradi.",
            "<strong>2) Linker &amp; Shared Libraries (<code>.so</code> / <code>.dll</code>):</strong> Linker obyekt fayllarni va kerakli kutubxonalarni bitta bajariluvchi faylga (Linux da <strong>ELF</strong> — Executable and Linkable Format; Windows da <strong>PE / EXE</strong>) birlashtiradi. Zamonaviy tizimlar kutubxonani har bir dastur ichiga nusxalamasdan, <strong>Dynamically Linked Libraries</strong> (Windows da <code>.dll</code>, Linux da <code>.so</code>) orqali RAM ga bir marta yuklab barcha dasturlarga ulashadi!",
            "<strong>3) Loader &amp; Relocation:</strong> Siz dasturni ishga tushirganingizda <strong>Loader</strong> binary faylni diskdan RAM ga joylaydi, <em>Relocation</em> (yakuniy fizik/virtual manzillarni bog'lash) qiladi va CPU ga boshlash nuqtasini beradi."
          ],
          realExample: "Linux terminalda <code>file /bin/ls</code> va <code>readelf -h /bin/ls</code> buyrug'i bilan haqiqiy ELF headerini ko'rish mumkin (L02 Slide 33)!",
          clearDoubt: "<strong>Linker vs Loader farqi:</strong> <em>Linker</em> kompilyatsiya bosqichida diskda turuvchi bitta executable fayl yasaydi; <em>Loader</em> esa dasturni ishga tushirayotganda o'sha faylni RAM ga olib kirib manzillarni moslaydi.",
          widget: "linker_loader"
        },
        {
          heading: "2.2 Nega Bitta OS da Yozilgan Dastur Boshqa OS da Ishlamaydi? (API vs ABI)",
          intro: "Nega Windows dan yuklab olingan <code>game.exe</code> ni Linux da shunchaki ikki marta bosib ochib bo'lmaydi? Chunki har bir operatsion tizimning o'z unikal System Call lari, bajariluvchi fayl formatlari (PE/EXE vs ELF) va eng muhimi — o'z <strong>ABI (Application Binary Interface)</strong> si bor.",
          howItWorks: [
            "<strong>API vs ABI Farqi:</strong> <strong>API</strong> — manba kodi darajasidagi (C/Java) funksiyalar interfeysi. <strong>ABI</strong> — mashina (binary) darajasidagi shartnoma: funksiyalar parametrlarni qaysi registrda berishi, stack qanday tozalanishi, syscall raqamlari va fayl formati qandayligi aynan CPU + OS uchun belgilangan!",
            "<strong>3 Ta Multi-OS Yechim:</strong> 1) <em>Interpreted tillar</em> (Python, Ruby — har bir OS da o'z tarjimoni bor); 2) <em>Virtual Machine</em> (Java — <code>.class</code> bytecode ga yig'ilib har OS dagi JVM da ishlaydi); 3) <em>Recompilation</em> (standart C da yozib, har bir OS va CPU uchun alohida kompilyatsiya qilish)."
          ],
          realExample: "Hatoki ikkalasi ham Apple bo'lsa-da, macOS Intel ilovasi ARM protsessorli eski iPhone da (iOS da) to'g'ridan-to'g'ri ishlamaydi — chunki CPU arxitekturasi va ABI har xil (L02 Slide 49).",
          clearDoubt: "<strong>Qisqa qoida:</strong> API manba kodi portativligini beradi; ABI esa tayyor kompilyatsiya qilingan binary fayl mosligini belgilaydi.",
          widget: "api_vs_abi"
        },
        {
          heading: "2.3 OS Dizayn Oltin Qoidasi: Policy vs Mechanism & Dasturlash Tillari",
          intro: "Operatsion tizim loyihalashda 'User goals' (qulay, ishonchli, tez) va 'System goals' (qo'llab-quvvatlash oson, moslashuvchan, samarali) muvozanatlashtiriladi. Eng muhim muhandislik tamoyili — <strong>Policy (Nima qilish kerak?)</strong> ni <strong>Mechanism (Qanday bajarish kerak?)</strong> dan ajratishdir.",
          howItWorks: [
            "<strong>Mechanism (Qanday?):</strong> Masalan, Hardware Timer va Context Switch mexanizmlari.",
            "<strong>Policy (Nima?):</strong> Masalan, 'Har 100 ms da jarayonni almashtir' yoki 'Yuqori prioritetli jarayonga ko'proq vaqt ber'. Agar siz Policy va Mechanism ni ajratsangiz, ertaga Scheduling siyosatini o'zgartirish uchun yadro mexanizmini boshidan yozishingiz shart bo'lmaydi!",
            "<strong>OS Implementation Tillari:</strong> Eng quyi apparat darajasi = <em>Assembly</em>; Asosiy yadro tanasi = <em>C / C++</em>; Tizim skriptlari = <em>Python, Perl, Bash</em>. Yuqori darajali til (C) portativlikni osonlashtiradi, lekin Assembly dan sal sekinroq bo'lishi mumkin."
          ],
          realExample: "CPU Timer (Mechanism) bir xil qoladi, lekin tizim administratori Linux CFS scheduler parametrlarini (Policy) o'zgartirib tizimni server yoki desktop rejimiga moslay oladi.",
          clearDoubt: "<strong>Imtihonda esda tuting:</strong> <em>Policy = WHAT needs to be done</em>; <em>Mechanism = HOW to do it</em>.",
          widget: "policy_mech"
        },
        {
          heading: "2.4 5 Ta OS Arxitekturasi: Monolithic, Layered, Microkernel (Mach), LKM va Hybrid",
          intro: "L02 ning yuragi (38–51-slaydlar) — OS komponentlari qayerda joylashishi (Kernel Space vs User Space) va qanday bog'lanishiga qarab 5 ta tuzilmani solishtiradi. Bu to'g'ridan-to'g'ri <strong>W12 Q8 (Driver izolyatsiyasi)</strong> ning nazariy asosi!",
          howItWorks: [
            "<strong>1) Simple Structure (MS-DOS):</strong> Qatlamlarga bo'linmagan; dasturlar to'g'ridan-to'g'ri BIOS/apparatga yozishi mumkin edi (xavfsizlik zaif).",
            "<strong>2) Monolithic (Original UNIX / Linux asosi):</strong> Fayl tizimi, CPU scheduler, xotira va drayverlar hammasi <u>bitta yagona Kernel manzil maydonida</u> ishlaydi. <em>Afzalligi:</em> Juda tez (to'g'ridan-to'g'ri funksiya chaqiruvi!). <em>Kamchiligi:</em> Katta yadroning bir joyidagi xato butun tizimni qulatishi mumkin.",
            "<strong>3) Layered Approach (Layer 0 HW .. Layer N UI):</strong> Har qatlam faqat o'zidan pastki qatlam xizmatidan foydalanadi -> dizayn va testlash oson, lekin qatlamlar orasidan o'tish kechikish (overhead) qo'shadi.",
            "<strong>4) Microkernel (Mach):</strong> Yadrodan iloji boricha ko'p xizmatni (fayl tizimi, drayverlar) <strong>User Space</strong> ga chiqaradi; yadroda faqat minimum (IPC, asosiy xotira/scheduling) qoladi va komponentlar <strong>Message Passing</strong> orqali gaplashadi. <em>Afzalligi:</em> Kengaytirish va yangi CPU ga ko'chirish (porting) oson, ishonchli va xavfsiz! <em>Kamchiligi:</em> User ↔ Kernel muloqot (IPC / context switch) narxi tufayli sekinroq!",
            "<strong>5) Modular (LKMs) &amp; Hybrid Systems:</strong> <strong>Linux</strong> — Monolithic + <em>Loadable Kernel Modules (LKMs)</em> (yadroni qayta yig'masdan drayverni dinamik yuklash, obyektga yo'naltirilgan interfeyslar!). <strong>Windows</strong> — Hybrid (asosan monolithic + turli subsystemlar uchun microkernel). <strong>macOS / Darwin</strong> — Hybrid (Aqua/Cocoa + Mach microkernel + BSD UNIX + Kernel Extensions). <strong>Android</strong> — O'zgartirilgan Linux Kernel + WebKit/SQLite/Bionic libc + <em>Dalvik/ART VM</em>!"
          ],
          realExample: "Linux da <code>lsmod</code> buyrug'ini bersangiz ayni damda yadroga dinamik ulangan o'nlab LKM modullarni (masalan <code>vboxguest</code>, <code>ext4</code>) ko'rasiz — modul hali ham Kernel space da yurgani uchun tez, lekin dinamik qo'shilishi bilan moslashuvchan!",
          clearDoubt: "<strong>Microkernel vs LKM farqi:</strong> Microkernel servislarni <em>User Space</em> ga chiqaradi (xavfsiz, lekin IPC sekin); Linux LKMs esa modullarni dinamik ravishda <em>Kernel Space</em> ichiga yuklaydi (juda tez, lekin modulga ishonish shart!).",
          widget: "os_structures"
        }
      ],
      examTip: "Modul 02 Kaliti: (1) ELF (Linux) vs EXE (Windows); (2) Monolithic = tez lekin qiyin izolyatsiya; (3) Microkernel = xavfsiz/portativ lekin message-passing overhead bor; (4) macOS = Mach + BSD + I/O Kit (Hybrid); Linux = Monolithic + LKMs."
    },

    // ========================================================================
    // MODUL 03: KERNEL BUILD, SYSTEM BOOT (BIOS/UEFI -> GRUB) & TRACING/eBPF
    // ========================================================================
    {
      id: "m3_boot_debugging_ebpf",
      num: "03",
      tag: "L02 Slides 52–59 · Qurish, Yuklash & Diagnostika",
      title: "Linux Yadrosini Yig'ish, System Boot (UEFI/GRUB) va Debugging / BCC-eBPF",
      duration: "9 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Samolyotning Qora Qutisi (Dumps) va Jonli Rentgen (strace / eBPF)",
        text: "Dastur yoki OS qulagandan keyin qolgan 'Core Dump / Crash Dump' — bu falokatdan keyin tekshiriladigan qora quti. Lekin `strace`, `perf` va `BCC/eBPF` esa — samolyot havoda uchib ketayotgan paytda ham dvigatel va uchuvchi orasidagi har bir signalni tizimni to'xtatmasdan jonli rentgenda ko'rsatib beruvchi skanerdir!"
      },
      sections: [
        {
          heading: "3.1 Linux Yadrosini Manbadan Yig'ish & System Boot (BIOS/UEFI → GRUB)",
          intro: "L02 52–54-slaydlari operatsion tizim manba kodidan qanday yig'ilishini hamda kompyuter yoqilganda elektr toki birinchi buyruqdan Linux login gacha qanday yetib borishini ko'rsatadi.",
          howItWorks: [
            "<strong>Linux Kernel Yig'ish Bosqichlari (kernel.org):</strong> 1) <code>make menuconfig</code> (apparatga mos yadro parametrlarini tanlash) -> 2) <code>make</code> (asosiy yadro tasviri <strong><code>vmlinuz</code></strong> ni kompilyatsiya qilish) -> 3) <code>make modules</code> (dinamik LKM modullarni yig'ish) -> 4) <code>make modules_install</code> -> 5) <code>make install</code>.",
            "<strong>System Boot (Yuklanish Zanjiri):</strong> Elektr berilganda CPU qat'iy belgilangan ROM manzilidan ish boshlaydi -> <strong>Firmware (eski BIOS yoki zamonaviy UEFI)</strong> apparatni tekshirib yuklash blokini topadi -> <strong>Boot Loader (masalan GRUB)</strong> bir necha disk/kernel/OS dan birini tanlash (yoki muammo chiqqanda <em>Single User Mode</em> da tiklash) imkonini beradi -> tanlangan <code>vmlinuz</code> yadro RAM ga yuklanib ishga tushadi!"
          ],
          realExample: "Week 1 Debian labida GRUB menyusida `c` bosib `videoinfo` ko'rganingiz hamda `/boot/vmlinuz-...` fayllari aynan shu Slide 53–54 nazariyasining amaliy ko'rinishidir!",
          clearDoubt: "<strong>BIOS vs UEFI farqi:</strong> Ikkalasi ham ROM/Flash dagi bootstrap firmware; UEFI esa BIOS ning zamonaviy vorisi bo'lib, katta disklar (GPT), tez yuklash va Secure Boot ni qo'llaydi.",
          widget: "kernel_build_boot"
        },
        {
          heading: "3.2 OS Debugging, Core Dump vs Crash Dump, Profiling & Performance Tuning",
          intro: "Dasturchi hayotida kod yozishdan ko'ra xatoni topish qiyinroq (<em>Kernighan qonuni: 'Debugging kod yozishdan 2 barobar qiyin...'</em>). Tizim to'g'ri ishlasa-da sekin bo'lishi mumkin — shuning uchun Debugging (xato topish) va Performance Tuning (tor bo'yin — bottleneck larni yechish) ajratiladi.",
          howItWorks: [
            "<strong>Loglar:</strong> Tizim va dasturlar xato va hodisalarni log fayllarga yozadi.",
            "<strong>Core Dump vs Crash Dump (MUHIM FARQ!):</strong> Agar oddiy <em>dastur (application)</em> qulasa, OS uning jarayon xotirasini faylga saqlaydi — bu <strong>Core Dump</strong>. Agar <em>Operatsion Tizimning o'zi (Kernel)</em> qulasa, yadro xotirasi saqlanadi — bu <strong>Crash Dump</strong>!",
            "<strong>Profiling &amp; Performance Tuning:</strong> <em>Profiling</em> — tizim qaysi funksiyada ko'p vaqt yo'qotayotganini aniqlash uchun <em>Instruction Pointer (PC)</em> ni vaqti-vaqti bilan o'lchab (sampling) statistik trend chiqarish. Tezkor monitoring uchun Linux da <strong><code>top</code></strong> (Windows da Task Manager) ishlatiladi."
          ],
          realExample: "Serverda CPU 100% ga chiqib qotib qolsa, birinchi qadam — <code>top</code> (yoki <code>htop</code>) ochib qaysi PID eng ko'p CPU/RAM yeyayotganini ko'rishdir.",
          clearDoubt: "<strong>Core vs Crash Dump kaliti:</strong> Application failure -> <strong>Core dump</strong> (process memory); OS failure -> <strong>Crash dump</strong> (kernel memory).",
          widget: "debug_dumps"
        },
        {
          heading: "3.3 Tracing Qurollari: strace, gdb, perf, tcpdump va BCC / eBPF (DTrace)",
          intro: "User-level kod bilan Kernel kod o'rtasidagi murakkab o'zaro ta'sirni oddiy debugger bilan ko'rib bo'lmaydi. L02 57–59-slaydlari Linux da jonli kuzatuv (Tracing) uchun 5 ta asosiy professional qurolni beradi:",
          howItWorks: [
            "<strong><code>strace</code>:</strong> Biror jarayon chaqirayotgan barcha <strong>System Call lar</strong> ni (<code>openat, read, write</code>) va ularning xato kodlarini jonli ko'rsatadi.",
            "<strong><code>gdb</code>:</strong> Manba kodi (source-level) darajasida dasturni qadamma-qadam to'xtatib tekshiruvchi klassik debugger.",
            "<strong><code>perf</code>:</strong> Linux unumdorlik tahlili (CPU sikllari, cache miss, profiling) vositalar to'plami.",
            "<strong><code>tcpdump</code>:</strong> Tarmoq kartasidan o'tayotgan TCP/IP paketlarni ushlab tahlil qiladi.",
            "<strong>BCC (BPF Compiler Collection) &amp; DTrace:</strong> User space va Kernel space hodisalarini bir vaqtda, tizimga zarar bermay dinamik kuzatuvchi kuchli freymvork (masalan <code>disksnoop.py</code> — disk I/O faolligini jonli kuzatadi!)."
          ],
          realExample: "Agar biror dastur 'Permission denied' yoki 'File not found' deb qayerdagi faylni topolmayotganini aytmasa, <code>strace ./myapp 2&gt;&amp;1 | grep ENOENT</code> darhol qaysi yo'lni qidirganini fosh qiladi!",
          clearDoubt: "<strong>Qaysi qurol qachon?</strong> Syscall ko'rish = <code>strace</code>; Tarmoq paketi = <code>tcpdump</code>; CPU profiling = <code>perf</code>; User+Kernel chuqur tracing = <code>BCC / eBPF</code>.",
          widget: "tracing_ebpf"
        }
      ],
      examTip: "Modul 03 Kaliti: (1) make menuconfig -> make (vmlinuz) -> modules -> install; (2) BIOS/UEFI -> GRUB -> Kernel; (3) App failure = Core dump, OS failure = Crash dump; (4) strace (syscalls), perf (performance), BCC/eBPF (user+kernel tracing)."
    },

    // ========================================================================
    // MODUL 04: FOYDALANUVCHILAR BOSHQARUVI (useradd, usermod, /etc/skel)
    // ========================================================================
    {
      id: "m4_user_management",
      num: "04",
      tag: "Seminar 02 · User Management & Broken Account Recovery",
      title: "Linux Foydalanuvchilar Boshqaruvi: useradd, passwd, usermod & /etc/skel",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Yangi Xodimga Guvohnoma, Xona va Tayyor Jihozlar Berish",
        text: "<code>useradd -m</code> bajarilganda tizim avval <code>/etc/passwd</code> daftariga xodim ismini yozadi, unga shaxsiy kabinet (<code>/home/alice</code>) ochadi va omborxonadan (<code>/etc/skel</code> — boshlang'ich <code>.bashrc</code> kabi fayllar) nusxa ko'chirib beradi! Agar <code>-m</code> unutilsa, xodim ishga olingan lekin kabinetsiz ko'chada qolib ketadi (Bob muammosi!)."
      },
      sections: [
        {
          heading: "4.1 adduser vs useradd va /etc/passwd, /etc/shadow, /etc/group, /etc/skel",
          intro: "Linux ko'p foydalanuvchili tizim. Yangi foydalanuvchi qo'shishning ikki yo'li bor: odam uchun interaktiv savollar bilan ishlaydigan <strong><code>sudo adduser</code></strong> va Bash skriptlarda parametrlar bilan bir qatorda ishlatiladigan <strong><code>sudo useradd</code></strong>.",
          howItWorks: [
            "<strong><code>sudo useradd -m -s /bin/bash -G sudo alice</code>:</strong> <code>-m</code> (uy papkasi <code>/home/alice</code> ni yaratish + <code>/etc/skel</code> dan boshlang'ich fayllarni nusxalash); <code>-s /bin/bash</code> (odatiy shell); <code>-G sudo</code> (admin guruhiga qo'shish).",
            "<strong>4 Ta Muhim Tizim Fayli:</strong><br>• <code>/etc/passwd</code> — barcha foydalanuvchilar (UID, GID, uy papka, shell) — hamma o'qiy oladi;<br>• <code>/etc/shadow</code> — shifrlangan parollar (hash) — faqat <code>root</code> o'qiydi!;<br>• <code>/etc/group</code> — barcha guruhlar va a'zolar;<br>• <code>/etc/skel</code> — har bir yangi foydalanuvchi uy papkasiga ko'chiriladigan shablon fayllar (<code>.bashrc</code>, <code>.profile</code>)."
          ],
          realExample: "S02 Case Study 1 (Alice): <code>sudo useradd -m -s /bin/bash -G sudo alice</code> -> <code>sudo passwd alice</code> -> <code>sudo chmod 700 /home/alice</code> (faqat egasiga to'liq ruxsat).",
          clearDoubt: "<strong>Nega oddiy <code>useradd user1</code> xavfli?</strong> Chunki ko'pgina Linux distributivlarida <code>-m</code> bayrog'isiz <code>useradd</code> uy papkasini YARATMAYDI va shell sifatida <code>/bin/sh</code> qo'yib qo'yadi!",
          widget: "user_lifecycle"
        },
        {
          heading: "4.2 passwd, usermod (-aG, -L/-U) va Buzilgan Akkaunt (Bob) ni Tiklash",
          intro: "Mavjud foydalanuvchini o'zgartirish, hisobni vaqtincha bloklash (xavfsizlik tekshiruvida) yoki uy papkasisiz qolgan akkauntni tiklash uchun <code>usermod</code> va <code>passwd</code> ishlatiladi.",
          howItWorks: [
            "<strong><code>sudo passwd alice</code> vs <code>passwd</code>:</strong> <code>sudo</code> bilan boshqa odamning parolini, parametrsiz esa o'zingizning parolingizni o'zgartirasiz.",
            "<strong><code>usermod</code> Oltin Qoidalari:</strong><br>• <code>sudo usermod -aG devteam alice</code> — <strong><code>-a</code> (append)</strong> SHART! Agar <code>-a</code> ni unutsangiz, Alice oldingi <code>sudo</code> kabi boshqa barcha qo'shimcha guruhlardan chiqib ketadi!<br>• <code>sudo usermod -L alice</code> (Lock) va <code>sudo usermod -U alice</code> (Unlock);<br>• <code>sudo usermod -s /bin/bash bob</code> (default shell qo'yish).",
            "<strong>S02 Broken User Recovery (Bob uy papkasisiz yaratilgan):</strong><br>1) <code>sudo mkdir /home/bob</code> -> 2) <code>sudo cp -a /etc/skel/. /home/bob/</code> (<code>.</code> yashirin fayllarni ham olish uchun!) -> 3) <code>sudo chown -R bob:bob /home/bob</code> -> 4) <code>sudo usermod -s /bin/bash bob</code>."
          ],
          realExample: "<code>cp -a /etc/skel/*</code> desangiz nuqta bilan boshlanuvchi <code>.bashrc</code> fayllari qolib ketadi! Shuning uchun S02 yechimida <code>/etc/skel/.</code> ishlatilgan.",
          clearDoubt: "<strong>Eng mashhur administrator xatosi:</strong> <code>usermod -G docker alice</code> deb <code>-a</code> ni tashlab ketish — bu Alice ning <code>sudo</code> huquqini tasodifan o'chirib yuboradi!",
          widget: "skel_repair"
        }
      ],
      examTip: "S02 User Management Kaliti: `useradd -m -s /bin/bash -G sudo`, `/etc/skel/.` nusxalash + `chown -R user:user`, hamda guruh qo'shishda albatta `-aG`!"
    },

    // ========================================================================
    // MODUL 05: CHMOD, CHOWN, STICKY BIT (1775) & UMASK MATEMATIKASI
    // ========================================================================
    {
      id: "m5_sticky_umask",
      num: "05",
      tag: "Seminar 02 · Sticky Bit (1775) & umask + Case Study 3",
      title: "Maxsus Ruxsatlar: Octal chmod, chown, Sticky Bit va umask",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Umumiy E'lonlar Taxtasi (Sticky Bit) & Zavod Qolipi (umask)",
        text: "Jamoa papkasi (<code>/srv/project</code>) — bu ofisdagi umumiy e'lonlar taxtasi: hamma o'z varag'ini yopishtira oladi (<code>w</code> ruxsat bor), lekin <strong>Sticky Bit (1xxx)</strong> tufayli boshqaning varag'ini yirtib tashlay olmaydi — har kim faqat O'ZINIKINI o'chira oladi! <code>umask</code> esa yangi varaq chiqaradigan zavod qolipidan qaysi ruxsatlarni kesib tashlashni belgilaydi."
      },
      sections: [
        {
          heading: "5.1 chmod (Oktal & Simvolik), chown va Sticky Bit (chmod 1775 / +t)",
          intro: "Week 1 da oddiy <code>r=4, w=2, x=1</code> ni ko'rgan edik. Week 2 da esa ko'p foydalanuvchili jamoaviy papkalarni himoyalash uchun <strong>4-raqam — Sticky Bit (1)</strong> va egalikni almashtiruvchi <code>chown</code> qo'shiladi.",
          howItWorks: [
            "<strong><code>chmod</code> &amp; <code>chown</code>:</strong> <code>chmod 700 secret</code> (faqat egasiga <code>rwx</code>); <code>chmod +x script.sh</code>; <code>sudo chown root:devteam /srv/project</code> (ega = <code>root</code>, guruh = <code>devteam</code>).",
            "<strong>Muammo:</strong> Umumiy jamoa papkasiga hamma fayl qo'sha olishi uchun guruhga <code>rwx (7)</code> berish kerak. Lekin esingizda bo'lsa (W12 Q9!), katalogdagi <code>w</code> biti foydalanuvchiga <em>boshqa birovning</em> faylini ham <code>rm</code> qilish huquqini berib qo'yadi!",
            "<strong>Yechim — Sticky Bit (<code>chmod +t</code> yoki <code>1xxx</code>):</strong> Katalogga Sticky Bit qo'yilsa (masalan <code>chmod 1775 /srv/project</code> yoki <code>/tmp</code> da <code>1777</code>), oxirgi belgida <code>t</code> paydo bo'ladi (`drwxrwxr-t`). Endi guruh a'zolari fayl yarata oladi, lekin har bir foydalanuvchi <u>faqat o'zi yaratgan faylni</u> o'chira oladi (yoki katalog egasi/root)!"
          ],
          realExample: "S02 Case Study 3: <code>sudo chown root:devteam /srv/project</code> va <code>sudo chmod 1775 /srv/project</code> -> egasi va devteam to'liq kiradi, others faqat o'qiydi, va hech kim birovning faylini o'chira olmaydi!",
          clearDoubt: "<strong>Qachon <code>T</code> (katta) va <code>t</code> (kichik)?</strong> Agar `others` da `x` bo'lsa kichik <code>t</code> (masalan `1775`), `x` bo'lmasa katta <code>T</code> ko'rinadi.",
          widget: "sticky_bit_lab"
        },
        {
          heading: "5.2 umask Matematikasi: Fayl (666 - mask) vs Katalog (777 - mask)",
          intro: "Har safar <code>touch yangi.txt</code> yoki <code>mkdir yangi_papka</code> deganingizda Linux ularga qaysi ruxsatlarni berishini <strong><code>umask</code></strong> belgilaydi. Ko'p talabalar 'umask = beriladigan ruxsat' deb adashadi; aslida <strong><code>umask</code> — OLIB TASHLANADIGAN (chegiriladigan) ruxsatlar niqobi!</strong>",
          howItWorks: [
            "<strong>Maksimal Boshlang'ich Ruxsatlar:</strong> Yangi <strong>Kataloglar</strong> uchun baza = <code>777 (rwxrwxrwx)</code>; Yangi <strong>Fayllar</strong> uchun xavfsizlik sababli avtomatik <code>x</code> berilmaydi, shuning uchun baza = <code>666 (rw-rw-rw-)</code>!",
            "<strong>Formula:</strong> <code>Yakuniy Ruxsat = Baza &amp; (~umask)</code> (har bir raqamdan ayirib chiqing!):<br>• <strong><code>umask 022</code> (Standart):</strong> Fayl = <code>666 - 022 = 644 (rw-r--r--)</code>; Katalog = <code>777 - 022 = 755 (rwxr-xr-x)</code>.<br>• <strong><code>umask 002</code> (S02 Case Study 3 — Jamoa rejimi):</strong> Fayl = <code>666 - 002 = 664 (rw-rw-r--)</code>; Katalog = <code>777 - 002 = 775 (rwxrwxr-x)</code>.<br>• <strong><code>umask 027</code> (Maxfiy):</strong> Group dan <code>w</code> (2) olinadi, Others dan hamma <code>rwx</code> (7) olinadi -> Fayl <code>640</code>, Katalog <code>750</code>!"
          ],
          realExample: "<code>umask -S</code> buyrug'i hozirgi niqobni harflarda (masalan <code>u=rwx,g=rx,o=rx</code>) ko'rsatadi; parametrsiz <code>umask</code> esa <code>0022</code> chiqaradi.",
          clearDoubt: "<strong>Muhim test tuzog'i:</strong> Agar <code>umask 001</code> bo'lsa, faylda allaqachon <code>x</code> bo'lmagani uchun <code>666</code> dan `1` ayrilganda <code>665</code> BO'LMAYDI — bitma-bit niqob tufayli fayl <code>666</code> qoladi!",
          widget: "umask_calc"
        }
      ],
      examTip: "S02 Case Study 3 Kaliti: Jamoa bir-birining faylini o'chirmasligi uchun `chmod 1775` (Sticky Bit); Yangi fayllar `664` va papkalar `775` bo'lishi uchun `umask 002`!"
    },

    // ========================================================================
    // MODUL 06: I/O REDIRECTION, PIPES & BASH SKRIPTLASH ASOSLARI
    // ========================================================================
    {
      id: "m6_io_bash_basics",
      num: "06",
      tag: "Seminar 02 Part 5 + OS W2 Terminal Skripting",
      title: "I/O Oqimlar (0/1/2), Pipes (|) va Bash Skriptlash Asoslari",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Zavod Konveyeri (Pipe) va Ikki Xil Chiqish Quvuri (stdout vs stderr)",
        text: "Har bir Linux buyrug'ining 3 ta quvuri bor: Kirish (<code>0: stdin</code> — klaviatura), Oddiy natija chiqishi (<code>1: stdout</code> — mahsulot) va Xatolar chiqishi (<code>2: stderr</code> — brak qutisi!). <code>|</code> (Pipe) mahsulot quvurini keyingi buyruqning kirishiga ulaydi; <code>2&gt;/dev/null</code> esa brak/xato xabarlarini axlatga tashlaydi!"
      },
      sections: [
        {
          heading: "6.1 stdin (0), stdout (1), stderr (2), Redirection & Pipes (|)",
          intro: "Linux falsafasi: kichik, bitta ishni zo'r bajaradigan buyruqlarni Redirection va Pipe (<code>|</code>) orqali birlashtirib kuchli avtomatlashtirish qurish.",
          howItWorks: [
            "<code>&gt;</code> (<code>1&gt;</code>): Oddiy chiqishni faylga ustidan yozish (overwrite). <code>&gt;&gt;</code>: Fayl oxiriga qo'shish (append). <code>&lt;</code>: Kirishni fayldan olish.",
            "<code>2&gt;</code>: Faqat xatolarni (stderr) faylga yozish (<code>2&gt;/dev/null</code> — ruxsat xatolarini yashirish).",
            "<code>&amp;&gt; file</code> yoki <code>&gt; file 2&gt;&amp;1</code>: Ham oddiy natijani (1), ham xatolarni (2) BITTA faylga birlashtirish! (Diqqat: <code>2&gt;&amp;1</code> oxirida yoziladi!).",
            "<code>cmd1 | cmd2</code> (Pipe): <code>cmd1</code> ning <code>stdout</code> natijasini diskka yozmasdan to'g'ridan-to'g'ri <code>cmd2</code> ning <code>stdin</code> iga uzatadi (masalan <code>ps aux | grep sshd</code>)."
          ],
          realExample: "S02 misoli: <code>cat auth.log auth.log.1 yoq_fayl &gt; ~/auth.full 2&gt;&gt;~/errors.txt</code> — mavjud loglarni bitta faylga jamlab, topilmagan fayl xatosini alohida <code>errors.txt</code> ga yozadi!",
          clearDoubt: "<strong>Klassik tuzoq:</strong> <code>cmd 2&gt;&amp;1 &gt;out.txt</code> NOTO'G'RI — avval stdout faylga yo'naltirilishi (<code>&gt;out.txt</code>), keyin stderr o'sha joyga qo'shilishi (<code>2&gt;&amp;1</code>) kerak!",
          widget: "io_streams"
        },
        {
          heading: "6.2 Bash Skriptlash Asoslari: Shebang, O'zgaruvchilar, Exit Code ($?) & Shart/Sikllar",
          intro: "Bir nechta buyruqni har kuni qo'lda terish o'rniga ularni <code>.sh</code> skript fayliga yozib avtomatlashtiramiz.",
          howItWorks: [
            "<strong>Shebang &amp; Bajarish:</strong> Faylning eng birinchi qatori <code>#!/bin/bash</code> bo'lishi shart — u Kernel ga bu skriptni aynan Bash bilan ishga tushirishni aytadi. So'ng <code>chmod +x script.sh</code> va <code>./script.sh</code>.",
            "<strong>O'zgaruvchilar &amp; Qo'shtirnoq:</strong> <code>NAME=\"Ali\"</code> (tenglik atrofida <u>bo'sh joy bo'lmasligi shart!</u>). <code>\"$NAME\"</code> o'zgaruvchi qiymatini ochadi, <code>'$NAME'</code> esa harfma-harf <code>$NAME</code> deb oladi!",
            "<strong>Maxsus Parametrlar:</strong> <code>$0</code> (skript nomi), <code>$1, $2</code> (argumentlar), <code>$#</code> (argumentlar soni), <code>$?</code> (oxirgi buyruqning exit statusi: <code>0 = Muvaffaqiyat</code>, <code>!=0 = Xato</code>!).",
            "<strong>Shart &amp; Sikl:</strong> <code>if [ -f \"$1\" ]; then echo \"Bor\"; else echo \"Yo'q\"; fi</code>; hamda <code>for f in *.log; do wc -l \"$f\"; done</code>."
          ],
          realExample: "<code>NAME = \"Ali\"</code> yozsangiz Bash xato beradi — chunki u <code>NAME</code> ni buyruq deb o'ylaydi! To'g'ri yozilishi: <code>NAME=\"Ali\"</code>.",
          clearDoubt: "<strong>Exit Code qoidasi (L02 Slide 26 ham tasdiqlaydi):</strong> Linux/UNIX da `0` = xatosiz tugash, `1..255` = xato kodi (C/Python dagi boolean False/True bilan aralashtirmang!).",
          widget: "bash_script_trace"
        }
      ],
      examTip: "Modul 06 Kaliti: `2>/dev/null` xatolarni yashiradi, `>file 2>&1` ikkala oqimni birlashtiradi; Bash da `=` yonida bo'sh joy qo'yilmaydi va `$? == 0` muvaffaqiyatni bildiradi."
    },

    // ========================================================================
    // MODUL 07: GREP, REGEX, SORT, UNIQ, CUT, SED & AWK KONVEYERI
    // ========================================================================
    {
      id: "m7_text_regex_awk",
      num: "07",
      tag: "Seminar 02 · Grep, Regex (-E), Cut, Sed, Awk & Apache Logs",
      title: "Matn Tahlili Konveyeri: grep, Regex, sort, uniq, cut, sed va awk",
      duration: "9 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Log Konveyeri (Filter -> Kes -> Tartibla -> Sana)",
        text: "100,000 qatorlik Apache logini qo'lda o'qib bo'lmaydi. <code>grep</code> — kerakli qatorlarni elakdan o'tkazadi; <code>cut/awk</code> — ustunni kesib oladi; <code>sed</code> — matnni o'zgartiradi; <code>sort | uniq -c | sort -nr</code> esa egizaklarni yonma-yon qo'yib sanab, eng ko'p hujum qilgan Top IP larni yuqoriga chiqaradi!"
      },
      sections: [
        {
          heading: "7.1 grep & Extended Regex (-E) Bilan Log Forensikasi",
          intro: "<code>grep</code> (Global Regular Expression Print) — fayllar ichidan matn yoki murakkab naqshlarni (Regex) izlovchi eng muhim administrator quroli.",
          howItWorks: [
            "<strong>Asosiy Bayroqlar:</strong> <code>-i</code> (katta-kichik farqsiz), <code>-r</code> (rekursiv papkalardan), <code>-l</code> (faqat fayl nomlari), <code>-v</code> (teskarisi: mos KELMAGAN qatorlar!), <code>-n</code> (qator raqami), <code>-c</code> (soni), <code>-o</code> (faqat mos kelgan qismni chiqarish), <code>-B n / -A n / -C n</code> (oldin/keyin n qator kontekst).",
            "<strong>Extended Regex (<code>grep -E</code>) Qoidalari:</strong><br>• <code>.</code> (istalgan 1 ta belgi) | <code>^</code> (qator boshi) | <code>$</code> (qator oxiri)<br>• <code>*</code> (0 yoki ko'p marta) | <code>+</code> (1+ marta, <code>-E</code> shart) | <code>?</code> (0 yoki 1 marta)<br>• <code>{n,m}</code> (n dan m martagacha, masalan <code>[0-9]{6}</code>)<br>• <code>[a-z]</code> (diapazon) | <code>[^0-9]</code> (raqam EMAS — qavs ichidagi <code>^</code> inkor!) | <code>(cron|systemd)</code> (guruh + OR).",
            "<strong>S02 Apache Top 5 IP Formulasi:</strong> <code>grep -oE \"^[0-9.]+\" apache_logs.txt | sort | uniq -c | sort -nr | head -5</code>!"
          ],
          realExample: "S02 Log Case Study: <code>grep -B 2 -A 2 \" HTTP/1.1\\\" 500\" apache_logs.txt</code> — 500 server xatosi chiqishidan oldingi va keyingi 2 qator sababini ko'rsatadi.",
          clearDoubt: "<strong>Eng ko'p uchraydigan xato:</strong> <code>uniq</code> faqat <u>yonma-yon turgan</u> bir xil qatorlarni o'chiradi! Shuning uchun <code>uniq -c</code> dan oldin ALBATTA <code>sort</code> qilish shart.",
          widget: "grep_regex_lab"
        },
        {
          heading: "7.2 sort, uniq, cut, sed (Stream Editor) va awk",
          intro: "Loglardan aniq ustunlarni ajratib olish, o'zgartirish yoki ustunlar bo'yicha hisoblash uchun <code>cut</code>, <code>sed</code> va <code>awk</code> ishlatiladi.",
          howItWorks: [
            "<strong><code>sort</code> &amp; <code>uniq</code>:</strong> <code>sort -n</code> (sonli), <code>sort -nr</code> (teskari sonli); <code>uniq -c</code> (takror soni), <code>uniq -u</code> (faqat 1 martalik), <code>uniq -d</code> (faqat takrorlar).",
            "<strong><code>cut</code>:</strong> <code>cut -d: -f1,7 /etc/passwd</code> — <code>:</code> ajratuvchi bo'yicha 1- va 7-ustunni kesadi; <code>cut -c1-10</code> — 1–10-belgilarni oladi.",
            "<strong><code>sed</code> (Oqim Tahrirlagich):</strong> <code>sed 's/old/new/g' file</code> (barcha uchrashlarni almashtirish, <code>-i</code> bilan faylning o'zida saqlash!); <code>sed '3d'</code> (3-qatorni o'chirish); <code>sed -n '5,10p'</code> (faqat 5–10-qatorlarni chop etish).",
            "<strong><code>awk</code> (Ustun Dasturlash Tili):</strong> <code>awk -F: '{print $1}' /etc/passwd</code>; <code>awk '$3 &gt; 50' file</code> (3-ustun 50 dan katta qatorlar); <code>awk '{sum+=$1} END {print sum}'</code> (1-ustun yig'indisini hisoblash!); <code>awk 'NR==5'</code> (5-qator)."
          ],
          realExample: "<code>df -h</code> chiqishidagi faqat fayl tizimi va band foizini ko'rish: <code>df -h | awk '{print $1, $5}'</code>!",
          clearDoubt: "<strong>cut vs awk farqi:</strong> <code>cut</code> bir nechta ketma-ket bo'sh joylarni bitta ajratuvchi deb tushunmaydi; <code>awk</code> esa avtomatik ravishda har qanday bo'sh joy/tab larni chiroyli ajratadi!",
          widget: "cut_sed_awk"
        }
      ],
      examTip: "Modul 07 Kaliti: `+ ? {} () |` uchun `grep -E` kerak; `uniq` dan oldin doim `sort`; `sed -i 's/a/b/g'` faylda saqlaydi; `awk -F: '{print $1}'` ustunni oladi."
    },

    // ========================================================================
    // MODUL 08: DISK (df/du), TAR/ZIP, VIM/NANO VA W2 YAKUNIY QUIZ
    // ========================================================================
    {
      id: "m8_disk_tar_vim_quiz",
      num: "08",
      tag: "Seminar 02 · Disk Emergency, Arxivlash, Vim & W2 Yakuniy Test",
      title: "Disk Nazorati (df/du), tar/zip Arxivlash, Vim & Yakuniy Tekshiruv",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Umumiy Xotira Hisoblagichi (df) vs Xonama-Xona Tarozi (du)",
        text: "Serveringiz diski to'lib qoldi! Avval <code>df -h</code> bilan qaysi disk bo'limi 100% ga yetganini ko'rasiz. So'ng <code>du -sh /var/* | sort -h</code> bilan qaysi papka eng og'ir (katta) ekanini tarozida o'lchab topasiz, va nihoyat <code>tar -cvzf</code> bilan eski loglarni arxivlab siqib joy ochasiz!"
      },
      sections: [
        {
          heading: "8.1 Disk Emergency (df -hT, du -sh) va Arxivlash (tar, zip, unzip)",
          intro: "S02 'Disk Space Emergency' vazifasi har bir Linux adminining kundalik ishi: bo'sh joyni tekshirish, eng katta papkani topish va zaxira arxiv yaratish.",
          howItWorks: [
            "<strong><code>df</code> vs <code>du</code>:</strong> <code>df -hT</code> — barcha ulangan fayl tizimlari (partition) hajmi, turi va bo'sh joyini ko'rsatadi. <code>du -sh /var/* | sort -h</code> — har bir papka ichidagi fayllar jami hajmini inson tushunadigan formatda (<code>-h</code>) tartiblab chiqaradi!",
            "<strong><code>tar</code> Bayroqlari (<code>c / x / t / v / z / f</code>):</strong><br>• Arxiv yaratish &amp; gzip siqish: <code>tar -cvzf backup.tar.gz *.txt</code> (<code>c</code>=create, <code>v</code>=verbose, <code>z</code>=gzip, <code>f</code>=file nomi).<br>• Ichini ko'rish: <code>tar -tvf backup.tar.gz</code>.<br>• Chiqarish (Extract): <code>tar -xvzf backup.tar.gz -C /home/docs</code> (<code>x</code>=extract, <code>-C</code>=qaysi papkaga).",
            "<strong><code>zip</code> &amp; <code>unzip</code>:</strong> <code>zip files.zip *.txt</code>, ko'rish <code>unzip -l files.zip</code>, ochish <code>unzip files.zip -d ./Downloads/</code>."
          ],
          realExample: "S02 Disk Emergency 3 qadami: 1) <code>df -h</code> -> 2) <code>du -sh /var/* | sort -h</code> -> 3) <code>find /var -type f -name \"*.log\" -size +100M</code>.",
          clearDoubt: "<strong>Eng keng tarqalgan xato:</strong> <code>tar -cvfz archive.tar.gz</code> deb <code>f</code> dan keyin z yozish! <code>-f</code> har doim OXIRIDA bo'lishi shart, chunki uning ortidan darhol arxiv fayl nomi keladi.",
          widget: "tar_disk_sim"
        },
        {
          heading: "8.2 Vim Modal Tahrirlash va Nano Qisqa Yo'llari",
          intro: "Serverda GUI bo'lmaganda konfiguratsiya fayllarini (<code>/etc/default/grub</code> kabi) terminal muharrirlarida tahrirlaysiz: boshlang'ichlar uchun qulay <strong>Nano</strong> va har bir tizimda bor kuchli <strong>Vim</strong>.",
          howItWorks: [
            "<strong>Nano:</strong> <code>nano filename</code> -> tahrirlash -> <code>Ctrl + O</code> (yozish/saqlash) + Enter -> <code>Ctrl + X</code> (chiqish).",
            "<strong>Vim 2 ta Rejimi:</strong> Boshlanganda u <em>Normal Mode</em> da ochiladi (yozib bo'lmaydi, faqat buyruq!).<br>• Yozish uchun: <code>i</code> (Insert Mode) -> matn yozish -> <code>ESC</code> (Normal Mode ga qaytish).<br>• Saqlash / Chiqish: <code>:wq</code> (saqlab chiqish), <code>:q!</code> (saqlamay majburan chiqish!).<br>• Tezkor buyruqlar: <code>gg</code> (boshi), <code>G</code> (oxiri), <code>dd</code> (qatorni o'chirish/kesish), <code>yy</code> (nusxalash), <code>p</code> (qo'yish), <code>u</code> (Undo), <code>Ctrl+r</code> (Redo), <code>/so'z</code> + <code>n/N</code> (qidiruv)."
          ],
          realExample: "Vim da qamalib qolganda qutulishning yagona yo'li: avval <strong><code>ESC</code></strong> bosing (Insert rejimidan chiqish uchun), so'ng <code>:q!</code> terib Enter bosing!",
          clearDoubt: "<strong>Nega Vim da klaviatura harf yozmaydi?</strong> Chunki Vim Normal Mode da ochiladi! Yozish uchun avval <code>i</code> (Insert) tugmasini bosish kerak.",
          widget: "vim_modal_sim"
        }
      ],
      examTip: "Quyidagi 10 ta yakuniy savol Lecture 02 va Seminar 02 ning eng muhim nuqtalarini tekshiradi!"
    }
  ],

  quickQuiz: [
    {
      q: "Nega Command Line Interpreter (Shell: bash, zsh) odatda OS Kernel ning ichida emas, tashqarisida alohida tizim dasturi sifatida yoziladi?",
      options: [
        "Chunki Shell CPU registrlariga kira olmaydi",
        "Xavfsizlik/barqarorlik (shell bugi yadroni qulatmaydi), moslashuvchanlik (xohlagan shell ni almashtirish) va yadroni sodda saqlash uchun",
        "Shell faqat GUI bor kompyuterlarda ishlaydi",
        "Kernel C tilida emas, Bash da yozilgani uchun"
      ],
      correct: 1,
      explain: "S02 Review Q7: Shell foydalanuvchi bilan ishlab tez-tez o'zgaradi; uni tashqarida saqlash Security/Stability, Flexibility va Simplicity beradi."
    },
    {
      q: "Linux va Solaris da System Call ga juda ko'p (registrlarga sig'maydigan) parametrlar qaysi usul bilan uzatiladi?",
      options: [
        "Faqat CPU registrlari orqali",
        "Parametrlarni RAM dagi Memory Block / Table ga yozib, uning manzilini registrda uzatish orqali",
        "BIOS ROM orqali",
        "TCP/IP tarmoq paketi orqali"
      ],
      correct: 1,
      explain: "L02 Slide 18–19: Registers soni cheklangan; Memory Block/Table (Linux & Solaris) va Stack esa parametrlar sonini cheklamaydi."
    },
    {
      q: "Windows dasturlarini Linux da ishlatishga yordam beruvchi WINE qanday ishlaydi?",
      options: [
        "Butun x86 CPU ni sekin emulyatsiya qiladi",
        "Win32 API chaqiruvlarini qayta amalga oshirib, ularni to'g'ridan-to'g'ri Linux System Call lariga tarjima qiladi",
        "Windows.exe ni Java bytecode ga aylantiradi",
        "Dual-boot orqali Windows ni yuklaydi"
      ],
      correct: 1,
      explain: "L02 Slide 15: Win app -> Win API call -> Wine -> Linux API/syscall -> Linux kernel."
    },
    {
      q: "Microkernel (Mach) arxitekturasining Monolithic (UNIX/Linux) ga nisbatan asosiy AFZALLIGI va KAMCHILIGI qaysi?",
      options: [
        "Juda tez, lekin kengaytirish qiyin",
        "Yadro kichik bo'lgani uchun xavfsiz, ishonchli va portativ; lekin User-Space servislar o'rtasida Message Passing (IPC) kechikishi bor",
        "Barcha drayverlar Kernel Mode=0 da yuradi",
        "Dynamic Loadable Kernel Modules (LKM) ishlatadi"
      ],
      correct: 1,
      explain: "L02 Slide 43 (va W12 Q8 bilan bog'liq!): Microkernel servislarni user space ga olib xavfsizlik va moslashuvchanlik beradi, ammo IPC/context-switch overhead keltirib chiqaradi."
    },
    {
      q: "Kompilyatsiyadan so'ng obyekt fayllarni (.o) yagona ELF bajariluvchi faylga birlashtiruvchi va ishga tushirishda uni RAM ga joylab manzillarni moslovchi komponentlar qaysilar?",
      options: [
        "Assembler va Compiler",
        "Linker (executable ELF yaratadi) va Loader (RAM ga yuklab relocation qiladi)",
        "GRUB va UEFI",
        "strace va gdb"
      ],
      correct: 1,
      explain: "L02 Slide 31–32: Source -> Compiler -> Object -> Linker -> Executable (ELF/EXE) -> Loader -> Main Memory."
    },
    {
      q: "Dastur (Application) ishdan chiqqanda vs OS Kernel ishdan chiqqanda qanday xotira fayllari saqlanadi?",
      options: [
        "Ikkalasida ham Crash dump",
        "Ilova qulaganda Core dump (process xotirasi); OS qulaganda Crash dump (kernel xotirasi)",
        "strace va tcpdump",
        "Makefile va vmlinuz"
      ],
      correct: 1,
      explain: "L02 Slide 55: Failure of application -> Core dump; OS failure -> Crash dump."
    },
    {
      q: "Jamoa umumiy papkasi `/srv/project` da a'zolar yangi fayl qo'sha olishi, lekin BOSHQA BIROVNING faylini o'chira olmasligi uchun qaysi ruxsat qo'yiladi?",
      options: [
        "chmod 777 /srv/project",
        "chmod 1775 /srv/project (Sticky Bit +t)",
        "umask 777",
        "chmod 644 /srv/project"
      ],
      correct: 1,
      explain: "S02 Case Study 3: Sticky Bit (1xxx) papkadagi har kim faqat o'z faylini o'chira olishini ta'minlaydi."
    },
    {
      q: "`umask 002` o'rnatilganda yangi yaratilgan oddiy FAYL va KATALOG ruxsatlari qanday bo'ladi?",
      options: [
        "Fayl: 644, Katalog: 755",
        "Fayl: 664, Katalog: 775",
        "Fayl: 775, Katalog: 664",
        "Fayl: 600, Katalog: 700"
      ],
      correct: 1,
      explain: "S02 Case Study 3: Fayl bazasi 666 - 002 = 664 (rw-rw-r--); Katalog bazasi 777 - 002 = 775 (rwxrwxr-x)."
    },
    {
      q: "Apache logidan eng ko'p so'rov yuborgan TOP-5 IP manzilni sanab chiqaruvchi to'g'ri pipeline qaysi?",
      options: [
        "grep -oE '^[0-9.]+' log | uniq -c | head -5",
        "grep -oE '^[0-9.]+' log | sort | uniq -c | sort -nr | head -5",
        "cut -f1 log | uniq | tail -5",
        "sed 's/IP//' log | wc -l"
      ],
      correct: 1,
      explain: "S02 Answer #10: `uniq -c` ishlashi uchun avval `sort` shart! Keyin `sort -nr` (kamayish tartibida) va `head -5`."
    },
    {
      q: "Vim muharririda o'zgartirishlarni saqlamasdan majburan chiqish va fayldagi barcha 'old' so'zlarini 'new' ga o'zgartirib faylni joyida yangilovchi `sed` buyrug'i qaysi?",
      options: [
        "Vim: :wq ; sed: sed 's/old/new/' f",
        "Vim: ESC -> :q! ; sed: sed -i 's/old/new/g' f",
        "Vim: Ctrl+X ; sed: awk 'old/new' f",
        "Vim: dd ; sed: grep -v old f"
      ],
      correct: 1,
      explain: "Vim da Normal rejimga `ESC` bilan o'tib `:q!` saqlamay chiqadi; `sed -i 's/.../.../g'` esa barcha mosliklarni (`g`) faylning o'zida (`-i`) almashtiradi."
    }
  ]
};
