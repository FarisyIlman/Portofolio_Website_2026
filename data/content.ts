/** All text on the site, in English and Indonesian. Edit this file to update the portfolio. */

export const LANGS = ['en', 'id'] as const;
export type Lang = (typeof LANGS)[number];
/** A text in both languages. */
export type Text = Record<Lang, string>;

export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value);

export const PROFILE = {
  name: 'Farisy Ilman Syarif',
  email: 'farisysyarif@gmail.com',
  github: 'https://github.com/FarisyIlman',
  linkedin: 'https://www.linkedin.com/in/farisy-ilman-890294317/',
  cv: '/cv.pdf',
};

/* ------------------------------------------------------------------ projects */

export interface Project {
  slug: string;
  title: Text;
  /** Short name used in lists of evidence. */
  short: Text;
  /** One line for cards and lists. */
  summary: Text;
  /** Explanation for someone who has never written code. */
  plain: Text;
  problem: Text;
  solution: Text[];
  result: Text;
  role: Text;
  tech: string[];
  featured?: boolean;
  /** Still being worked on: shown as a plan, not as finished evidence. */
  inProgress?: boolean;
  officialTitle?: string;
  metrics?: { label: string; value: number; note: Text }[];
  links?: { live?: string; source?: string };
  keywords: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'person-reidentification',
    inProgress: true,
    featured: true,
    title: {
      en: 'Recognising the same person across cameras',
      id: 'Mengenali orang yang sama di kamera berbeda',
    },
    short: { en: 'Re-ID thesis', id: 'Skripsi Re-ID' },
    officialTitle:
      'Person Re-Identification OSNet dan CNN DeepSORT pada Pelacakan Pejalan Kaki Lintas Kamera Berbasis YOLOv8 dan DeepSORT',
    summary: {
      en: 'My undergraduate thesis: tracking pedestrians across cameras with deep learning and computer vision.',
      id: 'Skripsiku: melacak pejalan kaki lintas kamera dengan deep learning dan computer vision.',
    },
    plain: {
      en: 'When you walk out of one camera’s view and into another’s, a computer usually counts you as someone new. My thesis is about teaching it to recognise that you are the same person.',
      id: 'Saat kamu keluar dari pandangan satu kamera lalu muncul di kamera lain, komputer biasanya menganggapmu orang baru. Skripsiku mengajari komputer untuk mengenali bahwa itu orang yang sama.',
    },
    problem: {
      en: 'A tracker follows people well inside one camera. Between cameras the angle, lighting and distance all change, so the same pedestrian easily ends up with a new identity.',
      id: 'Sistem pelacak bekerja baik di dalam satu kamera. Di antara dua kamera, sudut, cahaya, dan jarak berubah, sehingga pejalan kaki yang sama mudah mendapat identitas baru.',
    },
    solution: [
      { en: 'YOLOv8 finds every pedestrian in each video frame.', id: 'YOLOv8 menemukan setiap pejalan kaki di tiap frame video.' },
      { en: 'DeepSORT links those detections into one track per person.', id: 'DeepSORT merangkai deteksi itu menjadi satu jejak per orang.' },
      {
        en: 'OSNet and the DeepSORT CNN describe each person’s appearance, so tracks from different cameras can be matched.',
        id: 'OSNet dan CNN DeepSORT menggambarkan penampilan tiap orang, sehingga jejak dari kamera berbeda bisa dicocokkan.',
      },
    ],
    result: {
      en: 'In progress. Results will appear here once the evaluation is finished.',
      id: 'Masih berjalan. Hasilnya akan tampil di sini setelah evaluasi selesai.',
    },
    role: { en: 'Researcher', id: 'Peneliti' },
    tech: ['YOLOv8', 'DeepSORT', 'OSNet', 'Python'],
    keywords: 'thesis research ai deep learning computer vision camera tracking detection person re-identification reid cnn currently working now sekarang saat pelacakan pejalan pedestrian',
  },
  {
    slug: 'ft-transformer-tabular',
    featured: true,
    title: { en: 'A transformer for spreadsheets', id: 'Transformer untuk data tabel' },
    short: { en: 'FT-Transformer', id: 'FT-Transformer' },
    summary: {
      en: 'An FT-Transformer built in PyTorch and tested on four very different datasets.',
      id: 'FT-Transformer yang dibangun dengan PyTorch dan diuji pada empat dataset yang sangat berbeda.',
    },
    plain: {
      en: 'Transformers are the technology behind chatbots. I built one that reads rows of a table instead of words, then checked how well it predicts things like whether a tumour is benign.',
      id: 'Transformer adalah teknologi di balik chatbot. Aku membuat versi yang membaca baris tabel, bukan kata, lalu menguji seberapa baik ia memprediksi hal seperti apakah sebuah tumor jinak.',
    },
    problem: {
      en: 'Transformers are well understood on text and images. How they behave on ordinary tables, especially small ones, is much harder to predict.',
      id: 'Perilaku transformer pada teks dan gambar sudah banyak dipahami. Pada tabel biasa, apalagi yang kecil, perilakunya jauh lebih sulit ditebak.',
    },
    solution: [
      {
        en: 'Wrote the feature tokenizer, self-attention and transformer blocks in PyTorch, following Gorishniy et al. (NeurIPS 2021).',
        id: 'Menulis feature tokenizer, self-attention, dan blok transformer di PyTorch, mengikuti Gorishniy dkk. (NeurIPS 2021).',
      },
      {
        en: 'Tuned model size, dropout and learning rate schedule separately for each dataset.',
        id: 'Menyetel ukuran model, dropout, dan jadwal learning rate secara terpisah untuk tiap dataset.',
      },
      { en: 'Compared all four experiments in one report.', id: 'Membandingkan keempat eksperimen dalam satu laporan.' },
    ],
    result: {
      en: 'Accuracy ranged from 73% to 99%. The dataset mattered more than its size: 569 breast cancer samples scored far higher than 2,000 fitness samples.',
      id: 'Akurasinya berkisar dari 73% sampai 99%. Karakter dataset lebih berpengaruh daripada ukurannya: 569 sampel kanker payudara jauh lebih tinggi daripada 2.000 sampel kebugaran.',
    },
    metrics: [
      { label: 'Breast Cancer', value: 98.8, note: { en: '569 samples', id: '569 sampel' } },
      { label: 'Iris', value: 86.7, note: { en: '150 samples', id: '150 sampel' } },
      { label: 'Pima Diabetes', value: 73.3, note: { en: '768 samples', id: '768 sampel' } },
      { label: 'Fitness', value: 73.2, note: { en: '2,000 samples', id: '2.000 sampel' } },
    ],
    role: { en: 'Deep Learning coursework', id: 'Tugas kuliah Deep Learning' },
    tech: ['Python', 'PyTorch', 'Pandas', 'NumPy'],
    links: { source: 'https://github.com/FarisyIlman/Deep_Learning_with_regression_method_on_4_different_dataset' },
    keywords: 'ai deep learning machine learning transformer tabular tabel dataset model accuracy akurasi research',
  },
  {
    slug: 'ptdi-governance-module',
    featured: true,
    title: { en: 'Governance documents for an aircraft maker', id: 'Dokumen tata kelola untuk pabrik pesawat' },
    short: { en: 'PTDI governance', id: 'Tata kelola PTDI' },
    summary: {
      en: 'A module on the PT Dirgantara Indonesia website that lets staff publish documents anyone can read in the browser.',
      id: 'Modul di website PT Dirgantara Indonesia agar staf bisa menerbitkan dokumen yang dapat dibaca siapa pun di browser.',
    },
    plain: {
      en: 'PT Dirgantara Indonesia builds aircraft and has to publish documents about how it is run. I built the part of its website where staff upload them and visitors read them without downloading anything.',
      id: 'PT Dirgantara Indonesia membuat pesawat dan perlu menerbitkan dokumen tentang tata kelolanya. Aku membangun bagian website tempat staf mengunggahnya dan pengunjung membacanya tanpa mengunduh apa pun.',
    },
    problem: {
      en: 'Admins needed a dependable way to upload and show governance documents. Settings were scattered and files did not display consistently.',
      id: 'Admin butuh cara yang andal untuk mengunggah dan menampilkan dokumen tata kelola. Pengaturannya tersebar dan tampilan berkas tidak konsisten.',
    },
    solution: [
      { en: 'Moved the scattered settings into one central registry.', id: 'Memindahkan pengaturan yang tersebar ke satu registri terpusat.' },
      { en: 'Added a PDF.js viewer so documents look the same in every browser.', id: 'Menambahkan penampil PDF.js agar dokumen tampil sama di semua browser.' },
      { en: 'Built the upload flow for admins with Laravel and Filament.', id: 'Membangun alur unggah untuk admin dengan Laravel dan Filament.' },
    ],
    result: {
      en: 'Part of the company website used by PT Dirgantara Indonesia.',
      id: 'Menjadi bagian dari website perusahaan yang dipakai PT Dirgantara Indonesia.',
    },
    role: { en: 'Full Stack Developer Intern', id: 'Full Stack Developer Intern' },
    tech: ['Laravel', 'PHP', 'Filament', 'PDF.js', 'MySQL'],
    links: { live: 'https://www.indonesian-aerospace.com/en/' },
    keywords: 'web website backend full-stack fullstack ptdi dirgantara aerospace gcg document pdf production',
  },
  {
    slug: 'ptdi-whistleblowing-portal',
    title: { en: 'Whistleblowing portal', id: 'Portal pelaporan pelanggaran' },
    short: { en: 'PTDI whistleblowing', id: 'Pelaporan PTDI' },
    summary: {
      en: 'A confidential way to report misconduct at PT Dirgantara Indonesia, with an admin side to follow up.',
      id: 'Cara rahasia untuk melaporkan pelanggaran di PT Dirgantara Indonesia, lengkap dengan sisi admin untuk menindaklanjuti.',
    },
    plain: {
      en: 'Reporting wrongdoing at work takes courage, so the tool has to be safe. This portal takes in reports, keeps the files protected, and gives the right people a place to handle them.',
      id: 'Melaporkan pelanggaran di tempat kerja butuh keberanian, jadi alatnya harus aman. Portal ini menerima laporan, melindungi berkasnya, dan memberi pihak yang berwenang tempat untuk menanganinya.',
    },
    problem: {
      en: 'The company needed a portal with strict confidentiality and a clear verification process for admins.',
      id: 'Perusahaan membutuhkan portal dengan kerahasiaan ketat dan proses verifikasi yang jelas bagi admin.',
    },
    solution: [
      { en: 'Stored report files encrypted.', id: 'Menyimpan berkas laporan dalam bentuk terenkripsi.' },
      { en: 'Built a Filament dashboard for reviewing and managing reports.', id: 'Membangun dasbor Filament untuk meninjau dan mengelola laporan.' },
      { en: 'Recorded admin actions in a structured audit log.', id: 'Mencatat tindakan admin dalam log audit terstruktur.' },
    ],
    result: { en: 'Deployed on the company’s own domain.', id: 'Dipasang di domain milik perusahaan.' },
    role: { en: 'Full Stack Developer Intern', id: 'Full Stack Developer Intern' },
    tech: ['Laravel', 'PHP', 'Filament', 'PDF.js', 'MySQL'],
    links: { live: 'https://wbs.indonesian-aerospace.com/' },
    keywords: 'web backend full-stack fullstack security ptdi dirgantara wbs report encryption enkripsi',
  },
  {
    slug: 'indonesian-speech-recognition',
    title: { en: 'Speech recognition for colour words', id: 'Pengenal suara untuk kata warna' },
    short: { en: 'Speech recognition', id: 'Pengenal suara' },
    summary: {
      en: 'Say one of ten colours in Indonesian and the app tells you which one it heard. It can talk back, too.',
      id: 'Ucapkan satu dari sepuluh warna dan aplikasi menebak yang ia dengar. Ia juga bisa menjawab dengan suara.',
    },
    plain: {
      en: 'You speak a colour into the microphone. The app turns the sound into numbers, compares them with examples it has learned, and shows its guess with how sure it is.',
      id: 'Kamu menyebut warna ke mikrofon. Aplikasi mengubah suara menjadi angka, membandingkannya dengan contoh yang sudah dipelajari, lalu menampilkan tebakan beserta tingkat keyakinannya.',
    },
    problem: {
      en: 'Recognise short spoken Indonesian words on a laptop, and ask again when the audio is unclear.',
      id: 'Mengenali kata pendek berbahasa Indonesia di laptop, dan meminta ulang saat suaranya kurang jelas.',
    },
    solution: [
      { en: 'Extracted MFCC, delta MFCC, chroma and zero crossing rate from each recording.', id: 'Mengekstrak MFCC, delta MFCC, chroma, dan zero crossing rate dari tiap rekaman.' },
      { en: 'Classified the word with a support vector machine and showed its confidence.', id: 'Mengklasifikasi kata dengan support vector machine dan menampilkan keyakinannya.' },
      { en: 'Added Indonesian text to speech with adjustable voice and speed.', id: 'Menambahkan text to speech bahasa Indonesia dengan suara dan kecepatan yang bisa diatur.' },
    ],
    result: { en: 'A working desktop app covering ten colour words.', id: 'Aplikasi desktop yang berfungsi untuk sepuluh kata warna.' },
    role: { en: 'Team of four', id: 'Tim berempat' },
    tech: ['Python', 'SVM', 'MFCC', 'Edge TTS'],
    links: { source: 'https://github.com/FarisyIlman/AUTOMATIC-SPEECH-RECOGNITION-ASR-_TEXT-TO-SPEECH-TTS-_Kata-Warna' },
    keywords: 'ai machine learning speech asr tts bahasa indonesian warna team',
  },
  {
    slug: 'mindmate-stress-chatbot',
    title: { en: 'MindMate, a stress check-in chatbot', id: 'MindMate, chatbot pengecek stres' },
    short: { en: 'MindMate', id: 'MindMate' },
    summary: {
      en: 'A chatbot that asks a few questions and gives an early indication of stress.',
      id: 'Chatbot yang mengajukan beberapa pertanyaan lalu memberi indikasi awal tingkat stres.',
    },
    plain: {
      en: 'Instead of a long form, you have a short conversation. MindMate estimates your stress level from your answers. It is a first signal, not a medical diagnosis.',
      id: 'Alih-alih mengisi formulir panjang, kamu cukup mengobrol singkat. MindMate memperkirakan tingkat stres dari jawabanmu. Ini sinyal awal, bukan diagnosis medis.',
    },
    problem: {
      en: 'People needed a simple, guided way to get a first stress assessment. Bugs in the interface broke that conversation.',
      id: 'Orang butuh cara sederhana dan terpandu untuk mengecek stres. Bug di antarmuka memutus percakapan itu.',
    },
    solution: [
      { en: 'Fixed questions that appeared twice during the conversation.', id: 'Memperbaiki pertanyaan yang muncul dua kali saat percakapan.' },
      { en: 'Fixed the loading and result screens so the check-in finishes reliably.', id: 'Memperbaiki tampilan pemuatan dan hasil agar pengecekan selesai dengan andal.' },
    ],
    result: { en: 'The conversation runs from first question to result.', id: 'Percakapan berjalan utuh dari pertanyaan pertama sampai hasil.' },
    role: { en: 'Frontend Developer', id: 'Frontend Developer' },
    tech: ['Python', 'JavaScript', 'Node.js', 'Flask', 'NLP'],
    links: { source: 'https://github.com/FarisyIlman/MindMate_Sistem_pakar_dan_bahasa_alamiah_' },
    keywords: 'ai nlp chatbot bayesian mental health stress stres language bahasa',
  },
  {
    slug: 'wazuh-telegram-alerts',
    title: { en: 'Security alerts that reach your phone', id: 'Peringatan keamanan yang sampai ke ponsel' },
    short: { en: 'Security alerts', id: 'Peringatan keamanan' },
    summary: {
      en: 'A Wazuh security lab that detects suspicious activity, reacts to it, and sends a Telegram message.',
      id: 'Lab keamanan Wazuh yang mendeteksi aktivitas mencurigakan, meresponsnya, dan mengirim pesan Telegram.',
    },
    plain: {
      en: 'An alarm is useless if nobody hears it. This setup watches servers for suspicious activity and messages you the moment something happens.',
      id: 'Alarm tidak berguna kalau tidak ada yang mendengar. Sistem ini mengawasi server dan langsung mengirim pesan saat ada yang mencurigakan.',
    },
    problem: {
      en: 'Alerts that only appear in a dashboard are easy to miss.',
      id: 'Peringatan yang hanya muncul di dasbor mudah terlewat.',
    },
    solution: [
      { en: 'Wrote custom detection rules, working around limits in the Wazuh decoder and regex engine.', id: 'Menulis aturan deteksi sendiri dan menyiasati batasan decoder serta mesin regex Wazuh.' },
      { en: 'Set up active response so the system reacts automatically.', id: 'Menyiapkan active response agar sistem merespons otomatis.' },
      { en: 'Connected alerts to Telegram through a webhook.', id: 'Menghubungkan peringatan ke Telegram lewat webhook.' },
    ],
    result: { en: 'Alerts from the lab arrive in Telegram in real time.', id: 'Peringatan dari lab masuk ke Telegram secara real time.' },
    role: { en: 'Security lab', id: 'Lab keamanan' },
    tech: ['Wazuh', 'Linux', 'Telegram API'],
    keywords: 'security siem monitoring server ubuntu alert peringatan',
  },
  {
    slug: 'smart-home-app',
    title: { en: 'Smart home app', id: 'Aplikasi smart home' },
    short: { en: 'Smart home', id: 'Smart home' },
    summary: {
      en: 'A phone app that opens the door, switches the lamp and fan, and shows the room’s temperature.',
      id: 'Aplikasi ponsel untuk membuka pintu, menyalakan lampu dan kipas, serta melihat suhu ruangan.',
    },
    plain: {
      en: 'Tap a button on your phone and a real lamp turns on. The app talks to a small chip in the house that controls the door, lamp and fan.',
      id: 'Tekan tombol di ponsel dan lampu sungguhan menyala. Aplikasi berbicara dengan chip kecil di rumah yang mengendalikan pintu, lampu, dan kipas.',
    },
    problem: {
      en: 'Control and monitor household devices from one place.',
      id: 'Mengendalikan dan memantau perangkat rumah dari satu tempat.',
    },
    solution: [
      { en: 'Built the mobile app with Flutter.', id: 'Membangun aplikasi ponsel dengan Flutter.' },
      { en: 'Linked app and devices through an API and database.', id: 'Menghubungkan aplikasi dan perangkat lewat API dan database.' },
      { en: 'Programmed an ESP32 to drive the door servo, lamp and fan and to read temperature and humidity.', id: 'Memprogram ESP32 untuk menggerakkan servo pintu, lampu, dan kipas serta membaca suhu dan kelembapan.' },
    ],
    result: { en: 'Two-way control: commands go out, sensor readings come back.', id: 'Kendali dua arah: perintah terkirim, data sensor kembali.' },
    role: { en: 'Mobile and IoT coursework', id: 'Tugas kuliah Mobile dan IoT' },
    tech: ['Flutter', 'ESP32', 'PHP', 'MySQL'],
    links: { source: 'https://github.com/FarisyIlman/Mobile_IOT_SmartHome_APP' },
    keywords: 'iot mobile android hardware embedded sensor rumah',
  },
  {
    slug: 'life-plan',
    inProgress: true,
    title: { en: 'Life Plan', id: 'Life Plan' },
    short: { en: 'Life Plan', id: 'Life Plan' },
    summary: {
      en: 'My own plan for the years ahead, told as a timeline where every era looks different.',
      id: 'Rencanaku untuk tahun-tahun ke depan, diceritakan sebagai lini masa dengan tampilan berbeda di tiap era.',
    },
    plain: {
      en: 'Most plans end up in a forgotten note. I turned mine into a website I can explore, with a private side where I update goals and deadlines.',
      id: 'Kebanyakan rencana berakhir di catatan yang terlupakan. Rencanaku kujadikan website yang bisa dijelajahi, dengan sisi pribadi untuk memperbarui target dan tenggat.',
    },
    problem: {
      en: 'Keep a long-term plan useful to me and presentable to others without exposing private details.',
      id: 'Membuat rencana jangka panjang tetap berguna bagiku dan layak dilihat orang lain tanpa membuka hal pribadi.',
    },
    solution: [
      { en: 'Built one flexible content model that every visual theme can draw from.', id: 'Membuat satu model konten fleksibel yang bisa dipakai semua tema visual.' },
      { en: 'Added an admin area with deadlines, notifications and an activity log.', id: 'Menambahkan area admin dengan tenggat, notifikasi, dan log aktivitas.' },
      { en: 'Kept new content private until I choose who can see it.', id: 'Menjaga konten baru tetap privat sampai aku memilih siapa yang bisa melihat.' },
    ],
    result: { en: 'In active development.', id: 'Masih aktif dikembangkan.' },
    role: { en: 'Personal project', id: 'Proyek pribadi' },
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    links: { source: 'https://github.com/FarisyIlman/Life-Plan' },
    keywords: 'web full-stack fullstack react frontend cms',
  },
  {
    slug: 'esp32-robot-chassis',
    title: { en: 'Four-wheel robot', id: 'Robot empat roda' },
    short: { en: 'Robot', id: 'Robot' },
    summary: {
      en: 'A small robot I assembled, wired and programmed so all four wheels move as one.',
      id: 'Robot kecil yang kurakit, kukabeli, dan kuprogram agar keempat rodanya bergerak serempak.',
    },
    plain: {
      en: 'Four motors never run at exactly the same speed by themselves. The code keeps them in step so the robot goes where it should.',
      id: 'Empat motor tidak pernah berputar dengan kecepatan yang persis sama. Kodenya menjaga semuanya selaras agar robot bergerak ke arah yang benar.',
    },
    problem: {
      en: 'Coordinate four wheels with a single dual H-bridge motor driver.',
      id: 'Mengoordinasikan empat roda dengan satu driver motor dual H-bridge.',
    },
    solution: [
      { en: 'Assembled and wired the chassis with an ESP32 and an L298N driver.', id: 'Merakit dan mengabeli rangka dengan ESP32 dan driver L298N.' },
      { en: 'Wrote PWM motor control firmware in C++ for direction and speed.', id: 'Menulis firmware kendali motor PWM dalam C++ untuk arah dan kecepatan.' },
    ],
    result: { en: 'A chassis that drives with synchronised wheels.', id: 'Rangka robot yang melaju dengan roda selaras.' },
    role: { en: 'Embedded developer', id: 'Pengembang embedded' },
    tech: ['ESP32', 'C++', 'L298N'],
    keywords: 'iot robot robotics hardware embedded motor arduino',
  },
];

