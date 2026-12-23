// Section Matrimoine de Quiz Dignité · ONG Happy Mum's
// Accueil, quiz « À quelle héroïne ressembles-tu ? », bibliothèque (recherche, filtres, frise), fiches,
// mini-quiz, passeport (code de sauvegarde, certificat), « Qui suis-je ? », mode enseignant.
// Usage : <Matrimoine lang="fr" onExit={...} />  ou  <Matrimoine lang="en" onExit={...} />

import { useEffect, useMemo, useRef, useState } from "react";
import { QUESTIONS, FAMILIES, FAMILY_ORDER, HEROINES, BADGES, computeResult } from "./matrimoineData";
import { EN } from "./matrimoineData.en";
import { FICHES, SECTIONS, statutOf, STATUT_LABEL } from "./fiches";
import { RETIENS } from "./fiches/retiens";
import { PORTRAITS } from "./portraits";
import {
  UI_EXTRA, TEACHER_KEY, ERA_ORDER, eraOf, Timeline, SourcesCard, SaveCode,
  drawShareCard, shareCanvas, CertificatePage, TeacherBox,
} from "./MatrimoineExtras";
import bannerSrc from "./banniere-matrimoine.webp";
import introNzinga from "./intro/nzinga.webp";
import introTaytu from "./intro/taytu.webp";
import introKahina from "./intro/kahina.webp";
import "./Matrimoine.css";

const STORAGE_KEY = "matrimoine_decouvertes";
const QUIZ_KEY = "matrimoine_miniquiz"; // mini-quiz réussis
const GUESS_KEY = "matrimoine_quisuisje_record"; // meilleur score au « Qui suis-je ? »

// Fichiers audio facultatifs (ex. voix ElevenLabs) : AUDIO.fr.nzinga = "/audio/fr/nzinga.mp3".
// Sans fichier, la fiche est lue par la voix intégrée au téléphone.
export const AUDIO = { fr: {}, en: {} };

// Couleurs vérifiées : texte blanc lisible (contraste ≥ 4,5:1, WCAG AA)
const FAM_COLOR = { SOU: "#B0123A", RES: "#D10A33", GAR: "#A63A5F", MOB: "#A8431B", VOI: "#C2185B", SAV: "#8E2A5C" };
const FAM_ICON = { SOU: "👑", RES: "🛡️", GAR: "🌿", MOB: "✊🏾", VOI: "🎙️", SAV: "📚" };

