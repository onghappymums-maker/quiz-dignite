// Matrimoine · fonctions complémentaires
// Code de sauvegarde du passeport, image de partage, certificat, frise, mode enseignant, sources.

import { useState } from "react";
import { HEROINES } from "./matrimoineData";
import { SOURCES, ANNEE } from "./fiches/sources";

export const QUIZ_KEY = "matrimoine_miniquiz";
export const GUESS_KEY = "matrimoine_quisuisje_record";
export const TEACHER_KEY = "matrimoine_enseignant";

const ROUGE = "#D10A33";
const PRUNE = "#8E2A5C";

/* ------------------------------------------------------------------ */
/* Textes                                                              */
/* ------------------------------------------------------------------ */

export const UI_EXTRA = {
  fr: {
    sources: "Sources", sourcesNote: "Pour vérifier et aller plus loin. Pour les héroïnes très anciennes, les sources mêlent histoire et tradition orale.",
    saveTitle: "Sauvegarder mon passeport",
    saveText: "Tu changes de téléphone ? Copie ton code et garde-le (dans tes notes ou sur WhatsApp). Sur le nouveau téléphone, colle-le ici.",
    saveShow: "Voir mon code", saveCopy: "Copier le code", saveCopied: "Code copié !",
    restoreLabel: "Coller un code", restoreBtn: "Restaurer", restoreOk: (n) => `Passeport restauré : ${n} héroïne${n > 1 ? "s" : ""}.`,
    restoreBad: "Ce code ne fonctionne pas. Vérifie qu'il est complet (28 caractères, ou 21 pour un ancien code).",
    shareImg: "Partager mon image", shareText: "Partager le texte", shareMaking: "Préparation de l'image…",
    shareSaved: "Image enregistrée. Tu peux la publier en story !",
    imgLike: "Je ressemble à…", imgAsk: "Et toi, à quelle héroïne africaine ressembles-tu ?",
    certBtn: "🎓 Mon certificat de Gardienne", certTitle: "Ton certificat",
    certIntro: "Écris ton prénom (et ton nom si tu veux), puis télécharge ou imprime ton certificat.",
    certName: "Ton prénom et ton nom", certDownload: "Télécharger l'image", certPrint: "Imprimer ou enregistrer en PDF",
    certLocked: (n) => `Encore ${n} héroïne${n > 1 ? "s" : ""} à découvrir pour obtenir ton certificat.`,
    certHead: "CERTIFICAT", certAward: "décerné à", certFor: (n) => `pour avoir découvert ${n} héroïnes africaines dans le Matrimoine de Quiz Dignité.`,
    certOn: "Le", certOrg: "ONG Happy Mum's · quizdignite.org",
    search: "Chercher un nom ou un pays", country: "Tous les pays", era: "Toutes les époques",
    count: (n) => `${n} héroïne${n > 1 ? "s" : ""}`, none: "Aucune héroïne ne correspond. Essaie un autre mot ou enlève un filtre.",
    viewList: "Liste", viewTime: "Frise", reset: "Effacer les filtres",
    eras: { ant: "Avant 1500", e16: "1500 à 1800", e19: "XIXe siècle", e20: "1900 à 1960", now: "Depuis 1960" },
    teacher: "Mode enseignant", teacherOn: "Mode enseignant activé : texte plus grand, questions de discussion et réponses du mini-quiz.",
    teacherTitle: "Pour la classe", discuss: "Questions de discussion", answers: "Réponses du mini-quiz",
    print: "🖨️ Imprimer la fiche",
    q: (nom, fam) => [
      `Quel obstacle ${nom} a-t-elle dû affronter ? Comment l'a-t-elle surmonté ?`,
      `Sa famille s'appelle « ${fam} ». Quelle valeur de cette famille retrouves-tu dans son histoire ?`,
      `Qu'est-ce qui reste aujourd'hui de son combat, dans son pays ou ailleurs ?`,
      `Si tu pouvais lui poser une seule question, laquelle choisirais-tu ?`,
    ],
    qOral: "Dans ce récit, qu'est-ce qui relève de l'histoire et qu'est-ce qui relève de la légende ? Comment les historiens font-ils la différence ?",
  },
  en: {
    sources: "Sources", sourcesNote: "To check the facts and read more. For very ancient heroines, the sources mix history and oral tradition.",
    saveTitle: "Save my passport",
    saveText: "Changing phones? Copy your code and keep it (in your notes or on WhatsApp). On the new phone, paste it here.",
    saveShow: "Show my code", saveCopy: "Copy the code", saveCopied: "Code copied!",
    restoreLabel: "Paste a code", restoreBtn: "Restore", restoreOk: (n) => `Passport restored: ${n} heroine${n > 1 ? "s" : ""}.`,
    restoreBad: "This code doesn't work. Check that it is complete (28 characters, or 21 for an older code).",
    shareImg: "Share my picture", shareText: "Share as text", shareMaking: "Preparing the picture…",
    shareSaved: "Picture saved. You can post it as a story!",
    imgLike: "I'm like…", imgAsk: "Which African heroine are you like?",
    certBtn: "🎓 My Guardian certificate", certTitle: "Your certificate",
    certIntro: "Type your first name (and last name if you like), then download or print your certificate.",
    certName: "Your first and last name", certDownload: "Download the picture", certPrint: "Print or save as PDF",
    certLocked: (n) => `${n} more heroine${n > 1 ? "s" : ""} to discover to get your certificate.`,
    certHead: "CERTIFICATE", certAward: "awarded to", certFor: (n) => `for discovering ${n} African heroines in the Quiz Dignité Matrimoine.`,
    certOn: "On", certOrg: "Happy Mum's NGO · quizdignite.org",
    search: "Search a name or a country", country: "All countries", era: "All eras",
    count: (n) => `${n} heroine${n > 1 ? "s" : ""}`, none: "No heroine matches. Try another word or remove a filter.",
    viewList: "List", viewTime: "Timeline", reset: "Clear filters",
    eras: { ant: "Before 1500", e16: "1500 to 1800", e19: "19th century", e20: "1900 to 1960", now: "Since 1960" },
    teacher: "Teacher mode", teacherOn: "Teacher mode on: larger text, discussion questions and mini-quiz answers.",
    teacherTitle: "For the classroom", discuss: "Discussion questions", answers: "Mini-quiz answers",
    print: "🖨️ Print this profile",
    q: (nom, fam) => [
      `What obstacle did ${nom} have to face? How did she overcome it?`,
      `Her family is called "${fam}". Which value of this family do you find in her story?`,
      `What remains of her struggle today, in her country or elsewhere?`,
      `If you could ask her just one question, what would it be?`,
    ],
    qOral: "In this story, what is history and what is legend? How do historians tell the difference?",
  },
};

