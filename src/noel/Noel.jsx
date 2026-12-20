// Décor de Noël : flocons, guirlande lumineuse et musique de fond.
// Actif du 1er décembre au 6 janvier, puis disparaît tout seul.
// Musique : mélodies du domaine public (« Douce nuit », F. Gruber 1818 ;
// « Jingle Bells », J. Pierpont 1857) jouées en sons de clochettes par le
// navigateur, sans fichier audio. Elle démarre au premier toucher (les
// navigateurs bloquent le son automatique) et se coupe avec le bouton 🎵.
import { useEffect, useRef, useState } from "react";

export const isNoel = (d = new Date()) => {
  const m = d.getMonth(), j = d.getDate();
  return m === 11 || (m === 0 && j <= 6);
};

const KEY = "hm_noel_music";
const N = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };

// [note, durée en temps]
const DOUCE_NUIT = [
  ["G4",1.5],["A4",.5],["G4",1],["E4",3],["G4",1.5],["A4",.5],["G4",1],["E4",3],
  ["D5",2],["D5",1],["B4",3],["C5",2],["C5",1],["G4",3],
  ["A4",2],["A4",1],["C5",1.5],["B4",.5],["A4",1],["G4",1.5],["A4",.5],["G4",1],["E4",3],
  ["A4",2],["A4",1],["C5",1.5],["B4",.5],["A4",1],["G4",1.5],["A4",.5],["G4",1],["E4",3],
  ["D5",2],["D5",1],["F5",1.5],["D5",.5],["B4",1],["C5",3],["E5",3],
  ["C5",1],["G4",1],["E4",1],["G4",1.5],["F4",.5],["D4",1],["C4",6],
];
const JINGLE = [
  ["E4",1],["E4",1],["E4",2],["E4",1],["E4",1],["E4",2],["E4",1],["G4",1],["C4",1.5],["D4",.5],["E4",4],
  ["F4",1],["F4",1],["F4",1.5],["F4",.5],["F4",1],["E4",1],["E4",1],["E4",.5],["E4",.5],
  ["E4",1],["D4",1],["D4",1],["E4",1],["D4",2],["G4",2],
  ["E4",1],["E4",1],["E4",2],["E4",1],["E4",1],["E4",2],["E4",1],["G4",1],["C4",1.5],["D4",.5],["E4",4],
  ["F4",1],["F4",1],["F4",1.5],["F4",.5],["F4",1],["E4",1],["E4",1],["E4",.5],["E4",.5],
  ["G4",1],["G4",1],["F4",1],["D4",1],["C4",4],
];
const SONGS = [{ notes: DOUCE_NUIT, beat: 0.42 }, { notes: JINGLE, beat: 0.3 }];

function bell(ctx, out, f, t, len) {
  [[1, 0.6], [2, 0.22], [3.01, 0.08]].forEach(([h, g]) => {
    const o = ctx.createOscillator(), v = ctx.createGain();
    o.type = "sine"; o.frequency.value = f * h;
    v.gain.setValueAtTime(0.0001, t);
    v.gain.exponentialRampToValueAtTime(g, t + 0.015);
    v.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.6, len * 1.6));
    o.connect(v); v.connect(out); o.start(t); o.stop(t + Math.max(0.7, len * 1.7));
  });
}

function useMusic() {
  const [on, setOn] = useState(() => { try { return localStorage.getItem(KEY) !== "off"; } catch (e) { return true; } });
  const st = useRef({ ctx: null, out: null, timer: null, song: 0, i: 0, next: 0 });

  const stop = () => { const s = st.current; clearTimeout(s.timer); s.timer = null; if (s.ctx && s.ctx.state === "running") s.ctx.suspend(); };
  const start = () => {
    const s = st.current;
    try {
      if (!s.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        s.ctx = new AC(); s.out = s.ctx.createGain(); s.out.gain.value = 0.07; s.out.connect(s.ctx.destination);
      }
      s.ctx.resume();
      if (s.timer) return;
      s.next = s.ctx.currentTime + 0.1;
      const tick = () => {
        const song = SONGS[s.song];
        while (s.next < s.ctx.currentTime + 1.2) {
          if (s.i >= song.notes.length) { s.i = 0; s.song = (s.song + 1) % SONGS.length; s.next += 2.5; break; }
          const [n, d] = song.notes[s.i++]; const len = d * SONGS[s.song].beat;
          bell(s.ctx, s.out, N[n], s.next, len); s.next += len;
        }
        s.timer = setTimeout(tick, 300);
      };
      tick();
    } catch (e) {}
  };

  useEffect(() => {
    if (!on) { stop(); return; }
    const go = () => start();
    window.addEventListener("pointerdown", go, { once: true });
    window.addEventListener("keydown", go, { once: true });
    const vis = () => (document.visibilityState === "hidden" ? stop() : on && st.current.ctx && start());
    document.addEventListener("visibilitychange", vis);
    return () => { window.removeEventListener("pointerdown", go); window.removeEventListener("keydown", go); document.removeEventListener("visibilitychange", vis); };
  }, [on]);
  useEffect(() => () => { stop(); try { st.current.ctx && st.current.ctx.close(); } catch (e) {} }, []);

  const toggle = () => {
    const v = !on; setOn(v);
    try { localStorage.setItem(KEY, v ? "on" : "off"); } catch (e) {}
    if (v) start(); else stop();
  };
  return [on, toggle];
}

