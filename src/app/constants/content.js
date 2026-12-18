// =====================================================================
//  EDIT EVERYTHING HERE 👇  (yeh ek hi file change karo, baaki sab auto)
// =====================================================================

export const HER_NAME = "My Pou❤️❤️";

export const cover = {
  loadingSteps: [
    "Birthday potato ke daka hocche…",
    "Tomar best angle ta khuja hocche…",
    "Charm ta warm up hocche…",
    "Ready 🥔",
  ],
  button: "Tap to begin",
};

export const greeting = {
  headline: `Happy Birthday, ${HER_NAME}!`,
  flirtyLine:
    "Out of all the hearts in the world, mine will always choose you. ❤️",
};

// Potato sings a wish
export const wishes = {
  songLines: [
    "🎶 Happy birthday to youuu 🎶",
    "🎶 A little potato is singing just for youuu! 🥔💕 🎶",
    `🎶 Happy birthday dear ${HER_NAME} 🎶`,
    "🎶 I'm obsessed with youuu 🎶",
  ],
  note: "Tomar din ta hok gorom gorom fries-er moto warm, ar puro bochor ta tomar motoi sweet! 🍟❤️.",
};

export const loginGag = {
  prompt: "Enter password to unlock your surprise:",
  placeholder: "type anything…",
  success:
    "Correct. Eta toh shobshomoy correct hobei. Tumi je emon-i irresistible! 😏❤️.",
};

export const cake = {
  title: "Make a wish 🎂",
  hint: "tap the candles to blow them out",
  done: "Yaaay! 🎉 Tor shob wish puro hok.",
};

// ---------------------------------------------------------------------
//  FINALE (cake ke baad wala SCROLL page). Har section ka alag music.
// ---------------------------------------------------------------------

// 1) A few memories of us — framed pics connected with dots (MIN 7)
//    Photos public/photos/ me daalo: 1.jpg, 2.jpg, … 7.jpg
export const memoriesTitle = "A few memories of us";
// Har photo ka apna music: click karte hi wo photo bada hota hai + uska gaana bajta hai.
// Music public/music/ me daalo: mem1.mp3 … mem7.mp3
// Captions universal rakhe hain: solo photo ho ya group photo, dono me fit ho.
export const memories = [
  {
    src: "/photos/1.jpg",
    label: "My beloved Pou❤️❤️",
    caption: "where it all started ✨",
    music: "/music/mem1.mp3",
  },
  {
    src: "/photos/2.jpg",
    label: "good days",
    caption: "a day worth keeping 📸",
    music: "/music/mem2.mp3",
  },
  {
    src: "/photos/3.jpg",
    label: "that laugh",
    caption: "laughed till it hurt 😄",
    music: "/music/mem3.mp3",
  },
  {
    src: "/photos/4.jpg",
    label: "the good moments",
    caption: "moments like these 💫",
    music: "/music/mem4.mp3",
  },
  {
    src: "/photos/5.jpg",
    label: "golden hour",
    caption: "caught in the light ✨",
    music: "/music/mem5.mp3",
  },
  {
    src: "/photos/6.jpg",
    label: "a favourite",
    caption: "a favourite of them all 💖",
    music: "/music/mem6.mp3",
  },
  {
    src: "/photos/7.jpg",
    label: "more to come",
    caption: "and plenty more ahead 🌈",
    music: "/music/mem7.mp3",
  },
];

// 2) Reasons I love you
export const reasons = [
  "Joke shesh howar agei tor oi hashi ta. 😄",
  "Ami ja bhuli, tui shei choto choto jinish gulo mone rakhish.",
  "Tui pashe thakle shob jayga barir moto lage.",
  "Tor oi jed ar maya — kokhono thame na.",
  "Tui amake beche niyechish. Proti din. ❤️",
];

// Sweet decorative side-photos for reasons / note / letter sections (3 pics).
// Apni 3 photos public/photos/ me daalo: d1.jpg, d2.jpg, d3.jpg
// (chaaho to har section ke liye alag array bana lo.)
export const decorPhotos = [
  "/photos/d1.jpg",
  "/photos/d2.jpg",
  "/photos/d3.jpg",
];

// Reasons section ke side frames me tumhari photos (max 7).
// public/photos/ me daalo: r1.jpg … r7.jpg  (caption optional)
// Jis slot ki photo nahi doge, wahan drawn frame hi dikhega.
// Har photo ka apna music: click → photo flip hoke bada hota hai + uska gaana.
// Music public/music/ me daalo: r1.mp3 … r7.mp3
export const reasonsPhotos = [
  { src: "/photos/r1.jpg", caption: "this one 🤎", music: "/music/r1.mp3" },
  { src: "/photos/r2.jpg", caption: "a favourite", music: "/music/r2.mp3" },
  { src: "/photos/r3.jpg", caption: "good times", music: "/music/r3.mp3" },
  { src: "/photos/r4.jpg", caption: "pure joy", music: "/music/r4.mp3" },
  { src: "/photos/r5.jpg", caption: "golden", music: "/music/r5.mp3" },
  { src: "/photos/r6.jpg", caption: "keepers", music: "/music/r6.mp3" },
  { src: "/photos/r7.jpg", caption: "good vibes 🎵", music: "/music/r7.mp3" },
];