/* --------------------------------------------------------------- experience */

export interface Experience {
  id: string;
  role: Text;
  org: string;
  /** YYYY-MM */
  start: string;
  end: string;
  kind: 'work' | 'organization';
  points: Text[];
  tech?: string[];
  keywords: string;
}

export const EXPERIENCES: Experience[] = [
  {
    id: 'ptdi',
    kind: 'work',
    role: { en: 'Full Stack Developer Intern', id: 'Full Stack Developer Intern' },
    org: 'PT Dirgantara Indonesia',
    start: '2026-06',
    end: '2026-09',
    points: [
      {
        en: 'Developed and maintained web applications with Laravel, Blade and Filament, including the governance module and the whistleblowing portal.',
        id: 'Mengembangkan dan memelihara aplikasi web dengan Laravel, Blade, dan Filament, termasuk modul tata kelola dan portal pelaporan pelanggaran.',
      },
      { en: 'Administered PostgreSQL and MySQL databases and optimised their queries.', id: 'Mengelola database PostgreSQL dan MySQL serta mengoptimalkan kuerinya.' },
      { en: 'Managed version control and code review in GitLab.', id: 'Mengelola version control dan code review di GitLab.' },
    ],
    tech: ['Laravel', 'PHP', 'Filament', 'MySQL', 'PostgreSQL', 'GitLab'],
    keywords: 'internship job real company perusahaan ptdi aerospace pesawat professional production laravel web',
  },
  {
    id: 'hmif-secretary',
    kind: 'organization',
    role: { en: 'Secretary General', id: 'Sekretaris Jenderal' },
    org: 'HMIF ITENAS',
    start: '2026-01',
    end: '2026-09',
    points: [
      { en: 'Led documentation and formal correspondence across the student association’s activities, from proposals to finances.', id: 'Memimpin dokumentasi dan surat-menyurat resmi seluruh kegiatan himpunan, dari proposal sampai keuangan.' },
    ],
    keywords: 'lead organization team hmif student association',
  },
  {
    id: 'nasa-space-apps',
    kind: 'organization',
    role: { en: 'Head of Multimedia', id: 'Kepala Divisi Multimedia' },
    org: 'NASA Space Apps Challenge Bandung',
    start: '2025-09',
    end: '2025-10',
    points: [
      { en: 'Led the multimedia division for the Bandung edition of the hackathon.', id: 'Memimpin divisi multimedia untuk penyelenggaraan hackathon ini di Bandung.' },
    ],
    keywords: 'lead event team nasa hackathon acara',
  },
  {
    id: 'hmif-hr',
    kind: 'organization',
    role: { en: 'Head of Human Resource Development', id: 'Kepala Divisi Pengembangan SDM' },
    org: 'HMIF ITENAS',
    start: '2025-01',
    end: '2025-12',
    points: [
      { en: 'Led the team that planned and ran member development programmes and evaluated internal talent for a full year.', id: 'Memimpin tim yang merancang dan menjalankan program pengembangan anggota serta evaluasi internal selama setahun penuh.' },
    ],
    keywords: 'lead organization team hmif human resource sdm people',
  },
  {
    id: 'hmif-graduation',
    kind: 'organization',
    role: { en: 'Head of Logistics, October Graduation', id: 'Kepala Logistik, Wisuda Oktober' },
    org: 'HMIF ITENAS',
    start: '2024-08',
    end: '2024-10',
    points: [
      { en: 'Led venue setup, facilities and delivery schedules for the graduation event.', id: 'Memimpin penataan tempat, fasilitas, dan jadwal pengiriman untuk acara wisuda.' },
    ],
    keywords: 'lead event logistics logistik acara',
  },
  {
    id: 'inku-recruitment',
    kind: 'organization',
    role: { en: 'Head Project Manager, Open Recruitment', id: 'Ketua Pelaksana, Open Recruitment' },
    org: 'Itenas no Nippon Kurabu',
    start: '2024-08',
    end: '2024-10',
    points: [
      { en: 'Led the whole intake of new members, from selection to orientation.', id: 'Memimpin seluruh proses penerimaan anggota baru, dari seleksi sampai orientasi.' },
    ],
    keywords: 'lead event team project manager recruitment japanese jepang',
  },
  {
    id: 'hmif-household',
    kind: 'organization',
    role: { en: 'Household Division Staff', id: 'Staf Divisi Rumah Tangga' },
    org: 'HMIF ITENAS',
    start: '2024-07',
    end: '2024-12',
    points: [
      { en: 'Looked after the association’s assets and everyday logistics.', id: 'Merawat aset himpunan dan mengurus logistik sehari-hari.' },
    ],
    keywords: 'organization logistics logistik hmif',
  },
  {
    id: 'inku-seminar',
    kind: 'organization',
    role: { en: 'Head of Logistics, Seminar', id: 'Kepala Logistik, Seminar' },
    org: 'Itenas no Nippon Kurabu',
    start: '2023-11',
    end: '2024-01',
    points: [{ en: 'Led logistics for the club’s 2024 seminar.', id: 'Memimpin logistik untuk seminar 2024.' }],
    keywords: 'lead event logistics logistik japanese jepang',
  },
];