const CSS = `
.noel-snow{position:fixed;inset:0;pointer-events:none;z-index:40;overflow:hidden}
.noel-snow i{position:absolute;top:-30px;color:#fff;font-style:normal;animation:noelFall linear infinite;
  text-shadow:0 0 2px rgba(200,16,46,.55),0 0 10px rgba(255,255,255,.9)}
@keyframes noelFall{0%{transform:translate3d(0,0,0) rotate(0)}50%{transform:translate3d(-22px,55vh,0) rotate(160deg)}100%{transform:translate3d(18px,112vh,0) rotate(320deg)}}
.noel-garland{position:fixed;top:0;left:0;right:0;height:46px;pointer-events:none;z-index:41;
  filter:drop-shadow(0 3px 4px rgba(120,0,30,.25))}
.noel-garland svg{position:absolute;inset:0;width:100%;height:100%}
.noel-bulb{position:absolute;width:9px;height:13px;transform-origin:50% 0;animation:noelBlink 1.8s ease-in-out infinite}
.noel-bulb::before{content:"";position:absolute;left:2px;top:-3px;width:5px;height:4px;border-radius:2px;background:#6b5a2e}
.noel-bulb::after{content:"";position:absolute;inset:0;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:var(--c);
  box-shadow:0 0 6px 1px var(--c),inset -2px -3px 0 rgba(0,0,0,.15),inset 2px 2px 0 rgba(255,255,255,.6)}
@keyframes noelBlink{0%,100%{opacity:1;filter:brightness(1.15)}50%{opacity:.45;filter:brightness(.8)}}
.noel-bauble{position:fixed;top:0;z-index:42;pointer-events:none;display:flex;flex-direction:column;align-items:center;
  transform-origin:50% 0;animation:noelSwing 3.2s ease-in-out infinite alternate}
.noel-bauble span{width:1.5px;background:linear-gradient(#b8962e,#f3d98a)}
.noel-bauble em{position:relative;border-radius:50%;background:radial-gradient(circle at 32% 30%,#fff 0 7%,var(--c2) 20%,var(--c) 62%,var(--c3) 100%);
  box-shadow:0 6px 14px rgba(120,0,30,.35)}
.noel-bauble em::before{content:"";position:absolute;left:50%;top:-5px;width:9px;height:6px;margin-left:-4.5px;border-radius:2px;background:linear-gradient(#f3d98a,#b8962e)}
.noel-bauble em::after{content:"";position:absolute;left:12%;right:12%;top:46%;height:12%;border-radius:4px;background:rgba(255,215,120,.75)}
@keyframes noelSwing{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.noel-star{position:fixed;pointer-events:none;z-index:39;color:#FFD34D;text-shadow:0 0 8px #FFD34D;animation:noelTwinkle 2.6s ease-in-out infinite}
@keyframes noelTwinkle{0%,100%{opacity:0;transform:scale(.4) rotate(0)}50%{opacity:1;transform:scale(1) rotate(45deg)}}
.noel-music{position:fixed;right:12px;bottom:96px;z-index:60;width:46px;height:46px;border-radius:50%;border:2px solid #fff;
  background:linear-gradient(135deg,#C8102E,#E8003D);color:#fff;font-size:20px;line-height:1;cursor:pointer;
  box-shadow:0 6px 18px rgba(200,16,46,.4);display:flex;align-items:center;justify-content:center}
.noel-music.off{background:#fff;color:#C8102E;border-color:#C8102E}
.noel-music.off::after{content:"";position:absolute;width:30px;height:2px;background:#C8102E;transform:rotate(-45deg)}
@media (prefers-reduced-motion:reduce){.noel-snow,.noel-star{display:none}.noel-bulb,.noel-bauble{animation:none}}
`;

