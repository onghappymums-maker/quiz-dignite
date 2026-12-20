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
.noel-snow i{position:absolute;top:-24px;color:#fff;text-shadow:0 0 4px rgba(232,0,61,.35);font-style:normal;animation:noelFall linear infinite;opacity:.85}
@keyframes noelFall{0%{transform:translate3d(0,0,0) rotate(0)}100%{transform:translate3d(30px,110vh,0) rotate(220deg)}}
.noel-garland{position:fixed;top:0;left:0;right:0;height:16px;pointer-events:none;z-index:41;display:flex;justify-content:space-around;
  background:radial-gradient(ellipse at 50% -6px,transparent 9px,rgba(30,110,60,.55) 10px,transparent 11px) 0 0/34px 16px repeat-x}
.noel-garland b{width:8px;height:11px;margin-top:4px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;animation:noelBlink 1.6s ease-in-out infinite}
.noel-garland b:nth-child(4n+1){background:#E8003D;box-shadow:0 0 8px #E8003D}
.noel-garland b:nth-child(4n+2){background:#FFC93C;box-shadow:0 0 8px #FFC93C;animation-delay:.4s}
.noel-garland b:nth-child(4n+3){background:#2BB673;box-shadow:0 0 8px #2BB673;animation-delay:.8s}
.noel-garland b:nth-child(4n+4){background:#FF6B9D;box-shadow:0 0 8px #FF6B9D;animation-delay:1.2s}
@keyframes noelBlink{0%,100%{opacity:1}50%{opacity:.35}}
.noel-music{position:fixed;right:12px;bottom:96px;z-index:60;width:46px;height:46px;border-radius:50%;border:2px solid #fff;
  background:linear-gradient(135deg,#C8102E,#E8003D);color:#fff;font-size:20px;line-height:1;cursor:pointer;
  box-shadow:0 6px 18px rgba(200,16,46,.4);display:flex;align-items:center;justify-content:center}
.noel-music.off{background:#fff;color:#C8102E;border-color:#C8102E}
.noel-music.off::after{content:"";position:absolute;width:30px;height:2px;background:#C8102E;transform:rotate(-45deg)}
@media (prefers-reduced-motion:reduce){.noel-snow{display:none}.noel-garland b{animation:none}}
`;

const FLAKES = Array.from({ length: 18 }, (_, k) => ({
  left: (k * 53) % 100, size: 10 + ((k * 7) % 12), dur: 9 + ((k * 5) % 9), delay: -((k * 3.7) % 14), c: k % 3 ? "❄" : "✦",
}));

export default function Noel({ lang = "fr" }) {
  const [on, toggle] = useMusic();
  const en = lang === "en";
  return (
    <>
      <style>{CSS}</style>
      <div className="noel-garland" aria-hidden="true">{Array.from({ length: 14 }, (_, k) => <b key={k} />)}</div>
      <div className="noel-snow" aria-hidden="true">
        {FLAKES.map((f, k) => (
          <i key={k} style={{ left: f.left + "%", fontSize: f.size, animationDuration: f.dur + "s", animationDelay: f.delay + "s" }}>{f.c}</i>
        ))}
      </div>
      <button type="button" className={"noel-music" + (on ? "" : " off")} onClick={toggle}
        aria-pressed={on} aria-label={en ? (on ? "Turn off Christmas music" : "Turn on Christmas music") : (on ? "Couper la musique de Noël" : "Mettre la musique de Noël")}>
        🎵
      </button>
    </>
  );
}