/* ------------------------------------------------------------------- skills */

/** Names must match `tech` in a project or experience: that is where the evidence comes from. */
export const SKILL_GROUPS: { title: Text; skills: string[] }[] = [
  {
    title: { en: 'AI and computer vision', id: 'AI dan computer vision' },
    skills: ['Python', 'YOLOv8', 'DeepSORT', 'OSNet', 'PyTorch', 'NLP', 'Pandas'],
  },
  {
    title: { en: 'Web and data', id: 'Web dan data' },
    skills: ['Laravel', 'Filament', 'PHP', 'Next.js', 'TypeScript', 'MySQL', 'PostgreSQL', 'Flask'],
  },
  {
    title: { en: 'Hardware and security', id: 'Perangkat keras dan keamanan' },
    skills: ['ESP32', 'C++', 'Flutter', 'Wazuh', 'Linux'],
  },
];

export const OTHER_SKILLS = 'Java, scikit-learn, XGBoost, LightGBM, TabNet, Express, Bootstrap, Unity, Arduino, MQTT, Kali Linux, Git';

/** Where a skill was used, most relevant first. */
export function evidenceFor(skill: string): { label: Text; href: string }[] {
  const jobs = EXPERIENCES.filter((e) => e.tech?.includes(skill)).map((e) => ({
    label: { en: 'PTDI internship', id: 'Magang PTDI' },
    href: `#${e.id}`,
  }));
  const projects = PROJECTS.filter((p) => p.tech.includes(skill)).map((p) => ({ label: p.short, href: `/projects/${p.slug}` }));
  return [...jobs, ...projects];
}

