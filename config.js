/**
 * ============================================================================
 * BIRTHDAY WEB TEMPLATE CONFIGURATION (DEMO MODE ENABLED)
 * ============================================================================
 * The live demo runs in fast preview mode (3 seconds) with SVG placeholders.
 * For personal deployment, follow the instructions in README.md or config.example.js.
 */

window.HBD_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. COUNTDOWN SETTINGS (SCENE 1)
  // --------------------------------------------------------------------------
  targetDate: "2026-12-31T00:00:00+07:00",

  // Enabled in the public live demo so visitors can preview all scenes right away.
  // Set to `false` in your private deployment to lock until `targetDate`.
  previewMode: true,
  previewSeconds: 3,

  // --------------------------------------------------------------------------
  // 2. BACKGROUND MUSIC / BGM (GLOBAL)
  // --------------------------------------------------------------------------
  // Leave `src` empty to use the built-in romantic piano synth (Web Audio API),
  // or point to a local MP3 file (e.g., "assets/music/bgm.mp3").
  music: {
    src: "",
    title: "Built-in Romantic Piano Synth",
    volume: 0.65
  },

  // --------------------------------------------------------------------------
  // 3. SCENE 1: COUNTDOWN TEXT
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
  // 4. SCENE 2: GIFT BOX
  // --------------------------------------------------------------------------
  scene2: {
    eyebrow: "A LITTLE SURPRISE",
    instruction: "Click to open your gift"
  },

  // --------------------------------------------------------------------------
  // 5. SCENE 3: HERO & 6 FLOATING POLAROIDS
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
  // 6. SCENE 4: BIRTHDAY LETTER (AUTO-TYPING EFFECT)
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
  // 7. SCENE 5: POLAROID ALBUM GALLERY ("OUR MEMORIES")
  // --------------------------------------------------------------------------
  scene5: {
    title: "Our Memories",
    subtitle: "every moment captured in love (click a card to open album)",
    buttonText: "WATCH VIDEOS",
    moments: [
      {
        id: "moment-01",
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
        id: "moment-02",
        title: "Coffee & Talks",
        folder: "assets/demo",
        cover: "assets/demo/moment-02.svg",
        photos: [
          "assets/demo/moment-02.svg",
          "assets/demo/moment-04.svg"
        ]
      },
      {
        id: "moment-03",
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
        id: "moment-04",
        title: "Little Adventures",
        folder: "assets/demo",
        cover: "assets/demo/moment-04.svg",
        photos: [
          "assets/demo/moment-04.svg",
          "assets/demo/moment-01.svg"
        ]
      },
      {
        id: "moment-05",
        title: "Night Walk",
        folder: "assets/demo",
        cover: "assets/demo/moment-05.svg",
        photos: [
          "assets/demo/moment-05.svg",
          "assets/demo/moment-06.svg"
        ]
      },
      {
        id: "moment-06",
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
  // 8. SCENE 6: VIDEO SECTION ("A MOMENT FOR YOU")
  // --------------------------------------------------------------------------
  // Leaving `src: ""` shows the interactive placeholder & BGM auto-pause demo.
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
  // 10. SCENE 8: CLOSING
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
