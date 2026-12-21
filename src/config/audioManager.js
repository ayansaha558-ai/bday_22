import { Howl } from "howler";

/*
 * Robust two-layer audio.
 *
 *   SECTION layer  — background song for the current page / finale section.
 *   OVERLAY layer  — a single photo's own song while its enlarged view is open.
 *
 * Why this rewrite: under fast navigation + React StrictMode (dev mounts every
 * page twice) the old code spawned MULTIPLE overlapping Howl instances (you'd
 * hear a song play "twice", with the previous page's song bleeding in) and
 * sometimes nothing at all. This version keeps exactly ONE live instance per
 * layer, always stops before it plays, cancels pending stop-timers, and makes
 * repeated calls for the same track idempotent.
 */

const players = {}; // named tracks: key -> Howl
const bySrc = {}; // photo tracks: src -> Howl

// Intro-flow songs play ONCE (no loop): cover, greeting, wishes, unlock, cake.
// Finale section tracks loop (you dwell on them).
const PLAY_ONCE = new Set(["fun", "birthday", "unlock", "cake", "wish"]);
const failed = new Set(); // keys whose file failed to load (missing / wrong name)

let section = { key: null, howl: null, id: null };
let overlay = { howl: null, id: null };

// Pending delayed-stops, per Howl, so a stale timer never kills a fresh play.
const pendingStops = new Map();

function makeHowl(src, loop = true, key = null) {
  try {
    return new Howl({
      src: [src],
      loop,
      volume: 0,
      // Web Audio mode (the Howler default) + preload. This is the key to a
      // reliable "pause the section, play the photo song, then resume from the
      // exact spot" — in this mode pause(id) / playing(id) / play(id) are
      // synchronous and dependable. (Streaming / lazy-preload was tried for
      // load speed but it made playing(id) return false mid-load, so the
      // section wouldn't pause — the finale is already fast from the optimised
      // images, so correctness wins here.)
      onloaderror: () => {
        if (key) failed.add(key);
      },
      onplayerror: () => {},
    });
  } catch {
    if (key) failed.add(key);
    return null;
  }
}

export function loadTracks(tracks) {
  Object.entries(tracks).forEach(([key, src]) => {
    if (!players[key]) players[key] = makeHowl(src, !PLAY_ONCE.has(key), key);
  });
}

// Warm up photo-overlay songs ahead of time. Creating the Howl begins loading
// + decoding the file NOW, so the FIRST tap on a photo plays its music
// instantly (while the photo is still growing) instead of waiting for the file
// to download + decode on the click itself. Idempotent: an already-warmed src
// is skipped, and playSrc reuses the exact same instance.
export function preloadSrcs(srcs = []) {
  srcs.forEach((src) => {
    if (src && !bySrc[src]) bySrc[src] = makeHowl(src, true, null);
  });
}

function cancelStop(howl) {
  const t = pendingStops.get(howl);
  if (t) {
    clearTimeout(t);
    pendingStops.delete(howl);
  }
}

function scheduleStop(howl, delay) {
  cancelStop(howl);
  const t = setTimeout(() => {
    pendingStops.delete(howl);
    try {
      howl.stop();
    } catch {
      /* ignore */
    }
  }, delay);
  pendingStops.set(howl, t);
}

function stopOverlay(fade = 250) {
  if (!overlay.howl) return;
  const { howl, id } = overlay;
  overlay = { howl: null, id: null };
  try {
    howl.fade(howl.volume(id), 0, fade, id);
    scheduleStop(howl, fade + 40);
  } catch {
    /* ignore */
  }
}