/* -------------------------------------------------------------------- about */

export const ABOUT = {
  story: [
    {
      en: 'I am in my seventh semester of Informatics at ITENAS Bandung, and I want to become an AI Engineer.',
      id: 'Aku mahasiswa semester tujuh Informatika di ITENAS Bandung, dan aku ingin menjadi AI Engineer.',
    },
    {
      en: 'I started with software people use every day: web applications, databases, the parts that have to keep working. During my internship at PT Dirgantara Indonesia I learned what it takes to build for a real company.',
      id: 'Aku memulai dari perangkat lunak yang dipakai sehari-hari: aplikasi web, database, bagian yang harus terus bekerja. Saat magang di PT Dirgantara Indonesia, aku belajar seperti apa membangun untuk perusahaan sungguhan.',
    },
    {
      en: 'Now I am combining that with deep learning and computer vision. A model is only useful once it runs inside something people can rely on, and I enjoy working on both halves.',
      id: 'Sekarang aku menggabungkannya dengan deep learning dan computer vision. Sebuah model baru berguna saat berjalan di dalam sesuatu yang bisa diandalkan, dan aku menikmati mengerjakan keduanya.',
    },
    {
      en: 'Outside code, I spent three years organising student events and leading teams. It taught me to write things down, share the plan, and ask early.',
      id: 'Di luar kode, tiga tahun aku mengurus acara mahasiswa dan memimpin tim. Dari sana aku belajar mencatat, membagikan rencana, dan bertanya lebih awal.',
    },
  ] satisfies Text[],
  education: {
    degree: { en: 'Bachelor of Informatics', id: 'S1 Informatika' },
    school: { en: 'Institut Teknologi Nasional (ITENAS), Bandung', id: 'Institut Teknologi Nasional (ITENAS), Bandung' },
    period: { en: 'August 2023 to October 2027 (expected)', id: 'Agustus 2023 sampai Oktober 2027 (perkiraan)' },
    gpa: { en: 'GPA 3.67 out of 4.00', id: 'IPK 3,67 dari 4,00' },
  },
  plans: [
    { en: 'Finish my thesis on person re-identification and graduate.', id: 'Menyelesaikan skripsi person re-identification dan lulus.' },
    { en: 'Work as an AI Engineer and go deeper into deep learning and computer vision.', id: 'Bekerja sebagai AI Engineer dan mendalami deep learning serta computer vision.' },
    { en: 'Learn MLOps well enough to keep models running in production.', id: 'Menguasai MLOps agar model bisa terus berjalan di produksi.' },
    { en: 'Continue to a master’s degree in computer science.', id: 'Melanjutkan ke S2 ilmu komputer.' },
  ] satisfies Text[],
};

