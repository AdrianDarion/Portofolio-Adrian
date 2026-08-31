/* ================= KAMUS TERJEMAHAN (i18n) ================= */
const translations = {
id: {
  nav:{beranda:'Beranda',tentang:'Tentang',perjalanan:'Perjalanan',skills:'Skills',layanan:'Layanan',projek:'Projek',pengalaman:'Pengalaman',badminton:'Badminton',prestasi:'Prestasi',faq:'FAQ',komunitas:'Komunitas',kontak:'Kontak'},
  idcard:{drag:'Tarik aku!'},
  aiChat:{title:'AI Assistant',emptyTitle:'Ada yang mau ditanyakan?',emptySub:'Tanya apa saja tentang Adrian, proyeknya, atau hal lain.',placeholder:'Tulis pesan...',clearTitle:'Bersihkan chat',errorGeneric:'Maaf, terjadi kesalahan. Coba lagi sebentar lagi ya.',errorNotConfigured:'AI belum tersambung. Hubungi Adrian untuk mengaktifkan fitur ini.'},
  btn:{signin:'Sign In',signup:'Daftar',logout:'Logout',lihatProyek:'Lihat Proyek',hubungiSaya:'Hubungi Saya',masuk:'Masuk',kirimPesan:'Kirim Pesan',mengirim:'Mengirim...',memproses:'Memproses...',lihatDetail:'Lihat Detail'},
  hero:{eyebrow:'Portofolio Pribadi',h1a:'Belajar coding, membangun web, dan bereksperimen membuat ',h1b:'AI sejak 2024.',pa:'Halo, saya ',pb:' — pelajar yang mulai tertarik dengan dunia teknologi sejak 2024, mulai dari membuat website hingga mengembangkan bot AI di WhatsApp. Saat ini sedang bersiap melanjutkan sekolah di jurusan komputer.',stat1:'Mulai Belajar Coding',stat2:'Proyek Nyata Dibuat',stat3:'AI WhatsApp Buatan Sendiri',rotator:['Pelajar & Programmer Otodidak','Pembuat Bot AI WhatsApp','Pemain Badminton Ganda','Calon Siswa Jurusan Komputer']},
  about:{eyebrow:'Tentang Saya',h2:'Sedikit cerita tentang perjalanan saya',p1:'Saya mulai tertarik dengan dunia teknologi, khususnya coding, sejak tahun 2024. Berawal dari rasa penasaran, saya belajar secara otodidak lewat berbagai sumber, termasuk YouTube, hingga akhirnya bisa membuat proyek-proyek nyata sendiri.',p2:'Dari membuat website sekolah hingga mengembangkan bot AI di WhatsApp yang bisa menjawab pertanyaan, mengenali gambar, dan bahkan membuat game interaktif — saya terus mencoba hal baru. Sekarang saya sedang bersiap untuk melanjutkan pendidikan di jurusan komputer agar bisa lebih serius mendalami bidang ini.',lokasiLabel:'Lokasi',peranLabel:'Peran',peranValue:'Pelajar & Programmer Otodidak',ketersediaanLabel:'Ketersediaan',ketersediaanValue:'Terbuka untuk belajar & kolaborasi',emailLabel:'Email',bahasaLabel:'Bahasa',bahasaValue:'Indonesia, Mandarin, Inggris'},
  journey:{eyebrow:'Journey',h2:'Perjalanan saya',subtitle:'Garis waktu singkat tentang bagaimana perjalanan saya dimulai hingga sekarang.',items:[
    {year:'2024',title:'Mulai tertarik dengan dunia teknologi',desc:'Rasa penasaran terhadap coding mulai tumbuh, dan saya memutuskan untuk mulai belajar dari nol.'},
    {year:'5 bulan pertama',title:'Membuat website pertama — Proyek Web Kelas 8D',desc:'Website pertama saya berisi jadwal mata pelajaran, jadwal piket kelas, dan fitur komentar sehingga teman-teman sekelas bisa memberi tanggapan langsung di website.'},
    {year:'8 bulan berikutnya',title:'Belajar otodidak lewat YouTube & membuat AI di WhatsApp',desc:'Saya mengembangkan skill lebih jauh secara otodidak dan berhasil membuat bot AI di WhatsApp yang bisa mencari serta menjawab informasi dari pertanyaan yang diberikan.'},
    {year:'8 bulan berikutnya',title:'Mengembangkan AI WhatsApp jadi lebih canggih',desc:'AI yang saya buat semakin lengkap: bisa menjawab berbagai pertanyaan (termasuk dari foto), menerima dan mengirim foto, generate foto menjadi stiker WhatsApp, hingga menyediakan berbagai game seperti tebak kata, tebak negara, pantun, puisi, kuis, dan bahkan game RPG.'},
    {year:'9 bulan berikutnya',title:'Bersiap melanjutkan sekolah jurusan komputer',desc:'Dari pengalaman belajar mandiri ini, saya semakin yakin ingin melanjutkan pendidikan di jurusan komputer untuk mendalami bidang teknologi secara lebih serius.'}
  ]},
  skillsSec:{eyebrow:'Kemampuan',h2:'Skills',subtitle:'Beberapa kemampuan teknis yang saya kuasai. Sesuaikan persentase dan daftarnya dengan kemampuan Anda.'},
  services:{eyebrow:'Apa yang saya tawarkan',h2:'Layanan',subtitle:'Layanan yang bisa saya bantu kerjakan untuk Anda atau perusahaan Anda.',items:[
    {title:'Pengembangan Website',desc:'Membangun website dari nol, mulai dari landing page hingga aplikasi web yang kompleks.',list:['Desain responsif','Optimasi performa','Integrasi API']},
    {title:'UI/UX Design',desc:'Merancang antarmuka yang mudah digunakan dan enak dipandang untuk produk digital Anda.',list:['Wireframe & prototipe','Design system','User testing']},
    {title:'Konsultasi Teknologi',desc:'Membantu memilih teknologi dan strategi yang tepat untuk kebutuhan proyek Anda.',list:['Audit teknis','Rekomendasi stack','Perencanaan roadmap']}
  ]},
  projects:{eyebrow:'Karya Terpilih',h2:'Proyek yang pernah saya kerjakan',subtitle:'Beberapa contoh proyek. Ganti judul, deskripsi, dan tautan sesuai portofolio Anda sendiri.',items:[
    {title:'Website Kelas 8D',desc:'Website pertama saya yang menampilkan jadwal mata pelajaran, jadwal piket kelas, dan fitur komentar agar teman sekelas bisa memberi tanggapan.',tags:['HTML','CSS','JavaScript']},
    {title:'AI Asisten WhatsApp',desc:'Bot AI di WhatsApp yang bisa menjawab pertanyaan (termasuk dari foto), mengirim & mengenali gambar, generate stiker, serta menyediakan game seperti tebak kata, tebak negara, pantun, puisi, kuis, dan RPG.',tags:['JavaScript','Python','AI API']},
    {title:'Proyek Berikutnya',desc:'Slot ini bisa diisi dengan proyek terbaru yang sedang atau akan Anda kerjakan.',tags:['Segera']}
  ]},
  experience:{eyebrow:'Riwayat Kerja',h2:'Pengalaman',subtitle:'Ringkasan pengalaman kerja atau organisasi yang pernah saya jalani.',items:[
    {period:'2024 (Awal)',role:'Programmer Otodidak',company:'Belajar Mandiri',desc:'Mulai belajar dasar-dasar coding dari nol secara otodidak karena rasa penasaran terhadap dunia teknologi.'},
    {period:'2024 (5 bulan pertama)',role:'Pembuat Website',company:'Proyek Web Kelas 8D',desc:'Membuat website pertama berisi jadwal mata pelajaran, jadwal piket kelas, dan fitur komentar untuk teman sekelas.'},
    {period:'2024 – 2025',role:'Developer Bot AI WhatsApp',company:'Proyek Pribadi',desc:'Belajar lebih dalam lewat YouTube dan membangun bot AI di WhatsApp yang bisa mencari serta menjawab informasi dari pertanyaan pengguna.'},
    {period:'2025',role:'Pengembang AI WhatsApp Lanjutan',company:'Proyek Pribadi',desc:'Mengembangkan bot AI menjadi lebih canggih: menjawab pertanyaan dari foto, mengenali & mengirim gambar, generate stiker WhatsApp, hingga fitur game seperti tebak kata, tebak negara, pantun, puisi, kuis, dan RPG.'}
  ]},
  badminton:{eyebrow:'Di Luar Dunia Coding',h2:'Badminton',subtitle:'Selain di bidang teknologi, saya juga aktif bermain badminton, khususnya di kategori ganda (double).',paragraph:'Saya bermain badminton di kategori ganda (double) dan sudah beberapa kali mengalahkan tim dari sekolah lain dalam pertandingan antar sekolah.',stat1:'Total Kemenangan',stat2:'Sekolah Dikalahkan',stat3:'Kategori',kategoriValue:'Ganda',winsSuffix:'Menang',schools:[{name:'SMA Bina Mulia',wins:5},{name:'SMA Tunas Bangsa',wins:1},{name:'SMA Pelita Cemerlang',wins:1},{name:'SMA Immanuel',wins:1}]},
  prestasi:{eyebrow:'Pencapaian',h2:'Prestasi saya',subtitle:'Sertifikat dan pencapaian yang pernah saya raih.',moreNote:'Lebih banyak sertifikat akan ditambahkan seiring waktu.',viewCert:'Lihat Sertifikat',issuedBy:'Diterbitkan oleh',items:[
    {badge:'Sertifikat',title:'Belajar Dasar AI',issuer:'Dicoding Indonesia',date:'19 November 2025',desc:'Kelas dasar Artificial Intelligence: konsep AI, data untuk AI, pengantar Machine Learning, hingga Deep Learning untuk pemula.',img:'sertifikat-belajar-ai.jpg',url:'https://www.dicoding.com/certificates/ERZR2D74QPYV'},
    {badge:'Sertifikat',title:'Introduction to Financial Literacy',issuer:'Dicoding Indonesia',date:'01 Desember 2025',desc:'Kelas literasi finansial: dasar pengelolaan keuangan, konsep investasi, hingga manajemen pinjaman yang cerdas.',img:'sertifikat-financial-literacy.jpg',url:'https://www.dicoding.com/certificates/MEPJ23G6LP3V'}
  ]},
  faqSec:{eyebrow:'Pertanyaan Umum',h2:'FAQ',subtitle:'Beberapa pertanyaan yang sering ditanyakan. Klik untuk membuka jawabannya.',items:[
    {q:'Layanan apa saja yang bisa saya tawarkan?',a:'Pengembangan website atau desain UI/UX.'},
    {q:'Berapa lama waktu pengerjaan sebuah proyek?',a:'Tergantung kompleksitasnya.'},
    {q:'Apakah bisa bekerja sama secara remote?',a:'Bisa secara remote maupun hybrid.'},
    {q:'Bagaimana cara menghubungi untuk kerja sama?',a:'Dengan mengisi form kontak atau menghubungi email/telepon yang tertera.'}
  ]},
  community:{eyebrow:'Keterlibatan',h2:'Komunitas',subtitle:'Komunitas atau organisasi yang pernah dan sedang saya ikuti.',items:[
    {title:'Komunitas Developer Indonesia',role:'Anggota Aktif',desc:'Berbagi ilmu dan berdiskusi seputar pengembangan web bersama developer lain.'},
    {title:'Klub Badminton Lokal',role:'Anggota Tim',desc:'Rutin berlatih dan bertanding bersama tim di klub badminton daerah.'},
    {title:'Komunitas Open Source',role:'Kontributor',desc:'Berkontribusi pada proyek open source untuk terus belajar dan berbagi.'},
    {title:'Organisasi Kampus / Alumni',role:'Anggota',desc:'Tetap terhubung dan aktif dalam kegiatan organisasi kampus atau alumni.'}
  ]},
  contact:{eyebrow:'Kontak',h2:'Mari berkolaborasi',subtitle:'Punya proyek atau ide? Kirim pesan melalui form di bawah ini.',emailLabel:'Email',teleponLabel:'Telepon',lokasiLabel:'Lokasi',formNama:'Nama',formEmail:'Email',formPesan:'Pesan',placeholderNama:'Nama lengkap Anda',placeholderEmail:'nama@email.com',placeholderPesan:'Tulis pesan Anda di sini...',successMsg:'Terima kasih! Pesan Anda telah terkirim.',errorMsg:'Gagal mengirim pesan. Silakan coba lagi atau hubungi lewat email/telepon di samping.'},
  footer:{rights:'Seluruh hak cipta dilindungi.'},
  modal:{signinTitle:'Selamat datang kembali',signinSub:'Masuk untuk melanjutkan.',emailLabel:'Email',passwordLabel:'Kata Sandi',masukBtn:'Masuk',noAccount:'Belum punya akun?',daftarLink:'Daftar di sini',signupTitle:'Buat akun baru',signupSub:'Isi data di bawah untuk mendaftar.',namaLabel:'Nama',namaPlaceholder:'Nama lengkap',passwordMinPlaceholder:'Minimal 8 karakter',hasAccount:'Sudah punya akun?',signinLink:'Sign in'},
  authErrors:{emailInUse:'Email ini sudah terdaftar. Coba Sign In.',invalidEmail:'Format email tidak valid.',weakPassword:'Kata sandi minimal 6 karakter.',userNotFound:'Akun dengan email ini tidak ditemukan.',wrongPassword:'Kata sandi salah.',invalidCredential:'Email atau kata sandi salah.',tooManyRequests:'Terlalu banyak percobaan. Coba lagi beberapa saat.',operationNotAllowed:'Metode Email/Password belum diaktifkan di Firebase Console.',networkFailed:'Gagal terhubung ke server. Cek koneksi internet Anda.',generic:'Terjadi kesalahan. Silakan coba lagi.'}
},
en: {
  nav:{beranda:'Home',tentang:'About',perjalanan:'Journey',skills:'Skills',layanan:'Services',projek:'Projects',pengalaman:'Experience',badminton:'Badminton',prestasi:'Achievements',faq:'FAQ',komunitas:'Community',kontak:'Contact'},
  idcard:{drag:'Drag me!'},
  aiChat:{title:'AI Assistant',emptyTitle:'Got a question?',emptySub:'Ask anything about Adrian, his projects, or anything else.',placeholder:'Type a message...',clearTitle:'Clear chat',errorGeneric:'Sorry, something went wrong. Please try again shortly.',errorNotConfigured:'The AI isn\'t connected yet. Contact Adrian to enable this feature.'},
  btn:{signin:'Sign In',signup:'Sign Up',logout:'Logout',lihatProyek:'View Projects',hubungiSaya:'Contact Me',masuk:'Sign In',kirimPesan:'Send Message',mengirim:'Sending...',memproses:'Processing...',lihatDetail:'View Details'},
  hero:{eyebrow:'Personal Portfolio',h1a:'Learning to code, building websites, and experimenting with building ',h1b:'AI since 2024.',pa:'Hi, I\'m ',pb:' — a student who became interested in technology in 2024, from building websites to developing an AI bot on WhatsApp. Currently preparing to continue my studies in computer science.',stat1:'Started Coding',stat2:'Real Projects Built',stat3:'Self-Made WhatsApp AI',rotator:['Self-Taught Student Programmer','WhatsApp AI Bot Creator','Doubles Badminton Player','Aspiring Computer Science Student']},
  about:{eyebrow:'About Me',h2:'A bit about my journey',p1:'I became interested in technology, especially coding, in 2024. Starting from curiosity, I taught myself through various sources, including YouTube, until I could eventually build real projects on my own.',p2:'From building a school website to developing a WhatsApp AI bot that can answer questions, recognize images, and even create interactive games — I keep trying new things. I\'m now preparing to pursue a computer science major to dive deeper into this field.',lokasiLabel:'Location',peranLabel:'Role',peranValue:'Student & Self-Taught Programmer',ketersediaanLabel:'Availability',ketersediaanValue:'Open to learning & collaboration',emailLabel:'Email',bahasaLabel:'Languages',bahasaValue:'Indonesian, Mandarin, English'},
  journey:{eyebrow:'Journey',h2:'My Journey',subtitle:'A short timeline of how my journey began and where it stands today.',items:[
    {year:'2024',title:'Became interested in technology',desc:'A curiosity for coding started to grow, and I decided to start learning from scratch.'},
    {year:'First 5 months',title:'Built my first website — Class 8D Web Project',desc:'My first website featured a class schedule, cleaning duty roster, and a comment feature so classmates could leave feedback directly on the site.'},
    {year:'Next 8 months',title:'Self-taught via YouTube & built an AI on WhatsApp',desc:'I developed my skills further on my own and managed to build a WhatsApp AI bot that could search for and answer information based on user questions.'},
    {year:'Next 8 months',title:'Made the WhatsApp AI more advanced',desc:'The AI I built became far more complete: answering various questions (including from photos), receiving and sending images, generating photos into WhatsApp stickers, and even offering games like word guessing, country guessing, poetry, quizzes, and an RPG game.'},
    {year:'Next 9 months',title:'Preparing for a computer science major',desc:'From this self-learning experience, I became more certain about wanting to continue my education in computer science to go deeper into the field of technology.'}
  ]},
  skillsSec:{eyebrow:'Abilities',h2:'Skills',subtitle:'Some of the technical skills I have. Adjust the percentages and list to match your own abilities.'},
  services:{eyebrow:'What I offer',h2:'Services',subtitle:'Services I can help you or your company with.',items:[
    {title:'Website Development',desc:'Building websites from scratch, from landing pages to complex web applications.',list:['Responsive design','Performance optimization','API integration']},
    {title:'UI/UX Design',desc:'Designing interfaces that are easy to use and pleasant to look at for your digital product.',list:['Wireframes & prototypes','Design systems','User testing']},
    {title:'Technology Consulting',desc:'Helping you choose the right technology and strategy for your project\'s needs.',list:['Technical audit','Stack recommendations','Roadmap planning']}
  ]},
  projects:{eyebrow:'Selected Work',h2:'Projects I\'ve worked on',subtitle:'A few example projects. Replace the titles, descriptions, and links with your own portfolio.',items:[
    {title:'Class 8D Website',desc:'My first website, showing a class schedule, cleaning duty roster, and a comment feature so classmates could leave feedback.',tags:['HTML','CSS','JavaScript']},
    {title:'WhatsApp AI Assistant',desc:'A WhatsApp AI bot that can answer questions (including from photos), send & recognize images, generate stickers, and offer games like word guessing, country guessing, poetry, quizzes, and RPG.',tags:['JavaScript','Python','AI API']},
    {title:'Next Project',desc:'This slot can be filled with your latest project, in progress or upcoming.',tags:['Coming Soon']}
  ]},
  experience:{eyebrow:'Work History',h2:'Experience',subtitle:'A summary of my work or organizational experience so far.',items:[
    {period:'2024 (Early)',role:'Self-Taught Programmer',company:'Independent Learning',desc:'Started learning coding basics from scratch, self-taught, driven by curiosity about technology.'},
    {period:'2024 (First 5 months)',role:'Website Builder',company:'Class 8D Web Project',desc:'Built my first website, featuring a class schedule, cleaning duty roster, and a comment feature for classmates.'},
    {period:'2024 – 2025',role:'WhatsApp AI Bot Developer',company:'Personal Project',desc:'Learned more deeply through YouTube and built a WhatsApp AI bot that could search for and answer information from user questions.'},
    {period:'2025',role:'Advanced WhatsApp AI Developer',company:'Personal Project',desc:'Developed the AI bot to be more advanced: answering questions from photos, recognizing & sending images, generating WhatsApp stickers, and adding games like word guessing, country guessing, poetry, quizzes, and RPG.'}
  ]},
  badminton:{eyebrow:'Beyond Coding',h2:'Badminton',subtitle:'Besides technology, I\'m also active in playing badminton, especially in doubles.',paragraph:'I play badminton in the doubles category and have won several matches against teams from other schools in inter-school competitions.',stat1:'Total Wins',stat2:'Schools Defeated',stat3:'Category',kategoriValue:'Doubles',winsSuffix:'Win(s)',schools:[{name:'SMA Bina Mulia',wins:5},{name:'SMA Tunas Bangsa',wins:1},{name:'SMA Pelita Cemerlang',wins:1},{name:'SMA Immanuel',wins:1}]},
  prestasi:{eyebrow:'Achievements',h2:'My Achievements',subtitle:'Certificates and achievements I have earned.',moreNote:'More certificates will be added over time.',viewCert:'View Certificate',issuedBy:'Issued by',items:[
    {badge:'Certificate',title:'AI Fundamentals',issuer:'Dicoding Indonesia',date:'November 19, 2025',desc:'A foundational AI course covering AI concepts, data for AI, an introduction to Machine Learning, and Deep Learning for beginners.',img:'sertifikat-belajar-ai.jpg',url:'https://www.dicoding.com/certificates/ERZR2D74QPYV'},
    {badge:'Certificate',title:'Introduction to Financial Literacy',issuer:'Dicoding Indonesia',date:'December 1, 2025',desc:'A financial literacy course covering everyday money management, investing basics, and smart loan management.',img:'sertifikat-financial-literacy.jpg',url:'https://www.dicoding.com/certificates/MEPJ23G6LP3V'}
  ]},
  faqSec:{eyebrow:'Frequently Asked',h2:'FAQ',subtitle:'A few commonly asked questions. Click to reveal the answer.',items:[
    {q:'What services can I offer?',a:'Website development or UI/UX design.'},
    {q:'How long does a project take?',a:'It depends on the complexity.'},
    {q:'Can we work together remotely?',a:'Yes, remote or hybrid work is possible.'},
    {q:'How do I get in touch to collaborate?',a:'Fill out the contact form or reach out via the email/phone listed.'}
  ]},
  community:{eyebrow:'Involvement',h2:'Community',subtitle:'Communities or organizations I\'ve been and am currently part of.',items:[
    {title:'Indonesian Developer Community',role:'Active Member',desc:'Sharing knowledge and discussing web development with other developers.'},
    {title:'Local Badminton Club',role:'Team Member',desc:'Regularly training and competing with a team at a local badminton club.'},
    {title:'Open Source Community',role:'Contributor',desc:'Contributing to open source projects to keep learning and sharing.'},
    {title:'Campus / Alumni Organization',role:'Member',desc:'Staying connected and active in campus or alumni organization activities.'}
  ]},
  contact:{eyebrow:'Contact',h2:'Let\'s collaborate',subtitle:'Have a project or idea? Send a message through the form below.',emailLabel:'Email',teleponLabel:'Phone',lokasiLabel:'Location',formNama:'Name',formEmail:'Email',formPesan:'Message',placeholderNama:'Your full name',placeholderEmail:'you@email.com',placeholderPesan:'Write your message here...',successMsg:'Thank you! Your message has been sent.',errorMsg:'Failed to send message. Please try again or contact via the email/phone beside.'},
  footer:{rights:'All rights reserved.'},
  modal:{signinTitle:'Welcome back',signinSub:'Sign in to continue.',emailLabel:'Email',passwordLabel:'Password',masukBtn:'Sign In',noAccount:'Don\'t have an account?',daftarLink:'Sign up here',signupTitle:'Create a new account',signupSub:'Fill in the details below to sign up.',namaLabel:'Name',namaPlaceholder:'Full name',passwordMinPlaceholder:'Minimum 8 characters',hasAccount:'Already have an account?',signinLink:'Sign in'},
  authErrors:{emailInUse:'This email is already registered. Try Sign In.',invalidEmail:'Invalid email format.',weakPassword:'Password must be at least 6 characters.',userNotFound:'No account found with this email.',wrongPassword:'Incorrect password.',invalidCredential:'Incorrect email or password.',tooManyRequests:'Too many attempts. Please try again later.',operationNotAllowed:'Email/Password sign-in is not enabled in the Firebase Console.',networkFailed:'Failed to connect to the server. Check your internet connection.',generic:'Something went wrong. Please try again.'}
},
zh: {
  nav:{beranda:'首页',tentang:'关于我',perjalanan:'历程',skills:'技能',layanan:'服务',projek:'项目',pengalaman:'经历',badminton:'羽毛球',prestasi:'成就',faq:'常见问题',komunitas:'社群',kontak:'联系方式'},
  idcard:{drag:'拖我一下！'},
  aiChat:{title:'AI 助手',emptyTitle:'有什么想问的吗？',emptySub:'可以问任何关于Adrian、他的项目或其他任何事情。',placeholder:'输入消息...',clearTitle:'清除聊天记录',errorGeneric:'抱歉，出了点问题，请稍后再试。',errorNotConfigured:'AI 尚未连接，请联系 Adrian 启用此功能。'},
  btn:{signin:'登录',signup:'注册',logout:'退出登录',lihatProyek:'查看项目',hubungiSaya:'联系我',masuk:'登录',kirimPesan:'发送消息',mengirim:'发送中...',memproses:'处理中...',lihatDetail:'查看详情'},
  hero:{eyebrow:'个人作品集',h1a:'学习编程、开发网站，并从2024年起开始尝试制作',h1b:'人工智能。',pa:'你好，我是 ',pb:' — 一名从2024年开始对科技产生兴趣的学生，从制作网站到开发WhatsApp上的AI机器人。目前正准备升学，主修计算机专业。',stat1:'开始学习编程',stat2:'完成的真实项目',stat3:'自制WhatsApp AI',rotator:['自学程序员学生','WhatsApp AI 机器人开发者','羽毛球双打选手','计算机专业准学生']},
  about:{eyebrow:'关于我',h2:'关于我的一些经历',p1:'我从2024年开始对科技产生兴趣，尤其是编程。出于好奇心，我通过各种途径（包括YouTube）自学，最终能够独立完成真实项目。',p2:'从制作学校网站到开发能回答问题、识别图片，甚至制作互动游戏的WhatsApp AI机器人——我一直在尝试新事物。现在我正准备继续深造，主修计算机专业，以便更深入地钻研这一领域。',lokasiLabel:'所在地',peranLabel:'身份',peranValue:'学生 & 自学程序员',ketersediaanLabel:'可用状态',ketersediaanValue:'欢迎学习交流与合作',emailLabel:'邮箱',bahasaLabel:'语言',bahasaValue:'印尼语、中文、英语'},
  journey:{eyebrow:'历程',h2:'我的历程',subtitle:'关于我的旅程如何开始、发展至今的简要时间线。',items:[
    {year:'2024年',title:'开始对科技产生兴趣',desc:'对编程的好奇心逐渐萌芽，我决定从零开始学习。'},
    {year:'最初5个月',title:'制作了第一个网站——8D班级网页项目',desc:'我的第一个网站包含课程表、值日表以及评论功能，方便同学们直接在网站上留言互动。'},
    {year:'接下来的8个月',title:'通过YouTube自学并制作WhatsApp AI',desc:'我进一步自学提升技能，成功制作了一个能根据用户问题搜索并回答信息的WhatsApp AI机器人。'},
    {year:'接下来的8个月',title:'将WhatsApp AI升级得更强大',desc:'我制作的AI功能更加完善：能回答各种问题（包括根据照片提问）、接收和发送图片、把照片生成WhatsApp贴纸，还能提供猜词、猜国家、打油诗、诗歌、问答测验，甚至角色扮演游戏。'},
    {year:'接下来的9个月',title:'准备升学主修计算机专业',desc:'通过这段自学经历，我更加确定希望继续深造，主修计算机专业，更认真地钻研科技领域。'}
  ]},
  skillsSec:{eyebrow:'能力',h2:'技能',subtitle:'一些我掌握的技术技能。请根据自己的能力调整百分比和清单。'},
  services:{eyebrow:'我能提供的服务',h2:'服务',subtitle:'我可以为您或您的公司提供的服务。',items:[
    {title:'网站开发',desc:'从零开始搭建网站，从落地页到复杂的Web应用程序。',list:['响应式设计','性能优化','API集成']},
    {title:'UI/UX 设计',desc:'为您的数字产品设计易用且美观的界面。',list:['线框图与原型','设计系统','用户测试']},
    {title:'技术咨询',desc:'帮助您为项目需求选择合适的技术与策略。',list:['技术审查','技术栈建议','路线图规划']}
  ]},
  projects:{eyebrow:'精选作品',h2:'我做过的项目',subtitle:'一些项目示例。请替换为符合您自己作品集的标题、描述和链接。',items:[
    {title:'8D班级网站',desc:'我的第一个网站，展示课程表、值日表以及让同学留言的评论功能。',tags:['HTML','CSS','JavaScript']},
    {title:'WhatsApp AI 助手',desc:'一个WhatsApp AI机器人，能回答问题（包括根据照片提问）、发送和识别图片、生成贴纸，并提供猜词、猜国家、打油诗、诗歌、问答测验和RPG游戏。',tags:['JavaScript','Python','AI API']},
    {title:'下一个项目',desc:'这个位置可以填入您正在进行或即将开始的最新项目。',tags:['敬请期待']}
  ]},
  experience:{eyebrow:'工作经历',h2:'经历',subtitle:'我过去从事过的工作或组织经历总结。',items:[
    {period:'2024年（初期）',role:'自学程序员',company:'自主学习',desc:'出于对科技的好奇，从零开始自学编程基础。'},
    {period:'2024年（最初5个月）',role:'网站制作者',company:'8D班级网页项目',desc:'制作了第一个网站，包含课程表、值日表以及供同学留言的评论功能。'},
    {period:'2024–2025年',role:'WhatsApp AI机器人开发者',company:'个人项目',desc:'通过YouTube深入学习，并制作了一个能根据用户问题搜索并回答信息的WhatsApp AI机器人。'},
    {period:'2025年',role:'高级WhatsApp AI开发者',company:'个人项目',desc:'将AI机器人升级得更强大：能根据照片回答问题、识别及发送图片、生成WhatsApp贴纸，并加入猜词、猜国家、打油诗、诗歌、问答测验和RPG等游戏功能。'}
  ]},
  badminton:{eyebrow:'编程之外',h2:'羽毛球',subtitle:'除了科技领域，我也积极参与羽毛球运动，尤其是双打项目。',paragraph:'我参与羽毛球双打项目，并在校际比赛中多次击败其他学校的队伍。',stat1:'总胜场数',stat2:'击败的学校数',stat3:'项目',kategoriValue:'双打',winsSuffix:'场胜利',schools:[{name:'SMA Bina Mulia',wins:5},{name:'SMA Tunas Bangsa',wins:1},{name:'SMA Pelita Cemerlang',wins:1},{name:'SMA Immanuel',wins:1}]},
  prestasi:{eyebrow:'成就',h2:'我的成就',subtitle:'我曾获得的证书与成就。',moreNote:'未来将陆续添加更多证书。',viewCert:'查看证书',issuedBy:'颁发机构',items:[
    {badge:'证书',title:'AI 基础课程',issuer:'Dicoding Indonesia',date:'2025年11月19日',desc:'人工智能入门课程，涵盖AI基本概念、AI所需数据、机器学习入门以及面向初学者的深度学习。',img:'sertifikat-belajar-ai.jpg',url:'https://www.dicoding.com/certificates/ERZR2D74QPYV'},
    {badge:'证书',title:'金融素养入门',issuer:'Dicoding Indonesia',date:'2025年12月1日',desc:'金融素养课程，涵盖日常理财基础、投资概念，以及明智的贷款管理策略。',img:'sertifikat-financial-literacy.jpg',url:'https://www.dicoding.com/certificates/MEPJ23G6LP3V'}
  ]},
  faqSec:{eyebrow:'常见问题',h2:'常见问题',subtitle:'一些常被问到的问题，点击查看答案。',items:[
    {q:'我能提供哪些服务？',a:'网站开发或UI/UX设计。'},
    {q:'一个项目通常需要多长时间？',a:'取决于项目的复杂程度。'},
    {q:'可以远程合作吗？',a:'可以远程或混合方式合作。'},
    {q:'如何联系合作？',a:'填写联系表单，或通过页面上的邮箱/电话联系我。'}
  ]},
  community:{eyebrow:'参与情况',h2:'社群',subtitle:'我曾经和目前参与的社群或组织。',items:[
    {title:'印尼开发者社群',role:'活跃成员',desc:'与其他开发者分享知识并讨论网页开发相关话题。'},
    {title:'本地羽毛球俱乐部',role:'队员',desc:'定期在本地羽毛球俱乐部与团队一起训练和比赛。'},
    {title:'开源社群',role:'贡献者',desc:'为开源项目做出贡献，持续学习与分享。'},
    {title:'校园/校友组织',role:'成员',desc:'持续与校园或校友组织保持联系并积极参与活动。'}
  ]},
  contact:{eyebrow:'联系方式',h2:'一起合作吧',subtitle:'有项目或想法？请通过下方表单发送消息给我。',emailLabel:'邮箱',teleponLabel:'电话',lokasiLabel:'所在地',formNama:'姓名',formEmail:'邮箱',formPesan:'留言',placeholderNama:'请输入您的姓名',placeholderEmail:'you@email.com',placeholderPesan:'在此输入您的留言...',successMsg:'谢谢！您的消息已成功发送。',errorMsg:'发送失败，请重试，或通过旁边的邮箱/电话联系我。'},
  footer:{rights:'版权所有。'},
  modal:{signinTitle:'欢迎回来',signinSub:'登录以继续。',emailLabel:'邮箱',passwordLabel:'密码',masukBtn:'登录',noAccount:'还没有账号？',daftarLink:'点此注册',signupTitle:'创建新账号',signupSub:'请填写以下信息完成注册。',namaLabel:'姓名',namaPlaceholder:'请输入姓名',passwordMinPlaceholder:'至少8个字符',hasAccount:'已有账号？',signinLink:'去登录'},
  authErrors:{emailInUse:'该邮箱已被注册，请尝试登录。',invalidEmail:'邮箱格式无效。',weakPassword:'密码至少需要6个字符。',userNotFound:'未找到使用该邮箱的账号。',wrongPassword:'密码错误。',invalidCredential:'邮箱或密码错误。',tooManyRequests:'尝试次数过多，请稍后再试。',operationNotAllowed:'Firebase控制台尚未启用邮箱/密码登录方式。',networkFailed:'连接服务器失败，请检查您的网络连接。',generic:'发生错误，请重试。'}
},
ja: {
  nav:{beranda:'ホーム',tentang:'自己紹介',perjalanan:'歩み',skills:'スキル',layanan:'サービス',projek:'プロジェクト',pengalaman:'経験',badminton:'バドミントン',prestasi:'実績',faq:'よくある質問',komunitas:'コミュニティ',kontak:'お問い合わせ'},
  idcard:{drag:'引っ張ってみて！'},
  aiChat:{title:'AIアシスタント',emptyTitle:'何か質問はありますか？',emptySub:'Adrianや彼のプロジェクトなど、何でも聞いてください。',placeholder:'メッセージを入力...',clearTitle:'チャットを消去',errorGeneric:'申し訳ありません、エラーが発生しました。しばらくしてから再度お試しください。',errorNotConfigured:'AIはまだ接続されていません。有効にするにはAdrianに連絡してください。'},
  btn:{signin:'ログイン',signup:'新規登録',logout:'ログアウト',lihatProyek:'プロジェクトを見る',hubungiSaya:'お問い合わせ',masuk:'ログイン',kirimPesan:'メッセージを送信',mengirim:'送信中...',memproses:'処理中...',lihatDetail:'詳細を見る'},
  hero:{eyebrow:'個人ポートフォリオ',h1a:'コーディングを学び、ウェブサイトを作り、2024年から',h1b:'AIづくりの実験をしています。',pa:'こんにちは、',pb:' です。2024年からテクノロジーに興味を持ち始め、ウェブサイト制作からWhatsApp上のAIボット開発まで手がけています。現在はコンピュータ専攻への進学を準備中です。',stat1:'コーディング学習開始',stat2:'制作した実プロジェクト',stat3:'自作WhatsApp AI',rotator:['独学プログラマー学生','WhatsApp AIボット開発者','バドミントンダブルス選手','コンピュータ専攻志望']},
  about:{eyebrow:'自己紹介',h2:'私の歩みについて少し',p1:'2024年からテクノロジー、特にコーディングに興味を持ち始めました。好奇心をきっかけに、YouTubeなど様々な情報源から独学し、最終的に自分で実際のプロジェクトを作れるようになりました。',p2:'学校のウェブサイト制作から、質問への回答、画像認識、さらにはインタラクティブなゲーム作成までできるWhatsApp AIボットの開発まで——常に新しいことに挑戦しています。現在はコンピュータ専攻への進学を準備し、この分野をより深く学ぼうとしています。',lokasiLabel:'所在地',peranLabel:'役割',peranValue:'学生・独学プログラマー',ketersediaanLabel:'対応状況',ketersediaanValue:'学びと協力を歓迎します',emailLabel:'メール',bahasaLabel:'言語',bahasaValue:'インドネシア語、中国語、英語'},
  journey:{eyebrow:'ジャーニー',h2:'私の歩み',subtitle:'私の歩みがどのように始まり、今に至るかの簡単な年表です。',items:[
    {year:'2024年',title:'テクノロジーに興味を持ち始める',desc:'コーディングへの好奇心が芽生え、ゼロから学び始めることを決意しました。'},
    {year:'最初の5ヶ月',title:'初めてのウェブサイト制作 — 8Dクラスウェブプロジェクト',desc:'最初のウェブサイトには時間割、掃除当番表、コメント機能があり、クラスメートが直接感想を書き込めるようにしました。'},
    {year:'続く8ヶ月',title:'YouTubeで独学し、WhatsApp上にAIを作成',desc:'さらに独学でスキルを伸ばし、質問された内容について情報を検索して回答できるWhatsApp AIボットを作ることに成功しました。'},
    {year:'続く8ヶ月',title:'WhatsApp AIをさらに高度化',desc:'作成したAIはより充実したものに:写真からの質問にも回答でき、画像の受信・送信、写真からWhatsAppスタンプの生成、さらに単語当てゲーム、国当てゲーム、詩、パントゥン、クイズ、RPGゲームなど様々なゲームも提供できるようになりました。'},
    {year:'続く9ヶ月',title:'コンピュータ専攻への進学準備',desc:'この独学の経験から、この分野をより本格的に学ぶためにコンピュータ専攻へ進学したいという思いがさらに強くなりました。'}
  ]},
  skillsSec:{eyebrow:'能力',h2:'スキル',subtitle:'私が持ついくつかの技術スキルです。ご自身の能力に合わせて割合とリストを調整してください。'},
  services:{eyebrow:'提供できること',h2:'サービス',subtitle:'あなたや会社のために私がお手伝いできるサービスです。',items:[
    {title:'ウェブサイト制作',desc:'ランディングページから複雑なウェブアプリケーションまで、ゼロからウェブサイトを構築します。',list:['レスポンシブデザイン','パフォーマンス最適化','API連携']},
    {title:'UI/UXデザイン',desc:'あなたのデジタル製品のために、使いやすく見やすいインターフェースをデザインします。',list:['ワイヤーフレーム・プロトタイプ','デザインシステム','ユーザーテスト']},
    {title:'テクノロジーコンサルティング',desc:'プロジェクトのニーズに合った技術と戦略の選定をサポートします。',list:['技術監査','技術スタックの提案','ロードマップ策定']}
  ]},
  projects:{eyebrow:'代表作',h2:'これまで手がけたプロジェクト',subtitle:'プロジェクトの例です。タイトル・説明・リンクをご自身のポートフォリオに合わせて変更してください。',items:[
    {title:'8Dクラスウェブサイト',desc:'時間割、掃除当番表、クラスメート用のコメント機能を備えた最初のウェブサイトです。',tags:['HTML','CSS','JavaScript']},
    {title:'WhatsApp AIアシスタント',desc:'写真からの質問にも回答でき、画像の送受信・認識、スタンプ生成、単語当て・国当て・詩・パントゥン・クイズ・RPGなどのゲームも提供するWhatsApp AIボットです。',tags:['JavaScript','Python','AI API']},
    {title:'次のプロジェクト',desc:'このスロットには、進行中または今後のプロジェクトを追加できます。',tags:['近日公開']}
  ]},
  experience:{eyebrow:'職歴',h2:'経験',subtitle:'これまでの仕事や活動経験の概要です。',items:[
    {period:'2024年（初期）',role:'独学プログラマー',company:'自主学習',desc:'テクノロジーへの好奇心から、ゼロから独学でコーディングの基礎を学び始めました。'},
    {period:'2024年（最初の5ヶ月）',role:'ウェブサイト制作者',company:'8Dクラスウェブプロジェクト',desc:'時間割、掃除当番表、コメント機能を備えた最初のウェブサイトを制作しました。'},
    {period:'2024〜2025年',role:'WhatsApp AIボット開発者',company:'個人プロジェクト',desc:'YouTubeでさらに深く学び、ユーザーの質問に対して情報を検索・回答できるWhatsApp AIボットを開発しました。'},
    {period:'2025年',role:'WhatsApp AI高度化開発',company:'個人プロジェクト',desc:'AIボットをさらに高度化:写真からの質問への回答、画像の認識・送信、WhatsAppスタンプの生成、さらに単語当て・国当て・詩・パントゥン・クイズ・RPGなどのゲーム機能を追加しました。'}
  ]},
  badminton:{eyebrow:'コーディング以外の活動',h2:'バドミントン',subtitle:'テクノロジー分野以外にも、特にダブルスでバドミントンに積極的に取り組んでいます。',paragraph:'ダブルスでバドミントンをしており、学校対抗戦で他校のチームに何度か勝利しています。',stat1:'総勝利数',stat2:'勝利した学校数',stat3:'種目',kategoriValue:'ダブルス',winsSuffix:'勝',schools:[{name:'SMA Bina Mulia',wins:5},{name:'SMA Tunas Bangsa',wins:1},{name:'SMA Pelita Cemerlang',wins:1},{name:'SMA Immanuel',wins:1}]},
  prestasi:{eyebrow:'実績',h2:'私の実績',subtitle:'これまでに取得した証明書と実績です。',moreNote:'今後さらに証明書を追加していきます。',viewCert:'証明書を見る',issuedBy:'発行元',items:[
    {badge:'証明書',title:'AI基礎コース',issuer:'Dicoding Indonesia',date:'2025年11月19日',desc:'AIの基本概念、AIのためのデータ、機械学習入門、初心者向けディープラーニングを学ぶ基礎コース。',img:'sertifikat-belajar-ai.jpg',url:'https://www.dicoding.com/certificates/ERZR2D74QPYV'},
    {badge:'証明書',title:'金融リテラシー入門',issuer:'Dicoding Indonesia',date:'2025年12月1日',desc:'日常のお金の管理、投資の基本、賢いローン管理を学ぶ金融リテラシーコース。',img:'sertifikat-financial-literacy.jpg',url:'https://www.dicoding.com/certificates/MEPJ23G6LP3V'}
  ]},
  faqSec:{eyebrow:'よくある質問',h2:'よくある質問',subtitle:'よく聞かれる質問です。クリックすると回答が表示されます。',items:[
    {q:'どんなサービスを提供できますか？',a:'ウェブサイト制作やUI/UXデザインです。'},
    {q:'プロジェクトの制作期間はどれくらいですか？',a:'複雑さによって異なります。'},
    {q:'リモートでの協業は可能ですか？',a:'リモートまたはハイブリッドでの対応が可能です。'},
    {q:'依頼するにはどうすればいいですか？',a:'お問い合わせフォームに記入するか、記載のメール・電話にご連絡ください。'}
  ]},
  community:{eyebrow:'参加コミュニティ',h2:'コミュニティ',subtitle:'これまで、そして現在参加しているコミュニティや団体です。',items:[
    {title:'インドネシア開発者コミュニティ',role:'アクティブメンバー',desc:'他の開発者とウェブ開発について知識を共有し議論しています。'},
    {title:'地元バドミントンクラブ',role:'チームメンバー',desc:'地元のバドミントンクラブでチームと定期的に練習・試合をしています。'},
    {title:'オープンソースコミュニティ',role:'コントリビューター',desc:'学び続け共有し続けるためにオープンソースプロジェクトに貢献しています。'},
    {title:'学校・卒業生組織',role:'メンバー',desc:'学校や卒業生組織の活動に継続的に参加しています。'}
  ]},
  contact:{eyebrow:'お問い合わせ',h2:'一緒に取り組みましょう',subtitle:'プロジェクトやアイデアがあれば、下記フォームからメッセージをお送りください。',emailLabel:'メール',teleponLabel:'電話',lokasiLabel:'所在地',formNama:'お名前',formEmail:'メール',formPesan:'メッセージ',placeholderNama:'お名前をご入力ください',placeholderEmail:'you@email.com',placeholderPesan:'ここにメッセージをご入力ください...',successMsg:'ありがとうございます！メッセージが送信されました。',errorMsg:'送信に失敗しました。もう一度お試しいただくか、隣に記載のメール・電話にご連絡ください。'},
  footer:{rights:'無断転載を禁じます。'},
  modal:{signinTitle:'おかえりなさい',signinSub:'続けるにはログインしてください。',emailLabel:'メール',passwordLabel:'パスワード',masukBtn:'ログイン',noAccount:'アカウントをお持ちでないですか？',daftarLink:'こちらから登録',signupTitle:'新しいアカウントを作成',signupSub:'登録するには以下の情報をご入力ください。',namaLabel:'お名前',namaPlaceholder:'氏名',passwordMinPlaceholder:'8文字以上',hasAccount:'すでにアカウントをお持ちですか？',signinLink:'ログインする'},
  authErrors:{emailInUse:'このメールはすでに登録されています。ログインをお試しください。',invalidEmail:'メールの形式が正しくありません。',weakPassword:'パスワードは6文字以上必要です。',userNotFound:'このメールのアカウントが見つかりません。',wrongPassword:'パスワードが間違っています。',invalidCredential:'メールまたはパスワードが正しくありません。',tooManyRequests:'試行回数が多すぎます。しばらくしてから再度お試しください。',operationNotAllowed:'Firebaseコンソールでメール/パスワードのログイン方法が有効になっていません。',networkFailed:'サーバーへの接続に失敗しました。インターネット接続をご確認ください。',generic:'エラーが発生しました。もう一度お試しください。'}
},
th: {
  nav:{beranda:'หน้าแรก',tentang:'เกี่ยวกับฉัน',perjalanan:'เส้นทาง',skills:'ทักษะ',layanan:'บริการ',projek:'ผลงาน',pengalaman:'ประสบการณ์',badminton:'แบดมินตัน',prestasi:'ความสำเร็จ',faq:'คำถามที่พบบ่อย',komunitas:'ชุมชน',kontak:'ติดต่อ'},
  idcard:{drag:'ลองดึงดูสิ!'},
  aiChat:{title:'ผู้ช่วย AI',emptyTitle:'มีอะไรอยากถามไหม?',emptySub:'ถามอะไรก็ได้เกี่ยวกับ Adrian โปรเจกต์ของเขา หรือเรื่องอื่นๆ',placeholder:'พิมพ์ข้อความ...',clearTitle:'ล้างแชท',errorGeneric:'ขออภัย เกิดข้อผิดพลาด โปรดลองอีกครั้งในอีกสักครู่',errorNotConfigured:'AI ยังไม่ได้เชื่อมต่อ กรุณาติดต่อ Adrian เพื่อเปิดใช้งานฟีเจอร์นี้'},
  btn:{signin:'เข้าสู่ระบบ',signup:'สมัครสมาชิก',logout:'ออกจากระบบ',lihatProyek:'ดูผลงาน',hubungiSaya:'ติดต่อฉัน',masuk:'เข้าสู่ระบบ',kirimPesan:'ส่งข้อความ',mengirim:'กำลังส่ง...',memproses:'กำลังดำเนินการ...',lihatDetail:'ดูรายละเอียด'},
  hero:{eyebrow:'พอร์ตโฟลิโอส่วนตัว',h1a:'เรียนรู้การเขียนโค้ด สร้างเว็บไซต์ และทดลองสร้าง',h1b:'AI ตั้งแต่ปี 2024',pa:'สวัสดีครับ ผมชื่อ ',pb:' — นักเรียนที่เริ่มสนใจด้านเทคโนโลยีตั้งแต่ปี 2024 ตั้งแต่การสร้างเว็บไซต์ไปจนถึงการพัฒนาบอท AI บน WhatsApp ตอนนี้กำลังเตรียมตัวศึกษาต่อในสาขาคอมพิวเตอร์',stat1:'เริ่มเรียนเขียนโค้ด',stat2:'โปรเจกต์จริงที่สร้าง',stat3:'AI WhatsApp ที่สร้างเอง',rotator:['นักเรียนโปรแกรมเมอร์ที่เรียนรู้ด้วยตนเอง','ผู้สร้างบอท AI บน WhatsApp','นักแบดมินตันประเภทคู่','ว่าที่นักเรียนสายคอมพิวเตอร์']},
  about:{eyebrow:'เกี่ยวกับฉัน',h2:'เรื่องราวเล็กๆ น้อยๆ เกี่ยวกับเส้นทางของฉัน',p1:'ผมเริ่มสนใจด้านเทคโนโลยี โดยเฉพาะการเขียนโค้ด ตั้งแต่ปี 2024 เริ่มจากความอยากรู้อยากเห็น ผมเรียนรู้ด้วยตัวเองผ่านแหล่งข้อมูลต่างๆ รวมถึง YouTube จนสามารถสร้างโปรเจกต์จริงได้ด้วยตัวเอง',p2:'ตั้งแต่การสร้างเว็บไซต์โรงเรียนไปจนถึงการพัฒนาบอท AI บน WhatsApp ที่สามารถตอบคำถาม จดจำรูปภาพ และแม้แต่สร้างเกมโต้ตอบได้ — ผมยังคงลองสิ่งใหม่ๆ อยู่เสมอ ตอนนี้กำลังเตรียมตัวศึกษาต่อในสาขาคอมพิวเตอร์เพื่อศึกษาเรื่องนี้อย่างจริงจังมากขึ้น',lokasiLabel:'ที่อยู่',peranLabel:'บทบาท',peranValue:'นักเรียน & โปรแกรมเมอร์ที่เรียนรู้ด้วยตนเอง',ketersediaanLabel:'สถานะ',ketersediaanValue:'เปิดรับการเรียนรู้และความร่วมมือ',emailLabel:'อีเมล',bahasaLabel:'ภาษา',bahasaValue:'อินโดนีเซีย จีนกลาง อังกฤษ'},
  journey:{eyebrow:'เส้นทาง',h2:'เส้นทางของฉัน',subtitle:'ไทม์ไลน์สั้นๆ เกี่ยวกับจุดเริ่มต้นและเส้นทางของฉันจนถึงตอนนี้',items:[
    {year:'ปี 2024',title:'เริ่มสนใจด้านเทคโนโลยี',desc:'ความอยากรู้อยากเห็นเกี่ยวกับการเขียนโค้ดเริ่มเติบโต และผมตัดสินใจเริ่มเรียนรู้จากศูนย์'},
    {year:'5 เดือนแรก',title:'สร้างเว็บไซต์แรก — โปรเจกต์เว็บชั้น 8D',desc:'เว็บไซต์แรกของผมมีตารางเรียน ตารางเวรทำความสะอาด และฟีเจอร์คอมเมนต์ให้เพื่อนร่วมชั้นแสดงความคิดเห็นได้โดยตรง'},
    {year:'8 เดือนถัดมา',title:'เรียนรู้ด้วยตนเองผ่าน YouTube และสร้าง AI บน WhatsApp',desc:'ผมพัฒนาทักษะต่อด้วยตัวเองจนสามารถสร้างบอท AI บน WhatsApp ที่ค้นหาและตอบข้อมูลจากคำถามที่ได้รับ'},
    {year:'8 เดือนถัดมา',title:'พัฒนา AI บน WhatsApp ให้ล้ำหน้ายิ่งขึ้น',desc:'AI ที่สร้างมีความสมบูรณ์มากขึ้น: ตอบคำถามได้หลากหลาย (รวมถึงจากรูปภาพ) รับและส่งรูปภาพ สร้างสติกเกอร์ WhatsApp จากรูป รวมถึงมีเกมต่างๆ เช่น ทายคำ ทายประเทศ กลอน บทกวี ควิซ และเกม RPG'},
    {year:'9 เดือนถัดมา',title:'เตรียมตัวศึกษาต่อสาขาคอมพิวเตอร์',desc:'จากประสบการณ์เรียนรู้ด้วยตนเองนี้ ผมยิ่งมั่นใจว่าต้องการศึกษาต่อในสาขาคอมพิวเตอร์เพื่อศึกษาด้านเทคโนโลยีอย่างจริงจังมากขึ้น'}
  ]},
  skillsSec:{eyebrow:'ความสามารถ',h2:'ทักษะ',subtitle:'ทักษะทางเทคนิคบางส่วนที่ผมมี ปรับเปอร์เซ็นต์และรายการให้ตรงกับความสามารถของคุณ'},
  services:{eyebrow:'สิ่งที่ผมนำเสนอ',h2:'บริการ',subtitle:'บริการที่ผมสามารถช่วยคุณหรือบริษัทของคุณได้',items:[
    {title:'พัฒนาเว็บไซต์',desc:'สร้างเว็บไซต์ตั้งแต่ต้น ตั้งแต่หน้า Landing Page ไปจนถึงเว็บแอปพลิเคชันที่ซับซ้อน',list:['ดีไซน์ที่รองรับทุกอุปกรณ์','ปรับปรุงประสิทธิภาพ','เชื่อมต่อ API']},
    {title:'ออกแบบ UI/UX',desc:'ออกแบบอินเทอร์เฟซที่ใช้งานง่ายและสวยงามสำหรับผลิตภัณฑ์ดิจิทัลของคุณ',list:['Wireframe และต้นแบบ','ระบบดีไซน์','การทดสอบผู้ใช้งาน']},
    {title:'ที่ปรึกษาด้านเทคโนโลยี',desc:'ช่วยเลือกเทคโนโลยีและกลยุทธ์ที่เหมาะสมกับความต้องการของโปรเจกต์คุณ',list:['ตรวจสอบด้านเทคนิค','แนะนำเทคโนโลยีที่ใช้','วางแผนแนวทาง']}
  ]},
  projects:{eyebrow:'ผลงานที่คัดสรร',h2:'โปรเจกต์ที่เคยทำ',subtitle:'ตัวอย่างโปรเจกต์บางส่วน เปลี่ยนชื่อ คำอธิบาย และลิงก์ให้ตรงกับพอร์ตโฟลิโอของคุณเอง',items:[
    {title:'เว็บไซต์ชั้น 8D',desc:'เว็บไซต์แรกของผมที่แสดงตารางเรียน ตารางเวรทำความสะอาด และฟีเจอร์คอมเมนต์ให้เพื่อนร่วมชั้นแสดงความคิดเห็น',tags:['HTML','CSS','JavaScript']},
    {title:'ผู้ช่วย AI บน WhatsApp',desc:'บอท AI บน WhatsApp ที่ตอบคำถามได้ (รวมถึงจากรูปภาพ) ส่งและจดจำรูปภาพ สร้างสติกเกอร์ พร้อมเกมทายคำ ทายประเทศ กลอน บทกวี ควิซ และ RPG',tags:['JavaScript','Python','AI API']},
    {title:'โปรเจกต์ถัดไป',desc:'ช่องนี้สามารถเติมด้วยโปรเจกต์ล่าสุดที่กำลังทำหรือจะทำต่อไป',tags:['เร็วๆ นี้']}
  ]},
  experience:{eyebrow:'ประวัติการทำงาน',h2:'ประสบการณ์',subtitle:'สรุปประสบการณ์การทำงานหรือองค์กรที่ผมเคยผ่านมา',items:[
    {period:'ปี 2024 (ช่วงต้น)',role:'โปรแกรมเมอร์ที่เรียนรู้ด้วยตนเอง',company:'เรียนรู้ด้วยตนเอง',desc:'เริ่มเรียนพื้นฐานการเขียนโค้ดจากศูนย์ด้วยตนเอง จากความอยากรู้อยากเห็นด้านเทคโนโลยี'},
    {period:'ปี 2024 (5 เดือนแรก)',role:'ผู้สร้างเว็บไซต์',company:'โปรเจกต์เว็บชั้น 8D',desc:'สร้างเว็บไซต์แรกที่มีตารางเรียน ตารางเวรทำความสะอาด และฟีเจอร์คอมเมนต์สำหรับเพื่อนร่วมชั้น'},
    {period:'ปี 2024 – 2025',role:'ผู้พัฒนาบอท AI บน WhatsApp',company:'โปรเจกต์ส่วนตัว',desc:'เรียนรู้เชิงลึกผ่าน YouTube และสร้างบอท AI บน WhatsApp ที่ค้นหาและตอบข้อมูลจากคำถามของผู้ใช้'},
    {period:'ปี 2025',role:'ผู้พัฒนา AI WhatsApp ขั้นสูง',company:'โปรเจกต์ส่วนตัว',desc:'พัฒนาบอท AI ให้ล้ำหน้ายิ่งขึ้น: ตอบคำถามจากรูปภาพ จดจำและส่งรูปภาพ สร้างสติกเกอร์ WhatsApp รวมถึงเพิ่มเกมทายคำ ทายประเทศ กลอน บทกวี ควิซ และ RPG'}
  ]},
  badminton:{eyebrow:'นอกเหนือจากการเขียนโค้ด',h2:'แบดมินตัน',subtitle:'นอกจากด้านเทคโนโลยี ผมยังเล่นแบดมินตันอย่างจริงจัง โดยเฉพาะประเภทคู่',paragraph:'ผมเล่นแบดมินตันประเภทคู่ และเคยชนะทีมจากโรงเรียนอื่นหลายครั้งในการแข่งขันระหว่างโรงเรียน',stat1:'จำนวนชัยชนะทั้งหมด',stat2:'โรงเรียนที่เอาชนะได้',stat3:'ประเภท',kategoriValue:'คู่',winsSuffix:'ชนะ',schools:[{name:'SMA Bina Mulia',wins:5},{name:'SMA Tunas Bangsa',wins:1},{name:'SMA Pelita Cemerlang',wins:1},{name:'SMA Immanuel',wins:1}]},
  prestasi:{eyebrow:'ความสำเร็จ',h2:'ความสำเร็จของฉัน',subtitle:'ใบรับรองและความสำเร็จที่เคยได้รับ',moreNote:'จะมีการเพิ่มใบรับรองมากขึ้นในอนาคต',viewCert:'ดูใบรับรอง',issuedBy:'ออกโดย',items:[
    {badge:'ใบรับรอง',title:'พื้นฐาน AI',issuer:'Dicoding Indonesia',date:'19 พฤศจิกายน 2025',desc:'คอร์สพื้นฐาน AI ครอบคลุมแนวคิด AI, ข้อมูลสำหรับ AI, พื้นฐาน Machine Learning และ Deep Learning สำหรับผู้เริ่มต้น',img:'sertifikat-belajar-ai.jpg',url:'https://www.dicoding.com/certificates/ERZR2D74QPYV'},
    {badge:'ใบรับรอง',title:'ความรู้พื้นฐานด้านการเงิน',issuer:'Dicoding Indonesia',date:'1 ธันวาคม 2025',desc:'คอร์สความรู้ทางการเงิน ครอบคลุมการจัดการเงินในชีวิตประจำวัน แนวคิดการลงทุน และการบริหารสินเชื่ออย่างชาญฉลาด',img:'sertifikat-financial-literacy.jpg',url:'https://www.dicoding.com/certificates/MEPJ23G6LP3V'}
  ]},
  faqSec:{eyebrow:'คำถามที่พบบ่อย',h2:'คำถามที่พบบ่อย',subtitle:'คำถามที่มักถูกถามบ่อยๆ คลิกเพื่อดูคำตอบ',items:[
    {q:'ผมสามารถให้บริการอะไรได้บ้าง?',a:'การพัฒนาเว็บไซต์หรือออกแบบ UI/UX'},
    {q:'โปรเจกต์หนึ่งใช้เวลานานแค่ไหน?',a:'ขึ้นอยู่กับความซับซ้อนของโปรเจกต์'},
    {q:'สามารถทำงานร่วมกันทางไกลได้ไหม?',a:'สามารถทำงานทางไกลหรือแบบผสมผสานได้'},
    {q:'ติดต่อร่วมงานได้อย่างไร?',a:'กรอกแบบฟอร์มติดต่อ หรือติดต่อผ่านอีเมล/เบอร์โทรที่ระบุไว้'}
  ]},
  community:{eyebrow:'การมีส่วนร่วม',h2:'ชุมชน',subtitle:'ชุมชนหรือองค์กรที่ผมเคยและกำลังเข้าร่วมอยู่',items:[
    {title:'ชุมชนนักพัฒนาอินโดนีเซีย',role:'สมาชิกที่กระตือรือร้น',desc:'แบ่งปันความรู้และพูดคุยเกี่ยวกับการพัฒนาเว็บกับนักพัฒนาคนอื่นๆ'},
    {title:'สโมสรแบดมินตันท้องถิ่น',role:'สมาชิกทีม',desc:'ฝึกซ้อมและแข่งขันร่วมกับทีมที่สโมสรแบดมินตันท้องถิ่นเป็นประจำ'},
    {title:'ชุมชนโอเพนซอร์ส',role:'ผู้มีส่วนร่วม',desc:'ร่วมสนับสนุนโปรเจกต์โอเพนซอร์สเพื่อเรียนรู้และแบ่งปันอย่างต่อเนื่อง'},
    {title:'องค์กรโรงเรียน / ศิษย์เก่า',role:'สมาชิก',desc:'เชื่อมต่อและมีส่วนร่วมในกิจกรรมขององค์กรโรงเรียนหรือศิษย์เก่าอย่างต่อเนื่อง'}
  ]},
  contact:{eyebrow:'ติดต่อ',h2:'มาร่วมงานกัน',subtitle:'มีโปรเจกต์หรือไอเดีย? ส่งข้อความผ่านแบบฟอร์มด้านล่างนี้',emailLabel:'อีเมล',teleponLabel:'โทรศัพท์',lokasiLabel:'ที่อยู่',formNama:'ชื่อ',formEmail:'อีเมล',formPesan:'ข้อความ',placeholderNama:'ชื่อ-นามสกุลของคุณ',placeholderEmail:'you@email.com',placeholderPesan:'เขียนข้อความของคุณที่นี่...',successMsg:'ขอบคุณครับ! ข้อความของคุณถูกส่งเรียบร้อยแล้ว',errorMsg:'ส่งข้อความไม่สำเร็จ กรุณาลองใหม่อีกครั้ง หรือติดต่อผ่านอีเมล/เบอร์โทรด้านข้าง'},
  footer:{rights:'สงวนลิขสิทธิ์'},
  modal:{signinTitle:'ยินดีต้อนรับกลับมา',signinSub:'เข้าสู่ระบบเพื่อดำเนินการต่อ',emailLabel:'อีเมล',passwordLabel:'รหัสผ่าน',masukBtn:'เข้าสู่ระบบ',noAccount:'ยังไม่มีบัญชี?',daftarLink:'สมัครที่นี่',signupTitle:'สร้างบัญชีใหม่',signupSub:'กรอกข้อมูลด้านล่างเพื่อสมัครสมาชิก',namaLabel:'ชื่อ',namaPlaceholder:'ชื่อ-นามสกุล',passwordMinPlaceholder:'อย่างน้อย 8 ตัวอักษร',hasAccount:'มีบัญชีอยู่แล้ว?',signinLink:'เข้าสู่ระบบ'},
  authErrors:{emailInUse:'อีเมลนี้ถูกลงทะเบียนแล้ว ลองเข้าสู่ระบบดู',invalidEmail:'รูปแบบอีเมลไม่ถูกต้อง',weakPassword:'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร',userNotFound:'ไม่พบบัญชีที่ใช้อีเมลนี้',wrongPassword:'รหัสผ่านไม่ถูกต้อง',invalidCredential:'อีเมลหรือรหัสผ่านไม่ถูกต้อง',tooManyRequests:'พยายามหลายครั้งเกินไป กรุณาลองใหม่ภายหลัง',operationNotAllowed:'ยังไม่ได้เปิดใช้งานการเข้าสู่ระบบด้วยอีเมล/รหัสผ่านใน Firebase Console',networkFailed:'เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ตของคุณ',generic:'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง'}
}
};