// Section background song. Also called (same key) to resume after a photo closes.
export function playTrack(key, { volume = 0.5, fade = 350 } = {}) {
  stopOverlay();

  // File missing/errored → silence ke bajaye "fun" fallback.
  if ((!players[key] || failed.has(key)) && key !== "fun" && players.fun && !failed.has("fun")) {
    key = "fun";
  }

  const h = players[key];
  if (!h) {
    section = { key, howl: null, id: null };
    return;
  }

  // Same track already the active section.
  if (h === section.howl) {
    cancelStop(h);
    section.key = key;
    if (h.playing(section.id)) {
      // Already playing (e.g. StrictMode re-call) → just settle the volume.
      try {
        h.fade(h.volume(section.id), volume, fade, section.id);
      } catch {
        /* ignore */
      }
    } else {
      // Paused (photo was open) or ended → resume/replay a single instance.
      try {
        if (section.id != null) h.play(section.id);
        else section.id = h.play();
        h.fade(0, volume, fade, section.id);
      } catch {
        /* ignore */
      }
    }
    return;
  }

  // Different track → fade the old one out, start exactly one new instance.
  if (section.howl) {
    const prev = section.howl;
    const prevId = section.id;
    try {
      prev.fade(prev.volume(prevId), 0, fade, prevId);
    } catch {
      /* ignore */
    }
    scheduleStop(prev, fade + 40);
  }

  cancelStop(h);
  try {
    h.stop(); // kill any lingering instance of this track
    const id = h.play();
    h.volume(0, id);
    h.fade(0, volume, fade, id);
    section = { key, howl: h, id };
  } catch {
    section = { key, howl: h, id: null };
  }
}

// A photo's own song. Pauses the section (keeps its position) and plays this.
export function playSrc(src, { volume = 0.6, fade = 300 } = {}) {
  if (!src) return;
  if (!bySrc[src]) bySrc[src] = makeHowl(src, true, null);
  const h = bySrc[src];
  if (!h) return;

  if (section.howl && section.howl.playing(section.id)) {
    try {
      section.howl.pause(section.id); // keep position for resume
    } catch {
      /* ignore */
    }
  }
  if (overlay.howl && overlay.howl !== h) stopOverlay(0);

  cancelStop(h);
  try {
    h.stop();
    const id = h.play();
    h.volume(0, id);
    h.fade(0, volume, fade, id);
    overlay = { howl: h, id };
    // NOTE: the section stays PAUSED while a photo is open — even if this
    // photo's own music file is missing (then it's just silent until close).
    // The section resumes from its exact position when the photo closes.
  } catch {
    /* ignore */
  }
}

// Resume the section song after a photo closes — continues from the EXACT
// position playSrc paused it at, and fades the photo's song out. Used by every
// finale board on photo-close so the background music never restarts.
export function resumeSection({ volume = 0.4, fade = 350 } = {}) {
  stopOverlay(fade);
  const { howl, id } = section;
  if (!howl) return;
  cancelStop(howl);
  try {
    if (howl.playing(id)) {
      // Never paused (nothing to resume) → just settle the volume.
      howl.fade(howl.volume(id), volume, fade, id);
    } else if (id != null) {
      howl.play(id); // resume the same instance from where it paused
      howl.fade(0, volume, fade, id);
    } else {
      section.id = howl.play();
      howl.fade(0, volume, fade, section.id);
    }
  } catch {
    /* ignore */
  }
}

// Lower whatever is currently audible (used while the voice letter plays).
export function duck(toVolume = 0.08, fade = 600) {
  [section, overlay].forEach(({ howl, id }) => {
    if (howl && howl.playing(id)) {
      try {
        howl.fade(howl.volume(id), toVolume, fade, id);
      } catch {
        /* ignore */
      }
    }
  });
}

export function stopAll(fade = 400) {
  pendingStops.forEach((t) => clearTimeout(t));
  pendingStops.clear();
  [...Object.values(players), ...Object.values(bySrc)].forEach((h) => {
    if (!h) return;
    try {
      h.fade(h.volume(), 0, fade);
      setTimeout(() => h.stop(), fade);
    } catch {
      /* ignore */
    }
  });
  section = { key: null, howl: null, id: null };
  overlay = { howl: null, id: null };
}