/* ----------------------------------------------------------------------- ui */

export const UI = {
  en: {
    meta: {
      title: 'Farisy Ilman, aspiring AI Engineer',
      description:
        'Informatics student in Bandung working on deep learning and computer vision, with full-stack experience at PT Dirgantara Indonesia. Ask the portfolio a question.',
    },
    nav: { projects: 'Projects', experience: 'Experience', about: 'About', skills: 'Skills', contact: 'Contact' },
    skip: 'Skip to content',
    menu: 'Menu',
    theme: 'Switch between light and dark',
    otherLang: 'Bahasa Indonesia',
    hero: {
      title: 'I build AI that sees, and the software around it.',
      intro: 'I’m Farisy Ilman, an Informatics student in Bandung working towards becoming an AI Engineer.',
      cv: 'Download CV',
      projects: 'See projects',
    },
    ask: {
      label: 'Ask about my work',
      placeholder: 'Have you used Laravel?',
      button: 'Ask',
      suggestions: ['What are you working on now?', 'Have you led a team?', 'Any real job experience?', 'What have you done with AI?'],
      emptyTitle: 'Nothing on this site answers that.',
      emptyBody: 'Try a technology or a topic, or ask me directly at',
      note: 'Answers are quoted from this site. Nothing is generated.',
      results: 'Answers',
    },
    projects: { title: 'Projects', more: 'More projects', read: 'Read about', back: 'All projects', next: 'Next project' },
    project: {
      problem: 'The problem', approach: 'How it works', solution: 'What I did', result: 'Where it stands', role: 'Role', tech: 'Built with', live: 'Visit the website', source: 'View the code', official: 'Thesis title',
      accuracy: 'Test accuracy on each dataset',
    },
    reid: {
      on: 'Re-ID on', off: 'Re-ID off', switch: 'Person re-identification', camera: 'Camera',
      onCaption: 'The same person keeps the same number in both cameras.',
      offCaption: 'Without it, camera 2 thinks everyone is new.',
      note: 'An illustration of the idea, not output from my model.', pause: 'Pause', play: 'Play',
      alt: 'Three pedestrians walk through the views of two cameras. Each has a box with an identity number.',
    },
    experience: { title: 'Experience', lead: 'One internship and three years of running things at university.', to: 'to' },
    about: { title: 'About me', education: 'Education', plans: 'What’s next', photo: 'Portrait of Farisy Ilman' },
    skills: { title: 'Skills, with proof', lead: 'Each one links to where I used it.', other: 'I have also used' },
    contact: {
      title: 'Hiring for an AI team? Let’s talk.',
      body: 'Email is the fastest way to reach me. I read and write in English and Indonesian.',
      copy: 'Copy email address', copied: 'Copied', copyFailed: 'Select the address to copy it',
    },
    notFound: { title: 'This page doesn’t exist.', body: 'The link may be old.', home: 'Go to the home page' },
    docs: { education: 'Education', contact: 'Contact', plans: 'What’s next' },
  },
  id: {
    meta: {
      title: 'Farisy Ilman, calon AI Engineer',
      description:
        'Mahasiswa Informatika di Bandung yang mendalami deep learning dan computer vision, dengan pengalaman full-stack di PT Dirgantara Indonesia. Tanyakan langsung ke portofolionya.',
    },
    nav: { projects: 'Proyek', experience: 'Pengalaman', about: 'Tentang', skills: 'Keahlian', contact: 'Kontak' },
    skip: 'Langsung ke isi',
    menu: 'Menu',
    theme: 'Ganti mode terang dan gelap',
    otherLang: 'English',
    hero: {
      title: 'Aku membuat AI yang bisa melihat, dan perangkat lunak di sekitarnya.',
      intro: 'Aku Farisy Ilman, mahasiswa Informatika di Bandung yang sedang menuju karier sebagai AI Engineer.',
      cv: 'Unduh CV',
      projects: 'Lihat proyek',
    },
    ask: {
      label: 'Tanyakan tentang pekerjaanku',
      placeholder: 'Pernah pakai Laravel?',
      button: 'Tanya',
      suggestions: ['Sekarang sedang mengerjakan apa?', 'Pernah memimpin tim?', 'Pernah magang di mana?', 'Sudah buat apa dengan AI?'],
      emptyTitle: 'Belum ada jawabannya di situs ini.',
      emptyBody: 'Coba sebutkan teknologi atau topik, atau tanya langsung ke',
      note: 'Jawaban dikutip dari isi situs ini, bukan karangan AI.',
      results: 'Jawaban',
    },
    projects: { title: 'Proyek', more: 'Proyek lainnya', read: 'Baca tentang', back: 'Semua proyek', next: 'Proyek berikutnya' },
    project: {
      problem: 'Masalahnya', approach: 'Cara kerjanya', solution: 'Yang kukerjakan', result: 'Hasilnya sejauh ini', role: 'Peran', tech: 'Dibuat dengan', live: 'Kunjungi website', source: 'Lihat kode', official: 'Judul skripsi',
      accuracy: 'Akurasi uji di tiap dataset',
    },
    reid: {
      on: 'Re-ID aktif', off: 'Re-ID mati', switch: 'Person re-identification', camera: 'Kamera',
      onCaption: 'Orang yang sama memakai nomor yang sama di kedua kamera.',
      offCaption: 'Tanpa Re-ID, kamera 2 mengira semuanya orang baru.',
      note: 'Ilustrasi konsep, bukan keluaran modelku.', pause: 'Jeda', play: 'Putar',
      alt: 'Tiga pejalan kaki melintasi pandangan dua kamera. Masing-masing punya kotak dengan nomor identitas.',
    },
    experience: { title: 'Pengalaman', lead: 'Satu magang dan tiga tahun mengurus berbagai hal di kampus.', to: 'sampai' },
    about: { title: 'Tentang aku', education: 'Pendidikan', plans: 'Langkah berikutnya', photo: 'Foto Farisy Ilman' },
    skills: { title: 'Keahlian, dengan buktinya', lead: 'Tiap keahlian terhubung ke tempat aku memakainya.', other: 'Aku juga pernah memakai' },
    contact: {
      title: 'Sedang mencari orang untuk tim AI? Ayo ngobrol.',
      body: 'Email adalah cara tercepat menghubungiku. Bisa dalam bahasa Indonesia atau Inggris.',
      copy: 'Salin alamat email', copied: 'Tersalin', copyFailed: 'Blok alamatnya untuk menyalin',
    },
    notFound: { title: 'Halaman ini tidak ada.', body: 'Mungkin tautannya sudah lama.', home: 'Ke halaman utama' },
    docs: { education: 'Pendidikan', contact: 'Kontak', plans: 'Langkah berikutnya' },
  },
} satisfies Record<Lang, unknown>;

export type Dictionary = (typeof UI)[Lang];
