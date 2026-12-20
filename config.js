/**
 * ============================================================================
 * BIRTHDAY WEB TEMPLATE CONFIGURATION (DEMO MODE ENABLED)
 * ============================================================================
 * Live Demo menggunakan mode preview (3 detik) dan aset placeholder SVG.
 * Untuk penggunaan pribadi, ikuti panduan di README.md atau config.example.js.
 */

window.HBD_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. PENGATURAN COUNTDOWN (SCENE 1)
  // --------------------------------------------------------------------------
  targetDate: "2026-12-31T00:00:00+07:00",

  // Di Live Demo diset true agar pengunjung dapat langsung mencoba seluruh scene.
  // Ubah ke false saat deployment pribadi agar terkunci sesuai targetDate.
  previewMode: true,
  previewSeconds: 3,

  // --------------------------------------------------------------------------
  // 2. MUSIK LATAR / BGM (GLOBAL)
  // --------------------------------------------------------------------------
  // Kosongkan `src` untuk memakai synthesizer piano romantis bawaan (Web Audio API),
  // atau isi dengan path MP3 lokal Anda (contoh: "assets/music/bgm.mp3").
  music: {
    src: "",
    title: "Built-in Romantic Piano Synth",
    volume: 0.65
  },

  // --------------------------------------------------------------------------
  // 3. SCENE 1: TEKS COUNTDOWN
  // --------------------------------------------------------------------------
  scene1: {
    eyebrow: "COUNTING THE MOMENTS",
    titleItalic: "Her Special Day",
    titleRegular: "is Coming",
    subtitle: "Something thoughtful is waiting for you",
    waitingStatus: "Unlocking preview in a few seconds...",
    waitingButton: "WAIT FOR THE MOMENT",
    waitingHint: "Just a moment, almost there...",
    readyStatus: "Today is your special day!",
    readyButton: "OPEN HER GIFT"
  },

  // --------------------------------------------------------------------------
  // 4. SCENE 2: KOTAK KADO
  // --------------------------------------------------------------------------
  scene2: {
    eyebrow: "A LITTLE SURPRISE",
    instruction: "Click to open your gift"
  },

  // --------------------------------------------------------------------------
  // 5. SCENE 3: HERO & 6 POLAROID MELAYANG
  // --------------------------------------------------------------------------
  scene3: {
    eyebrow: "A LOVE LETTER FOR YOU",
    titleLine1: "Your",
    titleLine2: "Special Day",
    subtitle: "Created with love, just for you",
    buttonText: "READ MY LETTER",
    floatingPolaroids: [
      { src: "assets/demo/moment-01.svg", caption: "First Hello" },
      { src: "assets/demo/moment-02.svg", caption: "Coffee & Talks" },
      { src: "assets/demo/moment-03.svg", caption: "Golden Hour" },
      { src: "assets/demo/moment-04.svg", caption: "Little Adventures" },
      { src: "assets/demo/moment-05.svg", caption: "Night Walk" },
      { src: "assets/demo/moment-06.svg", caption: "Always & Forever" }
    ]
  },

  // --------------------------------------------------------------------------
  // 6. SCENE 4: SURAT ULANG TAHUN (EFEK KETIK OTOMATIS)
  // --------------------------------------------------------------------------
  scene4: {
    title: "Happy Birthday",
    greeting: "HAPPY BIRTHDAY, MY FAVORITE PERSON",
    paragraphs: [
      "Happy birthday to someone who makes ordinary days feel quietly extraordinary. Today is a celebration of your kindness, your laughter, and every small detail that makes you who you are.",
      "Thank you for all the memories we have shared so far—from spontaneous conversations over coffee to quiet evening walks that ended far too soon. Having you around turns simple moments into stories worth keeping.",
      "In this new chapter of your life, I wish you steady health, genuine peace of mind, and the courage to chase everything you have been working toward.",
      "Whenever days feel heavy, remember that you never have to carry everything alone. Take your time, celebrate small wins, and keep being unapologetically yourself.",
      "Here is to more laughter, more late-night talks, and many more milestones to celebrate together. Happy birthday once again!"
    ],
    typeSpeedMs: 24,
    buttonText: "OUR MEMORIES"
  },

  // --------------------------------------------------------------------------
  // 7. SCENE 5: GALERI ALBUM POLAROID ("OUR MEMORIES")
  // --------------------------------------------------------------------------
  scene5: {
    title: "Our Memories",
    subtitle: "every moment captured in love (klik kartu untuk buka album)",
    buttonText: "WATCH VIDEOS",
    moments: [
      {
        id: "momen-01",
        title: "First Hello",
        folder: "assets/demo",
        cover: "assets/demo/moment-01.svg",
        photos: [
          "assets/demo/moment-01.svg",
          "assets/demo/moment-02.svg",
          "assets/demo/moment-03.svg"
        ]
      },
      {
        id: "momen-02",
        title: "Coffee & Talks",
        folder: "assets/demo",
        cover: "assets/demo/moment-02.svg",
        photos: [
          "assets/demo/moment-02.svg",
          "assets/demo/moment-04.svg"
        ]
      },
      {
        id: "momen-03",
        title: "Golden Hour",
        folder: "assets/demo",
        cover: "assets/demo/moment-03.svg",
        photos: [
          "assets/demo/moment-03.svg",
          "assets/demo/moment-05.svg",
          "assets/demo/moment-06.svg"
        ]
      },
      {
        id: "momen-04",
        title: "Little Adventures",
        folder: "assets/demo",
        cover: "assets/demo/moment-04.svg",
        photos: [
          "assets/demo/moment-04.svg",
          "assets/demo/moment-01.svg"
        ]
      },
      {
        id: "momen-05",
        title: "Night Walk",
        folder: "assets/demo",
        cover: "assets/demo/moment-05.svg",
        photos: [
          "assets/demo/moment-05.svg",
          "assets/demo/moment-06.svg"
        ]
      },
      {
        id: "momen-06",
        title: "Always & Forever",
        folder: "assets/demo",
        cover: "assets/demo/moment-06.svg",
        photos: [
          "assets/demo/moment-06.svg",
          "assets/demo/moment-01.svg",
          "assets/demo/moment-03.svg"
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 8. SCENE 6: BAGIAN VIDEO ("A MOMENT FOR YOU")
  // --------------------------------------------------------------------------
  // `src: ""` menampilkan simulasi player interaktif & demo auto-pause BGM.
  scene6: {
    title: "A Moment For You",
    subtitle: "special video memories",
    orientation: "portrait",
    buttonText: "BIRTHDAY WISHES",
    videos: [
      {
        title: "Highlight 01",
        src: ""
      },
      {
        title: "Highlight 02",
        src: ""
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 9. SCENE 7: BIRTHDAY WISHES CARD
  // --------------------------------------------------------------------------
  scene7: {
    title: "Birthday Wishes",
    subtitle: "Warmest Wishes For You",
    message:
      "May this year bring you calm mornings, fulfilling days, and dreams that unfold at just the right pace. Keep shining gently, stay healthy, and never doubt how deeply appreciated you are.",
    buttonText: "ONE MORE THING"
  },

  // --------------------------------------------------------------------------
  // 10. SCENE 8: PENUTUP ("CLOSING")
  // --------------------------------------------------------------------------
  scene8: {
    rotatingTitles: [
      "Happy Birthday",
      "Stay Wonderful",
      "Always With Love"
    ],
    line1: "Thank you for being such a bright part of the journey.",
    line2: "May there be many more stories, smiles, and birthdays ahead.",
    signoff: "With warmest love.",
    replayButtonText: "REPLAY FROM START"
  }
};
