const img = (filename) => `${import.meta.env.BASE_URL}images/${encodeURIComponent(filename)}`;

const bespokeCaseStudies = {
  'axa-hc-app': {
    title: 'AXA~ME',
    year: '2025',
    heroImage: img('axa.png'),
    heroTags: ['Mobile & Website APPS', 'HRIS'],
    heroDescription: {
      en: "A clean, modern design inspired by trust and clarity. AXA~ME combines AXA Mandiri's signature blue tones with an intuitive interface built for everyday productivity.",
      id: 'Desain bersih dan modern yang terinspirasi dari kepercayaan dan kejelasan. AXA~ME memadukan nuansa biru khas AXA Mandiri dengan antarmuka intuitif untuk produktivitas harian.',
    },
    knowMore: {
      title: {
        en: "Inspired by AXA Mandiri's identity of trust and reliability, this project explores the balance between clean, professional visuals and human-centered, everyday usability.®",
        id: 'Terinspirasi dari identitas kepercayaan AXA Mandiri, proyek ini memadukan visual profesional yang bersih dengan usabilitas harian yang berpusat pada pengguna.®',
      },
      subtitle: {
        en: 'Built for 1,000+ Employees Across AXA Mandiri',
        id: 'Dibangun untuk 1.000+ Karyawan AXA Mandiri',
      },
      paragraph: {
        en: "Inspired by AXA Mandiri's brand identity, this project combines bold blue accents with a clean, structured interface. The goal was to simplify everyday HR tasks — from attendance to leave submission — into an experience that feels intuitive and effortless. From centralized dashboards to seamless mobile flows, AXA~ME reflects a balance between corporate trust and modern usability.",
        id: 'Terinspirasi dari identitas brand AXA Mandiri, proyek ini memadukan aksen biru tegas dengan antarmuka terstruktur yang bersih. Tujuannya adalah menyederhanakan tugas HR harian — mulai dari absensi hingga pengajuan cuti — menjadi pengalaman yang intuitif dan ringan.',
      },
    },
    banner1Image: img('Axa me.png'),
    problem: {
      title: {
        en: 'Before AXA~ME, employees relied on HC Corner a web-based HR platform made up of many separate applications, each running on its own database. Consolidating this into one seamless, efficient system required rethinking both the data architecture and the user experience.',
        id: 'Sebelum AXA~ME, karyawan mengandalkan HC Corner, platform HR berbasis web yang terdiri dari banyak aplikasi terpisah dengan database masing-masing. Menyatukannya membutuhkan perancangan ulang arsitektur data dan pengalaman pengguna.',
      },
      paragraph: {
        en: 'AXA Mandiri previously used HC Corner, a web-based Human Capital system that housed multiple standalone applications each built on a "one app, one master data" structure. This fragmented setup made data management complex and inefficient, both for employees navigating different tools and for administrators maintaining consistency across systems. AXA~ME was designed to solve this by consolidating 10+ HRIS modules including attendance, meeting booking, leave submission, and learning hour tracking into a single mobile experience, backed by one unified master data system.',
        id: 'Sebelumnya AXA Mandiri menggunakan HC Corner dengan struktur "satu aplikasi, satu master data" yang terpisah-pisah. Kondisi ini membuat pengelolaan data rumit bagi admin dan membingungkan karyawan. AXA~ME hadir menyatukan 10+ modul HRIS termasuk absensi, pemesanan ruang rapat, cuti, dan pelacakan jam belajar ke dalam satu aplikasi mobile dengan master data terpadu.',
      },
    },
    comparisonImages: [
      { src: img('HR Corner.png'), alt: 'HR Corner Legacy Portal', bg: 'bg-[#12255B]' },
      { src: img('HR attendance.png'), alt: 'AXA Indonesia HR Attendance System', bg: 'bg-[#EAEAEA]' },
    ],
    solution: {
      title: {
        en: 'AXA~ME is designed to solve the challenges of HC Corner by consolidating 10+ HRIS modules into a single mobile application, backed by one unified master data system.',
        id: 'AXA~ME dirancang untuk menjawab tantangan HC Corner dengan menyatukan 10+ modul HRIS ke dalam satu aplikasi mobile yang didukung satu sistem master data terpadu.',
      },
      paragraph: {
        en: 'AXA~ME brings together every module that previously ran separately in HC Corner, including attendance, meeting booking, leave submission, and learning hour tracking, into a single mobile platform with one integrated user matrix. This shift not only simplified the underlying architecture but also transformed the way over 1,000 employees interact with HR processes on a daily basis. The app is also built to be dynamic, allowing the HR team to configure and adjust the system independently with ease.',
        id: 'AXA~ME menggabungkan seluruh modul yang sebelumnya terpisah di HC Corner ke dalam satu platform mobile dengan matriks pengguna terintegrasi. Perubahan ini menyederhanakan arsitektur sekaligus mentransformasi cara lebih dari 1.000 karyawan berinteraksi dengan layanan HR setiap hari.',
      },
    },
    banner2Image: img('AXA_ME Mobile Experience Showcase.png'),
    concept: {
      title: {
        en: 'AXA~ME is built for AXA Mandiri employees who need a fast, unified, and reliable HR experience. With a clean design and seamless integration across modules.',
        id: 'AXA~ME dibangun untuk karyawan AXA Mandiri yang membutuhkan pengalaman HR yang cepat, terpadu, dan andal dengan integrasi mulus antar modul.',
      },
      paragraph: {
        en: "A company's internal HR system is more than just a tool, it's the daily touchpoint that shapes how employees experience their workplace. AXA~ME was designed to make that experience effortless. By consolidating 10+ previously fragmented HRIS modules into one mobile platform, this project ensures every HR process, from attendance to leave submission, feels connected and intuitive. Beyond usability, performance is at the core of AXA~ME—revamping multi-step flows into 1–2 step interactions.",
        id: 'Sistem HR internal bukan sekadar alat, melainkan titik sentuh harian yang membentuk pengalaman kerja karyawan. Dengan menyederhanakan alur multi-langkah menjadi interaksi 1–2 langkah, AXA~ME membuat setiap proses HR terasa cepat, terhubung, dan intuitif.',
      },
    },
    canvasImage: img('preview figma AXA ME.png'),
  },

  'insertlive-redesign': {
    title: 'Insertlive',
    year: '2025',
    heroImage: img('Insertlive Website Redesign Showcase.png'),
    heroTags: ['Website Redesign', 'UI/UX Design'],
    heroDescription: {
      en: "A modern editorial redesign for Indonesia's entertainment news portal—pairing Trans TV's bold red identity with clean, scannable layouts across desktop and mobile.",
      id: 'Desain ulang editorial modern untuk portal berita hiburan Indonesia—memadukan identitas merah tegas Trans TV dengan tata letak bersih dan mudah dipindai di desktop maupun mobile.',
    },
    knowMore: {
      title: {
        en: "Reimagining Indonesia's leading entertainment news portal with a cleaner editorial hierarchy, faster story discovery, and mobile-first readability.®",
        id: 'Merancang ulang portal berita hiburan terkemuka Indonesia dengan hierarki editorial lebih bersih, penemuan berita lebih cepat, dan keterbacaan mobile-first.®',
      },
      subtitle: {
        en: 'Built for High-Volume Entertainment News & Video Readers',
        id: 'Dirancang untuk Pembaca Berita Hiburan & Video Bervolume Tinggi',
      },
      paragraph: {
        en: "Insertlive publishes breaking celebrity stories, lifestyle features, and entertainment videos around the clock. This redesign brings structure to high-density media content—balancing bold visual headlines, modular story grids, and seamless responsive breakpoints so readers stay engaged on any device.",
        id: 'Insertlive menerbitkan berita selebritas, gaya hidup, dan video hiburan sepanjang hari. Desain ulang ini menghadirkan struktur rapi pada konten media padat—menyeimbangkan headline tegas, grid berita modular, dan tampilan responsif di semua perangkat.',
      },
    },
    banner1Image: img('Insertlive Website Redesign Showcase.png'),
    problem: {
      title: {
        en: 'High-volume entertainment portals often struggle with visual clutter, competing headlines, and inconsistent layouts between desktop and mobile screens.',
        id: 'Portal berita hiburan bervolume tinggi sering menghadapi tampilan padat, headline yang saling berebut perhatian, serta tata letak yang kurang konsisten antara desktop dan mobile.',
      },
      paragraph: {
        en: 'Readers landing on breaking entertainment articles faced dense content blocks, cramped typography, and fragmented video discovery. Without a unified grid and component hierarchy, scanning trending topics or jumping between written stories and video highlights created friction—especially on mobile viewports.',
        id: 'Pembaca yang mengakses berita hiburan menghadapi blok konten yang rapat, tipografi sempit, dan penemuan video yang terpisah-pisah. Tanpa grid dan hierarki komponen terpadu, memindai topik tren menjadi kurang nyaman terutama di layar mobile.',
      },
    },
    highlightsGrid: [
      {
        num: '01',
        title: { en: 'Editorial Audit & UX Focus', id: 'Audit Editorial & Fokus UX' },
        items: [
          'Clear Headline & Visual Hierarchy',
          'Balanced Ad & Content Density',
          'Mobile-First Reading Comfort',
          'Frictionless Trending Discovery',
        ],
      },
      {
        num: '02',
        title: { en: 'Redesign Deliverables', id: 'Hasil Desain Ulang' },
        items: [
          'Modular Desktop & Mobile Grid',
          'Curated Entertainment Video Strip',
          'Reusable Figma Component Kit',
          'Responsive Breakpoint System',
        ],
      },
    ],
    solution: {
      title: {
        en: 'A modular editorial design system that elevates headline clarity, pairs articles with curated video reels, and adapts cleanly across desktop and mobile.',
        id: 'Sistem desain editorial modular yang memperjelas headline, memadukan artikel dengan sorotan video, dan beradaptasi rapi di desktop maupun mobile.',
      },
      paragraph: {
        en: "By restructuring the homepage into distinct visual zones—hero breaking news, trending feeds, and dedicated entertainment video reels—readers can scan updates effortlessly. Consistent spacing tokens, bold typographic contrast, and reusable Figma components keep every article and landing view cohesive.",
        id: 'Dengan menyusun ulang beranda ke dalam zona visual yang jelas—berita utama, feed tren, dan etalase video hiburan—pembaca dapat memindai berita dengan cepat. Token jarak yang konsisten dan komponen Figma yang reusable menjaga seluruh halaman tetap seragam.',
      },
    },
    concept: {
      title: {
        en: 'Insertlive is crafted to feel energetic yet effortless—balancing breaking-news urgency with clean, modern digital publishing standards.',
        id: 'Insertlive dirancang agar terasa energik namun tetap ringan—menyeimbangkan urgensi berita terkini dengan standar publikasi digital modern.',
      },
      paragraph: {
        en: "Every touchpoint from the navigation bar and hero carousel to mobile article cards was refined for speed and visual rhythm. The result is an approachable, high-impact entertainment experience that honors Insertlive's signature red energy while dramatically improving reading comfort.",
        id: 'Setiap titik interaksi mulai dari navigasi, berita utama, hingga kartu artikel mobile disempurnakan untuk ritme visual yang nyaman. Hasilnya adalah pengalaman media hiburan yang segar dan mudah dibaca.',
      },
    },
    canvasImage: img('Insertlive Website Redesign Showcase.png'),
  },

  'ut-security-dashboard': {
    title: 'monitoring-security',
    year: '2025',
    heroImage: img('security.png'),
    heroTags: ['Fullstack', 'Dashboard'],
    heroDescription: {
      en: 'End-to-end security monitoring platform built solo for PT United Tractors Tbk—React.js frontend, Laravel REST API, SQL database, and Docker deployment across 5 core modules.',
      id: 'Platform pemantauan keamanan end-to-end yang dibangun mandiri untuk PT United Tractors Tbk—frontend React.js, Laravel REST API, database SQL, dan deployment Docker di 5 modul inti.',
    },
    knowMore: {
      title: {
        en: 'Built solo from Figma prototypes to Docker deployment, this platform replaces manual spreadsheet reporting with real-time security visibility across United Tractors branches.®',
        id: 'Dibangun mandiri dari prototipe Figma hingga deployment Docker, platform ini menggantikan pelaporan spreadsheet manual menjadi visibilitas keamanan real-time lintas cabang United Tractors.®',
      },
      subtitle: {
        en: '5 Core Modules · 15+ Screens · Full-Stack Solo Delivery',
        id: '5 Modul Inti · 15+ Layar · Pengembangan Full-Stack Mandiri',
      },
      paragraph: {
        en: 'Developed during my Full-Stack Developer internship at PT United Tractors Tbk, this internal security monitoring platform bridges UI/UX clarity with end-to-end engineering—combining a React.js frontend built from my own Figma prototypes, a Laravel REST API, and an SQL database into one centralized command dashboard.',
        id: 'Dikembangkan saat magang Full-Stack Developer di PT United Tractors Tbk, platform pemantauan keamanan internal ini memadukan desain UI/UX yang jelas dengan pengembangan menyeluruh: React.js dari prototipe Figma sendiri, Laravel REST API, dan database SQL dalam satu dasbor terpusat.',
      },
    },
    banner1Image: img('United Tractors Digital Solutions Showcase.png'),
    problem: {
      title: {
        en: 'Security operations across multiple branches relied on manual spreadsheet reporting, causing delayed updates and fragmented visibility for department leads.',
        id: 'Operasi keamanan di berbagai cabang masih bergantung pada pelaporan spreadsheet manual, sehingga pembaruan terlambat dan visibilitas pimpinan departemen terfragmentasi.',
      },
      paragraph: {
        en: 'Collecting patrol logs, incident records, and branch reports through disconnected Excel sheets made real-time monitoring nearly impossible. Consolidating data required repetitive manual entry, increasing error risks and slowing down cross-branch security coordination.',
        id: 'Pengumpulan log patroli, catatan insiden, dan laporan cabang melalui file Excel terpisah membuat pemantauan real-time sulit dilakukan. Proses konsolidasi manual memakan waktu dan memperlambat koordinasi keamanan lintas lokasi.',
      },
    },
    highlightsGrid: [
      {
        num: '01',
        title: { en: 'Full-Stack Architecture', id: 'Arsitektur Full-Stack' },
        items: [
          'React.js Frontend from Figma',
          'Laravel REST API Backend',
          'SQL Relational Database',
          'Docker Container Deployment',
        ],
      },
      {
        num: '02',
        title: { en: 'Operational Impact', id: 'Dampak Operasional' },
        items: [
          '5 Core Security Modules',
          '15+ Responsive UI Screens',
          'Automated Excel Import / Export',
          'Cross-Branch Live Dashboards',
        ],
      },
    ],
    solution: {
      title: {
        en: 'A centralized web platform with automated Excel import/export that populates live dashboards instantly for real-time cross-branch security monitoring.',
        id: 'Platform web terpusat dengan fitur impor/ekspor Excel otomatis yang langsung mengisi dasbor untuk pemantauan keamanan lintas cabang secara real-time.',
      },
      paragraph: {
        en: "I owned the complete SDLC solo—from requirements gathering and PRD authoring to Figma prototyping, React.js implementation, Laravel REST APIs, and manual & API-level testing. Digitizing the Excel workflow automated dashboard updates across locations, then the platform was containerized with Docker and deployed as the department's internal tool.",
        id: 'Saya mengelola penuh seluruh SDLC secara mandiri—mulai dari pengumpulan kebutuhan dan penyusunan PRD hingga prototipe Figma, React.js, Laravel REST API, pengujian manual & tingkat API, lalu dikontainerisasi dengan Docker dan dideploy sebagai alat internal departemen.',
      },
    },
    banner2Image: img('security.png'),
    concept: {
      title: {
        en: 'Engineered for clarity under pressure—turning multi-location security data into actionable, real-time insights.',
        id: 'Dirancang untuk kejelasan saat krusial—mengubah data keamanan lintas lokasi menjadi wawasan real-time yang siap ditindaklanjuti.',
      },
      paragraph: {
        en: 'Every screen prioritizes scannable KPIs, structured incident tables, and rapid alert visibility. By pairing thoughtful UI hierarchy with dependable REST APIs and containerized deployment, security teams gain instant operational oversight from a single workspace.',
        id: 'Setiap layar mengutamakan KPI yang mudah dipindai, tabel insiden terstruktur, dan visibilitas peringatan cepat. Perpaduan hierarki UI yang rapi dan REST API andal memberi tim keamanan kendali penuh dari satu ruang kerja.',
      },
    },
    canvasImage: img('United Tractors Digital Solutions Showcase.png'),
  },

  'aqua-app': {
    title: 'aqua-apps',
    year: '2025',
    heroImage: img('AQUA Mobile UI_UX Showcase.png'),
    heroTags: ['UI/UX Design', 'Mobile App'],
    heroDescription: {
      en: 'A clean, refreshing mobile app UI/UX concept for AQUA water delivery—streamlining everyday gallon ordering into 3 effortless steps with real-time delivery tracking.',
      id: 'Konsep desain UI/UX aplikasi mobile yang bersih dan segar untuk pemesanan air AQUA—menyederhanakan pemesanan galon harian menjadi 3 langkah mudah dengan pelacakan real-time.',
    },
    knowMore: {
      title: {
        en: 'Refreshing everyday hydration delivery with a streamlined 3-step ordering flow, clean visual clarity, and real-time driver tracking.®',
        id: 'Menyegarkan pengalaman pemesanan air minum harian dengan alur pemesanan 3 langkah yang ringkas, visual bersih, dan pelacakan pengemudi real-time.®',
      },
      subtitle: {
        en: 'Mobile UI/UX Concept · Streamlined Utility Commerce',
        id: 'Konsep UI/UX Mobile · Pemesanan Utilitas Ringkas',
      },
      paragraph: {
        en: "Inspired by AQUA's fresh, trustworthy brand identity, this mobile concept reimagines how households order and track gallon water deliveries. Clean sky-blue accents, crisp typography, and intuitive visual cues turn a routine utility task into an effortless mobile experience.",
        id: 'Terinspirasi dari identitas brand AQUA yang segar dan terpercaya, konsep mobile ini merancang ulang cara keluarga memesan dan melacak pengiriman air galon dengan antarmuka yang bersih dan intuitif.',
      },
    },
    banner1Image: img('AQUA Mobile UI_UX Showcase.png'),
    problem: {
      title: {
        en: 'Fragmented ordering flows and unclear delivery status made reordering daily drinking water slower and more confusing than it needed to be.',
        id: 'Alur pemesanan yang terfragmentasi dan status pengiriman yang kurang jelas membuat pemesanan ulang air minum harian terasa lebih lambat dari seharusnya.',
      },
      paragraph: {
        en: 'Users had to navigate repetitive multi-screen checkouts with unclear product availability and zero live visibility into driver arrival times—creating unnecessary friction for a high-frequency household need.',
        id: 'Pengguna harus melewati banyak layar checkout berulang dengan informasi ketersediaan yang kurang jelas serta tanpa pelacakan pengemudi langsung untuk kebutuhan rutin rumah tangga.',
      },
    },
    highlightsGrid: [
      {
        num: '01',
        title: { en: 'UX Flow Improvements', id: 'Penyempurnaan Alur UX' },
        items: [
          'Simplified 3-Step Ordering Flow',
          'One-Tap Quick Reorder',
          'Clear Pricing & Bottle Return',
          'Accessible Mobile Ergonomics',
        ],
      },
      {
        num: '02',
        title: { en: 'UI & Prototyping Craft', id: 'Desain UI & Prototipe' },
        items: [
          'Fresh Aqua Visual System',
          'Live Driver Tracking Interface',
          'Modular Figma Component Library',
          'Interactive High-Fidelity Flows',
        ],
      },
    ],
    solution: {
      title: {
        en: 'A simplified 3-step ordering journey paired with live delivery tracking and a cohesive Figma component library.',
        id: 'Perjalanan pemesanan 3 langkah yang disederhanakan, dipadukan dengan pelacakan pengiriman langsung dan pustaka komponen Figma terpadu.',
      },
      paragraph: {
        en: 'By condensing product selection, saved delivery addresses, and checkout confirmation into three clear steps, users can reorder in seconds. Real-time status cards keep customers informed from dispatch to doorstep arrival.',
        id: 'Dengan meringkas pemilihan produk, alamat tersimpan, dan konfirmasi pembayaran menjadi tiga langkah jelas, pengguna dapat memesan ulang dalam hitungan detik serta memantau pengiriman secara langsung.',
      },
    },
    concept: {
      title: {
        en: 'AQUA Apps brings calm, refreshing simplicity to everyday utility commerce—built around speed, clarity, and trust.',
        id: 'AQUA Apps menghadirkan kesederhanaan yang menenangkan untuk kebutuhan harian—dibangun di atas kecepatan, kejelasan, dan kepercayaan.',
      },
      paragraph: {
        en: 'From onboarding to live delivery tracking, every screen emphasizes generous whitespace, crisp contrast, and unmistakable actions so users of any age can order effortlessly.',
        id: 'Mulai dari halaman awal hingga pelacakan pengiriman, setiap layar menekankan ruang lega, kontras tajam, dan tombol aksi yang jelas agar mudah digunakan oleh semua kalangan.',
      },
    },
    canvasImage: img('AQUA Mobile UI_UX Showcase.png'),
  },
};