/* ------------------------------------------------------------------ */
/* Époques et frise                                                    */
/* ------------------------------------------------------------------ */

export const ERA_ORDER = ["ant", "e16", "e19", "e20", "now"];
export function eraOf(id) {
  const y = ANNEE[id] ?? 2000;
  if (y < 1500) return "ant";
  if (y < 1800) return "e16";
  if (y < 1900) return "e19";
  if (y < 1960) return "e20";
  return "now";
}
export const byYear = (a, b) => (ANNEE[a.id] ?? 0) - (ANNEE[b.id] ?? 0);

export function Timeline({ list, ux, Avatar, colors, onOpen, discovered }) {
  const sorted = [...list].sort(byYear);
  let last = null;
  return (
    <ol className="mat-time">
      {sorted.map((h) => {
        const era = eraOf(h.id);
        const head = era !== last ? <li key={`e-${era}`} className="mat-time-era">{ux.eras[era]}</li> : null;
        last = era;
        return [
          head,
          <li key={h.id}>
            <button className="mat-time-item" onClick={() => onOpen(h.id)} style={{ "--dot": colors[h.family] }}>
              <Avatar h={h} small />
              <span className="mat-time-txt">
                <b>{h.nom}</b>
                <span>{h.epoqueTexte} · {h.pays}</span>
              </span>
              {discovered.includes(h.id) && <span className="mat-time-ok" aria-hidden="true">✓</span>}
            </button>
          </li>,
        ];
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Sources                                                             */
/* ------------------------------------------------------------------ */

export function SourcesCard({ id, ux }) {
  const list = SOURCES[id] || [];
  if (!list.length) return null;
  return (
    <div className="mat-card mat-sources">
      <h3>📚 {ux.sources}</h3>
      <ul>
        {list.map((s) => (
          <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
        ))}
      </ul>
      <p className="mat-small">{ux.sourcesNote}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Code de sauvegarde                                                  */
/* Version 2 (déc. 2026) : 64 places d'héroïnes + 64 mini-quiz + record */
/* = 133 bits, en 27 signes + 1 de contrôle (28 caractères).           */
/* Les anciens codes de 21 caractères (45 héroïnes) restent lisibles.  */
/* L'ordre des héroïnes = ordre de HEROINES : on ajoute toujours à la  */
/* fin de la liste, sans jamais en retirer ni en déplacer.             */
/* Signes lisibles (pas de 0/O ni de 1/I/L pour éviter les erreurs).   */
/* ------------------------------------------------------------------ */

const B32 = "23456789ABCDEFGHJKMNPQRSTUVWXYZ"; // 31 signes sans ambiguïté
const BASE = BigInt(B32.length);
const PAYLOAD_V1 = 20; // ancien format : 2 × 45 bits + 5 bits de record (95 bits)
const SLOTS_V1 = 45;
const PAYLOAD = 27; // nouveau format : 2 × 64 bits + 5 bits de record (133 bits)
const SLOTS = 64;

// Signe de contrôle : repère une faute de frappe
const checkChar = (s) => B32[[...s].reduce((a, c, i) => a + B32.indexOf(c) * (i + 1), 0) % 31];

function readList(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
}

export function encodeSave(discovered) {
  const ids = HEROINES.map((h) => h.id);
  const quiz = readList(QUIZ_KEY);
  let rec = 0;
  try { rec = Math.min(31, +localStorage.getItem(GUESS_KEY) || 0); } catch { /* rien */ }
  let n = 0n;
  ids.forEach((id, i) => { if (discovered.includes(id)) n |= 1n << BigInt(i); });
  ids.forEach((id, i) => { if (quiz.includes(id)) n |= 1n << BigInt(SLOTS + i); });
  n |= BigInt(rec) << BigInt(2 * SLOTS);
  let out = "";
  for (let i = 0; i < PAYLOAD; i++) { out = B32[Number(n % BASE)] + out; n /= BASE; }
  out += checkChar(out);
  return out.match(/.{1,7}/g).join("-");
}

export function decodeSave(code) {
  const raw = code.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const v1 = raw.length === PAYLOAD_V1 + 1;
  const len = v1 ? PAYLOAD_V1 : PAYLOAD;
  const slots = v1 ? SLOTS_V1 : SLOTS;
  if (raw.length !== len + 1 || [...raw].some((c) => !B32.includes(c))) return null;
  const body = raw.slice(0, len);
  if (raw[len] !== checkChar(body)) return null;
  let n = 0n;
  for (const c of body) n = n * BASE + BigInt(B32.indexOf(c));
  const ids = HEROINES.map((h) => h.id).slice(0, slots);
  const discovered = ids.filter((_, i) => (n >> BigInt(i)) & 1n);
  const quiz = ids.filter((_, i) => (n >> BigInt(slots + i)) & 1n);
  const record = Number((n >> BigInt(2 * slots)) & 31n);
  return { discovered, quiz, record };
}

export function SaveCode({ discovered, onRestore, ux, toast }) {
  const [code, setCode] = useState("");
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");

  async function copy() {
    try { await navigator.clipboard.writeText(code); toast(ux.saveCopied); } catch { /* le code reste affiché */ }
  }

  function restore() {
    const data = decodeSave(input);
    if (!data) { setMsg(ux.restoreBad); return; }
    // On ajoute au passeport existant, on n'efface rien
    const merged = [...new Set([...discovered, ...data.discovered])];
    const quiz = [...new Set([...readList(QUIZ_KEY), ...data.quiz])];
    try {
      localStorage.setItem(QUIZ_KEY, JSON.stringify(quiz));
      const best = +localStorage.getItem(GUESS_KEY) || 0;
      if (data.record > best) localStorage.setItem(GUESS_KEY, String(data.record));
    } catch { /* stockage indisponible */ }
    onRestore(merged);
    setInput("");
    setMsg(ux.restoreOk(merged.length));
  }

  return (
    <details className="mat-card mat-save">
      <summary>💾 {ux.saveTitle}</summary>
      <p className="mat-small">{ux.saveText}</p>
      {code
        ? <div className="mat-code-row"><code className="mat-code">{code}</code><button className="mat-btn is-inline" onClick={copy}>{ux.saveCopy}</button></div>
        : <button className="mat-btn is-inline is-ghost" onClick={() => setCode(encodeSave(discovered))}>{ux.saveShow}</button>}
      <label className="mat-field">
        <span>{ux.restoreLabel}</span>
        <input value={input} onChange={(e) => { setInput(e.target.value); setMsg(""); }} placeholder="XXXXXXX-XXXXXXX-XXXXXXX-XXXXXXX" autoCapitalize="characters" autoComplete="off" spellCheck="false" />
      </label>
      <button className="mat-btn is-inline" onClick={restore} disabled={!input.trim()}>{ux.restoreBtn}</button>
      <p className="mat-small" role="status" aria-live="polite">{msg}</p>
    </details>
  );
}

/* ------------------------------------------------------------------ */
/* Dessin sur canvas                                                    */
/* ------------------------------------------------------------------ */

function loadImg(src) {
  return new Promise((res) => {
    if (!src) return res(null);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => res(img);
    img.onerror = () => res(null);
    img.src = src;
  });
}

function wrap(ctx, text, maxW) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

const SERIF = '"Baloo 2", "Nunito", sans-serif';
const SANS = '"Nunito", system-ui, sans-serif';

async function fontsReady() {
  try { await document.fonts?.ready; } catch { /* rien */ }
}

function initialsOf(nom) {
  return nom.replace(/^(Reine|Queen)\s+/, "").replace(/\(.*\)/, "")
    .split(/[\s-]+/).filter((w) => /^[A-ZÉ]/.test(w)).slice(0, 2).map((w) => w[0]).join("");
}

// Image 1080 × 1920 pour les stories (WhatsApp, Instagram, TikTok)
export async function drawShareCard({ h, f, portrait, color, ux }) {
  await fontsReady();
  const W = 1080, H = 1920;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d");

  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, ROUGE); g.addColorStop(0.55, "#B0123A"); g.addColorStop(1, PRUNE);
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = "rgba(255,143,176,.28)";
  x.beginPath(); x.arc(W - 80, 160, 300, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(60, H - 220, 240, 0, Math.PI * 2); x.fill();

  x.fillStyle = "#fff"; x.textAlign = "center";
  x.font = `800 34px ${SANS}`;
  x.fillText("QUIZ DIGNITÉ  ·  MATRIMOINE", W / 2, 150);
  x.font = `italic 600 62px ${SERIF}`;
  x.fillText(ux.imgLike, W / 2, 300);

  // Portrait rond
  const R = 270, cx = W / 2, cy = 640;
  x.save();
  x.beginPath(); x.arc(cx, cy, R + 16, 0, Math.PI * 2); x.fillStyle = "#fff"; x.fill();
  x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.clip();
  const img = await loadImg(portrait);
  if (img) {
    x.drawImage(img, cx - R, cy - R, R * 2, R * 2);
  } else {
    const gg = x.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
    gg.addColorStop(0, color); gg.addColorStop(1, "#FF8FB0");
    x.fillStyle = gg; x.fillRect(cx - R, cy - R, R * 2, R * 2);
    x.fillStyle = "#fff"; x.font = `800 190px ${SERIF}`; x.textBaseline = "middle";
    x.fillText(initialsOf(h.nom), cx, cy + 8);
    x.textBaseline = "alphabetic";
  }
  x.restore();

  // Nom
  x.fillStyle = "#fff";
  x.font = `800 96px ${SERIF}`;
  let y = 1060;
  for (const l of wrap(x, h.nom, W - 140).slice(0, 3)) { x.fillText(l, W / 2, y); y += 104; }
  x.font = `700 44px ${SANS}`;
  x.fillStyle = "#FFE3EC";
  x.fillText(`${h.pays} · ${h.epoqueTexte}`, W / 2, y + 6);
  y += 90;

  // Famille
  x.font = `800 36px ${SANS}`;
  const fam = f.nom.toUpperCase();
  const fw = x.measureText(fam).width + 70;
  x.fillStyle = "rgba(255,255,255,.18)";
  roundRect(x, W / 2 - fw / 2, y - 50, fw, 76, 38); x.fill();
  x.fillStyle = "#fff";
  x.fillText(fam, W / 2, y);
  y += 110;

  if (f.devise) {
    x.font = `italic 600 46px ${SERIF}`;
    for (const l of wrap(x, f.devise, W - 180).slice(0, 3)) { x.fillText(l, W / 2, y); y += 60; }
  }

  // Bas
  x.fillStyle = "#fff";
  roundRect(x, 90, H - 300, W - 180, 200, 40); x.fill();
  x.fillStyle = ROUGE;
  x.font = `800 42px ${SANS}`;
  x.fillText(ux.imgAsk, W / 2, H - 205, W - 240);
  x.font = `800 54px ${SERIF}`;
  x.fillText("quizdignite.org", W / 2, H - 135);

  return c;
}

function roundRect(x, l, t, w, h, r) {
  x.beginPath();
  x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r);
  x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath();
}

// Certificat A4 paysage (2480 × 1754, soit 300 ppp)
export async function drawCertificate({ name, count, lang, ux, badgeName }) {
  await fontsReady();
  const W = 2480, H = 1754;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d");

  x.fillStyle = "#FFF8FA"; x.fillRect(0, 0, W, H);
  x.strokeStyle = ROUGE; x.lineWidth = 28; x.strokeRect(70, 70, W - 140, H - 140);
  x.strokeStyle = "#F7C6D5"; x.lineWidth = 6; x.strokeRect(130, 130, W - 260, H - 260);

  // Motif d'angle
  x.fillStyle = "#FFE3EC";
  for (const [ax, ay] of [[130, 130], [W - 130, 130], [130, H - 130], [W - 130, H - 130]]) {
    x.beginPath(); x.arc(ax, ay, 90, 0, Math.PI * 2); x.fill();
  }

  x.textAlign = "center";
  x.fillStyle = PRUNE;
  x.font = `800 58px ${SANS}`;
  x.fillText("QUIZ DIGNITÉ  ·  MATRIMOINE", W / 2, 330);

  x.fillStyle = ROUGE;
  x.font = `800 150px ${SERIF}`;
  x.fillText(ux.certHead, W / 2, 520);

  x.fillStyle = "#2B1A20";
  x.font = `italic 600 92px ${SERIF}`;
  x.fillText(badgeName, W / 2, 660);

  x.fillStyle = "#7A5B66";
  x.font = `600 56px ${SANS}`;
  x.fillText(ux.certAward, W / 2, 790);

  x.fillStyle = "#2B1A20";
  x.font = `800 130px ${SERIF}`;
  x.fillText(name || "…", W / 2, 960, W - 500);
  x.strokeStyle = "#F7C6D5"; x.lineWidth = 5;
  x.beginPath(); x.moveTo(560, 1000); x.lineTo(W - 560, 1000); x.stroke();

  x.fillStyle = "#4A3540";
  x.font = `600 54px ${SANS}`;
  let y = 1110;
  for (const l of wrap(x, ux.certFor(count), W - 700)) { x.fillText(l, W / 2, y); y += 72; }

  const date = new Date().toLocaleDateString(lang === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long", year: "numeric" });
  x.font = `700 50px ${SANS}`;
  x.fillStyle = "#7A5B66";
  x.fillText(`${ux.certOn} ${date}`, W / 2, 1400);

  x.fillStyle = ROUGE;
  x.font = `800 52px ${SANS}`;
  x.fillText(ux.certOrg, W / 2, 1490);

  // Médaille
  x.beginPath(); x.arc(W - 420, 1360, 130, 0, Math.PI * 2);
  x.fillStyle = ROUGE; x.fill();
  x.beginPath(); x.arc(W - 420, 1360, 104, 0, Math.PI * 2);
  x.strokeStyle = "#fff"; x.lineWidth = 6; x.stroke();
  x.fillStyle = "#fff"; x.font = `800 110px ${SERIF}`; x.textBaseline = "middle";
  x.fillText(String(count), W - 420, 1368);
  x.textBaseline = "alphabetic";

  return c;
}

/* ------------------------------------------------------------------ */
/* Partage de fichier et impression                                    */
/* ------------------------------------------------------------------ */

function toBlob(canvas) {
  return new Promise((res) => canvas.toBlob(res, "image/png"));
}

function download(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// Partage natif de l'image si le téléphone le permet, sinon téléchargement
export async function shareCanvas(canvas, filename, text) {
  const blob = await toBlob(canvas);
  if (!blob) return "error";
  const file = new File([blob], filename, { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], text }); return "shared"; }
    catch (e) { if (e && e.name === "AbortError") return "cancel"; }
  }
  download(blob, filename);
  return "downloaded";
}

export async function downloadCanvas(canvas, filename) {
  const blob = await toBlob(canvas);
  if (blob) download(blob, filename);
}

// N'imprime que la zone .mat-print-area (le reste de l'appli est masqué)
export function printArea() {
  const root = document.documentElement;
  root.classList.add("mat-printing");
  const done = () => { root.classList.remove("mat-printing"); window.removeEventListener("afterprint", done); };
  window.addEventListener("afterprint", done);
  setTimeout(() => window.print(), 50);
  setTimeout(done, 60000);
}

/* ------------------------------------------------------------------ */
/* Certificat                                                          */
/* ------------------------------------------------------------------ */

export function CertificatePage({ count, seuil, lang, ux, badgeName, onBack, backLabel }) {
  const [name, setName] = useState(() => { try { return localStorage.getItem("matrimoine_nom") || ""; } catch { return ""; } });
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const locked = count < seuil;

  async function make() {
    setBusy(true);
    try { localStorage.setItem("matrimoine_nom", name.trim()); } catch { /* rien */ }
    const c = await drawCertificate({ name: name.trim(), count, lang, ux, badgeName });
    setPreview(c.toDataURL("image/png"));
    setBusy(false);
    return c;
  }

  async function dl() {
    const c = await make();
    await downloadCanvas(c, `certificat-matrimoine-${(name.trim() || "gardienne").replace(/\s+/g, "-").toLowerCase()}.png`);
  }

  async function print() {
    await make();
    printArea();
  }

  return (
    <>
      <button className="mat-back" onClick={onBack}>{backLabel}</button>
      <div className="mat-libhead"><h1>{ux.certTitle}</h1></div>
      {locked ? (
        <div className="mat-card"><p>{ux.certLocked(seuil - count)}</p></div>
      ) : (
        <>
          <div className="mat-card">
            <p>{ux.certIntro}</p>
            <label className="mat-field">
              <span>{ux.certName}</span>
              <input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </label>
            <button className="mat-btn is-inline" onClick={dl} disabled={busy}>⬇️ {ux.certDownload}</button>
            <button className="mat-btn is-inline is-ghost" onClick={print} disabled={busy}>🖨️ {ux.certPrint}</button>
          </div>
          {preview && (
            <div className="mat-card mat-cert-preview mat-print-area">
              <img src={preview} alt={ux.certTitle} />
            </div>
          )}
        </>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Mode enseignant                                                     */
/* ------------------------------------------------------------------ */

export function TeacherBox({ h, f, fiche, statut, ux }) {
  const qs = ux.q(h.nom, f.nom);
  if (statut !== "etabli") qs.splice(2, 0, ux.qOral);
  return (
    <div className="mat-card mat-teacher-box">
      <h3>👩🏾‍🏫 {ux.teacherTitle}</h3>
      <h4>{ux.discuss}</h4>
      <ol>{qs.map((q) => <li key={q}>{q}</li>)}</ol>
      <h4>{ux.answers}</h4>
      <ol>
        {fiche.quiz.map((q) => (
          <li key={q.q}>{q.q} <b>{q.options[q.answer]}</b></li>
        ))}
      </ol>
      <button className="mat-btn is-inline is-ghost mat-noprint" onClick={printArea}>{ux.print}</button>
    </div>
  );
}
