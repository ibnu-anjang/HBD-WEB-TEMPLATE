/**
 * ============================================================================
 * TEMPLATE KONFIGURASI PRIBADI (COPY KE `config.js` UNTUK KUSTOMISASI)
 * ============================================================================
 * Semua teks, tanggal target, foto, video, dan musik latar diatur di file ini.
 * Simpan foto pribadi Anda di `assets/moments/`, video di `assets/video/`,
 * dan lagu di `assets/music/` (folder tersebut diabaikan oleh `.gitignore`).
 */

window.HBD_CONFIG = {
  // 1. Countdown Target (ISO 8601 + timezone offset, contoh WIB: +07:00)
  targetDate: "2026-12-31T00:00:00+07:00",
  previewMode: false, // Set `true` saat testing, `false` saat siap rilis
  previewSeconds: 5,

  // 2. Musik Latar (Kosongkan `src` untuk memakai synthesizer piano bawaan)
  music: {
    src: "assets/music/bgm.mp3",
    title: "Judul Lagu Favorit",
    volume: 0.65
  },

  // 3. Scene 1: Countdown
  scene1: {
    eyebrow: "COUNTING THE DAYS",
    titleItalic: "Her Special Day",
    titleRegular: "is Coming",
    subtitle: "Something special is waiting for you",
    waitingStatus: "Counting down...",
    waitingButton: "WAIT UNTIL THE TIME COMES",
    waitingHint: "Hold on, not quite time yet...",
    readyStatus: "Today is your special day!",
    readyButton: "OPEN HER GIFT"
  },

  // 4. Scene 2: Kotak Kado
  scene2: {
    eyebrow: "SOMETHING FOR YOU",
    instruction: "Click to open your gift"
  },

  // 5. Scene 3: Hero & 6 Polaroid Melayang
  scene3: {
    eyebrow: "A LOVE LETTER FOR YOU",
    titleLine1: "Your",
    titleLine2: "Special Day",
    subtitle: "Created with love, just for you",
    buttonText: "READ MY LETTER",
    floatingPolaroids: [
      { src: "assets/moments/momen-01/foto-01.jpg", caption: "Moment 1" },
      { src: "assets/moments/momen-02/foto-01.jpg", caption: "Moment 2" },
      { src: "assets/moments/momen-03/foto-01.jpg", caption: "Moment 3" },
      { src: "assets/moments/momen-04/foto-01.jpg", caption: "Moment 4" },
      { src: "assets/moments/momen-05/foto-01.jpg", caption: "Moment 5" },
      { src: "assets/moments/momen-06/foto-01.jpg", caption: "Moment 6" }
    ]
  },

  // 6. Scene 4: Surat Ulang Tahun (Typewriter)
  scene4: {
    title: "Happy Birthday",
    greeting: "HAPPY BIRTHDAY MY LOVE",
    paragraphs: [
      "Tulis paragraf pembuka surat Anda di sini.",
      "Tambahkan cerita, ucapan terima kasih, dan doa terbaik Anda."
    ],
    typeSpeedMs: 26,
    buttonText: "OUR MEMORIES"
  },

  // 7. Scene 5: Galeri Album Polaroid
  scene5: {
    title: "Our Memories",
    subtitle: "every moment captured in love (klik kartu untuk buka album)",
    buttonText: "WATCH VIDEOS",
    moments: [
      {
        id: "momen-01",
        title: "First Date",
        folder: "assets/moments/momen-01",
        cover: "assets/moments/momen-01/foto-01.jpg",
        photos: [
          "assets/moments/momen-01/foto-01.jpg",
          "assets/moments/momen-01/foto-02.jpg"
        ]
      }
    ]
  },

  // 8. Scene 6: Video Playlist
  scene6: {
    title: "A Moment For You",
    subtitle: "special video memories",
    orientation: "portrait", // "portrait" atau "landscape"
    buttonText: "BIRTHDAY WISHES",
    videos: [
      {
        title: "Video 1",
        src: "assets/video/moment-01.mp4"
      }
    ]
  },

  // 9. Scene 7: Birthday Wishes
  scene7: {
    title: "Birthday Wishes",
    subtitle: "For My Favorite Person",
    message: "Tulis doa dan harapan terbaik Anda di sini.",
    buttonText: "ONE MORE THING"
  },

  // 10. Scene 8: Penutup
  scene8: {
    rotatingTitles: ["Happy Birthday", "My Favorite Person", "Always With Love"],
    line1: "Thank you for being part of my life.",
    line2: "Here is to many more birthdays together.",
    signoff: "With all my love.",
    replayButtonText: "REPLAY FROM START"
  }
};
