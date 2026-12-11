// ============================================================================
// WIUT OPERATING SYSTEMS (5COSC041C) — WEEK 1 NAZARIY BILIM REPOSITORY
// To'liq ma'ruza (L01, 81 slayd), Debian VM o'rnatish va S01 Seminar nazariyasi
// Uslub: Professor Turing (Feynman analogiyalari + Under the Hood + CW/Exam)
// ============================================================================

window.W1_THEORY_DATA = {
  weekTitle: "Week 1: OS Arxitekturasi, Virtualizatsiya va Linux Asoslari",
  subtitle: "Lecture 01 (81 slayd) + Debian Server Lab + Seminar 01 to'liq nazariy darsligi",
  cwLink: "CW1 (40%) + Final Exam (60%) — FHS, Inodelar, Dual-Mode, Links va find xavfsizligi asosiy imtihon savollaridir.",
  modules: [
    {
      id: "m1_kernel_dualmode",
      num: "01",
      tag: "Lecture 1 · Asoslar & Yadro",
      title: "Operatsion Tizim Nima? Kernel va Dual-Mode",
      duration: "6 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Restoran Direktori vs Oshpazlar",
        text: "Apparat (CPU, RAM, Disk) — bu oshxona jihozlari. Foydalanuvchi dasturlari (Chrome, Telegram) — mehmonlar. Agar mehmonlar to'g'ridan-to'g'ri pechka oldiga yugursa, oshxona yonib ketadi! Shuning uchun OS (Kernel) — hamma resursni tartib bilan taqsimlovchi, xavfsizlikni qo'riqlovchi bosh menejer."
      },
      sections: [
        {
          heading: "1. OS Ta'rifi va Tizim Qatlamlari",
          bullets: [
            "<strong>Operatsion Tizim (OS)</strong> — foydalanuvchi va apparat (Hardware) o'rtasidagi vositachi dastur. Uning ikkita bosh vazifasi: <em>Resurs taqsimlovchi (Resource Allocator)</em> va <em>Nazorat dasturi (Control Program)</em>.",
            "<strong>Kernel (Yadro)</strong> — kompyuter yoqilganidan o'chguncha RAM xotirada <u>doimiy ishlab turuvchi yagona dastur</u>. Qolgan barcha narsa esa System Programs (tizim bilan keladi, lekin yadro emas), Application Programs yoki Middleware (dasturchilarga tayyor DB/grafika freymvorklari) hisoblanadi.",
            "<strong>OS Asosiy Vazifalari:</strong> Program Execution, Resource Management (CPU, RAM, Disk, I/O), Security & Protection, User Convenience hamda Reliability (xatolarga chidamlilik)."
          ]
        },
        {
          heading: "2. OS Tarixi: ENIAC dan Linux va Cloud gacha",
          bullets: [
            "<strong>1940–50s (No OS & Batch):</strong> ENIAC da OS yo'q edi (perfokartalar). Keyin Batch Systems (IBM 7094) navbatdagi vazifaga avtomatik o'tib CPU bo'sh turishini kamaytirdi.",
            "<strong>1960s (Multiprogramming):</strong> RAM da bir nechta dastur saqlanadi; bittasi I/O kutsa, CPU ikkinchisiga o'tadi (IBM OS/360).",
            "<strong>1969 (Time-Sharing & UNIX):</strong> Ken Thompson va Dennis Ritchie Bell Labs da <strong>UNIX</strong> ni yaratdi (MULTICS ning soddaroq, modulli shakli). Portativlik va fayl ierarxiyasi bugungi Linux, macOS, Android poydevoridir.",
            "<strong>1980s–Hozir:</strong> CP/M, MS-DOS, Mac OS -> <strong>1991-yilda Linus Torvalds</strong> ochiq kodli <strong>Linux</strong> yadrosini chiqardi (GNU/FSF GPL 'copyleft' litsenziyasi bilan birlashib dunyoni egalladi)."
          ]
        },
        {
          heading: "3. Dual-Mode Operation & Hardware Timer (Imtihon Savoli!)",
          bullets: [
            "OS o'zini buzuq yoki zararli dasturlardan himoyalash uchun CPU da apparat darajasida <strong>Mode Bit</strong> mavjud: <code>1 = User Mode</code> (cheklangan), <code>0 = Kernel Mode</code> (to'liq huquq).",
            "<strong>Privileged Instructions:</strong> Xotirani tozalash, I/O qurilmalarni to'g'ridan-to'g'ri boshqarish yoki Timer o'rnatish kabi xavfli buyruqlar faqat Kernel Mode (<code>0</code>) da ruxsat etiladi. User Mode da bajarishga urinish Hardware Exception (Trap) chiqarib, dasturni to'xtatadi.",
            "<strong>System Call:</strong> Oddiy dastur diskdan fayl o'qimoqchi bo'lsa, <code>read()</code> tizim chaqiruvini (software interrupt / trap) yuboradi -> CPU Mode Bit ni <code>0</code> ga o'giradi -> Kernel ishni bajaradi -> qaytishda yana <code>1</code> ga tiklaydi.",
            "<strong>Hardware Timer:</strong> Biror dastur <code>while(true)</code> cheksiz siklga tushib CPU ni monopol qilib olmasligi uchun OS taymerga hisoblagich qo'yadi. Vaqt nolga tushganda Interrupt chiqib, boshqaruv OS ga qaytadi!"
          ]
        }
      ],
      widget: "dual_mode",
      examTip: "Final Exam da tez-tez so'raladi: 'Program vs Kernel farqi' va 'User Mode dan Kernel Mode ga o'tish mexanizmi (System Call / Trap & Mode Bit = 0 -> 1)'."
    },
    {
      id: "m2_architecture_storage",
      num: "02",
      tag: "Lecture 1 · Apparat & Xotira",
      title: "Kompyuter Arxitekturasi, Interruptlar, DMA va Xotira",
      duration: "6 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Eshik Qo'ng'irog'i (Interrupt) vs Shaxsiy Kuryer (DMA)",
        text: "Polling (har soniya eshikni ochib 'pochta keldimi?' deb qarash) CPU vaqtini isrof qiladi. Interrupt — bu kuryer kelgandagina jiringlaydigan eshik qo'ng'irog'i! DMA esa — katta yuk mashinasini (disk blokini) CPU ga xalaqit bermay to'g'ridan-to'g'ri omborga (RAM ga) tushirib, faqat hammasi tugaganda 1 marta qo'ng'iroq qilishdir."
      },
      sections: [
        {
          heading: "1. Tizim Strukturasi, Interrupt va DMA",
          bullets: [
            "<strong>Common Bus & Controllers:</strong> Bir yoki bir nechta CPU lar hamda qurilma kontrollerlari umumiy shina (System Bus) orqali shared RAM ga ulanadi. Har bir kontrollerning o'z <em>local buffer</em>i va OS da unga mos <strong>Device Driver</strong>i bor.",
            "<strong>Interrupt-Driven OS:</strong> Zamonaviy OS uzilishlar asosida ishlaydi. Hardware Interrupt (klaviatura, disk tugashi) yoki Software Interrupt / Trap (0 ga bo'lish xatosi yoki System Call). CPU joriy manzilni saqlab, <em>Interrupt Service Routine (ISR)</em> ni bajaradi.",
            "<strong>DMA (Direct Memory Access):</strong> Tezkor SSD/tarmoq kartalari har bir bayt uchun CPU ni bezovta qilmasdan, to'g'ridan-to'g'ri xotira bloklarini RAM ga ko'chiradi va blok tugaganda <u>faqat 1 ta interrupt</u> yuboradi.",
            "<strong>Bootstrap Program:</strong> Kompyuter yoqilganda ROM/EPROM (Firmware: BIOS/UEFI) dagi boshlang'ich dastur apparatni tekshirib, Kernel ni RAM ga yuklaydi va System Daemon larni ishga tushiradi."
          ]
        },
        {
          heading: "2. Xotira Ierarxiyasi (Storage Hierarchy) va O'lchov Birliklari",
          bullets: [
            "<strong>Tezlik-Narx-Volatillik piramidasi:</strong> 1) <em>Registers</em> (0.25–0.5 ns, CMOS, CPU ichida) -> 2) <em>Cache L1–L3</em> (0.5–25 ns, SRAM) -> 3) <em>Main Memory RAM</em> (80–250 ns, DRAM, volatile) -> 4) <em>SSD</em> (~50,000 ns = 0.05 ms, NAND Flash, non-volatile) -> 5) <em>HDD</em> (~5,000,000 ns = 5 ms, magnit disk, platters/tracks/sectors).",
            "<strong>Muhim qoida:</strong> CPU to'g'ridan-to'g'ri murojaat qila oladigan yagona katta xotira — <strong>Main Memory (RAM)</strong>. Elektr o'chganda undagi ma'lumot yo'qoladi (<em>volatile</em>).",
            "<strong>Caching & Coherency:</strong> Sekin diskdan olingan ma'lumot vaqtincha tez xotirada (keshda) saqlanadi. Ko'p yadroli tizimda barcha CPU keshlari bir xil yangi qiymatni ko'rishi (<em>Cache Coherency</em>) shart.",
            "<strong>Bit, Byte, Word:</strong> 1 Byte = 8 bits; Word = CPU registrining tabiiy o'lchami (masalan, 64-bit = 8 byte). Saqlashda 1 KB = 1024 B, 1 MB = 1024^2 B, lekin <u>tarmoq tezligi bitlarda (bps, Mbps)</u> o'lchanadi!"
          ]
        },
        {
          heading: "3. Ko'p Protsessorli va Klaster Tizimlar (SMP, NUMA, Cluster)",
          bullets: [
            "<strong>SMP (Symmetric Multiprocessing):</strong> Barcha CPU lar teng huquqli bo'lib, hamma vazifani bajaradi (Throughput va ishonchlilik yuqori). <strong>AMP (Asymmetric)</strong> da esa har bir CPU ga bitta maxsus vazifa beriladi (xo'jayin-ishchi).",
            "<strong>Dual/Multi-Core & NUMA:</strong> Bitta chip ichida bir nechta hisoblash yadrosi (Core) joylashadi. NUMA (Non-Uniform Memory Access) da har bir CPU o'z mahalliy RAM siga tezroq, boshqasinikiga sekinroq murojaat qiladi.",
            "<strong>Clustered Systems:</strong> Alohida serverlar tarmoq va umumiy SAN xotira orqali bitta tizimdek ishlaydi (<em>High Availability</em>). Asymmetric cluster da 1 tugun <em>hot-standby</em> zaxirada kutadi; Symmetric da hammasi birga ishlaydi va <em>DLM (Distributed Lock Manager)</em> to'qnashuvning oldini oladi."
          ]
        }
      ],
      widget: "storage_dma",
      examTip: "Table 1.1 raqamlarini eslab qoling: RAM volatile va ~100ns, SSD ~0.05ms, HDD ~5ms (HDD RAM dan minglab marta sekin!)."
    },
    {
      id: "m3_os_services_vm_debian",
      num: "03",
      tag: "Lecture 1 + Debian Lab · Virtualizatsiya",
      title: "OS Tuzilmalari, Virtualizatsiya va Debian Server O'rnatish",
      duration: "7 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Bino Ichida Bino (VirtualBox & Hypervisor)",
        text: "Oddiy dastur — kvartiradagi mebel. Virtual Machine (VirtualBox) esa — asosiy kompyuteringiz ichida alohida devor, alohida elektr hisoblagich va alohida kalitga ega mustaqil 'kichik xonadon' (Guest OS). Agar ichkarida Debian ni buzib qo'ysangiz ham, asosiy Windows ingizga hech narsa qilmaydi!"
      },
      sections: [
        {
          heading: "1. Multiprogramming vs Multitasking & Kernel Ma'lumot Tuzilmalari",
          bullets: [
            "<strong>Multiprogramming (Batch):</strong> CPU bo'sh qolmasligi uchun bir nechta ishni navbatma-navbat bajaradi (biri disk kutsa ikkinchisiga o'tadi). <strong>Multitasking (Timesharing)</strong> esa CPU ni shu qadar tez almashtiradiki (< 1 sek), foydalanuvchi hamma dastur bilan bir vaqtda jonli muloqot qila oladi.",
            "<strong>Process vs Program:</strong> Program — diskda yotgan passiv kod fayli; <strong>Process</strong> — RAM da ishlab turgan faol jarayon (Program Counter bilan).",
            "<strong>I/O Subsystem 3 ta texnikasi:</strong> <em>Buffering</em> (ma'lumot ko'chishda vaqtincha saqlash), <em>Caching</em> (tez xotirada nusxa saqlash), <em>Spooling</em> (bir vazifa chiqishini boshqasining kirishiga navbatlash, masalan printer).",
            "<strong>Protection vs Security & Kernel Data Structures:</strong> Protection (UID/GID/Privilege Escalation bilan ichki ruxsat nazorati) vs Security (tashqi hujumlardan himoya). Kernel ichida Singly/Doubly/Circular Linked List, Red-Black Balanced Tree (<code>O(lg n)</code>), Hash Map va Bitmap ishlatiladi (<code>&lt;linux/list.h&gt;</code>)."
          ]
        },
        {
          heading: "2. Virtualizatsiya, Hisoblash Muhitlari va Cloud",
          bullets: [
            "<strong>Emulation vs Virtualization:</strong> Agar CPU arxitekturasi boshqa bo'lsa (masalan ARM da x86 ishlatish), tarjimon kerak — bu <em>Emulation</em> (eng sekin). CPU bir xil bo'lib, VMM (Hypervisor: VirtualBox, VMware) bir necha Guest OS ni bevosita ishlatsa — bu <strong>Virtualization</strong>.",
            "<strong>Hisoblash Muhitlari:</strong> Traditional, Mobile (GPS/gyroscope/batareya tejamkorligi), Client-Server, Peer-to-Peer (hamma tugun teng), Real-Time Embedded (qat'iy vaqt cheklovi — kechiksa xato!), va <strong>Cloud Computing</strong>: <em>IaaS</em> (server/disk), <em>PaaS</em> (tayyor platforma/DB), <em>SaaS</em> (tayyor dastur)."
          ]
        },
        {
          heading: "3. Debian 13 Server (No GUI) & VirtualBox Amaliyoti",
          bullets: [
            "<strong>Nega Text-Mode (No GUI) Server?</strong> Grafik interfeyssiz Debian Server faqat ~150 MB RAM yeydi, tez yuklanadi, hujum maydoni (attack surface) kichik va haqiqiy production serverlarda (AWS, Azure) SSH orqali CLI da boshqariladi.",
            "<strong>VM Spetsifikatsiyasi:</strong> <code>debian-13.2.0-amd64-netinst.iso</code>, 2048 MB RAM, 2 vCPU, 20 GB Dynamically Allocated VDI, NAT tarmoq.",
            "<strong>O'rnatishdan keyingi muhim qadamlar:</strong><br>• Tizim yangilash & Kompilyatorlar: <code>sudo apt update && sudo apt upgrade -y</code> hamda <code>sudo apt install build-essential dkms linux-headers-$(uname -r) -y</code><br>• VirtualBox Guest Additions: <code>sudo mkdir -p /mnt/cdrom && sudo mount /dev/cdrom /mnt/cdrom && sudo ./VBoxLinuxAdditions.run --nox11</code><br>• Agar <code>sudo</code> yo'q bo'lsa: <code>root</code> bo'lib <code>apt install sudo -y && usermod -aG sudo username</code><br>• Ekran o'lchami (GRUB): Boot da <code>c</code> -> <code>videoinfo</code>; so'ng <code>/etc/default/grub</code> da <code>GRUB_GFXMODE=1024x768</code> & <code>GRUB_GFXPAYLOAD_LINUX=keep</code> -> <code>sudo update-grub && sudo reboot</code>."
          ]
        }
      ],
      widget: "boot_vm",
      examTip: "Lab & Viva savoli: 'Nega Guest Additions o'rnatishdan oldin linux-headers-$(uname -r) va build-essential kerak?' — Chunki VirtualBox drayver modullari aynan joriy kernel versiyasi uchun kompilyatsiya qilinadi!"
    },
    {
      id: "m4_fhs_navigation",
      num: "04",
      tag: "Seminar 01 · Part D · Fayl Tizimi",
      title: "Linux FHS Katalog Daraxti, Absolyut vs Nisbiy Yo'l",
      duration: "5 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Bitta Katta Daraxt vs Ko'p Harfli Disklar",
        text: "Windows har bir diskni alohida uy deb ataydi (C:\\, D:\\). Linux esa hammani bitta yagona ildiz `/` (Root) dan o'sib chiqqan daraxt shoxlariga joylaydi! Yangi USB fleshka ulasangiz ham, u shunchaki `/mnt/usb` degan shoxga 'payvand' (mount) qilinadi."
      },
      sections: [
        {
          heading: "1. Linux FHS (Filesystem Hierarchy Standard) Xaritasi",
          bullets: [
            "<code>/</code> <strong>(Root):</strong> Butun fayl tizimining yagona boshlanish nuqtasi.",
            "<code>/home/&lt;user&gt;</code> (<code>~</code>): Oddiy foydalanuvchilarning shaxsiy hujjatlari va sozlamalari (masalan <code>/home/student</code>). <code>/root</code> esa faqat Administrator (superuser) ning shaxsiy uyi — <code>/</code> bilan adashtirmang!",
            "<code>/etc</code>: Tizim konfiguratsiya fayllari (<code>/etc/passwd</code>, <code>/etc/default/grub</code>, Nginx/SSH sozlamalari).",
            "<code>/var</code> va <code>/var/log</code>: Doimiy o'zgaruvchi ma'lumotlar, navbatlar va tizim jurnallari (<code>syslog</code>, <code>auth.log</code>).",
            "<code>/tmp</code>: Vaqtinchalik fayllar (barcha foydalanuvchilar yozishi mumkin, qayta yuklashda tozalanadi).",
            "<code>/bin</code> &amp; <code>/usr/bin</code>: Asosiy buyruqlar (<code>ls</code>, <code>cp</code>) va foydalanuvchi dasturlari. <code>/mnt</code>: CD-ROM yoki tashqi disklarni vaqtincha ulash nuqtasi."
          ]
        },
        {
          heading: "2. Case-Sensitivity va Navigatsiya Asoslari",
          bullets: [
            "<strong>Katta-kichik harf farqi (Case-Sensitive):</strong> Linux da <code>Notes.txt</code>, <code>notes.txt</code> va <code>NOTES.TXT</code> — uchta mutlaqo boshqa-boshqa fayl!",
            "<strong>Absolyut yo'l:</strong> Har doim <code>/</code> dan boshlanadi (masalan <code>/var/log/syslog</code>) — qayerda turganingizdan qat'i nazar ishlaydi. <strong>Nisbiy yo'l:</strong> Joriy papkaga nisbatan yoziladi (<code>../Documents</code>).",
            "<strong>Asosiy navigatsiya buyruqlari:</strong> <code>pwd</code> (men qayerdaman?), <code>cd .</code> (shu yer), <code>cd ..</code> (1 pog'ona yuqoriga), <code>cd ~</code> (uyga), <code>cd -</code> (oldingi turgan papkaga sakrash!).",
            "<strong>Yordam olish (Manual):</strong> <code>man &lt;buyruq&gt;</code> ichida <code>/qidiruv</code> bilan izlash, <code>n</code> bilan keyingi natija, <code>q</code> bilan chiqish; tezkor qisqacha ma'lumot uchun <code>&lt;buyruq&gt; --help</code>."
          ]
        }
      ],
      widget: "fhs_explorer",
      examTip: "Imtihon tuzog'i: `/root` — root foydalanuvchining uy papkasi; `/` — esa eng yuqori Root katalog. Ikkalasini hech qachon aralashtirmang!"
    },
    {
      id: "m5_lsl_inodes_links",
      num: "05",
      tag: "Seminar 01 · Part E & Task 4 · Yadro Siri",
      title: "ls -l Anatomiyasi, Inodelar va Hard vs Soft Linklar",
      duration: "7 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Kitob Raqami (Inode) vs Yorliq (Symlink)",
        text: "Kutubxonada kitobning o'zi bitta javonda yotibdi (Inode #4821). <strong>Hard Link</strong> — bu katalogdagi ikkinchi bir xil indeks kartochkasi (ikkalasi ham to'g'ri #4821 javonga olib boradi; bittasini yirtsangiz ham kitob turaveradi!). <strong>Soft Link</strong> esa — birinchi kartochkaga 'falon nomli kartochkaga qarang' deb yozilgan eslatma. Agar asl kartochka yo'qolsa, eslatma havoda muallaq qoladi (Broken Link)!"
      },
      sections: [
        {
          heading: "1. ls -l Chiqishining 7 ta Maydoni va Saralash",
          bullets: [
            "Muhim bayroqlar: <code>ls -la</code> (yashirin <code>.</code> fayllar bilan), <code>ls -lh</code> (KB/MB formatda), <code>ls -lt</code> (vaqt bo'yicha), <code>ls -ltr</code> (eng yangisi eng pastda!), <code>ls -lhS</code> (hajm bo'yicha eng kattadan kichikka).",
            "<code>drwx------ 2 dm dm 4096 May 8 2025 Downloads</code> satri 7 qismdan iborat: <strong>1)</strong> Turi va Ruxsatlar (<code>d</code> papka, <code>-</code> fayl, <code>l</code> symlink + <code>rwx</code> 3 guruh: User/Group/Others), <strong>2)</strong> Hard linklar soni, <strong>3)</strong> Egasi, <strong>4)</strong> Guruh, <strong>5)</strong> Hajmi (bayt), <strong>6)</strong> O'zgartirilgan sana, <strong>7)</strong> Nomi."
          ]
        },
        {
          heading: "2. Inode Nima va Qanday Ishlaydi?",
          bullets: [
            "Linux da faylning nomi va uning ichidagi ma'lumot <strong>alohida</strong> saqlanadi! Papka (Directory) — bu shunchaki <code>[Fayl Nomi -> Inode #]</code> juftliklari jadvalidir.",
            "<strong>Inode (Index Node)</strong> faylning barcha metama'lumotlarini (ruxsatlar, UID/GID, hajm, vaqt, <em>link count</em> va disk bloklariga pointerlar) saqlaydi. Inode raqamini <code>ls -i</code> yoki <code>stat fayl</code> bilan ko'rasiz."
          ]
        },
        {
          heading: "3. Hard Link (ln) vs Symbolic / Soft Link (ln -s)",
          bullets: [
            "<strong>Hard Link (<code>ln original hard</code>):</strong> Xuddi o'sha Inode # ga ikkinchi nom beradi (<code>Link Count = 2</code>). <code>rm original</code> qilsangiz ham, Link Count <code>1</code> ga tushadi xolos — <u>ma'lumot o'chmaydi!</u> Diskdan faqat Link Count = <code>0</code> bo'lgandagina o'chadi. Cheklovi: papkalarga va boshqa disk/partitionlarga qo'yib bo'lmaydi.",
            "<strong>Soft / Symbolic Link (<code>ln -s original soft</code>):</strong> Yangi Inode raqami bilan <code>l</code> turidagi kichik fayl yaratadi va ichida faqat asl fayl <em>yo'li (matn)</em> ni saqlaydi. Agar <code>original</code> o'chirilsa, symlink <strong>Broken / Dangling Link</strong> ga aylanadi (<code>cat soft</code> -> <em>No such file or directory</em>). Papkalar va turli disklar aro bemalol ishlaydi!"
          ]
        }
      ],
      widget: "inode_links",
      examTip: "Seminar Task 4 klassik test: `ln a b` so'ng `ln -s a c` qilib `rm a` bajarganda `cat b` ishlaydi (sababi bir xil Inode, link count=1), lekin `cat c` xato beradi!"
    },
    {
      id: "m6_crud_log_viewers",
      num: "06",
      tag: "Seminar 01 · Part E & F · Fayl & Loglar",
      title: "Fayl Boshqaruvi va Katta Loglarni Tahlil Qilish",
      duration: "5 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Butun Kitobni Stolda Ochish vs Sahifalab O'qish",
        text: "10 GB lik server logini <code>cat</code> bilan ochish — bu 10,000 sahifali kitobni bir soniyada stolga sochib yuborish (terminal qotib qoladi!). <code>less</code> esa faqat ko'zingiz tushgan 1 ta sahifani ochadi. <code>tail -F</code> esa oxirgi sahifada turib, yangi yozilgan qatorlarni jonli ravishda kuzatib turadi."
      },
      sections: [
        {
          heading: "1. Fayl va Katalog Boshqaruvi (CRUD & Xavfsizlik)",
          bullets: [
            "<code>mkdir -p a/b/c</code> — bir yo'la ichma-ich papkalarni xatosiz yaratish. <code>rmdir</code> — faqat <strong>bo'sh</strong> papkani o'chiradi.",
            "<code>touch file</code> — bo'sh fayl yaratadi yoki mavjud faylning vaqtini yangilaydi; <code>touch -d '2024-01-01' file</code> — aniq sana qo'yadi (<code>find -mtime</code> testlari uchun!).",
            "<code>cat &gt; f.txt</code> — eski tarkibni <strong>tozalab ustidan yozadi</strong> (overwrite), <code>cat &gt;&gt; f.txt</code> esa <strong>oxiriga qo'shadi</strong> (append). (Yozishni tugatish: <code>Ctrl+D</code>).",
            "<code>cp -r src dest</code> (papkani nusxalashda <code>-r</code> shart), <code>mv old new</code> (ham ko'chiradi, ham nom o'zgartiradi). Himoya uchun <code>-i</code> (interactive: ustidan yozish/o'chirishdan oldin so'raydi). <code>rm -rf</code> — qaytarib bo'lmaydigan eng xavfli buyruq!"
          ]
        },
        {
          heading: "2. Log Ko'rish: head, tail -F, more, less va wc",
          bullets: [
            "<code>head -n 10 file</code> — boshidan 10 qator; <code>tail -n 20 file</code> — oxiridan 20 qator.",
            "<code>tail -f</code> vs <code>tail -F</code>: <code>-f</code> fayl deskriptori/inode ni kuzatadi; <code>-F</code> esa (<code>--follow=name --retry</code>) fayl nomi bo'yicha kuzatadi — log fayl aylantirilib (log rotation) yangisi yaratilganda ham uzilmay davom etadi!",
            "<code>less</code> (<code>more</code> dan ustun, faylni to'liq RAM ga yuklamaydi): <code>Space / b</code> (oldinga/orqaga), <code>&lt; / &gt;</code> (boshi/oxiri), <code>/so'z</code> (pastga izlash), <code>?so'z</code> (tepaga izlash), <code>n</code> (keyingi topilma), <code>Shift+F</code> (jonli tail rejimi!), <code>q</code> (chiqish).",
            "<code>wc</code> (Word Count): <code>wc -l</code> (qatorlar soni), <code>-w</code> (so'zlar), <code>-c</code> (baytlar)."
          ]
        }
      ],
      widget: "log_stream",
      examTip: "CLI tuzog'i: `>` faylni to'liq o'chirib ustidan yozadi, `>>` oxiriga qo'shadi. Log tahlilida `less` ichida `Shift+F` bosish `tail -f` rejimiga o'tkazadi!"
    },
    {
      id: "m7_find_jobs_safety",
      num: "07",
      tag: "Seminar 01 · Part G & H · Qidiruv & Fon",
      title: "find Bilan Chuqur Qidiruv, Xavfsizlik va Fon Jarayonlari",
      duration: "6 daqiqa",
      analogy: {
        title: "Feynman Analogiyasi: Xavfsizlik Qulfi — Avval Ko'r (-ls), Keyin Kes (-delete)",
        text: "<code>find</code> — butun binodagi har bir tortmani tintib chiqadigan robot-detektiv. Agar unga birdan 'topgan hamma narsangni yoqib yubor (<code>-delete</code>)' desangiz, bitta noto'g'ri shart tufayli butun tizimni o'chirib qo'yishingiz mumkin! Shu bois Professional qoida: avval <code>-ls</code> bilan ro'yxatini ko'r!"
      },
      sections: [
        {
          heading: "1. find Sintaksisi va Asosiy Filtrlar",
          bullets: [
            "Umumiy qolip: <code>find &lt;qayerdan&gt; &lt;shartlar&gt; &lt;amal&gt;</code>. Masalan: <code>find /var/log -name '*.log'</code>.",
            "<strong>Nom &amp; Tur:</strong> <code>-name</code> (harfga sezgir; <u>albatta qo'shtirnoq ichida</u> yozing, aks holda Bash avval kengaytirib yuboradi!), <code>-iname</code> (katta-kichik farqsiz), <code>-type f</code> (fayl), <code>-type d</code> (katalog), <code>-type l</code> (symlink).",
            "<strong>Hajm &amp; Xatolarni yashirish:</strong> <code>find / -size +100M 2&gt;/dev/null</code>. Bu yerda <code>+</code> katta, <code>-</code> kichik; <code>2&gt;/dev/null</code> esa ruxsat yo'q papkalar chiqaradigan 'Permission denied' xatolarini axlat qutisiga tashlaydi.",
            "<strong>Vaqt (-mtime):</strong> <code>-mtime -7</code> (oxirgi 7 kun ichida o'zgargan yangi fayllar), <code>-mtime +7</code> (7 kundan oldin o'zgargan eski fayllar), <code>-mtime 7</code> (aynan 7 kun oldin).",
            "<strong>Mantiq va Egasi:</strong> <code>-user talaba</code>, <code>-o</code> (OR), <code>!</code> (NOT)."
          ]
        },
        {
          heading: "2. Xavfsiz O'chirish (-ls, -exec) va Background Execution",
          bullets: [
            "<strong>Majburiy Qoida:</strong> Hech qachon <code>-delete</code> ni tekshirmasdan ishlatmang! Avval <code>find . -name '*.tmp' -ls</code> (yoki <code>-print</code>) bajaring, ro'yxat to'g'riligiga ishonch hosil qilgachgina <code>-delete</code> yoki xavfsizroq <code>-exec rm -i {} \\;</code> qo'llang.",
            "<strong><code>-exec ... {} \\;</code> nimani anglatadi?</strong> <code>{}</code> — find topgan har bir fayl yo'li o'rniga qo'yiladigan placeholder; <code>\\;</code> — esa <code>-exec</code> buyrug'i tugaganini Bash ga emas, <code>find</code> ga bildiruvchi belgi.",
            "<strong>Background Execution (Part H):</strong> Buyruq oxiriga <code>&amp;</code> qo'yilsa u fonda ishlaydi (masalan <code>tail -F /var/log/syslog &amp;</code>). <code>jobs</code> — fondagi ishlarni (<code>[1] Running</code>) ko'rsatadi; <code>kill %1</code> (yoki <code>kill PID</code>) — fon jarayonini to'xtatadi."
          ]
        }
      ],
      widget: "find_timeline",
      examTip: "Seminar Security Rule: `find` da `-name \"*.log\"` ni qo'shtirnoqsiz yozish (wildcard expansion) va `-delete` ni `-ls` siz ishlatish — Week 1 dagi 2 ta eng katta xato!"
    }
  ],

  quickQuiz: [
    {
      q: "Dastur oddiy rejimdan (User Mode = 1) disk o'qish uchun Kernel Mode (0) ga qanday o'tadi?",
      options: [
        "Dastur Mode Bit ni to'g'ridan-to'g'ri 0 ga o'zgartiradi",
        "System Call (software interrupt / trap) orqali CPU boshqaruvni Kernel ga topshiradi",
        "Hardware Timer nolga tushishini kutadi",
        "Device driver ni user space ga ko'chiradi"
      ],
      correct: 1,
      explain: "User dastur Mode Bit ni o'zi 0 qila olmaydi (bu xavfsizlikni buzardi). Faqat System Call (trap) orqali CPU Mode Bit ni 0 ga o'tkazib, Kernel xizmatini chaqiradi."
    },
    {
      q: "Agar `ln orig.txt hard.txt` va `ln -s orig.txt soft.txt` bajarilgandan keyin `rm orig.txt` qilinsa, nima sodir bo'ladi?",
      options: [
        "Ikkala havola ham ishlamay qoladi",
        "soft.txt ishlaydi, hard.txt buziladi",
        "hard.txt ishlaydi (ma'lumot saqlanadi, link count 1 bo'ladi), soft.txt esa broken link ga aylanadi",
        "rm orig.txt xato beradi"
      ],
      correct: 2,
      explain: "Hard link bir xil Inode ga bog'lanadi, shuning uchun link count 2 dan 1 ga tushadi va fayl ma'lumoti saqlanadi. Soft link esa faqat matnli yo'lni saqlaganligi sababli uzilib qoladi."
    },
    {
      q: "`find /var/log -name '*.log' -mtime -7` nimani topadi?",
      options: [
        "7 kundan eski .log fayllarni",
        "Oxirgi 7 kun ichida o'zgartirilgan .log fayllarni",
        "Aynan 7 MB dan katta .log fayllarni",
        "Faqat /var/log ichidagi papkalarni"
      ],
      correct: 1,
      explain: "Linux `find` da `-mtime -N` oxirgi N kun ichida o'zgargan fayllarni, `+N` esa N kundan oldin (eski) fayllarni bildiradi."
    },
    {
      q: "Qaysi buyruq 5 GB lik faylni to'liq RAM ga yuklamasdan sahifalab o'qishga va Shift+F bilan jonli kuzatishga imkon beradi?",
      options: [
        "cat -n",
        "wc -l",
        "less",
        "head -n 5"
      ],
      correct: 2,
      explain: "`less` katta fayllarni xotiraga birdan yuklamaydi (lazy reading), oldinga-orqaga yurish, `/` bilan qidirish va `Shift+F` bilan jonli kuzatishni qo'llaydi."
    },
    {
      q: "Tezkor SSD yoki tarmoq kartasi katta blokni CPU ga xalaqit bermay to'g'ridan-to'g'ri RAM ga yozib, blok tugaganda 1 marta signal berishi nima deyiladi?",
      options: [
        "Polling I/O",
        "Spooling",
        "DMA (Direct Memory Access)",
        "Time-Sharing"
      ],
      correct: 2,
      explain: "DMA kontrolleri CPU ishtirokisiz ma'lumot blokini buffer dan RAM ga ko'chiradi va faqat blok tugaganda 1 ta interrupt generatsiya qiladi."
    }
  ]
};
