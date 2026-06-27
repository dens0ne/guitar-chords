// ── Chord data ──────────────────────────────────────────────────────────────
// fingers: [strNum 1-6, fret 1+, fingerNum 1-4]
// strNum: 6=low E (left), 1=high e (right)
// open: string numbers that ring open
// muted: string numbers not played (X)

const CHORDS = [
  {
    name: "E", fullName: "E Major", category: "Major",
    muted: [], open: [1, 2, 6],
    fingers: [[3,1,1],[4,2,3],[5,2,2]],
    fretStart: 1,
    tip: "One of the first chords to learn. Keep your wrist relaxed and curl your fingers so they don't accidentally mute the open strings.",
    fingerLabels: ["Index on G string, fret 1", "Middle on A string, fret 2", "Ring on D string, fret 2"]
  },
  {
    name: "Em", fullName: "E Minor", category: "Minor",
    muted: [], open: [1, 2, 3, 6],
    fingers: [[4,2,3],[5,2,2]],
    fretStart: 1,
    tip: "Em is one of the easiest chords — only two fingers. Great for absolute beginners.",
    fingerLabels: ["Middle on A string, fret 2", "Ring on D string, fret 2"]
  },
  {
    name: "A", fullName: "A Major", category: "Major",
    muted: [6], open: [1, 5],
    fingers: [[2,2,3],[3,2,2],[4,2,1]],
    fretStart: 1,
    tip: "Three fingers bunched together on the 2nd fret. Make sure the high e (1st) string rings open cleanly.",
    fingerLabels: ["Index on D string, fret 2", "Middle on G string, fret 2", "Ring on B string, fret 2"]
  },
  {
    name: "Am", fullName: "A Minor", category: "Minor",
    muted: [6], open: [1, 5],
    fingers: [[2,1,1],[3,2,2],[4,2,3]],
    fretStart: 1,
    tip: "Very similar to E Major shape. Moving between Am and E is great chord-switching practice.",
    fingerLabels: ["Index on B string, fret 1", "Middle on G string, fret 2", "Ring on D string, fret 2"]
  },
  {
    name: "D", fullName: "D Major", category: "Major",
    muted: [6, 5], open: [4],
    fingers: [[1,2,1],[2,3,3],[3,2,2]],
    fretStart: 1,
    tip: "Only uses the top 4 strings. Angle your fingers so they don't accidentally mute the high e string.",
    fingerLabels: ["Index on high e string, fret 2", "Middle on G string, fret 2", "Ring on B string, fret 3"]
  },
  {
    name: "Dm", fullName: "D Minor", category: "Minor",
    muted: [6, 5], open: [4],
    fingers: [[1,1,1],[2,3,3],[3,2,2]],
    fretStart: 1,
    tip: "Dm has a melancholic sound. Often paired with F and C in sad or emotional songs.",
    fingerLabels: ["Index on high e string, fret 1", "Middle on G string, fret 2", "Ring on B string, fret 3"]
  },
  {
    name: "G", fullName: "G Major", category: "Major",
    muted: [], open: [2, 3, 4],
    fingers: [[1,3,4],[5,2,1],[6,3,2]],
    fretStart: 1,
    tip: "G is one of the most common guitar chords. Practice switching between G and C — that pair appears in countless songs.",
    fingerLabels: ["Index on A string, fret 2", "Middle on low E string, fret 3", "Pinky on high e string, fret 3"]
  },
  {
    name: "C", fullName: "C Major", category: "Major",
    muted: [6], open: [1],
    fingers: [[2,1,1],[4,2,2],[5,3,3]],
    fretStart: 1,
    tip: "C is in nearly every beginner song. The stretch across the strings feels awkward at first — that's normal, it eases up quickly.",
    fingerLabels: ["Index on B string, fret 1", "Middle on D string, fret 2", "Ring on A string, fret 3"]
  },
  {
    name: "G7", fullName: "G Dominant 7th", category: "7th",
    muted: [], open: [2, 3, 4],
    fingers: [[1,1,1],[5,2,2],[6,3,3]],
    fretStart: 1,
    tip: "G7 has an unresolved feel that naturally pulls toward C. A staple of blues and country music.",
    fingerLabels: ["Index on high e string, fret 1", "Middle on A string, fret 2", "Ring on low E string, fret 3"]
  },
  {
    name: "D7", fullName: "D Dominant 7th", category: "7th",
    muted: [6, 5], open: [4],
    fingers: [[1,2,2],[2,1,1],[3,2,3]],
    fretStart: 1,
    tip: "D7 resolves nicely to G. You'll find it constantly in country, folk, and blues.",
    fingerLabels: ["Index on B string, fret 1", "Middle on high e string, fret 2", "Ring on G string, fret 2"]
  },
  {
    name: "A7", fullName: "A Dominant 7th", category: "7th",
    muted: [6], open: [1, 3, 5],
    fingers: [[2,2,2],[4,2,3]],
    fretStart: 1,
    tip: "Only two fingers! A7 sounds great and transitions naturally to D in the 12-bar blues.",
    fingerLabels: ["Middle on B string, fret 2", "Ring on D string, fret 2"]
  },
  {
    name: "E7", fullName: "E Dominant 7th", category: "7th",
    muted: [], open: [1, 2, 4, 6],
    fingers: [[3,1,1],[5,2,2]],
    fretStart: 1,
    tip: "E7 is E major with the D string open — just lift your ring finger. A blues and classic rock staple.",
    fingerLabels: ["Index on G string, fret 1", "Middle on A string, fret 2"]
  },
];

