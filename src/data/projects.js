export const projects = [
  {
    id: 'axa-hc-app',
    title: 'AXA Mandiri HC Internal Mobile App UI/UX Design',
    category: 'uiux',
    tags: ['Figma', 'UI/UX Design', 'Interactive Prototyping', 'Mobile App', 'Design System', 'HRIS'],
    company: 'PT AXA Mandiri Financial Services',
    period: 'Sep 2025 – Sep 2026',
    role: 'UI/UX Designer',
    description: {
      en: 'End-to-end UI/UX design for AXA Mandiri Human Capital mobile app (10+ HRIS modules, 100+ screens) and companion CMS, covering attendance, meeting booking, leave submission, and learning hour tracking.',
      id: 'Desain UI/UX end-to-end untuk aplikasi mobile Human Capital AXA Mandiri (10+ modul HRIS, 100+ layar) dan CMS pendukung, mencakup kehadiran, pemesanan ruang rapat, pengajuan cuti, dan pelacakan jam belajar.',
    },
    details: {
      problem: {
        en: 'AXA Mandiri employees required a unified mobile app to manage attendance, leave, meeting rooms, and learning logs without relying on slow manual paperwork.',
        id: 'Karyawan AXA Mandiri membutuhkan aplikasi mobile terpadu untuk mengelola absensi, cuti, ruang rapat, dan jam belajar tanpa proses manual yang lambat.'
      },
      solution: {
        en: 'Designed a seamless iOS/Android interface alongside a companion admin CMS dashboard for HC managers to process requests and monitor workforce metrics in real-time.',
        id: 'Merancang antarmuka iOS/Android yang ramah pengguna serta dasbor admin CMS pendukung bagi manajer HC untuk memproses pengajuan dan memantau metrik karyawan secara real-time.'
      },
      keyFeatures: {
        en: [
          'Real-time geolocation attendance and leave request system',
          'Integrated meeting room booking calendar',
          'Learning hour progress tracker for professional development',
          'Centralized Admin CMS for HR management'
        ],
        id: [
          'Sistem absensi geolokasi dan pengajuan cuti real-time',
          'Kalender pemesanan ruang rapat terintegrasi',
          'Pelacak progres jam belajar untuk pengembangan profesional',
          'CMS Admin terpusat untuk manajemen HR'
        ]
      }
    },
    image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('AXA_ME Mobile Experience Showcase.png')}`,
    demo: 'https://www.figma.com/design/qPS7GLZrZzqrdlBgkaCnFf/Axa-~-ME?node-id=23-2856&t=3dJgrg1sFWzRIlPZ-1',
    github: '#',
    featured: true,
  },
  {
    id: 'ut-security-dashboard',
    title: 'Web-Based Security Monitoring Dashboard',
    category: 'fullstack',
    tags: ['React.js', 'Laravel REST API', 'SQL', 'Docker', 'Figma', 'PRD Authoring'],
    company: 'PT United Tractors Tbk',
    period: 'Feb 2025 – Jun 2025',
    role: 'Full-Stack Developer',
    description: {
      en: 'End-to-end security monitoring platform built solo with React.js, Laravel REST API, SQL database, and Docker—replacing manual spreadsheets across 5 core modules and 15+ screens with live Excel import/export.',
      id: 'Platform pemantauan keamanan end-to-end yang dibangun mandiri dengan React.js, Laravel REST API, database SQL, dan Docker—menggantikan spreadsheet manual di 5 modul inti dan 15+ layar dengan impor/ekspor Excel langsung.',
    },
    details: {
      problem: {
        en: 'The security division relied on manual spreadsheet reporting and lacked a centralized digital monitoring system for cross-branch operational visibility and emergency alerts.',
        id: 'Divisi keamanan masih mengandalkan pelaporan spreadsheet manual dan membutuhkan sistem pemantauan digital terpusat untuk visibilitas operasional lintas cabang serta peringatan darurat.'
      },
      solution: {
        en: 'Owned the full SDLC solo—from PRD authoring and Figma prototypes to React.js frontend, Laravel REST API, SQL database, Excel import/export automation, API-level testing, and Docker deployment.',
        id: 'Mengelola seluruh SDLC secara mandiri—mulai dari penyusunan PRD dan prototipe Figma hingga frontend React.js, Laravel REST API, database SQL, otomasi impor/ekspor Excel, pengujian API, dan deployment Docker.'
      },
      keyFeatures: {
        en: [
          '5 core modules and 15+ responsive screens',
          'Automated Excel import/export populating live dashboards',
          'Cross-branch security visibility & panic button alert integration',
          'Containerized with Docker and backed by Laravel REST API + SQL'
        ],
        id: [
          '5 modul inti dan 15+ layar responsif',
          'Impor/ekspor Excel otomatis yang mengisi dasbor secara langsung',
          'Visibilitas keamanan lintas cabang & integrasi peringatan tombol panik',
          'Dikontainerisasi dengan Docker serta didukung Laravel REST API + SQL'
        ]
      }
    },
    image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('United Tractors Digital Solutions Showcase.png')}`,
    demo: 'https://www.figma.com/design/BSDrzaTdgZTHIc3gRbR1ij/Security-United-Tractors?node-id=0-1&t=xUxcxYBasEgOF3RY-1',
    github: '#',
    featured: true,
  },
  {
    id: 'curhatkuy-web',
    title: 'Frontend Web CurhatKuy',
    category: 'frontend',
    tags: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'UI/UX Design', 'Award Winner'],
    company: 'Student Works Exhibition 2024',
    period: 'Mar 2024 – Jul 2024',
    role: 'Frontend Developer & UI/UX Lead',
    description: {
      en: 'Frontend development for the award-winning CurhatKuy mental health web application. Exhibited at Student Works Exhibition 2024 and won 2nd Place in the Application Competition.',
      id: 'Pengembangan front-end untuk aplikasi web kesehatan mental CurhatKuy. Dipamerkan pada Pameran Karya Mahasiswa 2024 dan meraih Juara 2 dalam Kompetisi Aplikasi.',
    },
    details: {
      problem: {
        en: 'Young people require a safe, anonymous, and calming digital space to express emotions, seek peer support, and access mental health resources.',
        id: 'Generasi muda membutuhkan ruang digital yang aman, anonim, dan menenangkan untuk mengekspresikan emosi, mencari dukungan sesama, dan mengakses sumber kesehatan mental.'
      },
      solution: {
        en: 'Collaborated with a 5-member team to design and build a clean, responsive web interface utilizing HTML5, CSS3, and Bootstrap with intuitive navigation.',
        id: 'Berkolaborasi dengan tim berisi 5 anggota untuk merancang dan membangun antarmuka web yang bersih dan responsif menggunakan HTML5, CSS3, dan Bootstrap.'
      },
      keyFeatures: {
        en: [
          'Anonymous emotional sharing & discussion feed',
          'Calming UI theme designed for emotional comfort',
          'Responsive layout across mobile, tablet, and desktop',
          'Exhibition Winner: 2nd Place Application Competition 2024'
        ],
        id: [
          'Feed diskusi & curhat emosional anonim',
          'Tema UI menenangkan yang dirancang untuk kenyamanan emosional',
          'Tata letak responsif di ponsel, tablet, dan desktop',
          'Juara 2 Kompetisi Aplikasi Pameran Karya 2024'
        ]
      }
    },
    image: `${import.meta.env.BASE_URL}images/curhatkuy.png`,
    demo: 'https://www.figma.com/design/uslJTOMPkbzjM40iCwwHX5/CurhatKuy-?node-id=159-3553&t=RrRy1x65jADNAooc-1',
    github: 'https://github.com/Maruuw/Curhatkuy',
    featured: true,
  },
  {
    id: 'aqua-app',
    title: 'AQUA Mobile Application UI/UX Design',
    category: 'uiux',
    tags: ['Figma', 'UI/UX Design', 'User Flows', 'Prototyping', 'Mobile App'],
    company: 'Mobile Programming Course Project',
    period: 'Feb 2024 – May 2024',
    role: 'UI/UX Designer',
    description: {
      en: 'Mobile app concept design created as a course project, redesigning UI/UX flows and interface elements to optimize user interaction with water delivery & utility services.',
      id: 'Desain konsep aplikasi seluler yang dibuat sebagai proyek mata kuliah, merancang ulang alur UI/UX dan elemen antarmuka untuk mengoptimalkan pemesanan layanan air.',
    },
    details: {
      problem: {
        en: 'Existing water delivery interfaces were complex with fragmented ordering flows and unclear delivery tracking.',
        id: 'Antarmuka pemesanan air yang ada sebelumnya rumit dengan alur yang terfragmentasi dan pelacakan pengiriman yang tidak jelas.'
      },
      solution: {
        en: 'Crafted intuitive Figma wireframes and high-fidelity interactive screens focusing on streamlined 3-step ordering and real-time delivery status.',
        id: 'Membuat wireframe Figma intuitif dan layar interaktif high-fidelity yang berfokus pada alur pemesanan 3-langkah ringkas dan status pengiriman real-time.'
      },
      keyFeatures: {
        en: [
          'Simplified 3-step water ordering flow',
          'Real-time driver & delivery tracking interface',
          'Modern component library in Figma'
        ],
        id: [
          'Alur pemesanan air 3-langkah yang disederhanakan',
          'Antarmuka pelacakan pengemudi & pengiriman real-time',
          'Pustaka komponen modern di Figma'
        ]
      }
    },
    image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('AQUA Mobile UI_UX Showcase.png')}`,
    demo: 'https://www.figma.com/design/2rczyXc2m8mPSP4t6J3avF/AQUA?node-id=0-1&t=4tgpsGzU5iFip3Pd-1',
    github: 'https://github.com/Maruuw/TugasAqua',
    featured: true,
  },
  {
    id: 'insertlive-redesign',
    title: 'Insertlive News & Entertainment Website Redesign',
    category: 'uiux',
    tags: ['Figma', 'UI/UX Design', 'Responsive Web', 'Design System'],
    company: 'Trans TV / Insertlive',
    period: '2025',
    role: 'UI/UX Designer',
    description: {
      en: 'Responsive news and entertainment website redesign for Insertlive, elevating editorial readability, video highlights, and mobile-first article discovery.',
      id: 'Desain ulang situs berita dan hiburan responsif untuk Insertlive, meningkatkan keterbacaan editorial, sorotan video, dan penemuan artikel mobile-first.',
    },
    details: {
      problem: {
        en: 'High-volume entertainment news portals often suffer from cluttered layouts and competing visual hierarchy across desktop and mobile.',
        id: 'Portal berita hiburan bervolume tinggi sering mengalami tata letak yang padat dan hierarki visual yang kurang fokus di desktop maupun mobile.'
      },
      solution: {
        en: 'Crafted a clean, modular editorial grid with scannable story cards, dedicated video reels, and a unified responsive design system in Figma.',
        id: 'Merancang grid editorial modular yang bersih dengan kartu berita mudah dipindai, bagian video khusus, dan design system responsif terpadu di Figma.'
      },
      keyFeatures: {
        en: [
          'Modular editorial news & trending feed',
          'Responsive desktop and mobile breakpoints',
          'Dedicated entertainment video & headline showcase'
        ],
        id: [
          'Feed berita editorial & tren modular',
          'Tampilan responsif desktop dan mobile',
          'Etalase video hiburan & berita utama khusus'
        ]
      }
    },
    image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Insertlive Website Redesign Showcase.png')}`,
    demo: '#',
    github: '#',
    featured: true,
  },
  {
    id: 'kantin-umb',
    title: 'Website Kantin UMB',
    category: 'frontend',
    tags: ['HTML5', 'CSS3', 'Bootstrap', 'Web Layout'],
    company: 'Software Engineering Course Project',
    period: 'Aug 2023 – Des 2023',
    role: 'Frontend Developer',
    description: {
      en: 'Developed a clean, modern web interface concept for Mercu Buana University canteen featuring 3 fully responsive page views built with HTML, CSS, and Bootstrap.',
      id: 'Mengembangkan konsep antarmuka web modern yang bersih untuk kantin Universitas Mercu Buana menampilkan 3 tampilan halaman yang responsif.',
    },
    details: {
      problem: {
        en: 'Students lacked a digital directory to view food menus, prices, and vendor locations in campus canteens.',
        id: 'Mahasiswa tidak memiliki direktori digital untuk melihat menu makanan, harga, dan lokasi stan kantin kampus.'
      },
      solution: {
        en: 'Built a 3-page responsive web layout showcasing food categories, vendor profiles, and pricing.',
        id: 'Membangun tata letak web responsif 3 halaman yang menampilkan kategori makanan, profil vendor, dan daftar harga.'
      },
      keyFeatures: {
        en: [
          'Interactive food vendor directory',
          'Clean responsive grid layouts with Bootstrap',
          '3 custom page views delivered on schedule'
        ],
        id: [
          'Direktori vendor makanan interaktif',
          'Tata letak grid responsif yang bersih dengan Bootstrap',
          '3 tampilan halaman kustom selesai tepat waktu'
        ]
      }
    },
    image: null,
    demo: '#',
    github: '#',
    featured: false,
  },
  {
    id: 'radio-umb',
    title: 'Radio Mercu Buana Website & Streaming Portal',
    category: 'frontend',
    tags: ['CMS Websites', 'Streaming Server', 'Domain Configuration', 'Hosting'],
    company: 'Radio Mercu Buana',
    period: 'Sep 2022 – Present',
    role: 'Head of Media Content & IT Staff',
    description: {
      en: 'Maintaining and developing the digital presence for Landmark Radio Mercu Buana, including CMS website management, streaming server setup, and domain/hosting configuration.',
      id: 'Memelihara dan mengembangkan kehadiran digital untuk Landmark Radio Mercu Buana, termasuk pengelolaan situs web CMS, server streaming, dan konfigurasi domain/hosting.',
    },
    details: {
      problem: {
        en: 'Landmark campus radio required uninterrupted online streaming infrastructure and active web content updates for listeners.',
        id: 'Radio kampus membutuhkan infrastruktur streaming online tanpa henti dan pembaruan konten web aktif untuk pendengar.'
      },
      solution: {
        en: 'Configured CMS portals, managed radio boss & audio streaming servers, and analyzed audience streaming data.',
        id: 'Mengonfigurasi portal CMS, mengelola server streaming audio & radioboss, serta menganalisis data penonton streaming.'
      },
      keyFeatures: {
        en: [
          'Live audio streaming portal integration',
          'Domain & hosting management',
          'Content management system & analytics'
        ],
        id: [
          'Integrasi portal streaming audio langsung',
          'Manajemen domain & hosting',
          'Sistem manajemen konten & analitik'
        ]
      }
    },
    image: null,
    demo: 'https://www.radiomercubuana.com/',
    github: '#',
    featured: false,
  },
  {
    id: 'soundhaven',
    title: 'SoundHaven - Web Enterprise Application',
    category: 'fullstack',
    tags: ['Laravel', 'Blade', 'PHP', 'MySQL', 'Web Enterprise'],
    company: 'Course Final Project',
    period: '2024',
    role: 'Full-Stack Developer',
    description: {
      en: 'An enterprise-scale music and audio management web application called SoundHaven, developed using Laravel framework, Blade templates, and MySQL database.',
      id: 'Aplikasi web manajemen musik dan audio berskala enterprise bernama SoundHaven, dikembangkan menggunakan framework Laravel, template Blade, dan database MySQL.',
    },
    details: {
      problem: {
        en: 'Demonstrating enterprise-level web architecture requiring authentication, audio catalogue management, and database CRUD operations.',
        id: 'Demonstrasi arsitektur web kelas enterprise yang membutuhkan otentikasi, manajemen katalog audio, dan operasi CRUD database.'
      },
      solution: {
        en: 'Architected relational MySQL schemas and Laravel MVC routes to deliver a robust audio management system.',
        id: 'Merancang skema MySQL relasional dan rute MVC Laravel untuk menghadirkan sistem manajemen audio yang tangguh.'
      },
      keyFeatures: {
        en: [
          'Role-based access control for artists & admins',
          'Audio catalog CRUD & search filtering',
          'Relational database architecture in MySQL'
        ],
        id: [
          'Kontrol akses berbasis peran untuk artis & admin',
          'CRUD katalog audio & filter pencarian',
          'Arsitektur database relasional di MySQL'
        ]
      }
    },
    image: null,
    demo: '#',
    github: 'https://github.com/Maruuw/UASPWE_DamarPratamaRistadiasHariyanto_SoundHaven',
    featured: true,
  },
  {
    id: 'sentiment-analysis',
    title: 'Sentimen Analisis Pilgub DKI Jakarta',
    category: 'fullstack',
    tags: ['Python', 'Jupyter Notebook', 'K-Means', 'Naive Bayes', 'Data Science'],
    company: 'Data Science Course Project',
    period: '2024',
    role: 'Data Analyst & Python Developer',
    description: {
      en: 'Data science project analyzing public sentiment regarding the DKI Jakarta gubernatorial election using K-Means clustering and Naive Bayes classification in Python.',
      id: 'Proyek data science untuk menganalisis sentimen publik mengenai pemilihan gubernur DKI Jakarta menggunakan clustering K-Means dan klasifikasi Naive Bayes di Python.',
    },
    details: {
      problem: {
        en: 'Understanding public sentiment from unstructured social media data required automated NLP cleaning and classification.',
        id: 'Memahami sentimen publik dari data media sosial yang tidak terstruktur membutuhkan pembersihan NLP otomatis dan klasifikasi.'
      },
      solution: {
        en: 'Processed text datasets in Jupyter Notebook, performed TF-IDF vectorization, K-Means clustering, and Naive Bayes sentiment scoring.',
        id: 'Memproses dataset teks di Jupyter Notebook, melakukan vektorisasi TF-IDF, clustering K-Means, dan skor sentimen Naive Bayes.'
      },
      keyFeatures: {
        en: [
          'Text preprocessing & TF-IDF vectorization',
          'K-Means clustering & Naive Bayes classifier',
          'Systematic sentiment data visual reports'
        ],
        id: [
          'Pra-pemrosesan teks & vektorisasi TF-IDF',
          'Clustering K-Means & klasifikasi Naive Bayes',
          'Laporan visual data sentimen sistematis'
        ]
      }
    },
    image: null,
    demo: '#',
    github: 'https://github.com/Maruuw/Sentimen-analisis-pilgub-DKI-jakarta',
    featured: false,
  },
  {
    id: 'sales-dashboard',
    title: 'Sales Dashboard Web Application',
    category: 'fullstack',
    tags: ['PHP', 'JavaScript', 'MySQL', 'Sales Analytics', 'Dashboard'],
    company: 'Web Analytics Project',
    period: '2024',
    role: 'Full-Stack Developer',
    description: {
      en: 'A complete sales analytics dashboard web application developed to monitor, analyze, and report transaction records and sales revenue metrics.',
      id: 'Aplikasi web dasbor analitik penjualan lengkap yang dikembangkan untuk memantau, menganalisis, dan melaporkan catatan transaksi dan metrik penjualan.',
    },
    details: {
      problem: {
        en: 'Businesses need clean graphical charts to digest sales figures and identify top-performing products.',
        id: 'Bisnis membutuhkan grafik visual yang bersih untuk mencerna angka penjualan dan mengidentifikasi produk teratas.'
      },
      solution: {
        en: 'Engineered a PHP & MySQL dashboard featuring interactive sales charts and tabular transaction reports.',
        id: 'Merekayasa dasbor PHP & MySQL yang menampilkan grafik penjualan interaktif dan laporan transaksi.'
      },
      keyFeatures: {
        en: [
          'Sales revenue & transaction charts',
          'Product performance ranking tables',
          'Exportable transaction records'
        ],
        id: [
          'Grafik pendapatan penjualan & transaksi',
          'Tabel peringkat performa produk',
          'Catatan transaksi yang dapat diekspor'
        ]
      }
    },
    image: null,
    demo: '#',
    github: 'https://github.com/Maruuw/DashBoard-Penjualan',
    featured: false,
  },
];