/* data teknis yang TIDAK diterjemahkan (nama tag/skill tetap sama di semua bahasa) */
const skillsData = [
  {name:'HTML', pct:80},{name:'CSS', pct:75},{name:'JavaScript', pct:75},{name:'Python', pct:65},{name:'C++', pct:25}
];

/* ================= MARQUEE TEKS TEKNOLOGI BERJALAN ================= */
const marqueeItems = ['HTML','CSS','JavaScript','Python','C++','Firebase','Git','WhatsApp Bot API','Formspree'];
(function renderMarquee(){
  const track = document.getElementById('marqueeTrack');
  if(!track) return;
  const itemsHTML = marqueeItems.map(item => `<span class="marquee-item"><span class="dot"></span>${item}</span>`).join('');
  // digandakan 2x supaya animasi geser -50% terlihat menyambung mulus tanpa putus
  track.innerHTML = itemsHTML + itemsHTML;
})();

let currentLang = localStorage.getItem('site_lang') || 'id';
window.T = translations;
window.getCurrentLang = () => currentLang;
window.t = function(path){
  const parts = path.split('.');
  let obj = translations[currentLang];
  for(const p of parts){ obj = obj && obj[p]; }
  return obj;
};

/* ================= RENDER KONTEN DINAMIS SESUAI BAHASA ================= */
function renderDynamicContent(){
  const L = translations[currentLang];

  document.getElementById('skillsGrid').innerHTML = skillsData.map(s => `
    <div class="skill-item">
      <div class="skill-top"><span>${s.name}</span><span>${s.pct}%</span></div>
      <div class="skill-bar"><div class="skill-fill" style="width:${s.pct}%"></div></div>
    </div>
  `).join('');

  document.getElementById('serviceGrid').innerHTML = L.services.items.map(s => `
    <div class="service-card">
      <div class="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg></div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <ul class="service-list">${s.list.map(i=>`<li>${i}</li>`).join('')}</ul>
    </div>
  `).join('');

  document.getElementById('projGrid').innerHTML = L.projects.items.map((p,idx) => `
    <div class="proj-card">
      <div class="proj-thumb">
        <span class="num mono">0${idx+1}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18"/><circle cx="6.5" cy="6.5" r=".5" fill="currentColor"/></svg>
      </div>
      <div class="proj-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="proj-tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>
        <a href="#" class="proj-link">${L.btn.lihatDetail}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>
        </a>
      </div>
    </div>
  `).join('');

  document.getElementById('expList').innerHTML = L.experience.items.map(e => `
    <div class="exp-item">
      <div class="exp-period">${e.period}</div>
      <div>
        <div class="exp-role">${e.role}</div>
        <div class="exp-company">${e.company}</div>
        <p class="exp-desc">${e.desc}</p>
      </div>
    </div>
  `).join('');

  document.getElementById('timelineList').innerHTML = L.journey.items.map(it => `
    <div class="tl-item">
      <span class="tl-dot"></span>
      <div class="tl-year">${it.year}</div>
      <h3>${it.title}</h3>
      <p>${it.desc}</p>
    </div>
  `).join('');

  document.getElementById('bmSchoolList').innerHTML = L.badminton.schools.map(s => `
    <div class="row"><span>${s.name}</span><span>${s.wins}x ${L.badminton.winsSuffix}</span></div>
  `).join('');

  document.getElementById('faqList').innerHTML = L.faqSec.items.map((f,i) => `
    <div class="faq-item" id="faq${i}">
      <button class="faq-q" onclick="toggleFaq(${i})">
        ${f.q}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
      </button>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>
  `).join('');

  document.getElementById('achGrid').innerHTML = L.prestasi.items.map(a => `
    <a class="ach-card" href="${a.url}" target="_blank" rel="noopener noreferrer">
      <div class="ach-photo">
        <span class="ach-badge">${a.badge}</span>
        <img src="${a.img}" alt="${a.title}" loading="lazy">
      </div>
      <div class="ach-body">
        <h3>${a.title}</h3>
        <p>${a.desc}</p>
        <div class="ach-meta">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          ${a.date}
        </div>
        <div class="ach-issuer">${L.prestasi.issuedBy}: ${a.issuer}</div>
        <div class="ach-view-link">${L.prestasi.viewCert}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>
        </div>
      </div>
    </a>
  `).join('');

  document.getElementById('commGrid').innerHTML = L.community.items.map(c => `
    <div class="comm-card">
      <div class="comm-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg></div>
      <div>
        <h3>${c.title}</h3>
        <div class="role">${c.role}</div>
        <p>${c.desc}</p>
      </div>
    </div>
  `).join('');

  // Hero (mengandung markup <span> / <strong>, jadi ditangani terpisah)
  document.getElementById('heroH1').innerHTML = `${L.hero.h1a}<span>${L.hero.h1b}</span>`;
  document.getElementById('heroP').innerHTML = `${L.hero.pa}<strong style="color:var(--ice)">Adrian Darion</strong>${L.hero.pb}`;

  // Footer (mengandung nama + tahun, ditangani terpisah)
  document.getElementById('footerText').textContent = `© 2026 Adrian Darion. ${L.footer.rights}`;
}

