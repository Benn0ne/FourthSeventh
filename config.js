/**
 * ✨ EDIT THIS FILE to customize the birthday greeting! ✨
 *
 * This is the ONLY file you need to modify.
 * No need to touch HTML, CSS, or any other JavaScript files.
 *
 * AVAILABLE SECTION TYPES:
 *   "greeting"      → Opening greeting with recipient's name
 *   "announcement"  → Birthday announcement text
 *   "chatbox"       → Chat message with typing animation
 *   "ideas"         → Sequential text reveals, one by one
 *   "quote"         → Styled quote card with optional author
 *   "countdown"     → Animated 3-2-1 countdown
 *   "stars"         → Twinkling stars background
 *   "fireworks"     → Colorful firework sparks burst
 *   "balloons"      → Floating balloon animation
 *   "profile"       → Profile photo with birthday wish
 *   "confetti"      → Confetti burst animation
 *   "closing"       → Closing message with replay button
 *
 * HOW TO USE:
 *   REMOVE a section  → Delete its object from the sections array
 *   DUPLICATE          → Copy-paste any section object
 *   REORDER            → Move the section object up/down in the array
 *   EDIT TEXT          → Change the string values
 */

const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "Billa",
  photo: "./img/billa.jpeg",       // Place your photo in the img/ folder
  music: "./music/hbd.mpeg",      // Place your music in the music/ folder

  // ── Theme Colors ──────────────────────────────────────────────
  // A toggle button lets the viewer switch between dark & light mode.
  colors: {
    primary: "#f472b6",           // Main accent color (rose pink)
    accent: "#60a5fa",            // Secondary accent color (sky blue)
    dark: {
      background: "#0f172a",      // Slate 900
      text: "#f1f5f9",            // Slate 100
    },
    light: {
      background: "#fafaf9",      // Stone 50
      text: "#1e293b",            // Slate 800
    },
  },

  // ── Default Color Mode ────────────────────────────────────────
  // Options: "dark" or "light"
  defaultMode: "dark",

  // ── Sections ──────────────────────────────────────────────────
  // Add, remove, duplicate, or reorder as you wish!
  sections: [
    {
      type: "greeting",
      title: "Hi",
      subtitle: "I Hope you're doing well today!",
    },
    {
      type: "countdown",
      from: 3,                    // Countdown from this number
      goText: "🎉",              // Text shown after countdown ends
    },
    {
      type: "announcement",
      text: "Today, It's your birthday!!",
    },
    {
      type: "chatbox",
      message:
        "Happy birthday to youu!! Gak nyangka ya, dari orang asing bisa ngelewatin banyak hal bareng. Dari petualangan pertama sampai suka duka yang kita lalui. Mau gimanapun sekarang, jujur aja, semua kenangan itu tetep punya tempat spesial di hidup aku. Happy birthday anyway.",
      buttonText: "Send",
    },
    {
      type: "ideas",
      lines: [
        "Awalnya aku bingung mau ngasih apa.",
        "Tapi aku sadar. hal paling berharga itu waktu.",
        "Waktu yang pernah kita habisin dulu <strong>special</strong>.",
        "Because for me,",
        "What we had is<strong>Priceless</strong> <span>:)</span>",
      ],
      bigLetters: "US",
    },
    {
      type: "quote",
      text: "It is a beautiful thing to have loved someone so much that they become a part of your story, even if they aren't there for the ending.",
      author: "Lang Leav",
    },
    {
      type: "stars",
      count: 40,
    },
    {
      type: "balloons",
      count: 25,
    },
    {
      type: "profile",
      wishTitle: "Happy Birthday!",
      wishText: "I hope life treats you well. Kamu layak mendapatkan semua hal baik di dunia ini. Happy birthday ;)",
    },
    {
      type: "fireworks",
      count: 24,
    },
    {
      type: "confetti",
      count: 9,
    },
    {
      type: "closing",
      text: "Semoga tahun ini jadi awal yang baik buat kamu. Selamat ulang tahun, Bill",
      replayText: "Or click, if you want to watch it again.",
    },
  ],
};