const UI = {
  fr: {
    tagline: "Elles ont écrit notre histoire.",
    heroText: "À la découverte des héroïnes africaines d'hier et d'aujourd'hui.",
    motto: "« Nous héritons aussi des histoires de celles qui nous ont précédées. »",
    quizTitle: "À quelle héroïne ressembles-tu ?", quizSub: "15 questions pour trouver celle qui partage tes valeurs",
    libTitle: "Découvre nos héroïnes", libSub: `${HEROINES.length} femmes, ${HEROINES.length} histoires, 6 familles`,
    passTitle: "Ton passeport du matrimoine",
    passSub: (n, s) => (n >= s ? "Bravo, tu es Gardienne du matrimoine africain !" : `Découvre ${s - n} héroïnes de plus pour devenir Gardienne du matrimoine africain.`),
    badge: "Badge", back: "← Retour", question: "Question", of: "sur",
    part1: "PARTIE 1 · TA FAMILLE", part2: "PARTIE 2 · TON HÉROÏNE",
    previous: "← Question précédente", youAreLike: "Tu ressembles à…", whyTitle: "Pourquoi elle te ressemble ?",
    legend: "Son histoire nous vient de la tradition orale : une partie relève de la légende.",
    disclaimer: "Ce résultat montre les valeurs que tu partages avec elle. Ce n'est pas un test de personnalité.",
    share: "Partager mon résultat", copied: "Texte copié, colle-le sur WhatsApp, Instagram ou TikTok !",
    retry: "Refaire le quiz", readStory: "Lire son histoire",
    all: "Toutes", discovered: "découvertes",
    badgeName: BADGES.GARDIENNE.nom, badgeNew: "Nouveau badge débloqué !",
    shareText: (n, p) => `Dans le quiz Matrimoine de Quiz Dignité, je ressemble à ${n} (${p}) ! Et toi, à quelle héroïne africaine ressembles-tu ? quizdignite.org`,
    didYouKnow: "Le savais-tu ?", quote: "Citation",
    miniQuiz: "Mini-quiz", miniStart: "Teste tes connaissances", miniNext: "Question suivante", miniEnd: "Voir mon score",
    miniScore: (s, t) => `Tu as ${s} bonne${s > 1 ? "s" : ""} réponse${s > 1 ? "s" : ""} sur ${t}.`,
    miniPerfect: "Parfait ! Cette héroïne est ajoutée à ton passeport.",
    miniRetry: "Recommencer", right: "Bonne réponse !", wrong: "Pas tout à fait.", answerWas: "La bonne réponse :",
    unlockHint: "Tu peux lire son histoire dès maintenant. Pour l'ajouter à ton passeport : obtiens-la au quiz de personnalité, trouve-la au « Qui suis-je ? » ou réussis son mini-quiz (3/3).",
    inPassport: "✓ Dans ton passeport", toDiscover: "À découvrir", howTo: "Comment gagner une héroïne : l'obtenir au quiz de personnalité, la trouver au « Qui suis-je ? » ou réussir son mini-quiz (3/3).",
    guessTitle: "Qui suis-je ?", guessSub: "Devine l'héroïne en 3 indices maximum",
    guessIntro: "10 héroïnes mystère. Les indices arrivent un par un : plus tu trouves vite, plus tu gagnes de points.",
    guessSteps: ["Un indice apparaît : lis-le bien.", "Choisis parmi 4 héroïnes.", "Moins tu as besoin d'indices, plus tu gagnes de points."],
    guessStart: "Jouer", guessRound: (n, t) => `Héroïne ${n} sur ${t}`, clue: "Indice",
    clueFamily: "Ma famille :", clueEra: "Mon époque :", clueCountry: "Mon pays :",
    guessWho: "Qui suis-je ?", guessRight: (p) => `Bravo ! +${p} point${p > 1 ? "s" : ""}`,
    guessWrong: "Ce n'est pas elle. Voici un autre indice.", guessLost: "Dommage ! C'était :",
    guessNext: "Héroïne suivante", guessEnd: "Voir mon score", guessScore: (s, t) => `Ton score : ${s} / ${t}`,
    guessBest: (b) => `Ton meilleur score : ${b}`, guessAgain: "Rejouer", seeFiche: "Voir sa fiche",
    retTitle: "Ce que je retiens", retSub: "10 questions sur plusieurs héroïnes",
    retIntro: "10 questions tirées des fiches. Après chaque réponse, une courte explication t'aide à retenir.",
    footTip: "Prends ton temps et lis bien chaque choix.",
    retSteps: ["10 questions tirées au hasard parmi les fiches.", "Après chaque réponse, lis l'explication.", "Un score à la fin pour voir ce que tu retiens."],
    retStart: "Commencer", retRound: (n, t) => `Question ${n} sur ${t}`, retNext: "Question suivante", retEnd: "Voir mon score",
    retScore: (s, t) => `Tu as retenu ${s} réponse${s > 1 ? "s" : ""} sur ${t}.`,
    retMsg: (s, t) => (s === t ? "Parfait, tu as tout retenu !" : s >= t * 0.7 ? "Très bien ! Relis quelques fiches pour aller encore plus loin." : "Chaque fiche lue t'aidera à retenir davantage. Rejoue quand tu veux !"),
    retAgain: "Rejouer",
    listen: "Écouter son histoire", pause: "Pause", resume: "Reprendre", stop: "Arrêter",
    noVoice: "La lecture à voix haute n'est pas disponible sur cet appareil.",
  },
  en: {
    tagline: "They wrote our history.",
    heroText: "Discover the African heroines of yesterday and today.",
    motto: EN.ui.motto,
    quizTitle: "Which heroine are you like?", quizSub: "15 questions to find the one who shares your values",
    libTitle: "Meet our heroines", libSub: `${HEROINES.length} women, ${HEROINES.length} stories, 6 families`,
    passTitle: "Your Matrimoine passport",
    passSub: (n, s) => (n >= s ? "Well done, you are a Guardian of African Women's Heritage!" : `Discover ${s - n} more heroines to become a Guardian of African Women's Heritage.`),
    badge: "Badge", back: "← Back", question: "Question", of: "of",
    part1: "PART 1 · YOUR FAMILY", part2: "PART 2 · YOUR HEROINE",
    previous: EN.ui.previous, youAreLike: EN.ui.youAreLike, whyTitle: "Why she is like you", legend: EN.ui.legend, disclaimer: EN.ui.disclaimer,
    share: EN.ui.share, copied: "Text copied, paste it on WhatsApp, Instagram or TikTok!",
    retry: EN.ui.retry, readStory: "Read her story",
    all: "All", discovered: "discovered",
    badgeName: EN.badges.GARDIENNE, badgeNew: "New badge unlocked!",
    shareText: EN.ui.shareText,
    didYouKnow: "Did you know?", quote: "Quote",
    miniQuiz: "Mini-quiz", miniStart: "Test your knowledge", miniNext: "Next question", miniEnd: "See my score",
    miniScore: (s, t) => `You got ${s} out of ${t} right.`,
    miniPerfect: "Perfect! This heroine has been added to your passport.",
    miniRetry: "Try again", right: "Correct!", wrong: "Not quite.", answerWas: "The right answer:",
    unlockHint: "You can read her story right now. To add her to your passport: get her in the personality quiz, find her in \"Who am I?\" or ace her mini-quiz (3/3).",
    inPassport: "✓ In your passport", toDiscover: "To discover", howTo: "How to earn a heroine: get her in the personality quiz, find her in \"Who am I?\" or ace her mini-quiz (3/3).",
    guessTitle: "Who am I?", guessSub: "Guess the heroine in 3 clues or fewer",
    guessIntro: "10 mystery heroines. Clues appear one by one: the faster you find her, the more points you score.",
    guessSteps: ["A clue appears: read it carefully.", "Choose among 4 heroines.", "The fewer clues you need, the more points you earn."],
    guessStart: "Play", guessRound: (n, t) => `Heroine ${n} of ${t}`, clue: "Clue",
    clueFamily: "My family:", clueEra: "My era:", clueCountry: "My country:",
    guessWho: "Who am I?", guessRight: (p) => `Well done! +${p} point${p > 1 ? "s" : ""}`,
    guessWrong: "That's not her. Here's another clue.", guessLost: "Too bad! It was:",
    guessNext: "Next heroine", guessEnd: "See my score", guessScore: (s, t) => `Your score: ${s} / ${t}`,
    guessBest: (b) => `Your best score: ${b}`, guessAgain: "Play again", seeFiche: "See her profile",
    retTitle: "What I remember", retSub: "10 questions about several heroines",
    retIntro: "10 questions taken from the profiles. After each answer, a short explanation helps you remember.",
    footTip: "Take your time and read each option.",
    retSteps: ["10 questions drawn at random from the profiles.", "After each answer, read the explanation.", "A final score shows what you remember."],
    retStart: "Start", retRound: (n, t) => `Question ${n} of ${t}`, retNext: "Next question", retEnd: "See my score",
    retScore: (s, t) => `You remembered ${s} answer${s > 1 ? "s" : ""} out of ${t}.`,
    retMsg: (s, t) => (s === t ? "Perfect, you remembered everything!" : s >= t * 0.7 ? "Well done! Read a few more profiles to go even further." : "Every profile you read will help you remember more. Play again whenever you like!"),
    retAgain: "Play again",
    listen: "Listen to her story", pause: "Pause", resume: "Resume", stop: "Stop",
    noVoice: "Read-aloud is not available on this device.",
  },
};

function load(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* stockage indisponible */ }
}

