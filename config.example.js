/**
 * ============================================================================
 * PERSONAL CONFIGURATION TEMPLATE (COPY TO `config.js` TO CUSTOMIZE)
 * ============================================================================
 * All text, target dates, photos, videos, and background music are managed here.
 * Place your private photos inside `assets/moments/`, videos inside `assets/video/`,
 * and audio inside `assets/music/` (these folders are ignored by `.gitignore`).
 */

window.HBD_CONFIG = {
  // 1. Countdown Target (ISO 8601 + timezone offset, e.g. +07:00)
  targetDate: "2026-12-31T00:00:00+07:00",
  previewMode: false, // Set to `true` while testing, `false` before sharing live
  previewSeconds: 5,

  // 2. Background Music (leave `src` empty to use the built-in piano synth)
  music: {
    src: "assets/music/bgm.mp3",
    title: "Your Favorite Song",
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

  // 4. Scene 2: Gift Box
  scene2: {
    eyebrow: "SOMETHING FOR YOU",
    instruction: "Click to open your gift"
  },

  // 5. Scene 3: Hero & 6 Floating Polaroids
  scene3: {
    eyebrow: "A LOVE LETTER FOR YOU",
    titleLine1: "Your",
    titleLine2: "Special Day",
    subtitle: "Created with love, just for you",
    buttonText: "READ MY LETTER",
    floatingPolaroids: [
      { src: "assets/moments/moment-01/photo-01.jpg", caption: "Moment 1" },
      { src: "assets/moments/moment-02/photo-01.jpg", caption: "Moment 2" },
      { src: "assets/moments/moment-03/photo-01.jpg", caption: "Moment 3" },
      { src: "assets/moments/moment-04/photo-01.jpg", caption: "Moment 4" },
      { src: "assets/moments/moment-05/photo-01.jpg", caption: "Moment 5" },
      { src: "assets/moments/moment-06/photo-01.jpg", caption: "Moment 6" }
    ]
  },

  // 6. Scene 4: Birthday Letter (Typewriter)
  scene4: {
    title: "Happy Birthday",
    greeting: "HAPPY BIRTHDAY MY LOVE",
    paragraphs: [
      "Write your opening paragraph here.",
      "Add your favorite shared memories, gratitude, and heartfelt wishes."
    ],
    typeSpeedMs: 26,
    buttonText: "OUR MEMORIES"
  },

  // 7. Scene 5: Polaroid Album Gallery
  scene5: {
    title: "Our Memories",
    subtitle: "every moment captured in love (click a card to open album)",
    buttonText: "WATCH VIDEOS",
    moments: [
      {
        id: "moment-01",
        title: "First Date",
        folder: "assets/moments/moment-01",
        cover: "assets/moments/moment-01/photo-01.jpg",
        photos: [
          "assets/moments/moment-01/photo-01.jpg",
          "assets/moments/moment-01/photo-02.jpg"
        ]
      }
    ]
  },

  // 8. Scene 6: Video Playlist
  scene6: {
    title: "A Moment For You",
    subtitle: "special video memories",
    orientation: "portrait", // "portrait" or "landscape"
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
    message: "Write your warmest birthday wishes and hopes here.",
    buttonText: "ONE MORE THING"
  },

  // 10. Scene 8: Closing
  scene8: {
    rotatingTitles: ["Happy Birthday", "My Favorite Person", "Always With Love"],
    line1: "Thank you for being part of my life.",
    line2: "Here is to many more birthdays together.",
    signoff: "With all my love.",
    replayButtonText: "REPLAY FROM START"
  }
};