// ── Progressions data ────────────────────────────────────────────────────────
const PROGRESSIONS = [
  {
    name: "G Circle",
    description: "The most common progression in Latin pop and rock. Basis of hundreds of songs.",
    chords: ["G", "Am", "Em", "D7"]
  },
  {
    name: "G - C - D",
    description: "The most common 3-chord combination in folk, country, and classic pop.",
    chords: ["G", "C", "D"]
  },
  {
    name: "Minor Ballad",
    description: "A melancholic minor progression used in ballads all over the world.",
    chords: ["Am", "C", "G", "D"]
  },
  {
    name: "A Major",
    description: "The backbone of La Bamba and many simple songs. Great for beginners.",
    chords: ["A", "D", "E"]
  },
  {
    name: "E Blues",
    description: "The heart of 12-bar blues and classic rock. Learn this and you can play dozens of songs.",
    chords: ["E7", "A7", "D7"]
  },
];

// ── State ───────────────────────────────────────────────────────────────────
let selectedChord      = null;
let activeFilter       = "All";
let activeView         = "chords";      // "chords" | "progressions"
let selectedProgression = null;
let progChordIndex     = 0;

// ── Sidebar tabs ──────────────────────────────────────────────────────────────
document.getElementById("tabChords").addEventListener("click", () => switchView("chords"));
document.getElementById("tabProgressions").addEventListener("click", () => switchView("progressions"));

function switchView(view) {
  activeView = view;
  document.getElementById("tabChords").classList.toggle("active", view === "chords");
  document.getElementById("tabProgressions").classList.toggle("active", view === "progressions");
  document.getElementById("chordsPanel").style.display  = view === "chords"       ? "" : "none";
  document.getElementById("progsPanel").style.display   = view === "progressions" ? "" : "none";
  if (view === "progressions") renderProgressionList();
}

// ── Build filter buttons ─────────────────────────────────────────────────────
const categories = ["All", ...new Set(CHORDS.map(c => c.category))];
const filtersEl = document.getElementById("filters");

categories.forEach(cat => {
  const btn = document.createElement("button");
  btn.className = "filter-btn" + (cat === "All" ? " active" : "");
  btn.textContent = cat;
  btn.addEventListener("click", () => {
    activeFilter = cat;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderList();
  });
  filtersEl.appendChild(btn);
});

// ── Build chord list ─────────────────────────────────────────────────────────
function renderList() {
  const listEl = document.getElementById("chordList");
  listEl.innerHTML = "";
  const visible = activeFilter === "All" ? CHORDS : CHORDS.filter(c => c.category === activeFilter);
  visible.forEach(chord => {
    const item = document.createElement("div");
    item.className = "chord-item" + (selectedChord === chord ? " selected" : "");
    item.innerHTML = `<span class="chord-name">${chord.name}</span><span class="chord-type">${chord.category}</span>`;
    item.addEventListener("click", () => selectChord(chord));
    listEl.appendChild(item);
  });
}

// ── Build progression list ────────────────────────────────────────────────────
function renderProgressionList() {
  const listEl = document.getElementById("progList");
  listEl.innerHTML = "";
  PROGRESSIONS.forEach(prog => {
    const item = document.createElement("div");
    item.className = "prog-item" + (selectedProgression === prog ? " selected" : "");
    item.innerHTML = `
      <div class="prog-item-name">${prog.name}</div>
      <div class="prog-item-chords">${prog.chords.join(" · ")}</div>
    `;
    item.addEventListener("click", () => selectProgression(prog));
    listEl.appendChild(item);
  });
}

// ── Select progression ────────────────────────────────────────────────────────
function selectProgression(prog) {
  selectedProgression = prog;
  progChordIndex = 0;
  renderProgressionList();
  renderProgressionDisplay();
}