// Mélange stable des réponses du mini-quiz (la bonne réponse ne tombe pas toujours au même endroit)
function shuffled(options, seed) {
  const idx = options.map((_, i) => i);
  let s = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  for (let i = idx.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) >>> 0;
    const j = s % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

const initials = (nom) =>
  nom.replace(/^(Reine|Queen)\s+/, "").replace(/\(.*\)/, "")
    .split(/[\s-]+/).filter((w) => /^[A-ZÉ]/.test(w)).slice(0, 2).map((w) => w[0]).join("");

function Avatar({ h, small }) {
  return (
    <div className={`mat-avatar ${small ? "is-small" : ""}`} aria-hidden={(h.portrait || PORTRAITS[h.id]) ? undefined : "true"}
      style={{ background: `linear-gradient(145deg, ${FAM_COLOR[h.family]}, #FF8FB0)` }}>
      {(h.portrait || PORTRAITS[h.id]) ? <img src={h.portrait || PORTRAITS[h.id]} alt={h.nom} loading="lazy" /> : initials(h.nom)}
    </div>
  );
}

export default function Matrimoine({ lang = "fr", onExit }) {
  const isEn = lang === "en";
  const ui = UI[isEn ? "en" : "fr"];
  const ux = UI_EXTRA[isEn ? "en" : "fr"];
  const fiches = FICHES[isEn ? "en" : "fr"];

  const tQ = (q) => (isEn ? EN.questions[q.id].question : q.question);
  const tO = (q, i) => (isEn ? EN.questions[q.id].options[i] : q.options[i].texte);
  const tF = (id) => (isEn ? { ...FAMILIES[id], ...EN.families[id] } : FAMILIES[id]);
  const tH = (h) => (isEn ? { ...h, ...EN.heroines[h.id] } : h);

  const [view, setView] = useState("home"); // home | quiz | result | library | heroine
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [justUnlocked, setJustUnlocked] = useState(false);
  const [filter, setFilter] = useState("ALL");
  const [heroId, setHeroId] = useState(null);
  const [from, setFrom] = useState("library");
  const [discovered, setDiscovered] = useState(() => load(STORAGE_KEY));
  const [toast, setToast] = useState("");
  const [retOn, setRetOn] = useState(false); // « Ce que je retiens » garde sa partie quand on ouvre une fiche
  const [gameOn, setGameOn] = useState(false); // la partie reste en mémoire quand on ouvre une fiche
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("ALL");
  const [era, setEra] = useState("ALL");
  const [libView, setLibView] = useState("list"); // list | time
  const [teacher, setTeacher] = useState(() => { try { return localStorage.getItem(TEACHER_KEY) === "1"; } catch { return false; } });

  function toggleTeacher() {
    const v = !teacher;
    setTeacher(v);
    try { localStorage.setItem(TEACHER_KEY, v ? "1" : "0"); } catch { /* rien */ }
    if (v) showToast(ux.teacherOn);
  }

  useEffect(() => { window.scrollTo(0, 0); }, [view, index, heroId]);

  // Polices de la section, chargées sans bloquer l'affichage (si le réseau échoue, la police de secours s'affiche)
  useEffect(() => {
    if (document.getElementById("mat-fonts")) return;
    const l = document.createElement("link");
    l.id = "mat-fonts"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@400;600;700;800&display=swap";
    document.head.appendChild(l);
  }, []);

  const seuil = BADGES.GARDIENNE.seuil;

  function discover(id) {
    if (discovered.includes(id)) return false;
    const updated = [...discovered, id];
    setDiscovered(updated);
    save(STORAGE_KEY, updated);
    return discovered.length < seuil && updated.length >= seuil;
  }

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  }

  function startQuiz() {
    setIndex(0); setAnswers([]); setView("quiz");
  }

  function choose(i) {
    const next = [...answers];
    next[index] = i;
    setAnswers(next);
    if (index < QUESTIONS.length - 1) { setIndex(index + 1); return; }
    const res = computeResult(next);
    setResult(res);
    setJustUnlocked(discover(res.heroine.id));
    setView("result");
  }

  function openHeroine(id, origin) {
    setFrom(origin); setHeroId(id); setView("heroine");
  }

  async function share() {
    const h = tH(result.heroine);
    const text = ui.shareText(h.nom, h.pays);
    if (navigator.share) {
      try { await navigator.share({ text }); return; } catch { /* annulé */ }
    }
    try { await navigator.clipboard.writeText(text); showToast(ui.copied); }
    catch { window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank"); }
  }

  async function shareImage() {
    const h = tH(result.heroine);
    showToast(ux.shareMaking);
    try {
      const canvas = await drawShareCard({ h, f: tF(h.family), portrait: h.portrait || PORTRAITS[h.id], color: FAM_COLOR[h.family], ux });
      const r = await shareCanvas(canvas, `matrimoine-${h.id}.png`, ui.shareText(h.nom, h.pays));
      if (r === "downloaded") showToast(ux.shareSaved);
    } catch { share(); }
  }

  function restorePassport(list) {
    setDiscovered(list);
    save(STORAGE_KEY, list);
  }

  const Passport = () => {
    const n = discovered.length;
    return (
      <div className="mat-card mat-pass">
        <h3>🏅 {ui.passTitle}</h3>
        <p>{ui.passSub(n, seuil)}</p>
        <div className="mat-bar" role="progressbar" aria-valuemin={0} aria-valuemax={HEROINES.length} aria-valuenow={n} aria-label={ui.passTitle}>
          <span style={{ width: `${Math.min(100, (n / HEROINES.length) * 100)}%` }} />
          <i style={{ left: `${(seuil / HEROINES.length) * 100}%` }} />
        </div>
        <div className="mat-barlbl">
          <span>{n} / {HEROINES.length} {ui.discovered}</span>
          <span>{ui.badge} : {seuil}</span>
        </div>
        <p className="mat-howto">{ui.howTo}</p>
        {n >= seuil && <button className="mat-btn is-inline" onClick={() => setView("certificate")}>{ux.certBtn}</button>}
      </div>
    );
  };

  let screen = null;

  if (view === "home") {
    screen = (
      <>
        {onExit && <button className="mat-back" onClick={onExit}>{ui.back}</button>}
        <img className="mat-banner" src={bannerSrc} alt={isEn ? "Matrimoine — They wrote our history" : "Matrimoine — Elles ont écrit notre histoire"} width={1200} height={600} />
        <p className="mat-motto">{ui.motto}</p>
        <button className="mat-card mat-tile" onClick={startQuiz}>
          <div className="mat-ico">✨</div>
          <div><h3>{ui.quizTitle}</h3><p>{ui.quizSub}</p></div>
          <div className="mat-chev">›</div>
        </button>
        <button className="mat-card mat-tile" onClick={() => { setGameOn(true); setView("guess"); }}>
          <div className="mat-ico">🔍</div>
          <div><h3>{ui.guessTitle}</h3><p>{ui.guessSub}</p></div>
          <div className="mat-chev">›</div>
        </button>
        <button className="mat-card mat-tile" onClick={() => setView("library")}>
          <div className="mat-ico">📖</div>
          <div><h3>{ui.libTitle}</h3><p>{ui.libSub}</p></div>
          <div className="mat-chev">›</div>
        </button>
        <button className="mat-card mat-tile" onClick={() => { setRetOn(true); setView("retiens"); }}>
          <div className="mat-ico">🧠</div>
          <div><h3>{ui.retTitle}</h3><p>{ui.retSub}</p></div>
          <div className="mat-chev">›</div>
        </button>
        <Passport />
        <SaveCode discovered={discovered} onRestore={restorePassport} ux={ux} toast={showToast} />
      </>
    );
  }

  if (view === "certificate") {
    screen = (
      <CertificatePage count={discovered.length} seuil={seuil} lang={isEn ? "en" : "fr"} ux={ux}
        badgeName={ui.badgeName} onBack={() => setView("home")} backLabel={ui.back} />
    );
  }

  if (view === "quiz") {
    const q = QUESTIONS[index];
    screen = (
      <>
        <button className="mat-back" onClick={() => setView("home")}>{ui.back}</button>
        {index === 0 && <MysteryHero />}
        <div className="mat-quiz is-perso">
          <div className="mat-progress" role="progressbar" aria-valuemin={1} aria-valuemax={QUESTIONS.length} aria-valuenow={index + 1}><span style={{ width: `${((index + 1) / QUESTIONS.length) * 100}%` }} /></div>
          <span className="mat-part">{q.partie === 1 ? ui.part1 : ui.part2}</span>
          <p className="mat-small">{ui.question} {index + 1} {ui.of} {QUESTIONS.length}</p>
          <h2>{tQ(q)}</h2>
          <div className="mat-options">
            {q.options.map((_, i) => (
              <button key={i} className={`mat-option ${answers[index] === i ? "is-selected" : ""}`} onClick={() => choose(i)} aria-pressed={answers[index] === i}>
                <b aria-hidden="true">{"ABCD"[i]}</b>{tO(q, i)}
              </button>
            ))}
          </div>
          {index > 0 && <button className="mat-link" onClick={() => setIndex(index - 1)}>{ui.previous}</button>}
        </div>
      </>
    );
  }

  if (view === "result") {
    const f = tF(result.family.id);
    const h = tH(result.heroine);
    screen = (
      <>
        <div className="mat-head mat-result-head">
          <p className="mat-pill-tag">{ui.youAreLike}</p>
          <Avatar h={h} />
          <span className="mat-famchip" style={{ background: FAM_COLOR[h.family] }}>{FAM_ICON[h.family]} {f.nom}</span>
          <h1>{h.nom}</h1>
          <p className="mat-meta">{h.pays} · {h.epoqueTexte}</p>
        </div>
        {justUnlocked && (
          <div className="mat-badge"><div className="mat-medal">🏅</div><div><b>{ui.badgeNew}</b><span>{ui.badgeName}</span></div></div>
        )}
        <div className="mat-card mat-why">
          <h3>{ui.whyTitle}</h3>
          <ul>
            {QUESTIONS.map((q, qi) => ({ q, qi }))
              .filter(({ q, qi }) => q.partie === 1 && q.options[answers[qi]]?.family === result.family.id)
              .slice(0, 3)
              .map(({ q, qi }) => (
                <li key={q.id}><span aria-hidden="true">✓</span>{tO(q, answers[qi])}</li>
              ))}
          </ul>
        </div>
        <div className="mat-card">
          <p>{h.resume}</p>
          {h.legende && <div className="mat-note">{ui.legend}</div>}
        {h.id === "yaa" && <div className="mat-note">{isEn ? "Attributed portrait, authenticity disputed" : "Portrait attribué, authenticité discutée"}</div>}
          {h.id === "yaa" && <div className="mat-note">{isEn ? "Attributed portrait, authenticity disputed" : "Portrait attribué, authenticité discutée"}</div>}
        </div>
        <div className="mat-card mat-fam">
          <strong>{f.devise}</strong>
          <p>{f.texte}</p>
          <div className="mat-note">{ui.disclaimer}</div>
        </div>
        <button className="mat-btn" onClick={shareImage}>📸 {ux.shareImg}</button>
        <button className="mat-btn is-ghost" onClick={share}>{ux.shareText}</button>
        <button className="mat-btn is-ghost" onClick={() => openHeroine(h.id, "result")}>{ui.readStory}</button>
        <button className="mat-btn is-ghost" onClick={startQuiz}>{ui.retry}</button>
        <Passport />
      </>
    );
  }

  if (view === "library") {
    const all = HEROINES.map(tH);
    const countries = [...new Set(all.map((h) => h.pays))].sort((a, b) => a.localeCompare(b, isEn ? "en" : "fr"));
    const norm = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const q = norm(query.trim());
    const list = all.filter((h) =>
      (filter === "ALL" || h.family === filter) &&
      (country === "ALL" || h.pays === country) &&
      (era === "ALL" || eraOf(h.id) === era) &&
      (!q || norm(`${h.nom} ${h.pays}`).includes(q)));
    const filtered = filter !== "ALL" || country !== "ALL" || era !== "ALL" || q;
    screen = (
      <>
        <button className="mat-back" onClick={() => setView("home")}>{ui.back}</button>
        <div className="mat-libhead">
          <h1>{ui.libTitle}</h1><p>{ui.libSub}</p>
        </div>
        <div className="mat-tools">
          <input className="mat-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={ux.search} aria-label={ux.search} />
          <div className="mat-selects">
            <select value={country} onChange={(e) => setCountry(e.target.value)} aria-label={ux.country}>
              <option value="ALL">{ux.country}</option>
              {countries.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={era} onChange={(e) => setEra(e.target.value)} aria-label={ux.era}>
              <option value="ALL">{ux.era}</option>
              {ERA_ORDER.map((e) => <option key={e} value={e}>{ux.eras[e]}</option>)}
            </select>
          </div>
          <div className="mat-viewrow">
            <div className="mat-toggle" role="group">
              <button className={libView === "list" ? "is-on" : ""} aria-pressed={libView === "list"} onClick={() => setLibView("list")}>▦ {ux.viewList}</button>
              <button className={libView === "time" ? "is-on" : ""} aria-pressed={libView === "time"} onClick={() => setLibView("time")}>⏳ {ux.viewTime}</button>
            </div>
            <button className={`mat-teach ${teacher ? "is-on" : ""}`} aria-pressed={teacher} onClick={toggleTeacher}>👩🏾‍🏫 {ux.teacher}</button>
          </div>
        </div>
        <div className="mat-chips">
          <button className={`mat-chip ${filter === "ALL" ? "is-on" : ""}`} onClick={() => setFilter("ALL")}>{ui.all}</button>
          {FAMILY_ORDER.map((id) => (
            <button key={id} className={`mat-chip ${filter === id ? "is-on" : ""}`} onClick={() => setFilter(id)}>
              {FAM_ICON[id]} {tF(id).nom}
            </button>
          ))}
        </div>
        <p className="mat-count" role="status" aria-live="polite">
          {ux.count(list.length)}
          {filtered && <button className="mat-link is-small" onClick={() => { setFilter("ALL"); setCountry("ALL"); setEra("ALL"); setQuery(""); }}>{ux.reset}</button>}
        </p>
        {list.length === 0 && <div className="mat-card"><p>{ux.none}</p></div>}
        {libView === "time" ? (
          <Timeline list={list} ux={ux} Avatar={Avatar} colors={FAM_COLOR} discovered={discovered} onOpen={(id) => openHeroine(id, "library")} />
        ) : (
          <div className="mat-grid">
            {list.map((h) => {
              const seen = discovered.includes(h.id);
              return (
                <button key={h.id} className={`mat-hcard ${seen ? "" : "is-locked"}`} onClick={() => openHeroine(h.id, "library")}
                  aria-label={`${h.nom}, ${h.pays}. ${seen ? ui.inPassport.replace("✓ ", "") : ui.toDiscover}`}>
                  {seen ? <div className="mat-seen" aria-hidden="true">✓</div> : <div className="mat-lock" aria-hidden="true">🔒</div>}
                  <Avatar h={h} small />
                  <h4>{h.nom}</h4>
                  <span>{h.pays}</span>
                </button>
              );
            })}
          </div>
        )}
      </>
    );
  }

  if (view === "heroine") {
    const h = tH(HEROINES.find((x) => x.id === heroId));
    screen = (
      <HeroinePage
        key={`${heroId}-${lang}`}
        h={h}
        f={tF(h.family)}
        fiche={fiches[h.id]}
        ui={ui}
        ux={ux}
        teacher={teacher}
        isEn={isEn}
        lang={isEn ? "en" : "fr"}
        seen={discovered.includes(h.id)}
        onBack={() => setView(from)}
        onPerfect={() => { if (discover(h.id)) showToast(`🏅 ${ui.badgeNew} ${ui.badgeName}`); }}
      />
    );
  }

  return (
    <div className="mat-app">
      {screen}
      {retOn && (
        <div style={{ display: view === "retiens" ? "block" : "none" }}>
          <RetiensGame key={lang} ui={ui} lang={lang} tH={tH}
            onBack={() => { setRetOn(false); setView("home"); }} onOpen={(id) => openHeroine(id, "retiens")} />
        </div>
      )}
      {gameOn && (
        <div style={{ display: view === "guess" ? "block" : "none" }}>
          <GuessGame
            key={lang}
            ui={ui}
            tH={tH}
            tF={tF}
            onBack={() => { setGameOn(false); setView("home"); }}
            onFound={(id) => { if (discover(id)) showToast(`🏅 ${ui.badgeNew} ${ui.badgeName}`); }}
            onOpen={(id) => openHeroine(id, "guess")}
          />
        </div>
      )}
      <div className="mat-toast-zone" role="status" aria-live="polite">{toast && <div className="mat-toast">{toast}</div>}</div>
    </div>
  );
}

function HeroinePage({ h, f, fiche, ui, ux, teacher, isEn, lang, seen, onBack, onPerfect }) {
  const parts = [h.resume, ...SECTIONS.map((s) => fiche[s.key]), fiche.savaisTu];
  const [reading, setReading] = useState(-1);
  return (
    <div className={`mat-print-area ${teacher ? "is-teacher" : ""}`}>
      <button className="mat-back mat-noprint" onClick={onBack}>{ui.back}</button>
      <div className="mat-head">
        <Avatar h={h} />
        <span className="mat-famchip" style={{ background: FAM_COLOR[h.family] }}>{FAM_ICON[h.family]} {f.nom}</span>
        <h1>{h.nom}</h1>
        <p className="mat-meta">{h.pays} · {h.epoqueTexte}</p>
        <span className={`mat-statut is-${statutOf(h.id)}`}>{STATUT_LABEL[statutOf(h.id)][lang]}</span>
      </div>

      <div className="mat-card">
        <p className={`mat-lead ${reading === 0 ? "is-reading" : ""}`}>{h.resume}</p>
        {h.legende && <div className="mat-note">{ui.legend}</div>}
        {!teacher && (seen ? <div className="mat-status">{ui.inPassport}</div> : <div className="mat-note">{ui.unlockHint}</div>)}
      </div>

      <Listen id={h.id} lang={lang} parts={parts} ui={ui} onPart={setReading} />

      <div className="mat-card mat-story">
        {SECTIONS.map((s, i) => (
          <section key={s.key} className={reading === i + 1 ? "is-reading" : ""}>
            <h3><span aria-hidden="true">{i === 0 ? "🌍" : i}</span>{isEn ? s.en : s.fr}</h3>
            <p>{fiche[s.key]}</p>
          </section>
        ))}
      </div>

      {(isEn ? h.citation_en : h.citation) && (
        <div className="mat-card mat-quote">
          <h3>{ui.quote}</h3>
          <p>« {isEn ? h.citation_en : h.citation} »</p>
        </div>
      )}

      <div className={`mat-card mat-know ${reading === parts.length - 1 ? "is-reading" : ""}`}>
        <h3>💡 {ui.didYouKnow}</h3>
        <p>{fiche.savaisTu}</p>
      </div>

      {teacher && <TeacherBox h={h} f={f} fiche={fiche} statut={statutOf(h.id)} ux={ux} />}

      <SourcesCard id={h.id} ux={ux} />

      <div className="mat-noprint">
        <MiniQuiz key={h.id} id={h.id} quiz={fiche.quiz} ui={ui} onPerfect={onPerfect} />
      </div>
    </div>
  );
}

// Pied de page des écrans de question : Akissi + petit conseil, pour occuper le bas de l'écran
// Illustration du quiz de personnalité : 4 héroïnes de générations différentes, chacune surmontée d'un « ? »
const MYSTERY_IDS = ["yennenga", "nandi", "ranavalona", "hangbe"];
function MysteryHero() {
  return (
    <div className="mat-mystery" aria-hidden="true">
      {MYSTERY_IDS.map((id, i) => (
        <figure key={id} className={`mat-mfig is-${i}`}>
          <span className="mat-bubble">?</span>
          <img src={PORTRAITS[id]} alt="" loading="lazy" />
        </figure>
      ))}
    </div>
  );
}

// Accueil de « Qui suis-je ? » : quatre héroïnes historiques, bulles « ? » et trois règles illustrées
const GUESS_INTRO = [
  { id: "nzinga", src: introNzinga },
  { id: "taytu", src: introTaytu },
  { id: "yaa", src: PORTRAITS.yaa },
  { id: "kahina", src: introKahina },
];
const RULE_ICONS = ["📖", "👥", "🏅"];
function GuessIntro({ ui, tH }) {
  return (
    <div className="mat-gintro">
      <div className="mat-mystery is-guess" aria-hidden="true">
        {GUESS_INTRO.map((p, i) => {
          const h = HEROINES.find((x) => x.id === p.id);
          return (
            <figure key={p.id} className={`mat-mfig is-${i}`}>
              <span className="mat-bubble">?</span>
              <img src={p.src} alt="" loading="lazy" />
              <figcaption>{h ? tH(h).nom : ""}</figcaption>
            </figure>
          );
        })}
      </div>
      <ol className="mat-rules">
        {ui.guessSteps.map((t, i) => (
          <li key={i}>
            <span className="mat-rule-num">{i + 1}</span>
            <span className="mat-rule-ico" aria-hidden="true">{RULE_ICONS[i]}</span>
            <span>{t}</span>
          </li>
        ))}
      </ol>
      <div className="mat-zigband" aria-hidden="true" />
    </div>
  );
}

function StageFoot({ src, ui }) {
  return (
    <div className="mat-foot">
      <img src={src} alt="" />
      <p>{ui.footTip}</p>
    </div>
  );
}

// Écran d'intro d'un mini-jeu : grand pictogramme + 3 étapes numérotées
function GameIntro({ icon, steps }) {
  return (
    <div className="mat-intro">
      <div className="mat-intro-hero" aria-hidden="true">{icon}</div>
      <ol className="mat-steps">
        {steps.map((t, i) => (
          <li key={i}><b>{i + 1}</b><span>{t}</span></li>
        ))}
      </ol>
    </div>
  );
}

/* « Ce que je retiens » : 10 questions tirées au hasard parmi RETIENS, réponses mélangées */
const RET_N = 10;
// Vrai mélange au hasard (la bonne réponse peut tomber à n'importe quelle place)
function randomOrder(n) {
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

function RetiensGame({ ui, lang, tH, onBack, onOpen }) {
  const pool = RETIENS[lang] || RETIENS.fr;
  const [seed, setSeed] = useState(() => Date.now());
  const [step, setStep] = useState(-1); // -1 = intro, 0..n-1 = questions, n = score
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const qs = useMemo(() => randomOrder(pool.length).slice(0, RET_N).map((i) => pool[i]), [pool, seed]);
  const orders = useMemo(() => qs.map((q) => randomOrder(q.options.length)), [qs]);

  const back = <button className="mat-back" onClick={onBack}>{ui.back}</button>;

  if (step === -1) {
    return (
      <>
        {back}
        <div className="mat-libhead"><h1>🧠 {ui.retTitle}</h1><p>{ui.retIntro}</p></div>
        <GameIntro icon="🧠" steps={ui.retSteps} />
        <button className="mat-btn" onClick={() => setStep(0)}>{ui.retStart}</button>
      </>
    );
  }

  if (step >= qs.length) {
    return (
      <>
        {back}
        <div className="mat-card mat-mini">
          <h3>🧠 {ui.retTitle}</h3>
          <p className="mat-score" role="status">{ui.retScore(score, qs.length)}</p>
          <div className="mat-note">{ui.retMsg(score, qs.length)}</div>
          <button className="mat-btn is-inline" onClick={() => { setSeed(Date.now()); setStep(0); setScore(0); setPicked(null); }}>{ui.retAgain}</button>
        </div>
        <StageFoot src="/akissi-joie.png" ui={ui} />
      </>
    );
  }

  const q = qs[step];
  const order = orders[step];
  const answered = picked !== null;
  const h = HEROINES.find((x) => x.id === q.id);

  function pick(original) {
    if (answered) return;
    setPicked(original);
    if (original === q.answer) setScore((s) => s + 1);
  }

  return (
    <>
      {back}
      <div className="mat-card mat-mini mat-stage">
        <h3>🧠 {ui.retRound(step + 1, qs.length)}</h3>
        <p className="mat-miniq">{q.q}</p>
        <div className="mat-options">
          {order.map((original, pos) => {
            let cls = "";
            if (answered && original === q.answer) cls = "is-right";
            else if (answered && original === picked) cls = "is-wrong";
            return (
              <button key={original} className={`mat-option ${cls}`} onClick={() => pick(original)} disabled={answered}>
                <b aria-hidden="true">{"ABCD"[pos]}</b>{q.options[original]}
              </button>
            );
          })}
        </div>
        {answered && (
          <>
            <p className={`mat-verdict ${picked === q.answer ? "is-right" : "is-wrong"}`} role="status">
              {picked === q.answer ? ui.right : `${ui.wrong} ${ui.answerWas} ${q.options[q.answer]}`}
            </p>
            <p className="mat-small">{q.why}</p>
            <button className="mat-btn is-inline" onClick={() => { setPicked(null); setStep(step + 1); }}>
              {step === qs.length - 1 ? ui.retEnd : ui.retNext}
            </button>
            {h && <button className="mat-btn is-inline is-ghost" onClick={() => onOpen(h.id)}>{ui.seeFiche} · {tH(h).nom}</button>}
          </>
        )}
      </div>
      <StageFoot src="/akissi-reflexion.png" ui={ui} />
    </>
  );
}

function MiniQuiz({ id, quiz, ui, onPerfect }) {
  const [step, setStep] = useState(-1); // -1 = intro, 0..n-1 = questions, n = score
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const orders = useMemo(() => quiz.map((q, i) => shuffled(q.options, `${id}-${i}`)), [id, quiz]);

  if (step === -1) {
    return (
      <>
      <div className="mat-card mat-mini">
        <h3>🧠 {ui.miniQuiz}</h3>
        <button className="mat-btn is-inline" onClick={() => setStep(0)}>{ui.miniStart}</button>
      </div>
      <StageFoot src="/akissi-reflexion.png" ui={ui} />
      </>
    );
  }

  if (step >= quiz.length) {
    const perfect = score === quiz.length;
    return (
      <>
      <div className="mat-card mat-mini">
        <h3>🧠 {ui.miniQuiz}</h3>
        <p className="mat-score" role="status">{ui.miniScore(score, quiz.length)}</p>
        {perfect && <div className="mat-note">{ui.miniPerfect}</div>}
        <button className="mat-btn is-inline is-ghost" onClick={() => { setStep(0); setScore(0); setPicked(null); }}>{ui.miniRetry}</button>
      </div>
      <StageFoot src="/akissi-joie.png" ui={ui} />
      </>
    );
  }

  const q = quiz[step];
  const order = orders[step];
  const answered = picked !== null;

  function pick(original) {
    if (answered) return;
    setPicked(original);
    if (original === q.answer) setScore((s) => s + 1);
  }

  function next() {
    const last = step === quiz.length - 1;
    const finalScore = score;
    setPicked(null);
    setStep(step + 1);
    if (last && finalScore === quiz.length) {
      const done = load(QUIZ_KEY);
      if (!done.includes(id)) save(QUIZ_KEY, [...done, id]);
      onPerfect();
    }
  }

  return (
    <div className="mat-card mat-mini mat-stage">
      <h3>🧠 {ui.miniQuiz} · {step + 1}/{quiz.length}</h3>
      <p className="mat-miniq">{q.q}</p>
      <div className="mat-options">
        {order.map((original, pos) => {
          let cls = "";
          if (answered && original === q.answer) cls = "is-right";
          else if (answered && original === picked) cls = "is-wrong";
          return (
            <button key={original} className={`mat-option ${cls}`} onClick={() => pick(original)} disabled={answered}>
              <b aria-hidden="true">{"ABCD"[pos]}</b>{q.options[original]}
            </button>
          );
        })}
      </div>
      {answered && (
        <>
          <p className={`mat-verdict ${picked === q.answer ? "is-right" : "is-wrong"}`} role="status">
            {picked === q.answer ? ui.right : `${ui.wrong} ${ui.answerWas} ${q.options[q.answer]}`}
          </p>
          <button className="mat-btn is-inline" onClick={next}>
            {step === quiz.length - 1 ? ui.miniEnd : ui.miniNext}
          </button>
        </>
      )}
      <StageFoot src="/akissi-reflexion.png" ui={ui} />
    </div>
  );
}

// ---------- Écouter l'histoire ----------
function Listen({ id, lang, parts, ui, onPart }) {
  const [state, setState] = useState("idle"); // idle | playing | paused
  const audioRef = useRef(null);
  const file = AUDIO[lang] && AUDIO[lang][id];
  const synth = typeof window !== "undefined" ? window.speechSynthesis : null;

  useEffect(() => () => { stopAll(); }, [id, lang]); // arrêt quand on quitte la fiche

  function stopAll() {
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; }
    if (synth) synth.cancel();
    onPart(-1);
    setState("idle");
  }

  function pickVoice() {
    const voices = synth.getVoices();
    const want = lang === "en" ? "en" : "fr";
    return voices.find((v) => v.lang.toLowerCase().startsWith(want) && /female|femme|amelie|audrey|julie|marie|samantha|google/i.test(v.name))
      || voices.find((v) => v.lang.toLowerCase().startsWith(want));
  }

  function speakFrom(i) {
    if (i >= parts.length) { onPart(-1); setState("idle"); return; }
    const u = new SpeechSynthesisUtterance(parts[i]);
    u.lang = lang === "en" ? "en-GB" : "fr-FR";
    const v = pickVoice(); if (v) u.voice = v;
    u.rate = 0.95;
    u.onstart = () => onPart(i);
    u.onend = () => speakFrom(i + 1);
    u.onerror = () => { onPart(-1); setState("idle"); };
    synth.speak(u);
  }

  function play() {
    if (state === "paused") {
      if (audioRef.current) audioRef.current.play(); else synth.resume();
      setState("playing"); return;
    }
    if (file) {
      const a = new Audio(file);
      a.onended = () => setState("idle");
      audioRef.current = a;
      a.play().then(() => setState("playing")).catch(() => setState("idle"));
      return;
    }
    if (!synth) return;
    synth.cancel();
    setState("playing");
    speakFrom(0);
  }

  function pause() {
    if (audioRef.current) audioRef.current.pause(); else if (synth) synth.pause();
    setState("paused");
  }

  if (!file && !synth) return <div className="mat-card mat-note">{ui.noVoice}</div>;

  return (
    <div className="mat-card mat-listen mat-noprint" aria-live="polite">
      {state === "idle" && <button className="mat-btn is-inline" onClick={play}>🔊 {ui.listen}</button>}
      {state !== "idle" && (
        <div className="mat-listen-row">
          {state === "playing"
            ? <button className="mat-btn is-inline" onClick={pause}>⏸ {ui.pause}</button>
            : <button className="mat-btn is-inline" onClick={play}>▶ {ui.resume}</button>}
          <button className="mat-btn is-inline is-ghost" onClick={stopAll}>⏹ {ui.stop}</button>
        </div>
      )}
    </div>
  );
}

// ---------- Qui suis-je ? ----------
const ROUNDS = 10;

function pickRounds() {
  const pool = [...HEROINES].sort(() => Math.random() - 0.5).slice(0, ROUNDS);
  return pool.map((h) => {
    const same = HEROINES.filter((x) => x.id !== h.id && x.family === h.family).sort(() => Math.random() - 0.5);
    const others = HEROINES.filter((x) => x.id !== h.id && x.family !== h.family).sort(() => Math.random() - 0.5);
    const distract = [...same.slice(0, 2), ...others].slice(0, 3);
    const options = [h, ...distract].sort(() => Math.random() - 0.5).map((x) => x.id);
    return { id: h.id, options };
  });
}

function maskName(text, nom) {
  const words = nom.replace(/\(.*\)/, "").split(/[\s-]+/).filter((w) => w.length >= 4 && !["Reine", "Queen"].includes(w));
  return words.reduce((t, w) => t.split(w).join("…"), text);
}

function GuessGame({ ui, tH, tF, onBack, onFound, onOpen }) {
  const [rounds, setRounds] = useState(null);
  const [r, setR] = useState(0);
  const [clues, setClues] = useState(1);
  const [wrong, setWrong] = useState([]);
  const [status, setStatus] = useState("play"); // play | won | lost
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => { try { return +localStorage.getItem(GUESS_KEY) || 0; } catch { return 0; } });
  const max = ROUNDS * 3;

  function start() { setRounds(pickRounds()); setR(0); setClues(1); setWrong([]); setStatus("play"); setScore(0); }

  if (!rounds) {
    return (
      <>
        <button className="mat-back" onClick={onBack}>{ui.back}</button>
        <div className="mat-libhead"><h1>🔍 {ui.guessTitle}</h1><p>{ui.guessIntro}</p></div>
        <GuessIntro ui={ui} tH={tH} />
        {best > 0 && <p className="mat-small mat-pad">{ui.guessBest(best)} / {max}</p>}
        <button className="mat-btn is-play" onClick={start}>{ui.guessStart} →</button>
      </>
    );
  }

  if (r >= rounds.length) {
    return (
      <>
        <button className="mat-back" onClick={onBack}>{ui.back}</button>
        <div className="mat-card mat-center">
          <h3>🔍 {ui.guessTitle}</h3>
          <p className="mat-score">{ui.guessScore(score, max)}</p>
          <p className="mat-small">{ui.guessBest(Math.max(best, score))} / {max}</p>
        </div>
        <button className="mat-btn" onClick={start}>{ui.guessAgain}</button>
        <StageFoot src="/akissi-joie.png" ui={ui} />
      </>
    );
  }

  const round = rounds[r];
  const target = tH(HEROINES.find((x) => x.id === round.id));
  const fam = tF(target.family);
  const clueList = [
    `${ui.clueFamily} ${fam.nom}. ${ui.clueEra} ${target.epoqueTexte}.`,
    maskName(target.resume, target.nom),
    `${ui.clueCountry} ${target.pays}.`,
  ];

  function guess(id) {
    if (status !== "play" || wrong.includes(id)) return;
    if (id === round.id) {
      const pts = 4 - clues;
      setScore((s) => s + pts);
      setStatus("won");
      onFound(id);
      return;
    }
    const w = [...wrong, id];
    setWrong(w);
    if (clues < 3) setClues(clues + 1); else setStatus("lost");
  }

  function next() {
    const last = r === rounds.length - 1;
    if (last && score > best) {
      setBest(score);
      try { localStorage.setItem(GUESS_KEY, String(score)); } catch { /* pas de stockage */ }
    }
    setR(r + 1); setClues(1); setWrong([]); setStatus("play");
  }

  return (
    <>
      <button className="mat-back" onClick={onBack}>{ui.back}</button>
      <div className="mat-quiz">
        <div className="mat-progress" role="progressbar" aria-valuemin={1} aria-valuemax={rounds.length} aria-valuenow={r + 1}><span style={{ width: `${((r + 1) / rounds.length) * 100}%` }} /></div>
        <p className="mat-small">{ui.guessRound(r + 1, rounds.length)} · {score} pts</p>
        <h2>{ui.guessWho}</h2>
      </div>
      <div className="mat-card mat-clues" aria-live="polite">
        {clueList.slice(0, status === "play" ? clues : 3).map((c, i) => (
          <p key={i}><span>{ui.clue} {i + 1}</span>{c}</p>
        ))}
      </div>
      {status === "play" && clues < 3 && wrong.length > 0 && <p className="mat-small mat-pad">{ui.guessWrong}</p>}
      <div className="mat-guessgrid">
        {round.options.map((id) => {
          const h = tH(HEROINES.find((x) => x.id === id));
          let cls = "";
          if (wrong.includes(id)) cls = "is-wrong";
          if (status !== "play" && id === round.id) cls = "is-right";
          return (
            <button key={id} className={`mat-hcard ${cls}`} onClick={() => guess(id)} disabled={status !== "play" || wrong.includes(id)}>
              <Avatar h={h} small />
              <h4>{h.nom}</h4>
            </button>
          );
        })}
      </div>
      {status !== "play" && (
        <div className="mat-card mat-center">
          <p className={`mat-verdict ${status === "won" ? "is-right" : "is-wrong"}`} role="status">
            {status === "won" ? ui.guessRight(4 - clues) : `${ui.guessLost} ${target.nom}`}
          </p>
          <button className="mat-btn is-inline is-ghost" onClick={() => onOpen(target.id)}>{ui.seeFiche}</button>
          <button className="mat-btn is-inline" onClick={next}>{r === rounds.length - 1 ? ui.guessEnd : ui.guessNext}</button>
        </div>
      )}
      <StageFoot src="/akissi-encouragement.png" ui={ui} />
    </>
  );
}