/* ================= TERAPKAN TERJEMAHAN KE ELEMEN STATIS ================= */
function applyStaticTranslations(){
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = window.t(el.getAttribute('data-i18n'));
    if(val !== undefined && val !== null) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const val = window.t(el.getAttribute('data-i18n-placeholder'));
    if(val !== undefined && val !== null) el.setAttribute('placeholder', val);
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const val = window.t(el.getAttribute('data-i18n-title'));
    if(val !== undefined && val !== null) el.setAttribute('title', val);
  });
  document.documentElement.lang = currentLang;
}

function setLanguage(lang){
  if(!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('site_lang', lang);
  document.getElementById('langSelect').value = lang;
  applyStaticTranslations();
  renderDynamicContent();
  window.dispatchEvent(new CustomEvent('languagechange-site'));
}

document.getElementById('langSelect').addEventListener('change', (e) => setLanguage(e.target.value));

/* Inisialisasi bahasa saat halaman dimuat */
setLanguage(currentLang);

/* ================= FAQ TOGGLE ================= */
function toggleFaq(i){
  document.getElementById('faq'+i).classList.toggle('open');
}

/* ================= NAV: mobile toggle & active link ================= */
const burger = document.getElementById('burgerBtn');
const navBottom = document.getElementById('navBottom');
burger.addEventListener('click', () => navBottom.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => navBottom.classList.remove('open')));