const FLAKE_CH = ["❄", "❅", "❆", "•", "❄", "✦"];
const FLAKES = Array.from({ length: 34 }, (_, k) => ({
  left: (k * 37 + 11) % 100, size: 11 + ((k * 7) % 17), dur: 8 + ((k * 5) % 10), delay: -((k * 2.9) % 18),
  c: FLAKE_CH[k % FLAKE_CH.length], o: 0.55 + ((k * 13) % 45) / 100, blur: k % 5 === 0 ? 1.5 : 0,
}));
const BULB_COLORS = ["#E8003D", "#FFC93C", "#2BB673", "#FF6B9D", "#4FC3F7"];
const SCALLOP = 54;
const BAUBLES = [
  { side: "left", x: 8, len: 16, r: 26, c: "#E8003D", c2: "#ff6b8a", c3: "#7a0020", d: 0 },
  { side: "left", x: 42, len: 34, r: 20, c: "#D4A017", c2: "#ffe08a", c3: "#7a5600", d: -1.1 },
  { side: "left", x: 70, len: 12, r: 17, c: "#1F8A4C", c2: "#6fe09c", c3: "#0b3f21", d: -2.2 },
];
const STARS = [[8, 22], [88, 30], [20, 58], [92, 64], [6, 80], [70, 14], [40, 40]];

function Garland() {
  const [w, setW] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 400));
  useEffect(() => { const r = () => setW(window.innerWidth); window.addEventListener("resize", r); return () => window.removeEventListener("resize", r); }, []);
  const n = Math.ceil(w / SCALLOP) + 1;
  let d = "M0 4";
  for (let k = 0; k < n; k++) d += ` Q${k * SCALLOP + SCALLOP / 2} 30 ${(k + 1) * SCALLOP} 4`;
  const bulbs = [];
  for (let k = 0; k < n; k++) [0.3, 0.7].forEach((t, j) => {
    const x = k * SCALLOP + t * SCALLOP, y = 4 + 2 * t * (1 - t) * 26;
    bulbs.push({ x, y, c: BULB_COLORS[(k * 2 + j) % BULB_COLORS.length], delay: ((k * 2 + j) % 5) * 0.35 });
  });
  return (
    <div className="noel-garland" aria-hidden="true">
      <svg viewBox={`0 0 ${w} 46`} preserveAspectRatio="none">
        <path d={d} fill="none" stroke="#1E5E34" strokeWidth="3.5" strokeLinecap="round" />
        <path d={d} fill="none" stroke="#3FA866" strokeWidth="1.2" strokeDasharray="2 5" />
      </svg>
      {bulbs.map((b, k) => (
        <i key={k} className="noel-bulb" style={{ left: b.x - 4.5, top: b.y + 1, "--c": b.c, animationDelay: b.delay + "s" }} />
      ))}
    </div>
  );
}

export default function Noel({ lang = "fr", hideButton = false }) {
  const [on, toggle] = useMusic();
  const en = lang === "en";
  return (
    <>
      <style>{CSS}</style>
      <div className="noel-snow" aria-hidden="true">
        {FLAKES.map((f, k) => (
          <i key={k} style={{ left: f.left + "%", fontSize: f.size, opacity: f.o, filter: f.blur ? `blur(${f.blur}px)` : undefined, animationDuration: f.dur + "s", animationDelay: f.delay + "s" }}>{f.c}</i>
        ))}
      </div>
      {STARS.map(([x, y], k) => (
        <i key={"s" + k} className="noel-star" aria-hidden="true" style={{ left: x + "%", top: y + "%", fontSize: 12 + (k % 3) * 5, animationDelay: -k * 0.7 + "s", fontStyle: "normal" }}>✦</i>
      ))}
      <Garland />
      {BAUBLES.map((b, k) => (
        <div key={"b" + k} className="noel-bauble" aria-hidden="true" style={{ [b.side]: b.x, animationDelay: b.d + "s" }}>
          <span style={{ height: b.len }} />
          <em style={{ width: b.r, height: b.r, "--c": b.c, "--c2": b.c2, "--c3": b.c3 }} />
        </div>
      ))}
      {!hideButton && <button type="button" className={"noel-music" + (on ? "" : " off")} onClick={toggle}
        aria-pressed={on} aria-label={en ? (on ? "Turn off Christmas music" : "Turn on Christmas music") : (on ? "Couper la musique de Noël" : "Mettre la musique de Noël")}>
        🎵
      </button>}
    </>
  );
}