function renderProgressionDisplay() {
  const prog  = selectedProgression;
  const chord = CHORDS.find(c => c.name === prog.chords[progChordIndex]);
  const display = document.getElementById("chordDisplay");

  const chips = prog.chords.map((name, i) => `
    <button class="prog-chip${i === progChordIndex ? " active" : ""}" data-index="${i}">${name}</button>
    ${i < prog.chords.length - 1 ? '<span class="prog-arrow">→</span>' : ""}
  `).join("");

  display.innerHTML = `
    <h2 class="prog-title">${prog.name}</h2>
    <p class="full-name">${prog.description}</p>
    <div class="prog-chips">${chips}</div>
    <div class="diagram-wrap">
      <canvas id="diagram"></canvas>
    </div>
    <div class="finger-legend">
      ${chord.fingerLabels.map((label, i) => `
        <div class="legend-item">
          <span class="finger-dot">${i + 1}</span>
          <span>${label}</span>
        </div>
      `).join("")}
    </div>
    <div class="tip-box">
      <strong>${chord.name} — ${chord.fullName}.</strong> ${chord.tip}
    </div>
  `;

  display.querySelectorAll(".prog-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      progChordIndex = parseInt(btn.dataset.index);
      renderProgressionDisplay();
    });
  });

  buildDiagram(chord);
}

// ── Diagram constants ────────────────────────────────────────────────────────
// Horizontal layout: strings run left→right, frets run top→bottom.
// String 6 (low E) at top (si=0), string 1 (high e) at bottom (si=5).
const STR_NAMES  = ['e', 'B', 'G', 'D', 'A', 'E']; // top→bottom (string 1→6)
const NUM_STR    = 6;
const NUM_FRETS  = 5;
const STR_GAP    = 44;  // vertical distance between strings
const FRET_GAP   = 56;  // horizontal distance between fret wires
const NUT_W      = 7;
const PAD_LEFT   = 70;  // space for string labels + open/muted markers
const PAD_RIGHT  = 24;
const PAD_TOP    = 28;
const PAD_BOTTOM = 36;  // space for fret numbers
const DOT_R      = 14;
const CANVAS_W   = PAD_LEFT + NUT_W + NUM_FRETS * FRET_GAP + PAD_RIGHT;
const CANVAS_H   = PAD_TOP + (NUM_STR - 1) * STR_GAP + PAD_BOTTOM;