const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 140;
    if (scrollY >= top) current = sec.id;
  });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
});

/* ================= CONTACT FORM ================= */
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const form = this;
  const btn = document.getElementById('contactSubmitBtn');
  const msgOk = document.getElementById('formMsg');
  const msgErr = document.getElementById('formMsgError');
  msgOk.classList.remove('ok');
  msgErr.classList.remove('ok');
  btn.disabled = true;
  btn.textContent = window.t('btn.mengirim');

  fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  })
  .then(res => {
    if(res.ok){
      msgOk.classList.add('ok');
      form.reset();
    } else {
      msgErr.classList.add('ok');
    }
  })
  .catch(() => { msgErr.classList.add('ok'); })
  .finally(() => {
    btn.disabled = false;
    btn.textContent = window.t('btn.kirimPesan');
  });
});

/* ================= MODAL SIGN IN / SIGN UP ================= */
const overlay = document.getElementById('modalOverlay');
function openModal(tab){
  overlay.classList.add('open');
  switchTab(tab || 'signin');
}
function closeModal(){ overlay.classList.remove('open'); }
overlay.addEventListener('click', e => { if(e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });
function switchTab(tab){
  const isSignin = tab === 'signin';
  document.getElementById('tabSignin').classList.toggle('active', isSignin);
  document.getElementById('tabSignup').classList.toggle('active', !isSignin);
  document.getElementById('paneSignin').style.display = isSignin ? 'block' : 'none';
  document.getElementById('paneSignup').style.display = isSignin ? 'none' : 'block';
}

/* ================= HERO CANVAS: jaringan titik animasi ================= */
const canvas = document.getElementById('network');
const ctx = canvas.getContext('2d');
let w, h, points;
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function resize(){
  w = canvas.width = canvas.offsetWidth;
  h = canvas.height = canvas.offsetHeight;
}
function initPoints(){
  const count = Math.min(60, Math.floor((w*h)/22000));
  points = Array.from({length: count}, () => ({
    x: Math.random()*w, y: Math.random()*h,
    vx: (Math.random()-.5)*.35, vy: (Math.random()-.5)*.35,
  }));
}
function draw(){
  ctx.clearRect(0,0,w,h);
  points.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if(p.x < 0 || p.x > w) p.vx *= -1;
    if(p.y < 0 || p.y > h) p.vy *= -1;
  });
  for(let i=0;i<points.length;i++){
    for(let j=i+1;j<points.length;j++){
      const a = points[i], b = points[j];
      const d = Math.hypot(a.x-b.x, a.y-b.y);
      if(d < 140){
        ctx.strokeStyle = `rgba(125,211,252,${(1 - d/140)*0.35})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
        ctx.stroke();
      }
    }
  }
  points.forEach(p => {
    ctx.fillStyle = 'rgba(59,130,246,0.9)';
    ctx.beginPath();
    ctx.arc(p.x,p.y,1.8,0,Math.PI*2);
    ctx.fill();
  });
  if(!prefersReduced) requestAnimationFrame(draw);
}
window.addEventListener('resize', () => { resize(); initPoints(); });
resize(); initPoints(); draw();

/* ================================================================
   TEKS BERPUTAR (TYPEWRITER) DI HERO
   ================================================================ */
(function initRotator(){
  const el = document.getElementById('heroRotatorText');
  if(!el) return;

  let wordIndex = 0, charIndex = 0, deleting = false;
  let timeoutId = null;

  function currentWords(){
    const L = translations[currentLang];
    return (L && L.hero && L.hero.rotator) || [''];
  }

  function tick(){
    const words = currentWords();
    if(wordIndex >= words.length) wordIndex = 0;
    const word = words[wordIndex];

    if(prefersReduced){
      el.textContent = word;
      timeoutId = setTimeout(tick, 2600);
      return;
    }

    if(!deleting){
      charIndex++;
      el.textContent = word.slice(0, charIndex);
      if(charIndex >= word.length){
        deleting = true;
        timeoutId = setTimeout(tick, 1600);
        return;
      }
      timeoutId = setTimeout(tick, 65);
    } else {
      charIndex--;
      el.textContent = word.slice(0, charIndex);
      if(charIndex <= 0){
        deleting = false;
        wordIndex++;
        timeoutId = setTimeout(tick, 300);
        return;
      }
      timeoutId = setTimeout(tick, 35);
    }
  }

  // Restart animasi dari kata pertama tiap kali bahasa berganti
  window.addEventListener('languagechange-site', () => {
    clearTimeout(timeoutId);
    wordIndex = 0; charIndex = 0; deleting = false;
    tick();
  });

  tick();
})();

/* ================================================================
   ID CARD INTERAKTIF (TARIK & FISIKA TALI)
   ================================================================ */
(function initIdCard(){
  const stage = document.getElementById('idCardStage');
  const card = document.getElementById('idCard');
  const svg = document.getElementById('lanyardSvg');
  const path = document.getElementById('lanyardPath');
  if(!stage || !card || !svg || !path) return;

  if(prefersReduced){
    card.classList.add('idle-sway');
    return; // tanpa drag/fisika untuk yang minta kurangi animasi
  }

  const ROPE_REST = 150;   // panjang tali alami (px), harus sama dengan CSS top kartu
  const MAX_STRETCH = 230; // batas maksimal tarikan
  const SPRING_K = 0.14;
  const DAMPING = 0.80;

  let pos = {x:0, y:0};
  let vel = {x:0, y:0};
  let dragging = false;
  let dragStartPointer = {x:0, y:0};
  let dragStartPos = {x:0, y:0};
  let springRAF = null;

  function stageSize(){
    return { w: stage.clientWidth, h: stage.clientHeight };
  }

  function setSvgViewport(){
    const {w, h} = stageSize();
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  }

  function updateLanyard(){
    const {w} = stageSize();
    const anchor = { x: w/2, y: 6 };
    const cardTop = { x: w/2 + pos.x, y: ROPE_REST + pos.y };

    const dx = cardTop.x - anchor.x;
    const dy = cardTop.y - anchor.y;
    const dist = Math.hypot(dx, dy) || 1;
    const nx = -dy/dist, ny = dx/dist; // normal vector (tegak lurus)

    const stretchRatio = Math.min(1, Math.max(0, (dist - ROPE_REST) / (MAX_STRETCH)));
    const amplitude = 13 * (1 - stretchRatio) + 1.5; // makin ditarik makin lurus, makin kendur makin melingkar
    const coils = 7;
    const segments = 28;

    let pts = [];
    for(let i=0; i<=segments; i++){
      const t = i/segments;
      const bx = anchor.x + dx*t;
      const by = anchor.y + dy*t;
      const wave = Math.sin(t * Math.PI * coils) * amplitude * Math.sin(t*Math.PI); // meruncing di ujung
      pts.push(`${(bx + nx*wave).toFixed(1)},${(by + ny*wave).toFixed(1)}`);
    }
    path.setAttribute('points', pts.join(' '));
  }

  function render(){
    const angle = Math.max(-22, Math.min(22, pos.x / 8));
    card.style.transform = `translate(-50%, 0) translate(${pos.x}px, ${pos.y}px) rotate(${angle}deg)`;
    updateLanyard();
  }

  function clampToRope(x, y){
    const dist = Math.hypot(x, y);
    if(dist <= MAX_STRETCH) return {x, y};
    const scale = MAX_STRETCH / dist;
    return { x: x*scale, y: y*scale };
  }

  function stopSpring(){
    if(springRAF){ cancelAnimationFrame(springRAF); springRAF = null; }
  }

  function springStep(){
    const ax = -SPRING_K * pos.x;
    const ay = -SPRING_K * pos.y;
    vel.x = (vel.x + ax) * DAMPING;
    vel.y = (vel.y + ay) * DAMPING;
    pos.x += vel.x;
    pos.y += vel.y;
    render();

    const settled = Math.abs(pos.x) < 0.4 && Math.abs(pos.y) < 0.4 && Math.abs(vel.x) < 0.4 && Math.abs(vel.y) < 0.4;
    if(!settled){
      springRAF = requestAnimationFrame(springStep);
    } else {
      pos = {x:0, y:0}; vel = {x:0, y:0};
      render();
      card.classList.add('idle-sway');
      springRAF = null;
    }
  }

  function onPointerDown(e){
    dragging = true;
    stopSpring();
    card.classList.remove('idle-sway');
    card.setPointerCapture(e.pointerId);
    dragStartPointer = { x: e.clientX, y: e.clientY };
    dragStartPos = { ...pos };
    vel = {x:0, y:0};
  }

  function onPointerMove(e){
    if(!dragging) return;
    const dx = e.clientX - dragStartPointer.x;
    const dy = e.clientY - dragStartPointer.y;
    const target = { x: dragStartPos.x + dx, y: dragStartPos.y + dy };
    pos = clampToRope(target.x, target.y);
    render();
  }

  function onPointerUp(e){
    if(!dragging) return;
    dragging = false;
    try{ card.releasePointerCapture(e.pointerId); }catch(err){}
    springRAF = requestAnimationFrame(springStep);
  }

  card.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);

  window.addEventListener('resize', () => { setSvgViewport(); render(); });

  setSvgViewport();
  render();
  card.classList.add('idle-sway');
})();