export const getCaseStudyContent = (project, lang = 'en') => {
  const bespoke = bespokeCaseStudies[project.id];

  if (bespoke) {
    return {
      title: bespoke.title,
      year: bespoke.year,
      heroImage: bespoke.heroImage,
      heroTags: bespoke.heroTags,
      heroDescription: bespoke.heroDescription[lang] || bespoke.heroDescription.en,
      knowMoreTitle: bespoke.knowMore.title[lang] || bespoke.knowMore.title.en,
      knowMoreSubtitle: bespoke.knowMore.subtitle[lang] || bespoke.knowMore.subtitle.en,
      knowMoreParagraph: bespoke.knowMore.paragraph[lang] || bespoke.knowMore.paragraph.en,
      banner1Image: bespoke.banner1Image,
      problemTitle: bespoke.problem.title[lang] || bespoke.problem.title.en,
      problemParagraph: bespoke.problem.paragraph[lang] || bespoke.problem.paragraph.en,
      comparisonImages: bespoke.comparisonImages || null,
      highlightsGrid: bespoke.highlightsGrid || null,
      solutionTitle: bespoke.solution.title[lang] || bespoke.solution.title.en,
      solutionParagraph: bespoke.solution.paragraph[lang] || bespoke.solution.paragraph.en,
      banner2Image: bespoke.banner2Image || null,
      conceptTitle: bespoke.concept.title[lang] || bespoke.concept.title.en,
      conceptParagraph: bespoke.concept.paragraph[lang] || bespoke.concept.paragraph.en,
      canvasImage: bespoke.canvasImage,
    };
  }

  // Dynamic Viper case-study fallback for archive projects (CurhatKuy, SoundHaven, etc.)
  const fallbackImage = project.image || img('AXA_ME Mobile Experience Showcase.png');
  const features = project.details?.keyFeatures?.[lang] || [];

  return {
    title: project.title,
    year: project.period || '2024',
    heroImage: fallbackImage,
    heroTags: (project.tags || []).slice(0, 3),
    heroDescription: project.description?.[lang] || '',
    knowMoreTitle:
      lang === 'en'
        ? `Crafted for ${project.company || 'real-world users'}, this project brings together thoughtful interface design and dependable engineering.®`
        : `Dirancang untuk ${project.company || 'pengguna nyata'}, proyek ini memadukan desain antarmuka yang matang dengan implementasi teknis yang andal.®`,
    knowMoreSubtitle: `${project.role || 'Product Designer & Developer'} · ${project.company || 'Portfolio Project'}`,
    knowMoreParagraph: project.description?.[lang] || '',
    banner1Image: project.image || null,
    problemTitle: project.details?.problem?.[lang] || project.description?.[lang] || '',
    problemParagraph: project.description?.[lang] || '',
    comparisonImages: null,
    highlightsGrid:
      features.length > 0
        ? [
            {
              num: '01',
              title: { en: 'Key Features Delivered', id: 'Fitur Utama yang Dibangun' },
              items: features,
            },
            {
              num: '02',
              title: { en: 'Stack & Disciplines', id: 'Teknologi & Keahlian' },
              items: project.tags || [],
            },
          ]
        : null,
    solutionTitle: project.details?.solution?.[lang] || project.description?.[lang] || '',
    solutionParagraph: project.details?.solution?.[lang] || project.description?.[lang] || '',
    banner2Image: null,
    conceptTitle:
      lang === 'en'
        ? `Built to solve real workflow challenges for ${project.company || 'everyday users'} with clarity and speed.`
        : `Dibangun untuk menyelesaikan tantangan alur kerja nyata bagi ${project.company || 'pengguna'} dengan jelas dan cepat.`,
    conceptParagraph: project.details?.solution?.[lang] || project.description?.[lang] || '',
    canvasImage: project.image || null,
  };
};