// ── Render diagram (Canvas, bassVisual style) ────────────────────────────────
function buildDiagram(chord) {
  const canvas = document.getElementById("diagram");
  canvas.width  = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext("2d");

  const fbX = PAD_LEFT + NUT_W;
  const fbY = PAD_TOP - 18;
  const fbW = NUM_FRETS * FRET_GAP;
  const fbH = (NUM_STR - 1) * STR_GAP + 36;

  // Background
  ctx.fillStyle = "#0f0f1a";
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Wood fretboard body
  const wood = ctx.createLinearGradient(fbX, fbY, fbX, fbY + fbH);
  wood.addColorStop(0,   "#2c1808");
  wood.addColorStop(0.3, "#3a2210");
  wood.addColorStop(0.7, "#3a2210");
  wood.addColorStop(1,   "#2c1808");
  ctx.fillStyle = wood;
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(fbX, fbY, fbW, fbH, [0, 4, 4, 0]);
  } else {
    ctx.rect(fbX, fbY, fbW, fbH);
  }
  ctx.fill();

  // Inlay dot at fret 3, vertical center of fretboard
  ctx.fillStyle = "rgba(255,240,180,0.16)";
  ctx.beginPath();
  ctx.arc(
    fbX + 2.5 * FRET_GAP,
    PAD_TOP + 2.5 * STR_GAP,
    5, 0, Math.PI * 2
  );
  ctx.fill();

  // Fret wires (vertical lines)
  for (let f = 1; f <= NUM_FRETS; f++) {
    const x = fbX + f * FRET_GAP;
    ctx.strokeStyle = "#6a5a4a";
    ctx.lineWidth   = 2;
    ctx.beginPath();
    ctx.moveTo(x, fbY);
    ctx.lineTo(x, fbY + fbH);
    ctx.stroke();
  }

  // Strings (horizontal lines, si=0=high e/top/thinnest, si=5=low E/bottom/thickest)
  for (let si = 0; si < NUM_STR; si++) {
    const strNum    = si + 1;                 // 1 up to 6
    const y         = PAD_TOP + si * STR_GAP;
    const thickness = 0.8 + (strNum - 1) * 0.44;
    const sg = ctx.createLinearGradient(0, y - thickness, 0, y + thickness);
    sg.addColorStop(0,   "#e8e0c8");
    sg.addColorStop(0.4, "#b0a078");
    sg.addColorStop(1,   "#686050");
    ctx.strokeStyle = sg;
    ctx.lineWidth   = thickness;
    ctx.beginPath();
    ctx.moveTo(PAD_LEFT - 24, y);
    ctx.lineTo(fbX + fbW, y);
    ctx.stroke();
  }

  // Nut (ivory vertical bar on the left)
  const nutG = ctx.createLinearGradient(PAD_LEFT, 0, PAD_LEFT + NUT_W, 0);
  nutG.addColorStop(0,   "#c8c4b0");
  nutG.addColorStop(0.5, "#eceae0");
  nutG.addColorStop(1,   "#a8a494");
  ctx.fillStyle = nutG;
  ctx.fillRect(PAD_LEFT, fbY, NUT_W, fbH);

  // String name labels (left of nut)
  STR_NAMES.forEach((name, si) => {
    const y = PAD_TOP + si * STR_GAP;
    ctx.fillStyle    = "#666";
    ctx.font         = "bold 12px monospace";
    ctx.textAlign    = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(name, 22, y);
  });

  // Open (○) and muted (✕) markers between label and nut
  for (let si = 0; si < NUM_STR; si++) {
    const strNum = si + 1;
    const y      = PAD_TOP + si * STR_GAP;
    const x      = PAD_LEFT - 14;

    if (chord.muted.includes(strNum)) {
      ctx.fillStyle    = "#e05a5a";
      ctx.font         = "bold 13px sans-serif";
      ctx.textAlign    = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("✕", x, y);
    } else if (chord.open.includes(strNum)) {
      ctx.strokeStyle = "#888";
      ctx.lineWidth   = 1.5;
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Fret numbers below
  for (let f = 1; f <= NUM_FRETS; f++) {
    const x = fbX + (f - 0.5) * FRET_GAP;
    const y = PAD_TOP + (NUM_STR - 1) * STR_GAP + 22;
    ctx.fillStyle    = "#444";
    ctx.font         = "11px sans-serif";
    ctx.textAlign    = "center";
    ctx.textBaseline = "top";
    ctx.fillText(chord.fretStart + f - 1, x, y);
  }

  // Finger dots
  chord.fingers.forEach(([strNum, fret, fingerNum]) => {
    const si = strNum - 1;
    const x  = fbX + (fret - 0.5) * FRET_GAP;
    const y  = PAD_TOP + si * STR_GAP;

    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath();
    ctx.arc(x + 2, y + 2, DOT_R, 0, Math.PI * 2);
    ctx.fill();

    // Dot gradient (gold)
    const dg = ctx.createRadialGradient(x - 4, y - 4, 1, x, y, DOT_R);
    dg.addColorStop(0, "#f0d090");
    dg.addColorStop(1, "#8a6020");
    ctx.fillStyle = dg;
    ctx.beginPath();
    ctx.arc(x, y, DOT_R, 0, Math.PI * 2);
    ctx.fill();

    // Dot border
    ctx.strokeStyle = "rgba(200,169,110,0.7)";
    ctx.lineWidth   = 1.5;
    ctx.stroke();

    // Finger number
    ctx.fillStyle    = "#1a1a2e";
    ctx.font         = "bold 12px sans-serif";
    ctx.textAlign    = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(fingerNum, x, y);
  });
}

// ── Select chord ─────────────────────────────────────────────────────────────
function selectChord(chord) {
  selectedChord = chord;
  renderList();

  const display = document.getElementById("chordDisplay");
  display.innerHTML = `
    <h2>${chord.name}</h2>
    <p class="full-name">${chord.fullName}</p>
    <div class="diagram-wrap">
      <canvas id="diagram"></canvas>
    </div>
    <div class="finger-legend">
      ${chord.fingerLabels.map((label, i) => `
        <div class="legend-item">
          <span class="finger-dot">${i + 1}</span>
          <span>${label}</span>
        </div>
      `).join("")}
    </div>
    <div class="tip-box">
      <strong>Tip:</strong> ${chord.tip}
    </div>
  `;

  buildDiagram(chord);
}

// ── Help modal ───────────────────────────────────────────────────────────────
const backdrop = document.getElementById("modalBackdrop");
document.getElementById("helpBtn").addEventListener("click", () => backdrop.classList.add("open"));
document.getElementById("modalClose").addEventListener("click", () => backdrop.classList.remove("open"));
backdrop.addEventListener("click", e => { if (e.target === backdrop) backdrop.classList.remove("open"); });

// ── Init ─────────────────────────────────────────────────────────────────────
renderList();
