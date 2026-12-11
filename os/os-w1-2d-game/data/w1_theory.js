// ============================================================================
// WIUT OPERATING SYSTEMS (5COSC041C) — WEEK 1 MUKAMMAL NAZARIY DARSLIK
// Chuqur tushuntirish (Savol Qolmaydigan Darajada) + 20 ta Jonli Animatsiya
// Manbalar: L01 (81 slayd + SmartArt), W10/W12 Mock Examlar, Debian Lab, S01
// ============================================================================

window.W1_THEORY_DATA = {
  weekTitle: "Week 1: Operatsion Tizimlar Arxitekturasi, Dual-Mode, Interruptlar, Xotira va Linux",
  subtitle: "Har bir tushuncha noldan chuqur tushuntirilgan + 20 ta jonli interaktiv animatsiya",
  cwLink: "Nazariy 1–4 modullar Final Exam (60%) va W10/W12 Mock savollarining asosini tashkil qiladi; 5–8 modullar esa Linux amaliy terminal va CW1 (40%) poydevoridir.",
  modules: [
    // ========================================================================
    // MODUL 01: OS MOHIYATI, 4 QATLAM, NUQTAI NAZARLAR, TARIX VA OPEN-SOURCE
    // ========================================================================
    {
      id: "m1_os_foundations",
      num: "01",
      tag: "Nazariya Pillar 1 · L01 Slides 1–19, 75–76",
      title: "Operatsion Tizim Nima? 4 Qatlam, Kernel, Tarix va Open-Source",
      duration: "12 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Katta Shaharning Elektr Tarmog'i va Bosh Dispetcheri",
        text: "Kompyuterning protsessori (CPU), tezkor xotirasi (RAM) va diski (SSD) — xuddi elektr stansiyasi va yo'llarga o'xshaydi. Agar sizning brauzeringiz, o'yiningiz va Telegram ingiz to'g'ridan-to'g'ri diskning bir xil joyiga yozsa, bitta dastur boshqasining faylini o'chirib yuboradi! Operatsion Tizim (OS) — har bir dasturga alohida xavfsiz maydon ajratib beradigan, navbat belgilaydigan va qoidabuzarni to'xtatadigan bosh dispetcherdir."
      },
      sections: [
        {
          heading: "1.1 Operatsion Tizim Ta'rifi va Kompyuterning 4 Ta Qatlami",
          intro: "<strong>Operatsion Tizim (OS)</strong> — bu kompyuter foydalanuvchisi (yoki amaliy dasturlar) hamda apparat ta'minoti (Hardware) o'rtasida vositachi (intermediary) bo'lib xizmat qiluvchi tizim dasturidir. OS ning ikkita bosh texnik ta'rifi bor: birinchidan, u <strong>Resource Allocator (Resurs Taqsimlovchi)</strong> — chunki bir vaqtda o'nlab dastur bitta CPU va RAM ni talashadi, OS esa ularga ziddiyatsiz navbat va xotira ajratadi. Ikkinchidan, u <strong>Control Program (Nazorat Dasturi)</strong> — dasturlarning bajarilishini kuzatib, apparatga zarar yetishining va xatolarning oldini oladi.",
          howItWorks: [
            "<strong>1-qatlam — Hardware (Apparat):</strong> CPU, Main Memory (RAM), SSD/HDD disklar, tarmoq kartasi. Bular faqat 0 va 1 signallari hamda mashina buyruqlarini bajaradi, lekin 'fayl' yoki 'oyna' nimaligini bilmaydi.",
            "<strong>2-qatlam — Operating System Kernel (Yadro):</strong> Kompyuter yoqilgan soniyadan o'chguncha RAM da <u>doimiy ishlab turadigan yagona asosiy dastur</u> — aynan shu Kernel dir. Dasturlar apparatga faqat Kernel orqali murojaat qiladi.",
            "<strong>3-qatlam — System Programs &amp; Middleware:</strong> OS bilan birga yetkazib beriladigan, lekin yadro ichiga kirmaydigan yordamchi dasturlar (<code>ls</code>, <code>bash</code>, kompilyatorlar) hamda dasturchilar uchun tayyor servislar qatlami — <strong>Middleware</strong> (ma'lumotlar bazasi, multimedia, 3D grafika dvigatellari).",
            "<strong>4-qatlam — Application Programs (Amaliy Dasturlar):</strong> Oxirgi foydalanuvchi ishlatadigan dasturlar (Chrome, VS Code, Telegram, Word). Ular doim OS xizmatlariga tayanadi."
          ],
          realExample: "Masalan, Python da <code>open('test.txt').read()</code> yozganingizda: Python (Application) -> C kutubxonasi (Middleware/System Lib) -> Linux Kernel (<code>read()</code> System Call) -> SSD Driver &amp; Controller (Hardware) zanjiri ishlaydi.",
          clearDoubt: "<strong>Savol tug'ilishi mumkin:</strong> <em>'Brauzer yoki terminal (bash) ham OS ning ichida keladi-ku, ular Kernel hisoblanadimi?'</em><br><strong>Javob:</strong> YO'Q! L01 10-slaydda aniq ta'kidlangan: <u>faqat doim RAM da yadro sifatida ishlaydigan yagona dastur</u> Kernel dir. Terminal (<code>bash</code>), fayl menejer va <code>ls</code> kabi buyruqlar — System Programs, brauzer esa Application Program hisoblanadi.",
          widget: "os_layers"
        },
        {
          heading: "1.2 User View vs System View: Har Xil Qurilmalarda OS Maqsadi",
          intro: "Operatsion tizimdan nima kutilishi kim qarayotganiga bog'liq (User View vs System View). Ish stoli (PC) da o'tirgan talaba OS dan chiroyli interfeys va tezlik xohlaydi — CPU ning 80% bo'sh yotgani bilan ishi yo'q. Aksincha, katta serverda (Mainframe) yuzlab foydalanuvchi ulangan: bu yerda OS ning bosh maqsadi — bitta ham CPU va RAM siklini isrof qilmay hammani adolatli xizmat bilan ta'minlashdir.",
          howItWorks: [
            "<strong>Shaxsiy Kompyuter (Workstation/Laptop):</strong> Bir kishi foydalanadi -> <em>Convenience &amp; Performance</em> birinchi o'rinda, lekin baribir tarmoq serverlari resurslaridan ham foydalanadi.",
            "<strong>Shared Computer (Mainframe / Server):</strong> Ko'p foydalanuvchilar resurs talashadi -> OS qat'iy <em>Resource Utilization</em> (maksimal bandlik) va foydalanuvchilar o'rtasida himoyani ta'minlaydi.",
            "<strong>Mobil Qurilmalar (Smartfon / Planshet):</strong> Kichik RAM va batareya sababli <em>resource-poor</em> hisoblanadi -> OS sensorli ekran, ovoz tanish qulayligi va <strong>batareya tejash</strong> (fon jarayonlarini cheklash) ga moslashtiriladi.",
            "<strong>Embedded (O'rnatilgan Tizimlar):</strong> Avtomobil dvigateli, kir yuvish mashinasi, printer -> ekrani ham yo'q, deyarli inson aralashuvisiz, qat'iy vaqt ichida boshqaruv ishini bajaradi."
          ],
          realExample: "Shuning uchun iOS/Android da fon ilovalari tezda 'uxlatib' qo'yiladi (batareya uchun), Linux Serverda esa Apache/PostgreSQL 24/7 maksimal unumdorlikda ishlashi uchun grafik interfeys (GUI) umuman o'rnatilmaydi!",
          clearDoubt: "<strong>Eslab qoling:</strong> OS ning universal bitta maqsadi yo'q — Desktop da qulaylik, Serverda resurs unumdorligi, Mobilda batareya va qulaylik, Embedded da esa inson aralashuvisiz barqarorlik ustuvordir.",
          widget: "os_viewpoints"
        },
        {
          heading: "1.3 OS Evolyutsiyasi: ENIAC dan Batch, Multiprogramming, UNIX (1969) va Linux (1991) gacha",
          intro: "Bugungi zamonaviy operatsion tizimlar qanday qilib shunchalik aqlli bo'lib qolganini tushunish uchun 5 ta tarixiy bosqichni ko'rish shart. Har bir bosqich bitta katta og'riqli muammoni — <strong>qimmatbaho CPU ning bo'sh kutib qolishini</strong> hal qilish uchun ixtiro qilingan.",
          howItWorks: [
            "<strong>1) 1940–1950s (No OS — ENIAC):</strong> OS yo'q edi. Dasturchi mashina kodini perfokartalarga teshik qilib yozar, butun kompyuterni soatlab egallar edi. Karta almashtirilguncha CPU 85% vaqt bekor yotardi.",
            "<strong>2) 1950–1960s (Batch Processing — IBM 7094):</strong> Operator o'xshash vazifalarni to'plab berardi; kichik monitor dastur bitta ish tugashi bilan keyingisini avtomatik yuklardi. Lekin dastur printer yoki magnit lentadan ma'lumot kutsa, CPU hali ham to'xtab qolardi.",
            "<strong>3) 1960s (Multiprogramming — CTSS 1961, IBM OS/360 1964):</strong> Inqilobiy g'oya! RAM da bir vaqtda bir nechta tayyor dastur saqlanadi. Agar Job-1 diskdan fayl o'qishni kutib qolsa, OS o'sha millisekunddayoq CPU ni Job-2 ga beradi! Shu tariqa CPU bo'sh qolishi keskin kamaydi.",
            "<strong>4) 1969 (Time-Sharing &amp; UNIX):</strong> Batch tizimda foydalanuvchi dasturini berib ertasi kuni javob olardi (interaktivlik yo'q edi). Bell Labs da <strong>Ken Thompson va Dennis Ritchie</strong> murakkab MULTICS o'rniga oddiy, modulli <strong>UNIX</strong> ni yaratdi: CPU har bir foydalanuvchiga juda qisqa vaqt bo'lagi (<em>time slice</em>) berib, hammaning terminaliga bir zumda javob qaytaradigan bo'ldi!",
            "<strong>5) 1980s–Hozir (PC, Mobile &amp; Linux):</strong> CP/M, MS-DOS (1981), Mac OS (1984 GUI), Windows 95 (1995, 32-bit). <strong>1991-yilda Linus Torvalds</strong> UNIX tamoyillari asosida bepul va ochiq kodli <strong>Linux</strong> yadrosini yozdi. Bugun Linux superkompyuterlardan Android telefonlargacha hamma joyda ishlaydi."
          ],
          realExample: "UNIX da yaratilgan 'hamma narsa fayl', daraxtsimon fayl tizimi va foydalanuvchi himoyasi g'oyalari bugun macOS (BSD UNIX yadrosi), Linux (Debian/Ubuntu/Kali) va Android da aynan o'zidek saqlanib qolgan!",
          clearDoubt: "<strong>Eng ko'p chalkashtiriladigan farq:</strong> <em>Multiprogramming</em> ning maqsadi — CPU ni maksimal band qilish (CPU waiting ga tushganda boshqa ishga o'tish). <em>Time-Sharing (Multitasking)</em> esa uning mantiqiy davomi bo'lib, maqsadi — foydalanuvchiga tez interaktiv javob (&lt; 1 sekund) berishdir!",
          widget: "os_history"
        },
        {
          heading: "1.4 Free & Open-Source OS (FSF/GPL) vs Proprietary (Closed-Source)",
          intro: "L01 75–76-slaydlari operatsion tizimlarni o'rganishda nega bugun imkoniyatlar mislsiz kengligini tushuntiradi: ilgari Windows yoki eski UNIX kodlari qulflangan (faqat binary formatda) edi, talaba tizim ichkarisida nima bo'layotganini faqat taxmin qilardi. <strong>Free Software Foundation (FSF)</strong> tomonidan boshlangan ochiq kod harakati (GNU GPL 'copyleft' litsenziyasi) esa tizimning to'liq C/Assembly manba kodini hamma uchun ochib berdi.",
          howItWorks: [
            "<strong>Proprietary / Closed-Source:</strong> Foydalanuvchi faqat kompilyatsiya qilingan tayyor <code>.exe / binary</code> faylni oladi; ichki kodni ko'rish, o'zgartirish va tarqatish DRM hamda litsenziya bilan taqiqlangan (masalan, Windows).",
            "<strong>Free Software (FSF — GNU/GPL):</strong> Kodni o'qish, o'zgartirish va tarqatish erkinligi — ammo 'copyleft' qoidasiga ko'ra o'zgartirilgan versiya ham ochiq kodli bo'lib qolishi shart (masalan, Linux Kernel).",
            "<strong>Open-Source (BSD / MIT / Apache):</strong> Tijoriy maqsadda ham kodni ishlatishga ruxsat beruvchi ochiq litsenziyalar (masalan, FreeBSD — hatto macOS yadrosining bir qismi shundan olingan!)."
          ],
          realExample: "VirtualBox (bepul open-source VMM) yoki VMware Player yordamida siz bir nechta kompyuter sotib olmasdan bitta laptopda yuzlab ochiq kodli Linux tizimlarini (Debian, Kali, Ubuntu) ishlatib, ularning haqiqiy kernel kodini ko'rishingiz mumkin.",
          clearDoubt: "<strong>Muhim nozik farq:</strong> 'Free software' faqat tekin degani emas ('erkinlik' — source code ni ko'rish va o'zgartirish huquqi); 'Open-source' va 'Free software' ikki xil falsafiy oqim tomonidan himoya qilinadi (L01 Slide 75).",
          widget: "gnu_oss_compare"
        }
      ],
      examTip: "Modul 01 Exam Kaliti: (1) Kernel = doim RAM da ishlaydigan yagona dastur; (2) Multiprogramming CPU bandligini, Time-sharing interaktivlikni oshiradi; (3) UNIX 1969 Bell Labs (Thompson & Ritchie), Linux 1991 (Linus Torvalds)."
    },

    // ========================================================================
    // MODUL 02: DUAL-MODE, SYSTEM CALL, TIMER, DRIVER ISOLATION & SECURITY
    // ========================================================================
    {
      id: "m2_dualmode_security",
      num: "02",
      tag: "Nazariya Pillar 2 · L01 Slides 42–44, 53 & W10 #1, W12 Q8 (6 Ball!)",
      title: "Dual-Mode Himoyasi, System Call, Timer va Driver Izolyatsiyasi",
      duration: "13 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Samolyot Saloni (User) vs Uchuvchilar Kabinasi (Kernel)",
        text: "Samolyotda 200 ta yo'lovchi (User Apps) bor, lekin dvigatel dastagini (Privileged Instructions) faqat uchuvchi (Kernel) bosa oladi — kabina eshigi qulflangan (Mode Bit)! Agar biror yo'lovchiga suv kerak bo'lsa, u kabinaga bostirib kirmaydi, tugmani bosib styuardessaga so'rov beradi (System Call). Agar dasturni kabina ichiga kirgizsangiz (Kernel-Mode Driver), uning bitta xatosi butun samolyotni qulatadi; alohida bo'limda bo'lsa (User-Space Driver), faqat o'sha xizmat to'xtaydi!"
      },
      sections: [
        {
          heading: "2.1 Dual-Mode Operation: Apparat Darajasidagi Mode Bit (1 ↔ 0) va System Call",
          intro: "Agar kompyuterda barcha dasturlar bir xil huquqqa ega bo'lsa, bitta xato yozilgan talaba dasturi boshqa dasturning RAM xotirasini yoki butun operatsion tizimning o'zini buzib tashlashi mumkin edi. Shu sababli CPU apparatining ichida maxsus bitta bit — <strong>Mode Bit</strong> yaratilgan. U ayni daqiqada protsessor kimning kodini bajarayotganini (oddiy dasturmi yoki Kernelmi) qat'iy ajratib turadi.",
          howItWorks: [
            "<strong>User Mode (Mode Bit = 1):</strong> Oddiy dasturlar shu rejimda ishlaydi. Ular faqat o'zlariga ajratilgan virtual xotirada arifmetik/mantiqiy amallarni bajara oladi. Diskka to'g'ridan-to'g'ri murojaat qilish, interruptni o'chirish yoki Mode Bit ni 0 ga o'zgartirish qat'iyan TAQIQLANADI.",
            "<strong>Kernel Mode / Supervisor Mode (Mode Bit = 0):</strong> OS yadrosi ishlaydigan imtiyozli rejim. Barcha <strong>Privileged Instructions</strong> (xotira jadvalini o'zgartirish, I/O portlarni boshqarish, Hardware Timer sozlash, <code>HLT</code>) faqat shu yerda ishlaydi.",
            "<strong>System Call (User → Kernel xavfsiz o'tish — W10 #1):</strong> Dastur himoyalangan faylni o'qimoqchi bo'lsa, maxsus <code>trap / syscall</code> buyrug'ini bajaradi -> CPU apparati Mode Bit ni <code>1 → 0</code> ga o'zgartiradi -> Kernel jarayonning fayl ruxsatlarini tekshirib ma'lumotni o'qiydi -> natijani berib, <code>return</code> vaqtida Mode Bit ni yana <code>1</code> ga tushiradi.",
            "<strong>Illegal Instruction (Qoidabuzarlik):</strong> Agar User Mode dasturi privileged buyruqni o'zboshimchalik bilan bajarishga urinsa, CPU buni qonunga zid deb topadi va darhol Kernel ga <em>Trap (Exception)</em> yuboradi -> Kernel zararli dasturni majburan to'xtatadi."
          ],
          realExample: "Linux da <code>strace ls</code> buyrug'ini yurgizib ko'rsangiz, oddiygina <code>ls</code> ekranga chiqishidan oldin Kernel ga o'nlab <code>openat()</code>, <code>getdents64()</code>, <code>write()</code> kabi System Call lar yuborishini ko'rasiz!",
          clearDoubt: "<strong>Eng muhim savol (L01 Slide 42):</strong> <em>'Nega oddiy dastur o'z kodida Mode Bit = 0 deb yozib olib Kernel bo'lib olmaydi?'</em><br><strong>Javob:</strong> Chunki Mode Bit ni o'zgartiruvchi buyruqning o'zi ham <strong>Privileged Instruction</strong> dir! Uni faqat hardware <code>trap/interrupt</code> paytida CPU ning o'zi 0 qila oladi.",
          widget: "dual_mode"
        },
        {
          heading: "2.2 Hardware Timer: Cheksiz Sikl (Infinite Loop) va Resurs Monopoliyasidan Himoya",
          intro: "Tasavvur qiling, bir dasturda tasodifan <code>while (true) { x++; }</code> cheksiz sikl yozib qo'yildi va u birorta System Call ham chaqirmayapti. Agar OS da taymer bo'lmasa, bu bitta dastur CPU ni 100% abadiy egallab oladi — sichqoncha ham, klaviatura ham, boshqa hech bir dastur ham ishlamay qoladi!",
          howItWorks: [
            "<strong>1-qadam (Taymerni o'rnatish):</strong> OS jarayonni CPU ga yuborishdan oldin (Kernel Mode = 0 da) apparatdagi <strong>Timer Counter</strong> ga ma'lum son (masalan, 10 millisekund) yuklaydi. Taymerni o'zgartirish — privileged instruction!",
            "<strong>2-qadam (Fizik soat kamaytirishi):</strong> Jarayon User Mode ga o'tib ishlayotganida, kompyuterning kvars soati har taktda taymer hisoblagichini 1 taga kamaytirib boradi.",
            "<strong>3-qadam (Counter == 0 → Interrupt):</strong> Hisoblagich nolga yetishi bilan taymer majburiy <strong>Hardware Interrupt</strong> beradi! Mode Bit avtomatik <code>0</code> (Kernel) ga o'tadi.",
            "<strong>4-qadam (Nazoratni qaytarish):</strong> OS bu jarayonning vaqti tugaganini ko'rib, uning kontekstini saqlaydi va CPU ni boshqa tayyor jarayonga beradi (yoki limitdan oshgan bo'lsa to'xtatadi)."
          ],
          realExample: "Linux da aynan shu Hardware Timer interrupt (masalan sekundiga 250–1000 marta: <code>CONFIG_HZ</code>) tufayli siz <code>while True: pass</code> Python kodini yurgizganingizda ham kompyuteringiz qotmaydi va terminalda <code>Ctrl+C</code> bosib uni to'xtata olasiz!",
          clearDoubt: "<strong>Savol:</strong> <em>'Foydalanuvchi dasturi taymerni o'chirib qo'ya olmaydimi?'</em><br><strong>Javob:</strong> Yo'q! Taymer registri ham faqat Kernel Mode (0) da o'zgartiriladigan privileged apparat resursidir.",
          widget: "timer_loop"
        },
        {
          heading: "2.3 W12 Mock Exam Question 8 (6 Ball!): Kernel-Mode vs User-Space Driver Izolyatsiyasi",
          intro: "W12 Qog'oz Imtihonining eng muhim nazariy savollaridan biri (6 ball): Ish stansiyasida audio drayver tez-tez ishdan chiqmoqda (crash). Muhandislar uni Kernel-Mode dan alohida <strong>User-Space servis</strong> ga ko'chirmoqchi. Bu qarorning xavfsizlik, tiklanish va tezlik jihatdan oqibatlari qanday?",
          howItWorks: [
            "<strong>1) Imtiyoz va Xotira Kirishi (Privilege &amp; Memory Access — 3 ball):</strong> <em>Kernel-Mode driver</em> Mode Bit = 0 da ishlaydi va butun yadro xotirasiga hamda apparatga to'g'ridan-to'g'ri, himoyasiz kiradi — drayverdagi bitta noto'g'ri pointer yoki xotira xatosi butun yadro strukturalarini buzib, <strong>butun OS ni qulatadi (Kernel Panic / Blue Screen)</strong>. Aksincha, <em>User-Space driver</em> oddiy Mode Bit = 1 da o'zining alohida, izolyatsiyalangan virtual manzil maydonida ishlaydi: agar u xato qilib qulasa ham, faqat shu drayver jarayoni o'ladi, OS yadrosi va qolgan ilovalar mutlaqo zarar ko'rmaydi!",
            "<strong>2) Tiklash Mexanizmi (Supervisor Recovery — 1.5 ball):</strong> User-space drayver to'xtaganda tizimdagi nazoratchi jarayon (Supervisor, masalan <code>systemd</code>) drayver chiqib ketganini sezadi va kompyuterni qayta yuklamasdan (reboot qilmasdan) <strong>audio servisni darhol qayta ishga tushirib</strong> ovozni tiklaydi.",
            "<strong>3) Ishlash Narxi (Performance Cost — 1.5 ball):</strong> Xavfsizlik bepul kelmaydi! Audio ma'lumotlarni user-space drayverga yuborish va undan apparatga uzatish har safar <strong>himoya chegarasini (protection boundary) kesib o'tishni</strong> talab qiladi: bu qo'shimcha <strong>System Call lar, IPC (Inter-Process Communication / xabar nusxalash) va Context Switch</strong> larni keltirib chiqarib, kechikish (latency) va CPU sarfini oshiradi."
          ],
          realExample: "Real hayotda zamonaviy Linux (PipeWire / PulseAudio), macOS va Windows (WDF User-Mode Driver Framework) aynan shuning uchun audio, printer va USB drayverlarni User-Space ga chiqargan: bitta audio xatosi tufayli butun kompyuter o'chib qolmasligi uchun!",
          clearDoubt: "<strong>W12 Imtihonda 6/6 ball olish formulasi:</strong> (a) Kernel=Mode 0, direct kernel memory, crash breaks whole OS vs User-space=Mode 1, isolated address space, fault contained; (b) Supervisor restarts driver without reboot + cost = extra syscalls, IPC data copying, context switches across protection boundary.",
          widget: "driver_isolation"
        },
        {
          heading: "2.4 Protection vs Security: UID, GID va Privilege Escalation (L01 Slide 53)",
          intro: "Imtihonlarda ko'pchilik <em>Protection</em> va <em>Security</em> atamalarini bitta narsa deb o'ylab xato qiladi. Aslida ular OS ichida ikki xil vazifani bajaradi: <strong>Protection</strong> — tizim ichidagi qonuniy foydalanuvchilar va jarayonlarning bir-birining fayliga/xotirasiga kirishini boshqaruvchi ichki mexanizm. <strong>Security</strong> esa — tizimni tashqi va ichki hujumlardan (DoS, virus, qurtlar, xizmat o'g'irlash, shaxsni soxtalashtirish) himoya qilishdir.",
          howItWorks: [
            "<strong>User ID (UID):</strong> Tizim avval odamlarni ajratishi shart! Har bir foydalanuvchiga noyob ism va raqam beriladi (Linux da oddiy user <code>UID=1000</code>, superuser root <code>UID=0</code>). Foydalanuvchi ishga tushirgan har bir jarayon va yaratgan har bir fayl shu UID ni meros qilib oladi.",
            "<strong>Group ID (GID):</strong> Bir necha foydalanuvchini bitta guruhga (masalan <code>labteam</code>) jamlab, fayl ruxsatlarini guruh bo'yicha boshqarish imkonini beradi.",
            "<strong>Privilege Escalation (Huquqni Vaqtincha Oshirish):</strong> Ba'zan oddiy foydalanuvchi tizim amalini (masalan, <code>apt install</code> yoki parol o'zgartirish) bajarishi kerak. Shunda OS nazorat ostida jarayonga ko'proq huquqli <em>Effective UID</em> beradi (masalan <code>sudo</code> yoki <code>setuid</code> bit orqali)."
          ],
          realExample: "Linux da <code>id</code> buyrug'ini bersangiz <code>uid=1000(student) gid=1000(student) groups=1000(student),27(sudo)</code> chiqadi. Shu <code>27(sudo)</code> guruhi sizga kerak paytda root huquqiga ko'tarilishga ruxsat beradi.",
          clearDoubt: "<strong>Muhim farq:</strong> Tizimda login/parol juda kuchli bo'lsa ham (Security yaxshi), agar fayl ruxsatlari hamma uchun <code>777</code> qilib qo'yilgan bo'lsa — <strong>Protection</strong> buzilgan hisoblanadi!",
          widget: "protection_security"
        }
      ],
      examTip: "Modul 02 Exam Kaliti: (1) User=1, Kernel=0; (2) System call = trap orqali xavfsiz o'tish; (3) Hardware timer = infinite loop dan himoya; (4) W12 Q8 User-space driver = crash izolyatsiyasi + supervisor restart, narxi = IPC & context switch."
    },

    // ========================================================================
    // MODUL 03: KOMPYUTER ARXITEKTURASI, INTERRUPT/DMA, XOTIRA VA SMP/CLUSTER
    // ========================================================================
    {
      id: "m3_architecture_memory_cluster",
      num: "03",
      tag: "Nazariya Pillar 3 · L01 Slides 20–37, 50–74 & SmartArt",
      title: "Apparat Arxitekturasi, Interrupt/DMA, Xotira Ierarxiyasi va Klasterlar",
      duration: "14 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Zavod Konveyeri, Shoshilinch Qo'ng'iroq va Omborxonalar",
        text: "CPU va qurilmalar bitta avtomagistral (System Bus) orqali asosiy ombor (RAM) ga qatnaydi. Har safar printer yoki diskka qarab 'bo'ldingmi?' deb so'rab turish (Polling) — bosh muhandisning ishini tashlab darvozada poyloqchilik qilishidir. O'rniga telefon qo'ng'irog'i (Interrupt) va maxsus yuk tashuvchi kran (DMA) qo'yilsa, muhandis to'xtamay loyiha chizaveradi!"
      },
      sections: [
        {
          heading: "3.1 Von Neumann Arxitekturasi, Common Bus, Device Driver va Bootstrap",
          intro: "Zamonaviy umumiy maqsadli kompyuterlarda bir yoki bir nechta CPU lar va ko'plab qurilma kontrollerlari (Disk, USB, Klaviatura, Video karta) <strong>Common System Bus</strong> (umumiy shina) orqali umumiy asosiy xotira (Main Memory / RAM) ga ulanadi. CPU va qurilmalar bir vaqtda (concurrently) ishlashi mumkin, ammo ular umumiy RAM ga kirish sikllari (memory cycles) uchun raqobatlashadi.",
          howItWorks: [
            "<strong>Device Controller &amp; Local Buffer:</strong> Har bir apparat turi uchun alohida elektron kontroller bor (masalan, SATA/NVMe disk kontrolleri). Kontroller ichida ma'lumotni vaqtincha ushlab turadigan <strong>local buffer</strong> va holat registrlari bo'ladi. I/O aslida qurilmadan mana shu local bufferga boradi.",
            "<strong>Device Driver (Qurilma Drayveri):</strong> Har bir kontroller turini boshqarish uchun OS ichida mos Device Driver bo'ladi. Drayver kontroller registrlarini biladi va OS yadrosiga hamma disklar uchun bir xil standart interfeys (uniform interface) beradi.",
            "<strong>Bootstrap Program (Kompyuter Yoqilishi):</strong> Elektr yoqilganda RAM bo'sh bo'ladi! Shuning uchun CPU birinchi navbatda doimiy o'chmaydigan <strong>ROM / EPROM (Firmware: BIOS yoki UEFI)</strong> ichidagi kichik Bootstrap dasturini ishga tushiradi -> u CPU, RAM va disklarni tekshiradi -> diskdan OS Kernel ni RAM ga yuklaydi -> yadro ishga tushgach birinchi tizim jarayonlarini (<em>system daemons</em>) uyg'otadi."
          ],
          realExample: "Von Neumann sikli: 1) CPU <strong>Program Counter (PC)</strong> ko'rsatgan RAM manzildan buyruqni oladi (<em>Fetch</em>) -> 2) <em>Instruction Register</em> ga solib tahlil qiladi (<em>Decode</em>) -> 3) Bajaradi (<em>Execute</em>) va natijani register yoki RAM ga yozadi.",
          clearDoubt: "<strong>Ko'p so'raladigan savol:</strong> <em>'RAM elektr o'chganda tozalansa, kompyuter yoqilganda OS ni RAM ga birinchi kim yuklaydi?'</em><br><strong>Javob:</strong> Motherboard dagi o'chmaydigan ROM/Flash chipida yozilgan <strong>Bootstrap Program (Firmware: BIOS/UEFI)</strong> yuklaydi!",
          widget: "von_neumann_bus"
        },
        {
          heading: "3.2 Interruptlar, PC/Registr Saqlash, Sync vs Async I/O va Device-Status Table",
          intro: "Operatsion tizim <strong>interrupt-driven</strong> (uzilishlar asosida) ishlaydi. Interrupt — bu biror voqea sodir bo'lganini CPU ga zudlik bilan xabar qiluvchi signal. Apparat qurilmalari (klaviatura bosilishi, disk o'qib bo'lishi) <em>Hardware Interrupt</em> yuboradi; dastur xatosi (nolga bo'lish) yoki System Call esa <em>Software Interrupt (Trap/Exception)</em> chiqaradi.",
          howItWorks: [
            "<strong>1) Interrupt kelganda CPU Context Saqlashi (L01 SmartArt &amp; W12 Q1c!):</strong> CPU hozirgi bajarayotgan ishini to'xtatishi bilan birga albatta <strong>uzilgan buyruq manzilini — Program Counter (PC) ni va CPU Registrlarini</strong> saqlab qo'yadi! Nega? Chunki uzilishga xizmat ko'rsatib bo'lgach, dastur boshidan emas, <u>aynan to'xtagan nuqtasidan</u> davom etishi shart.",
            "<strong>2) Interrupt Service Routine (ISR):</strong> CPU Interrupt Vector jadvalidan uzilish turiga mos kichik dasturni (ISR) topib bajaradi (masalan, klaviatura harfini buferdan olish).",
            "<strong>3) I/O Processing 2 ta Usuli (L01 SmartArt 2):</strong><br>• <em>Synchronous I/O:</em> Dastur I/O boshlagach, CPU bo'sh qolib <code>wait loop</code> da I/O tugashini kutib o'tiradi — bir vaqtda faqat 1 ta I/O ketadi.<br>• <em>Asynchronous I/O:</em> Control darhol user dasturga (yoki boshqa jarayonga) qaytadi! OS har bir qurilma turi, manzili va holatini (Idle/Busy) maxsus <strong>Device-Status Table</strong> da yuritadi va interrupt kelganda shu jadvalni yangilaydi."
          ],
          realExample: "Siz fayl ko'chirayotgan paytingizda bemalol brauzerda kino ko'ra olishingiz — Asynchronous Interrupt-Driven I/O hamda CPU ning har interrupt/switch da PC va registrlarni aniq saqlashi tufaylidir!",
          clearDoubt: "<strong>Trap vs Hardware Interrupt farqi:</strong> Hardware Interrupt tashqi qurilmalardan (asinxron, istalgan vaqtda) keladi; Trap/Exception esa CPU bajarayotgan dasturning o'zidan (sinxron: xato yoki System Call) keladi.",
          widget: "interrupt_io"
        },
        {
          heading: "3.3 DMA (Direct Memory Access — W10 Mock #12): Katta Ma'lumotlarni CPU siz Ko'chirish",
          intro: "Interrupt-driven I/O klaviatura kabi sekin qurilmalar uchun juda zo'r. Lekin tasavvur qiling: tezkor SSD sekundiga 2,000 MB ma'lumot uzatmoqda! Agar har bir bayt uchun bitta interrupt chiqsa, CPU sekundiga 2 milliard marta to'xtab, faqat bayt ko'chirish bilan ovora bo'lib qolardi. Buni hal qilish uchun <strong>DMA (Direct Memory Access)</strong> yaratilgan.",
          howItWorks: [
            "<strong>1-qadam (CPU Sozlashi):</strong> CPU DMA kontrolleriga faqat 3 ta narsani aytadi: <em>Manba (disk sektori), Nishon (RAM boshlang'ich manzili) va Hajm (masalan, 4096 bayt)</em>.",
            "<strong>2-qadam (Mustaqil Ko'chirish):</strong> Shundan so'ng CPU boshqa dasturni hisoblashda davom etadi! <strong>DMA Controller</strong> esa CPU ishtirokisiz butun blokni lokal buferdan shina (bus) orqali to'g'ridan-to'g'ri RAM ga ko'chiradi.",
            "<strong>3-qadam (Yagona Interrupt):</strong> Faqat butun blok (masalan, 4 KB yoki 64 KB) to'liq ko'chib bo'lgandagina DMA kontrolleri CPU ga <u>atigi 1 marta Interrupt</u> yuboradi! (Har bayt uchun 4,096 ta emas, butun blok uchun 1 ta interrupt!)."
          ],
          realExample: "<strong>W10 Mock Exam #12:</strong> <em>'A device transfers a large block directly between its controller and RAM after CPU setup. Which technique is described?'</em> -> Javob: <strong>Direct Memory Access (DMA)</strong>.",
          clearDoubt: "<strong>Muhim detal:</strong> DMA ishlayotganda ham System Bus dan foydalanadi, shuning uchun ayrim xotira sikllarini (cycle stealing) CPU bilan bo'lishadi, lekin baribir CPU ni baytma-bayt nusxalashdan 1000 barobar ozod qiladi.",
          widget: "dma_race"
        },
        {
          heading: "3.4 Saqlash Birliklari, 5-Qatlamli Xotira Ierarxiyasi va Cache Coherency",
          intro: "Ideal xotira cheksiz katta, tekin, chaqmoqdek tez va elektr o'chsa ham ma'lumotni saqlaydigan (non-volatile) bo'lishi kerak edi. Afsuski fizikada tez xotira juda qimmat va kichik, katta xotira esa sekin! Shuning uchun kompyuter xotiralari 5 qavatli <strong>Storage Hierarchy</strong> piramidasi ko'rinishida quriladi.",
          howItWorks: [
            "<strong>O'lchov Birliklari (L01 Slide 32):</strong> <code>1 bit</code> (0/1) -> <code>1 Byte = 8 bits</code> -> <code>1 Word</code> (CPU ning tabiiy ma'lumot birligi, 64-bit CPU da 1 word = 8 bayt). Saqlashda ikkilik tizim: <code>1 KB = 1,024 B</code>, <code>1 MB = 1024^2</code>, <code>1 GB = 1024^3</code>, <code>1 TB = 1024^4</code>, <code>1 PB = 1024^5</code>. <u>Istisno:</u> Tarmoq tezligi bitlarda (<code>Mbps, Gbps</code>) o'lchanadi!",
            "<strong>5 Qatlam (Tezlik ↓, Narx ↓, Hajm ↑):</strong><br>1) <em>Registers</em> (~0.25–0.5 ns, CMOS, CPU ichida, Kompilyator boshqaradi)<br>2) <em>Cache L1–L3</em> (~0.5–25 ns, SRAM, Apparat boshqaradi)<br>3) <em>Main Memory / RAM</em> (~80–250 ns, DRAM, <strong>volatile</strong> — CPU bevosita murojaat qila oladigan yagona katta xotira, OS boshqaradi)<br>4) <em>SSD</em> (~50,000 ns = 0.05 ms, NAND Flash, <strong>non-volatile</strong>)<br>5) <em>HDD</em> (~5,000,000 ns = 5 ms, magnit plastinalar: <em>tracks &amp; sectors</em>, <strong>non-volatile</strong> — RAM dan ~50,000x sekin!).",
            "<strong>Caching &amp; Data 'A' Migratsiyasi:</strong> Sekin diskdan olingan ma'lumot vaqtincha tez xotirada ushlanadi (RAM — disk uchun kesh!). <code>A = A + 1</code> bajarilganda <code>A</code>: Disk -> RAM -> Cache -> Register ga ko'chadi. Ko'p yadroli tizimda CPU-0 o'z keshida <code>A</code> ni o'zgartirsa, CPU-1 eskirgan qiymatni ishlatib qo'ymasligi uchun apparat darajasida <strong>Cache Coherency</strong> majburiydir!"
          ],
          realExample: "Kompyuterning o'chmasdan tez ishlashi kesh hajmi va almashtirish siyosatiga (replacement policy) bog'liq — bu tamoyil W6 Virtual Memory da Page Fault lar orqali yanada chuqur ko'riladi.",
          clearDoubt: "<strong>Tez-tez uchraydigan xato:</strong> CPU diskdagi (SSD/HDD) faylni to'g'ridan-to'g'ri registrga olib hisoblay olmaydi! Dastur ham, ma'lumot ham avval albatta <strong>Main Memory (RAM)</strong> ga yuklanishi shart.",
          widget: "storage_pyramid"
        },
        {
          heading: "3.5 Ko'p Protsessorlar (SMP vs AMP, NUMA), Klasterlar va Cloud (IaaS/PaaS/SaaS)",
          intro: "Bitta CPU chastotasini cheksiz oshirib bo'lmagani (issiqlik chegarasi) sababli zamonaviy tizimlar ko'p protsessorli (<strong>Multiprocessor / Parallel</strong>) yoki bir necha kompyuterdan iborat <strong>Clustered</strong> arxitekturaga o'tdi. Bu 3 ta katta foyda beradi: ko'proq ish bajarish (<em>Throughput</em>), umumiy xotira/disk bo'lishib arzonlashish (<em>Economy of scale</em>) va bitta CPU ishdan chiqsa tizim o'lib qolmasligi (<em>Graceful degradation / Fault tolerance</em>).",
          howItWorks: [
            "<strong>AMP vs SMP:</strong> <em>Asymmetric Multiprocessing (AMP)</em> da har bir CPU ga bitta maxsus rol beriladi (xo'jayin-ishchi modeli — xo'jayin band bo'lsa ishchilar kutadi). <em>Symmetric Multiprocessing (SMP)</em> da esa barcha protsessorlar teng huquqli — har biri OS va dasturlarni bajara oladi (Linux/Windows shu usulda!).",
            "<strong>Multi-Core vs NUMA:</strong> <em>Multi-Core</em> — bitta chip ichida bir nechta hisoblash yadrosi (tez ichki muloqot, kam quvvat). <em>NUMA (Non-Uniform Memory Access)</em> da ko'p CPU li serverlarda har CPU o'z mahalliy RAM siga tezroq, qo'shni CPU RAM iga esa shina orqali sal sekinroq kiradi.",
            "<strong>Clustered Systems (Yuqori Ishonchlilik):</strong> Mustaqil kompyuterlar tarmoq va umumiy <strong>SAN (Storage-Area Network)</strong> xotirasi orqali ulanadi. <em>Asymmetric cluster</em> da 1 mashina ishlaydi, 2-si <strong>hot-standby</strong> zaxirada kutadi; <em>Symmetric</em> da hammasi birga ishlaydi va ma'lumotlar to'qnashmasligi uchun <strong>Distributed Lock Manager (DLM)</strong> qo'llanadi.",
            "<strong>Hisoblash Muhitlari:</strong> Client-Server (mijoz-server), Peer-to-Peer (barcha tugunlar ham mijoz, ham server), Real-Time Embedded (qat'iy vaqt chegarasi — kechiksa tizim xato hisoblanadi!) va <strong>Cloud Computing</strong>: <em>SaaS</em> (tayyor dastur), <em>PaaS</em> (tayyor platforma/DB), <em>IaaS</em> (virtual server/disk, AWS EC2)."
          ],
          realExample: "Bank yoki Telegram serverlari bitta kompyuterda o'tirmaydi: ular Symmetric Cluster da ishlaydi — bitta server node yonib ketsa ham foydalanuvchi sezmaydi, boshqa tugunlar SAN xotira orqali darhol davom ettiradi!",
          clearDoubt: "<strong>Farqlab oling:</strong> <em>Multiprocessor (SMP)</em> — bitta motherboard/tizim ichida umumiy RAM ni bo'lishuvchi bir nechta CPU/core. <em>Cluster</em> — umumiy SAN diskiga ulangan bir nechta alohida kompyuter (har birining o'z OS va RAM i bor).",
          widget: "smp_cluster"
        }
      ],
      examTip: "Modul 03 Exam Kaliti: (1) Interrupt kelganda CPU PC va Registrlarni saqlaydi; (2) DMA blokni CPU siz RAM ga ko'chirib, blok oxirida 1 ta interrupt beradi; (3) RAM volatile (~100ns), HDD non-volatile (~5ms); (4) SMP = teng CPU lar, Asymmetric cluster = hot-standby."
    },

    // ========================================================================
    // MODUL 04: JARAYONLAR, THREADLAR, CONCURRENCY vs PARALLELISM & KERNEL DS
    // ========================================================================
    {
      id: "m4_process_threads_kernelds",
      num: "04",
      tag: "Nazariya Pillar 4 · L01 Slides 45–52, 77–80 & W10 #2–3, #14, W12 Q1, Q3",
      title: "Jarayonlar (Processes), Threadlar, Concurrency va Kernel Tuzilmalari",
      duration: "11 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Oshpazlar Guruhi (Threads) vs Alohida Oshxona (Process)",
        text: "Dastur (Program) — bu kitobdagi retsept (harakatsiz). Jarayon (Process) — shu retsept bo'yicha ovqat pishirayotgan alohida oshxona! Agar bitta oshxona ichida 3 ta oshpaz (Threads) ishlasa, ular bitta muzlatgich va qozonni (Code, Global Data, Heap, Open Files) bo'lishadi — bu tez! Lekin har bir oshpazning o'z pichog'i va retseptning qaysi qatorida turgani (Stack va Program Counter / Registers) mutlaqo ALOHIDA."
      },
      sections: [
        {
          heading: "4.1 Program vs Process, Context Switch va Jarayon Holatlari (W10 #2, #13 & W12 Q1)",
          intro: "<strong>Program</strong> — diskda yotgan passiv bajariluvchi fayl (masalan, <code>python3</code> fayli). Siz uni ishga tushirganingizda u RAM ga yuklanib, faol birlikka — <strong>Process</strong> ga aylanadi. Jarayon bajarilishi uchun unga CPU, RAM xotira, ochiq fayllar va kelgusi bajariladigan instruktsiya manzilini ko'rsatuvchi <strong>Program Counter (PC)</strong> zarur.",
          howItWorks: [
            "<strong>Running → Waiting (W10 #2):</strong> Jarayon CPU da ishlab turib sekin disk o'qishini yoki tarmoq javobini so'rasa, natija kelguncha CPU ni band qilmasdan <strong>Waiting (Blocked)</strong> holatiga o'tadi.",
            "<strong>Running → Ready (W12 Q1a &amp; Sec A #3 — Pre-emptive Scheduling):</strong> Time-sharing tizimda jarayonning vaqt kvanti (time quantum) tugaganda, <strong>Pre-emptive scheduling</strong> majburiy ravishda uni CPU dan olib <strong>Ready</strong> navbatiga qaytaradi!",
            "<strong>Waiting → Ready va CPU Scheduler (W12 Q1b):</strong> Tarmoq/disk ishi tugaganda bloklangan jarayon to'g'ridan-to'g'ri CPU ga chiqmaydi — avval <strong>Ready</strong> holatiga o'tadi va kutishi mumkin, chunki keyingi qaysi tayyor jarayonni tanlashni <strong>CPU Scheduler (Short-Term Scheduler)</strong> hal qiladi (<em>Dispatcher</em> esa unga boshqaruvni beradi).",
            "<strong>Context Switch &amp; PC Saqlash (W10 #13 &amp; W12 Q1c):</strong> Bir jarayondan ikkinchisiga o'tayotganda OS joriy jarayonning <strong>Program Counter (PC) va CPU Registrlarini (Execution Context)</strong> uning PCB strukturasiga saqlaydi — toki keyin qaytganida <u>aynan to'xtagan keyingi buyrug'idan</u> davom eta olsin!"
          ],
          realExample: "W12 Section A #1: <em>'Can a process in the waiting state be dispatched to the CPU before the event it is waiting for occurs?'</em> -> Javob: <strong>No!</strong> Chunki u kutayotgan hodisa (disk/tarmoq) hali tugamagan, shuning uchun u avval Ready ga o'tishi kerak.",
          clearDoubt: "<strong>Muhim:</strong> W12 Q1b da so'raladi — nega tarmoq ishi tugagan C jarayoni darhol ishlamay kutib qolishi mumkin? Chunki boshqa jarayon (B) hozir CPU da ishlamoqda va C avval <strong>Ready queue</strong> da Scheduler/Dispatcher navbatini kutishi kerak!",
          widget: "process_states"
        },
        {
          heading: "4.2 Multithreading (W10 #3, W12 Q3) va Concurrency vs Parallelism (W10 #14)",
          intro: "Zamonaviy dasturlar (masalan, foto muharrir yoki veb-brauzer) bir vaqtda ham oynani chizib, ham fonda rasm yuklaydi. Buni bir nechta <strong>Threadlar (oqimlar)</strong> orqali bajaradi. Bitta jarayon ichidagi threadlar bir-biri bilan xotirani juda arzon bo'lishadi, lekin har birining mustaqil bajarilish yo'li bor.",
          howItWorks: [
            "<strong>Threadlar Nimani BO'LISHADI (Shared)?</strong> Executable Code (dastur kodi), Global o'zgaruvchilar (Data), Heap (dinamik xotira) va jarayonning ochiq fayllar jadvali (Open-File Table).",
            "<strong>Threadlarda Nima ALOHIDA (Private)?</strong> Har bir threadning o'z <strong>Stack</strong> i (mahalliy o'zgaruvchilar va funksiya chaqiruvlari uchun) hamda o'z <strong>Register konteksti va Program Counter (PC)</strong> i bo'ladi! (<em>W12 Sec A #2: Yes — bitta jarayondagi ikki thread turli stack ga ega!</em>).",
            "<strong>Alohida Process vs Thread Xavfsizligi (W12 Q3c):</strong> Agar fon ishchisi alohida <em>Process</em> da yursa va qulasa (crash), asosiy dastur omon qoladi (xotira izolyatsiyasi). Lekin tayyor ma'lumotni asosiy dasturga qaytarish uchun IPC / serializatsiya kerak — bu qimmatroq!",
            "<strong>Concurrency vs Parallelism (W10 #14):</strong> <em>Concurrency</em> — bitta CPU yadrosida ikki threadni tez-tez navbatlashib (interleaving) bajarish, shunda ikkalasi baravar ilgarilayotgandek tuyuladi. <em>Parallelism</em> esa — ko'p yadroli CPU da ikki instruktsiyaning aynan bir soniyada jismonan yonma-yon bajarilishidir."
          ],
          realExample: "Agar ikkita thread umumiy keshga bir vaqtda yozsa <strong>Race Condition</strong> yuz beradi — buni oldini olish uchun <strong>Mutex</strong> qulfidan foydalaniladi (W12 Q3b, batafsil W8 da).",
          clearDoubt: "<strong>W10 #14 Tuzog'i:</strong> <em>'Two threads can execute concurrently on one CPU core even though they do not execute instructions simultaneously on that core.'</em> -> <strong>TRUE!</strong> Concurrency bitta yadroda ham mavjud (interleaving orqali).",
          widget: "thread_memory"
        },
        {
          heading: "4.3 I/O Buffering/Spooling va Kernel Ma'lumot Tuzilmalari (<linux/list.h>)",
          intro: "L01 ning oxirgi slaydlari (52 va 77–80) OS yadrosi ichida qanday ma'lumot tuzilmalari (Data Structures) va I/O texnikalari ishlatilishini ko'rsatadi. Yadro ham oddiy C dasturi kabi ro'yxatlar, daraxtlar va jadvallardan foydalanadi!",
          howItWorks: [
            "<strong>I/O Subtizimi 3 ta texnikasi:</strong> <em>Buffering</em> (ma'lumot tezlik farqi tufayli ko'chish paytida RAM da vaqtincha yig'ib turish), <em>Caching</em> (tez xotirada nusxa ushlab tezlashtirish), <em>Spooling</em> (sekin qurilma, masalan printer uchun bir nechta ishni diskdagi navbatga yozib ketma-ket chiqarish).",
            "<strong>Linked Lists (Singly, Doubly, Circular):</strong> Linux yadrosi tayyor jarayonlar (Ready Queue) va ro'yxatlarni <code>&lt;linux/list.h&gt;</code> dagi Circular Doubly Linked List da saqlaydi.",
            "<strong>Balanced Binary Search Tree (Red-Black Tree — <code>&lt;linux/rbtree.h&gt;</code>):</strong> Oddiy BST da izlash eng yomon holda <code>O(n)</code>, lekin muvozanatlashgan Red-Black daraxtda har doim kafolatlangan <code>O(lg n)</code>! Linux CPU Scheduler (CFS) jarayonlarni shu yerda saralaydi.",
            "<strong>Hash Map &amp; Bitmap:</strong> Hash Map tezkor kalit-qiymat qidiruvi uchun (<code>O(1)</code>); <strong>Bitmap</strong> esa <code>n</code> ta disk bloki yoki resursning band/bo'sh holatini (<code>1/0</code> bitlarda) eng ixcham saqlash uchun ishlatiladi!"
          ],
          realExample: "1,000,000 ta disk blokining band yoki bo'shligini tekshirish uchun Bitmap atigi ~125 KB joy egallaydi — bu disk bo'sh joyini topishni chaqmoqdek tezlashtiradi!",
          clearDoubt: "<strong>Eslab qoling:</strong> Oddiy Binary Search Tree qidiruvi O(n) bo'lib ketishi mumkin; Linux aynan <strong>Balanced BST (Red-Black Tree)</strong> ishlatib <code>O(lg n)</code> tezlikni kafolatlaydi.",
          widget: "kernel_ds"
        }
      ],
      examTip: "Modul 04 Exam Kaliti: (1) Waiting -> Ready -> Running (hech qachon Waiting -> Running emas!); (2) Threadlar Code/Globals/Open Files ni bo'lishadi, Stack va Registers/PC esa har birida ALOHIDA; (3) Concurrency 1 yadroda bo'ladi, Parallelism ko'p yadro talab qiladi."
    },

    // ========================================================================
    // MODUL 05: VIRTUALIZATSIYA vs EMULATSIYA & DEBIAN 13 SERVER LAB
    // ========================================================================
    {
      id: "m5_virt_debian",
      num: "05",
      tag: "L01 Slides 54–55 + Debian Server Lab + W10 #36",
      title: "Virtualizatsiya vs Emulatsiya va Debian 13 Server (No GUI)",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Tarjimon (Emulation) vs Alohida Kvartira (Virtualization)",
        text: "Emulatsiya — bu inglizcha kitobni o'zbek tiliga har bir so'zini tarjima qilib o'qish (juda sekin!). Virtualizatsiya esa — xuddi shu tildagi tayyor kitobni alohida stolda o'qish kabi, VMM (VirtualBox) shunchaki xona ajratadi va CPU ko'rsatmalarini deyarli to'g'ridan-to'g'ri bajaradi."
      },
      sections: [
        {
          heading: "5.1 Emulation, Interpretation vs Virtualization (Hypervisor / VMM)",
          intro: "L01 54-slaydda 3 ta yaqin, lekin tezlik va vazifasi tubdan farqli texnologiya ajratiladi:",
          howItWorks: [
            "<strong>Emulation:</strong> Manba CPU turi nishon CPU turidan farq qilganda ishlatiladi (masalan, PowerPC/ARM kodini Intel x86 da yurgizish) — har bir mashina buyrug'i dasturiy tarjima qilinadi, shuning uchun <strong>eng sekin usul</strong>.",
            "<strong>Interpretation:</strong> Dasturlash tili mashina kodiga kompilyatsiya qilinmagan bo'lsa (masalan Python), har bir qator ijro vaqtida tarjima qilinadi.",
            "<strong>Virtualization (VMM — VirtualBox, VMware):</strong> Host OS va Guest OS bir xil CPU arxitekturasi (masalan x86-64) uchun kompilyatsiya qilingan bo'ladi. <strong>VMM (Hypervisor)</strong> bitta kompyuter ichida bir necha mustaqil Guest OS ni yurgizadi — bu esa Cloud Computing (AWS EC2) ning asosiy poydevoridir!"
          ],
          realExample: "VirtualBox (Type-2 Hypervisor) sizning Windows ustingizda ishlaydi va bitta mashinada ham Debian, ham Kali, ham Ubuntu serverlarni xavfsiz sinash imkonini beradi.",
          clearDoubt: "<strong>Savol:</strong> <em>'Nega VirtualBox da Debian tez ishlaydi, lekin Android Studio Emulator ba'zan sekin bo'ladi?'</em><br><strong>Javob:</strong> Chunki VirtualBox da Host (x86) va Guest (x86) bir xil CPU (Virtualization); ARM telefonni x86 kompyuterda ochish esa Emulation talab qilgani uchun sekin!",
          widget: "virt_vs_emu"
        },
        {
          heading: "5.2 Debian 13 Server (No GUI) O'rnatish, Guest Additions & GRUB",
          intro: "Seminar va Debian yo'riqnomasida grafik interfeyssiz (Text-Mode) <code>debian-13.2.0-amd64-netinst.iso</code> serveri o'rnatiladi. Haqiqiy cloud serverlarda GUI bo'lmaydi, chunki CLI server atigi ~150 MB RAM ishlatadi, tez ishga tushadi va xavfsizroq.",
          howItWorks: [
            "<strong>VM Spetsifikatsiyasi:</strong> 2048 MB RAM, 2 vCPU, 20 GB Dynamically Allocated VDI, NAT tarmoq.",
            "<strong>Paketlar Boshqaruvi (W10 Mock #36!):</strong> <code>sudo apt update</code> — paketlar ro'yxatini (indeksni) yangilaydi; <code>sudo apt upgrade -y</code> — mavjud dasturlarni yangilaydi; <code>sudo apt install build-essential dkms linux-headers-$(uname -r) -y</code> — Guest Additions kernel modullarini kompilyatsiya qilish uchun shart!",
            "<strong>Guest Additions &amp; <code>sudo</code>:</strong> <code>sudo mkdir -p /mnt/cdrom && sudo mount /dev/cdrom /mnt/cdrom && sudo ./VBoxLinuxAdditions.run --nox11</code>. Agar <code>sudo</code> o'rnatilmagan bo'lsa, <code>root</code> bo'lib: <code>apt install sudo -y && usermod -aG sudo username</code>.",
            "<strong>GRUB Ekran O'lchami:</strong> Boot da <code>c</code> -> <code>videoinfo</code>; so'ng <code>/etc/default/grub</code> da <code>GRUB_GFXMODE=1024x768</code> va <code>GRUB_GFXPAYLOAD_LINUX=keep</code> -> <code>sudo update-grub && sudo reboot</code>."
          ],
          realExample: "<strong>W10 #36:</strong> <code>sudo apt update</code> dan keyin <code>build-essential</code> ni o'rnatish uchun to'g'ri buyruq — <code>sudo apt install build-essential</code>.",
          clearDoubt: "<strong>Nega <code>--nox11</code> bayrog'i qo'shiladi?</strong> Chunki Debian Serverda X11/GUI oyna tizimi yo'q — <code>--nox11</code> o'rnatuvchiga grafik drayverlarni qidirmaslikni bildiradi.",
          widget: "boot_vm"
        }
      ],
      examTip: "Modul 05 Exam Kaliti: Virtualization = bir xil CPU arxitekturasi (tez), Emulation = har xil CPU (eng sekin); `apt update` = indeks yangilash, `apt install` = paket o'rnatish."
    },

    // ========================================================================
    // MODUL 06: LINUX FHS & UNIX rwx RUXSATLAR (W10 #34, W12 Sec A #6 & Q9)
    // ========================================================================
    {
      id: "m6_fhs_permissions",
      num: "06",
      tag: "Seminar 01 Part D + W10 #34 + W12 Sec A #6 & Q9 (6 Ball!)",
      title: "Linux FHS Katalog Daraxti va Fayl/Katalog Ruxsatlari (r, w, x)",
      duration: "9 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Xona Kaliti (Directory x/w) vs Kitob Huquqi (File r/w/x)",
        text: "Katalog — hujjatlar saqlanadigan xona; Fayl — stol ustidagi kitob. Kitobni o'qish uchun avval xonaga kirish (Katalogda `x`) kerak! Kitobni stol ustidan olib tashlab yo'qotish (`rm`) esa kitob sahifalarini emas, xonadagi narsalar ro'yxatini o'zgartirishdir — shuning uchun `rm` huquqi XONANING `w` ruxsatida turadi!"
      },
      sections: [
        {
          heading: "6.1 Linux FHS Daraxti, Case-Sensitivity va Absolyut/Nisbiy Yo'llar",
          intro: "Windows dan farqli o'laroq Linux da <code>C:\\</code> yoki <code>D:\\</code> disk harflari yo'q — hamma narsa bitta yagona ildiz <code>/</code> (Root) dan o'sib chiqqan daraxtga ulanadi. Barcha nomlar <strong>Case-Sensitive</strong> (<code>Test.txt</code> ≠ <code>test.txt</code>).",
          howItWorks: [
            "<code>/</code> (Root — eng yuqori ildiz) | <code>/home/&lt;user&gt;</code> (<code>~</code> oddiy foydalanuvchi uyi) | <code>/root</code> (Administrator uyi — <code>/</code> bilan adashtirmang!).",
            "<code>/etc</code> (tizim sozlamalari: <code>passwd, default/grub</code>) | <code>/var/log</code> (jonli server loglari: <code>syslog, auth.log</code>) | <code>/tmp</code> (vaqtinchalik umumiy papka) | <code>/bin &amp; /usr/bin</code> (buyruqlar) | <code>/mnt</code> (tashqi disk ulash nuqtasi).",
            "<strong>Navigatsiya:</strong> <em>Absolyut yo'l</em> <code>/</code> dan boshlanadi (<code>/var/log</code>); <em>Nisbiy yo'l</em> joriy katalogdan (<code>../docs</code>). Buyruqlar: <code>pwd</code>, <code>cd . / .. / ~ / -</code> (oldingi katalogga qaytish!), <code>man &lt;cmd&gt;</code>."
          ],
          realExample: "<code>cd /var/log</code> dan keyin <code>cd /etc</code> qilib, darrov <code>cd -</code> tersangiz yana avtomatik <code>/var/log</code> ga qaytasiz!",
          clearDoubt: "<strong>Klassik tuzoq:</strong> <code>/</code> — butun fayl tizimi ildizi, <code>/root</code> — esa faqat <code>root</code> foydalanuvchisining uy papkasi.",
          widget: "fhs_explorer"
        },
        {
          heading: "6.2 W12 Mock Exam Question 9 (6 Ball!) & Sec A #6: Fayl vs Katalog Ruxsatlari",
          intro: "W12 Mock Imtihonida bu mavzu naq 7 ball (Sec A #6 + Question 9) keltiradi! Guruh a'zolari (<code>labteam</code>) papkani ko'rishi (<code>ls</code>) va ichidagi shell skriptni ishga tushirishi kerak, lekin skriptni <strong>tahrirlash ham, o'chirish ham MUMKIN EMAS</strong>.",
          howItWorks: [
            "<strong>Oddiy Faylda (<code>run.sh</code>):</strong> <code>r</code> (4) = o'qish; <code>w</code> (2) = o'zgartirish; <code>x</code> (1) = ishga tushirish. <em>W12 Sec A #6:</em> Read (<code>r</code>) ruxsati avtomatik Modify (<code>w</code>) bermaydi! <strong>Muhim (Q9b):</strong> Oddiy <u>shell skriptni</u> yo'li bilan bajarish uchun faylda <strong>BOTH <code>r</code> va <code>x</code> (<code>r-x = 5</code>)</strong> kerak — chunki shell avval skript qatorlarini <em>o'qishi</em> shart!",
            "<strong>Katalogda (<code>lab_dir/</code> — Q9a):</strong> <code>r</code> (4) = ichidagi fayl nomlarini ko'rish (<code>ls</code>); <code>x</code> (1) = katalogga kirish va yo'lni kesib o'tib fayl inode iga yetib borish (traverse); <code>w</code> (2) = katalog ichida yangi fayl yaratish, qayta nomlash yoki <strong>faylni O'CHIRISH (<code>rm</code> / unlink)</strong>!",
            "<strong>W12 Q9c (O'chira olmaslik sababi):</strong> Katalogda <code>r-x</code> (<code>w</code> yo'q!) va skriptda <code>r-x</code> qo'yilsa, a'zolar papkani ko'radi va skriptni ishga tushiradi, lekin <code>rm</code> qila olmaydi — chunki fayl yozuvini o'chirish uchun <strong>katalogda <code>w</code> biti</strong> kerak!"
          ],
          realExample: "Pastdagi laboratoriyada <code>lab_dir</code> dan <code>w</code> ni olib tashlab <code>r-x</code> qo'ying va <code>rm lab_dir/run.sh</code> tugmasini bosing — tizim darhol 'Permission denied' berishini ko'rasiz!",
          clearDoubt: "<strong>Eng kutilmagan haqiqat:</strong> Hatto faylning o'zida <code>w</code> bo'lmasa ham, agar ota KATALOGDA <code>w</code> va <code>x</code> bo'lsa foydalanuvchi faylni <code>rm</code> bilan o'chirib tashlay oladi!",
          widget: "permissions_lab"
        }
      ],
      examTip: "W12 Q9 javobi: Directory = `r-x` (`r` list + `x` traverse, `w` yo'q); Script = `r-x` (`r` interpreter o'qishi + `x` execute); deletion requires `w` on directory."
    },

    // ========================================================================
    // MODUL 07: INODE, LINKS, ls -l & LOG ANALITIKASI
    // ========================================================================
    {
      id: "m7_inodes_logs",
      num: "07",
      tag: "Seminar 01 Part E, F & Task 4",
      title: "ls -l Anatomiyasi, Inodelar, Hard vs Soft Linklar va Loglar",
      duration: "8 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Kitob Javoni (Inode) vs Qog'oz Yorliq (Symlink)",
        text: "Hard Link — bitta kitob javoniga (#4821) olib boruvchi ikkinchi teng huquqli katalog kartochkasi; birini yo'q qilsangiz ham kitob qoladi! Soft Link esa 'narigi nomga qarang' degan ko'rsatma — asl nom o'chsa, u havoda muallaq qoladi (Broken Link)."
      },
      sections: [
        {
          heading: "7.1 ls -l 7-Ustun, Inode Tuzilishi va Hard vs Soft Linklar",
          intro: "Linux fayl nomini ma'lumot bilan birga saqlamaydi. Katalog — bu <code>[Nomi → Inode #]</code> jadvali; barcha ruxsatlar, egasi, hajm va disk blok ko'rsatkichlari esa <strong>Inode</strong> da turadi.",
          howItWorks: [
            "<strong><code>ls -l</code> 7 ustuni:</strong> 1) Turi/ruxsatlar, 2) Hard linklar soni, 3) Owner, 4) Group, 5) Hajm, 6) Sana, 7) Nomi. Foydali bayroqlar: <code>-la</code>, <code>-lh</code>, <code>-ltr</code>, <code>-lhS</code>, <code>-i</code>.",
            "<strong>Hard Link (<code>ln orig hard</code>):</strong> Xuddi o'sha Inode # ga ikkinchi nom qo'shadi (Link Count = 2). <code>rm orig</code> da Link Count 1 bo'ladi va ma'lumot SAQLANADI (faqat Link Count = 0 bo'lganda disk bo'shaydi). Papkalarga qo'yib bo'lmaydi.",
            "<strong>Soft / Symbolic Link (<code>ln -s orig soft</code>):</strong> Yangi Inode bilan <code>l</code> turidagi fayl yaratadi va ichida faqat asl fayl <em>yo'lini</em> saqlaydi. Asl fayl o'chsa Broken Link bo'ladi; papkalar aro ishlaydi."
          ],
          realExample: "Seminar Task 4: <code>ln orig hard</code> va <code>ln -s orig soft</code> dan keyin <code>rm orig</code> bajarsangiz <code>cat hard</code> o'qiydi, <code>cat soft</code> esa xato beradi.",
          clearDoubt: "<strong>Esda tuting:</strong> Linux da fayl <code>rm</code> qilinganda u faqat katalog jadvalidan o'chadi; haqiqiy disk bloki esa <strong>Links Count == 0</strong> bo'lgandagina ozod qilinadi.",
          widget: "inode_links"
        },
        {
          heading: "7.2 Fayl CRUD va Katta Loglarni Xavfsiz Ko'rish (head, tail -F, less, wc)",
          intro: "<code>cat</code> 5 GB lik log faylni birdan chiqarib terminalni qotirib qo'yadi. Shuning uchun administratorlar sahifalab yoki oqim bo'yicha o'qiydigan vositalarni ishlatadi:",
          howItWorks: [
            "<strong>CRUD:</strong> <code>mkdir -p a/b</code>, <code>rmdir</code> (bo'sh papka), <code>touch -d '2024-01-01'</code>, <code>&gt;</code> (ustidan yozish) vs <code>&gt;&gt;</code> (qo'shish), <code>cp -r</code>, <code>mv</code>, <code>-i</code> (himoya).",
            "<strong><code>head -n 10</code> &amp; <code>tail -F</code>:</strong> <code>tail -f</code> inode ni kuzatadi, <code>tail -F</code> esa fayl nomini kuzatadi (log rotation da ham uzilmaydi).",
            "<strong><code>less</code> (RAM ni to'ldirmaydi):</strong> <code>Space/b</code>, <code>&lt;/&gt;</code>, <code>/so'z</code> (pastga qidiruv), <code>?so'z</code> (tepaga), <code>n</code>, <code>Shift+F</code> (jonli kuzatish), <code>q</code>. <code>wc -l/-w/-c</code>."
          ],
          realExample: "Server yiqilganda birinchi buyruq: <code>tail -n 50 /var/log/syslog</code> yoki jonli kuzatish uchun <code>tail -F /var/log/auth.log</code>.",
          clearDoubt: "<strong>Xavfli odat:</strong> Fayl oxiriga qator qo'shmoqchi bo'lsangiz <code>&gt;</code> emas, albatta <code>&gt;&gt;</code> ishlating — bitta <code>&gt;</code> butun faylni nolga tushirib yuboradi!",
          widget: "log_stream"
        }
      ],
      examTip: "Seminar Part F kaliti: `less` katta fayllarni to'liq RAM ga yuklamaydi va `Shift+F` bosilganda `tail -f` rejimiga o'tadi."
    },

    // ========================================================================
    // MODUL 08: find, BACKGROUND JOBS & 10 TA MOCK EXAM TESTI
    // ========================================================================
    {
      id: "m8_find_jobs_quiz",
      num: "08",
      tag: "Seminar 01 Part G & H + W10/W12 Mock Exam Tekshiruvi",
      title: "find Chuqur Qidiruv, Xavfsizlik, Background Jobs & Imtihon Testi",
      duration: "9 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Avval Ko'z Bilan Tekshir (-ls), Keyin Kes (-delete)",
        text: "<code>find</code> butun fayl daraxtini aylanib chiqadi. Agar avval <code>-ls</code> bilan nimalar topilganini ko'rmasdan darrov <code>-delete</code> yozsangiz, noto'g'ri shart tufayli muhim tizim fayllarini yo'q qilishingiz mumkin!"
      },
      sections: [
        {
          heading: "8.1 find Sintaksisi, Wildcard Qo'shtirnoq Qoidasi va -mtime Matematikasi",
          intro: "<code>find &lt;boshlash_papkasi&gt; &lt;shartlar&gt; &lt;amal&gt;</code> — Linux da fayllarni nomi, turi, hajmi, sanasi va egasi bo'yicha qidiradigan eng kuchli buyruq.",
          howItWorks: [
            "<strong>Qo'shtirnoq qoidasi:</strong> <code>find /var/log -name '*.log'</code> — shablon albatta qo'shtirnoqda bo'lishi shart, aks holda Bash uni avval joriy papkadagi fayllarga almashtirib yuboradi!",
            "<strong>Filtrlar:</strong> <code>-iname</code> (case-insensitive), <code>-type f/d/l</code>, <code>-size +100M 2&gt;/dev/null</code> (Permission denied xatolarini yashirish), <code>-user</code>, <code>-o</code> (OR), <code>!</code> (NOT).",
            "<strong>Vaqt (-mtime):</strong> <code>-mtime -7</code> (oxirgi 7 kun ichida o'zgargan yangi fayllar), <code>-mtime +7</code> (7 kundan oldingi eski fayllar).",
            "<strong>Xavfsiz O'chirish:</strong> Doim avval <code>-ls</code> yoki <code>-print</code> bering -> keyin <code>-delete</code> yoki <code>-exec rm -i {} \\;</code>."
          ],
          realExample: "<code>find / -type f -size +100M 2&gt;/dev/null</code> — kompyuterda joy egallab turgan barcha 100 MB dan katta fayllarni xato yozuvlarisiz topadi.",
          clearDoubt: "<strong><code>-exec rm -i {} \\;</code> siri:</strong> <code>{}</code> o'rniga har bir topilgan fayl nomi tushadi; <code>\\;</code> esa buyruq tugaganini Bash ga emas, <code>find</code> ga bildiradi.",
          widget: "find_timeline"
        },
        {
          heading: "8.2 Background Execution (&, jobs, kill %1)",
          intro: "Uzoq davom etadigan buyruq (masalan <code>tail -F</code>) terminalni band qilib qo'ymasin desangiz, uni fonga (background) yuborish kerak.",
          howItWorks: [
            "<code>tail -F /var/log/syslog &amp;</code> — buyruq oxiridagi <code>&amp;</code> uni fonga otadi va terminal darhol bo'shaydi.",
            "<code>jobs</code> — fondagi jarayonlar ro'yxatini (<code>[1] Running</code>) ko'rsatadi.",
            "<code>kill %1</code> (yoki <code>kill &lt;PID&gt;</code>) — 1-raqamli fon jarayonini to'xtatadi."
          ],
          realExample: "Serverda loglarni fonda yozib borib, ayni paytda <code>ls</code> va <code>find</code> bajarish uchun <code>&amp;</code> ishlatiladi — bu keyingi haftalardagi Process Management ga ko'prikdir.",
          clearDoubt: "<strong>Farq:</strong> <code>kill 1</code> PID=1 (systemd) ga murojaat qilsa, <code>kill %1</code> esa <code>jobs</code> ro'yxatidagi 1-fon ishini to'xtatadi!",
          widget: "bg_jobs"
        }
      ],
      examTip: "Quyidagi 10 ta yakuniy savol aynan W10 va W12 Mock Exam ning Week 1 mavzulariga oid eng muhim nazariy va amaliy savollaridir!"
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