// 3) A note — exact image UI. White frames me tumhari photos.
//    public/photos/ me: n1.jpg … n8.jpg   | music: public/music/ me n1.mp3 … n8.mp3
//    Section ka background music = "note" track (jab koi photo click nahi).
export const note = {
  title: "a little note",
  text: "Boro letter ta porar age — eituku jene rakh: tor shathe kataano shadharon din gulo-i ei bochor er amar shobcheye priyo part. 🤎",
};
export const notePhotos = [
  { src: "/photos/n1.jpg", caption: "this one 🤎", music: "/music/n1.mp3" },
  { src: "/photos/n2.jpg", caption: "a favourite", music: "/music/n2.mp3" },
  { src: "/photos/n3.jpg", caption: "good times", music: "/music/n3.mp3" },
  { src: "/photos/n4.jpg", caption: "the best", music: "/music/n4.mp3" },
  { src: "/photos/n5.jpg", caption: "pure joy", music: "/music/n5.mp3" },
  { src: "/photos/n6.jpg", caption: "keepers", music: "/music/n6.mp3" },
  { src: "/photos/n7.jpg", caption: "golden", music: "/music/n7.mp3" },
  { src: "/photos/n8.jpg", caption: "love this", music: "/music/n8.mp3" },
];

// 4) Letter from my heart (closed envelope → click → typewriter + your audio)
//    Apna recorded audio public/audio/letter.mp3 me daalo.
export const letter = {
  name: "Letter from my heart",
  envelopeHint: "tap to open 💌",
  audio: "/audio/letter.mp3",
  paragraphs: [
    "Pou, I'm not always good at expressing my feelings, but I hope you know how much you mean to me.",
    "Jokhon amar pashe keu chilo na, tokhon tui amar pashe chilish. Amar kharap shomoy, amar bhenge pora muhurto gulo te tui amake support korechish. Hoyto ami shob shomoy bole uthte pari na, kintu tor ei support, bhalobasha ar presence amar kache kotota special, seta bojhano amar pokkhe shombhob na.",
    "Ar ekta kotha... I'm genuinely sorry jodi kokhono amar jonno tor kosto hoye thake, jodi amar kono kotha ba kaj toke hurt kore thake. Kokhono ichhe kore toke kosto dite chai ni. Tui amar kache onek beshi important.",
    "Ami jani na future amader jonno ki likhe rekheche, but ekta kotha promise korte pari—jokhon tor pashe keu thakbe na, tokhon ami thakbo. Tor hashi te, tor kanna te, tor bhalo shomoye, kharap shomoye... I'll stand beside you, always and forever.",
    "Tui amar jonno jeta korechish, ami hoyto kokhono purota repay korte parbo na, but I promise I'll never stop trying to make you feel loved and valued.",
    "Happy Birthday, amar bhalobasha Pou. Tor jiboner prottekta din shundor hok. Tui joto ta happiness deserve korish, tar cheyeo beshi happiness pash. ❤️",
    "I love you, more than my words could ever explain. 🤎",
  ],
};
// Letter section ke side white frames me tumhari photos (max 8). Har ek ka alag music.
// public/photos/ me: l1.jpg … l8.jpg   | music: public/music/ me l1.mp3 … l8.mp3
export const letterPhotos = [
  { src: "/photos/l1.jpg", caption: "this one 🤎", music: "/music/l1.mp3" },
  { src: "/photos/l2.jpg", caption: "a favourite", music: "/music/l2.mp3" },
  { src: "/photos/l3.jpg", caption: "good times", music: "/music/l3.mp3" },
  { src: "/photos/l4.jpg", caption: "the best", music: "/music/l4.mp3" },
  { src: "/photos/l5.jpg", caption: "pure joy", music: "/music/l5.mp3" },
  { src: "/photos/l6.jpg", caption: "keepers", music: "/music/l6.mp3" },
  { src: "/photos/l7.jpg", caption: "golden", music: "/music/l7.mp3" },
  { src: "/photos/l8.jpg", caption: "love this", music: "/music/l8.mp3" },
];

// 5) Celebration — ek bada image, left/right se balloons + crackers burst
//    Bada photo public/photos/big.jpg me daalo.
export const celebration = {
  image: "/photos/big.jpg", // central frame photo
  music: "/music/big.mp3", // us photo ka music (click pe)
  message: `Happy Birthday, ${HER_NAME}! 🎉`,
  sub: "amader jonno — ar tor jonno. ❤️",
  replay: "Replay from the start",
};

// Background music — apne tracks public/music/ me daalo.
// Finale ke HAR section ka alag track (scroll pe crossfade hota hai).
export const music = {
  fun: "/music/fun.mp3", // cover, greeting (ek baar play, loop nahi)
  birthday: "/music/birthday.mp3", // wishes / singing (ek baar play, loop nahi)
  lock: "/music/lock.mp3", // unlock page: password dene se PEHLE wala alag gana (loop)
  unlock: "/music/unlock.mp3", // unlock page: password dene ke BAAD wala gana
  cake: "/music/cake.mp3", // cake: candles blow karte waqt (apna alag gana)
  wish: "/music/wish.mp3", // cake: saare candles bujhne ke baad (alag gana)
  memories: "/music/memories.mp3", // finale: memories
  reasons: "/music/reasons.mp3", // finale: reasons
  note: "/music/note.mp3", // finale: note
  letterbg: "/music/letter-bg.mp3", // finale: letter section background (jab koi pic click na ho)
  celebration: "/music/celebration.mp3", // finale: big celebration
};
