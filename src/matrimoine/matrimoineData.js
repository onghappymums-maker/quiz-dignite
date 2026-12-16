// Matrimoine — Quiz « À quelle héroïne africaine ressembles-tu ? »
// Quiz Dignité · ONG Happy Mum's

export const FAMILIES = {
  SOU: {
    id: "SOU",
    nom: "Les souveraines",
    devise: "Gouverner, négocier, décider.",
    texte: "Tu sais prendre des décisions et tu réfléchis avant d'agir. Les autres te font confiance pour tenir la barre.",
  },
  RES: {
    id: "RES",
    nom: "Les résistantes",
    devise: "Se battre, ne jamais plier.",
    texte: "Quand quelque chose est injuste, tu ne restes pas les bras croisés. Ton courage entraîne les autres.",
  },
  GAR: {
    id: "GAR",
    nom: "Les gardiennes",
    devise: "Protéger son peuple, sa terre, sa foi.",
    texte: "Tu prends soin des tiens et de ce qui t'entoure. Tu es prête à beaucoup pour protéger ce qui compte.",
  },
  MOB: {
    id: "MOB",
    nom: "Les mobilisatrices",
    devise: "Rassembler, militer, faire la paix.",
    texte: "Tu crois à la force du groupe. Tu sais réunir les gens autour d'une cause.",
  },
  VOI: {
    id: "VOI",
    nom: "Les voix libres",
    devise: "Écrire, chanter, dénoncer.",
    texte: "Tes mots sont ta force. Tu dis ce que d'autres n'osent pas dire.",
  },
  SAV: {
    id: "SAV",
    nom: "Les savantes",
    devise: "Chercher, soigner, transmettre.",
    texte: "Tu veux comprendre le monde et partager ce que tu apprends. Pour toi, le savoir libère.",
  },
};

// Ordre utilisé pour départager deux familles à égalité
export const FAMILY_ORDER = ["SOU", "RES", "GAR", "MOB", "VOI", "SAV"];

// Partie 1 : questions 1 à 9 → famille
// Partie 2 : questions 10 à 15 → héroïne dans la famille
export const QUESTIONS = [
  {
    id: 1, partie: 1,
    question: "Une injustice se passe devant toi à l'école. Tu…",
    options: [
      { texte: "réfléchis à la meilleure façon de régler ça avec les responsables", family: "SOU" },
      { texte: "interviens tout de suite, même si ça peut te coûter", family: "RES" },
      { texte: "réunis d'autres élèves pour réagir ensemble", family: "MOB" },
      { texte: "racontes ce qui s'est passé pour que tout le monde le sache", family: "VOI" },
    ],
  },
  {
    id: 2, partie: 1,
    question: "Dans un travail de groupe, tu es celle qui…",
    options: [
      { texte: "organise et répartit les rôles", family: "SOU" },
      { texte: "fait attention à ceux qu'on laisse de côté", family: "GAR" },
      { texte: "cherche les infos et vérifie tout", family: "SAV" },
      { texte: "motive tout le monde", family: "MOB" },
    ],
  },
  {
    id: 3, partie: 1,
    question: "Ce qui te rend la plus fière :",
    options: [
      { texte: "avoir tenu bon quand c'était dur", family: "RES" },
      { texte: "avoir compris quelque chose de difficile", family: "SAV" },
      { texte: "avoir pris soin de quelqu'un", family: "GAR" },
      { texte: "avoir osé dire ce que tu penses", family: "VOI" },
    ],
  },
  {
    id: 4, partie: 1,
    question: "Pour toi, être libre, c'est…",
    options: [
      { texte: "pouvoir décider pour toi et pour les tiens", family: "SOU" },
      { texte: "ne jamais te soumettre", family: "RES" },
      { texte: "parler sans avoir peur", family: "VOI" },
      { texte: "pouvoir apprendre tout ce que tu veux", family: "SAV" },
    ],
  },
  {
    id: 5, partie: 1,
    question: "Ton super-pouvoir rêvé :",
    options: [
      { texte: "rassembler des milliers de personnes", family: "MOB" },
      { texte: "soigner les autres", family: "SAV" },
      { texte: "protéger la terre et la nature", family: "GAR" },
      { texte: "n'avoir peur de rien", family: "RES" },
    ],
  },
  {
    id: 6, partie: 1,
    question: "Une amie est mise à l'écart. Tu…",
    options: [
      { texte: "restes à ses côtés, quoi qu'il arrive", family: "GAR" },
      { texte: "en parles aux autres pour que ça s'arrête", family: "MOB" },
      { texte: "dis haut et fort que ce n'est pas normal", family: "VOI" },
      { texte: "cherches une solution avec les adultes", family: "SOU" },
    ],
  },
  {
    id: 7, partie: 1,
    question: "Plus tard, on dira de toi :",
    options: [
      { texte: "« Elle savait diriger. »", family: "SOU" },
      { texte: "« Elle n'a jamais lâché. »", family: "RES" },
      { texte: "« Elle a protégé les siens. »", family: "GAR" },
      { texte: "« Elle a fait avancer le savoir. »", family: "SAV" },
    ],
  },
  {
    id: 8, partie: 1,
    question: "Ce soir, tu regardes :",
    options: [
      { texte: "une histoire de reine et de royaume", family: "SOU" },
      { texte: "un film sur la vie des femmes", family: "VOI" },
      { texte: "un documentaire sur la nature", family: "GAR" },
      { texte: "le récit d'une grande marche pour les droits", family: "MOB" },
    ],
  },
  {
    id: 9, partie: 1,
    question: "Quand tu as peur, tu…",
    options: [
      { texte: "y vas quand même", family: "RES" },
      { texte: "cherches à comprendre ce qui te fait peur", family: "SAV" },
      { texte: "t'appuies sur tes amies", family: "MOB" },
      { texte: "mets ta peur en mots, en chanson ou en dessin", family: "VOI" },
    ],
  },
  {
    id: 10, partie: 2, axe: "epoque",
    question: "Tu te sens proche de quelle époque ?",
    options: [
      { texte: "Les grands royaumes d'autrefois", value: "ANCIEN" },
      { texte: "Les luttes pour l'indépendance", value: "COLONIAL" },
      { texte: "Le monde d'aujourd'hui", value: "MODERNE" },
    ],
  },
  {
    id: 11, partie: 2, axe: "style",
    question: "Ta force, c'est plutôt…",
    options: [
      { texte: "l'action sur le terrain", value: "TERRAIN" },
      { texte: "la parole et les idées", value: "PAROLE" },
    ],
  },
  {
    id: 12, partie: 2, axe: "cadre",
    question: "Tu préfères avancer…",
    options: [
      { texte: "en première ligne, même seule", value: "SEULE" },
      { texte: "avec une équipe ou un mouvement", value: "COLLECTIF" },
    ],
  },
  {
    id: 13, partie: 2, axe: "cause",
    question: "La cause qui te touche le plus :",
    options: [
      { texte: "Ta terre et ton peuple", value: "PEUPLE" },
      { texte: "Les droits des femmes", value: "FEMMES" },
      { texte: "La liberté de ton pays", value: "PAYS" },
      { texte: "Le savoir et la santé", value: "SAVOIR" },
    ],
  },
  {
    id: 14, partie: 2, axe: "portee",
    question: "Où aimerais-tu agir ?",
    options: [
      { texte: "Dans ton quartier, ton village", value: "LOCAL" },
      { texte: "Partout dans le monde", value: "MONDE" },
    ],
  },
  {
    id: 15, partie: 2, axe: "cause",
    question: "Ce que tu aimerais laisser derrière toi :",
    options: [
      { texte: "Un pays plus libre", value: "PAYS" },
      { texte: "Des filles plus fortes", value: "FEMMES" },
      { texte: "Une terre protégée", value: "PEUPLE" },
      { texte: "Des connaissances transmises", value: "SAVOIR" },
    ],
  },
];

// 51 héroïnes · profil = epoque / style / cadre / cause / portee
// legende: true → récit transmis par la tradition orale, à présenter comme tel
// citation: facultative, à n'ajouter que si elle est vérifiée
export const HEROINES = [
  // Souveraines
  { id: "nzinga", nom: "Reine Nzinga Mbandi", pays: "Angola", epoqueTexte: "XVIIe siècle", family: "SOU",
    profil: { epoque: "ANCIEN", style: "PAROLE", cadre: "SEULE", cause: "PAYS", portee: "MONDE" },
    resume: "Reine du Ndongo et du Matamba, elle a négocié et combattu pendant des décennies face aux Portugais." },
  { id: "taytu", nom: "Taytu Betul", pays: "Éthiopie", epoqueTexte: "XIXe siècle", family: "SOU",
    profil: { epoque: "COLONIAL", style: "PAROLE", cadre: "SEULE", cause: "PAYS", portee: "LOCAL" },
    resume: "Impératrice, elle a refusé un traité défavorable avec l'Italie et pris part à la victoire d'Adoua en 1896." },
  { id: "hatchepsout", nom: "Hatchepsout", pays: "Égypte", epoqueTexte: "XVe siècle av. J.-C.", family: "SOU",
    profil: { epoque: "ANCIEN", style: "TERRAIN", cadre: "SEULE", cause: "PEUPLE", portee: "MONDE" },
    resume: "L'une des rares femmes pharaons. Elle a lancé de grands chantiers et une expédition vers le pays de Pount." },
  { id: "ndate", nom: "Ndatè Yalla Mbodj", pays: "Sénégal", epoqueTexte: "XIXe siècle", family: "SOU",
    profil: { epoque: "COLONIAL", style: "TERRAIN", cadre: "SEULE", cause: "PAYS", portee: "LOCAL" },
    resume: "Reine du Waalo, elle a défié l'avancée coloniale française." },
  { id: "ellen", nom: "Ellen Johnson Sirleaf", pays: "Liberia", epoqueTexte: "Née en 1938", family: "SOU",
    profil: { epoque: "MODERNE", style: "PAROLE", cadre: "COLLECTIF", cause: "FEMMES", portee: "MONDE" },
    resume: "Première femme élue présidente d'un pays africain, prix Nobel de la paix 2011." },

  // Résistantes
  { id: "yaa", nom: "Yaa Asantewaa", pays: "Ghana", epoqueTexte: "1840-1921", family: "RES",
    profil: { epoque: "COLONIAL", style: "TERRAIN", cadre: "SEULE", cause: "PAYS", portee: "LOCAL" },
    resume: "Reine mère d'Ejisu, elle a mené la guerre du Trône d'or contre les Britanniques en 1900." },
  { id: "sarraounia", nom: "Sarraounia Mangou", pays: "Niger", epoqueTexte: "Fin du XIXe siècle", family: "RES",
    profil: { epoque: "COLONIAL", style: "TERRAIN", cadre: "SEULE", cause: "PEUPLE", portee: "LOCAL" },
    resume: "Reine des Aznas, elle a tenu tête à la colonne Voulet-Chanoine en 1899." },
  { id: "kahina", nom: "Kahina (Dihya)", pays: "Algérie (Aurès)", epoqueTexte: "VIIe siècle", family: "RES", legende: true,
    profil: { epoque: "ANCIEN", style: "TERRAIN", cadre: "COLLECTIF", cause: "PEUPLE", portee: "LOCAL" },
    resume: "Reine berbère, elle a uni les tribus des Aurès face aux armées omeyyades." },
  { id: "lalla", nom: "Lalla Fatma N'Soumer", pays: "Algérie", epoqueTexte: "XIXe siècle", family: "RES",
    profil: { epoque: "COLONIAL", style: "PAROLE", cadre: "COLLECTIF", cause: "PEUPLE", portee: "LOCAL" },
    resume: "Elle a conduit la résistance kabyle contre la conquête française dans les années 1850." },
  { id: "djamila", nom: "Djamila Bouhired", pays: "Algérie", epoqueTexte: "Née en 1935", family: "RES",
    profil: { epoque: "COLONIAL", style: "TERRAIN", cadre: "SEULE", cause: "PAYS", portee: "MONDE" },
    resume: "Militante de la guerre d'indépendance, condamnée à mort puis graciée. Son procès a ému le monde entier." },
  { id: "muthoni", nom: "Muthoni wa Kirima", pays: "Kenya", epoqueTexte: "Vers 1930-2023", family: "RES",
    profil: { epoque: "COLONIAL", style: "TERRAIN", cadre: "COLLECTIF", cause: "PAYS", portee: "LOCAL" },
    resume: "Seule femme à avoir reçu le grade de maréchale chez les combattants Mau Mau." },
  { id: "amina", nom: "Amina de Zazzau", pays: "Nigeria", epoqueTexte: "XVIe siècle", family: "RES", legende: true,
    profil: { epoque: "ANCIEN", style: "TERRAIN", cadre: "SEULE", cause: "PAYS", portee: "MONDE" },
    resume: "Reine guerrière de Zazzau, elle a agrandi son royaume et fait bâtir des remparts." },

  // Gardiennes
  { id: "pokou", nom: "Reine Abla Pokou", pays: "Côte d'Ivoire", epoqueTexte: "XVIIIe siècle", family: "GAR", legende: true,
    profil: { epoque: "ANCIEN", style: "TERRAIN", cadre: "SEULE", cause: "PEUPLE", portee: "LOCAL" },
    resume: "Selon la tradition, elle a sacrifié ce qu'elle avait de plus précieux pour sauver son peuple, à l'origine du peuple baoulé." },
  { id: "aline", nom: "Aline Sitoé Diatta", pays: "Sénégal", epoqueTexte: "Vers 1920-1944", family: "GAR",
    profil: { epoque: "COLONIAL", style: "PAROLE", cadre: "SEULE", cause: "PEUPLE", portee: "LOCAL" },
    resume: "Jeune femme de Casamance, elle a appelé à refuser les réquisitions coloniales. Déportée, elle est morte en exil." },
  { id: "nehanda", nom: "Nehanda", pays: "Zimbabwe", epoqueTexte: "XIXe siècle", family: "GAR",
    profil: { epoque: "COLONIAL", style: "PAROLE", cadre: "COLLECTIF", cause: "PAYS", portee: "LOCAL" },
    resume: "Médium spirituelle, elle a inspiré le premier soulèvement contre la colonisation britannique en 1896." },
  { id: "kimpa", nom: "Kimpa Vita", pays: "Royaume du Kongo", epoqueTexte: "Vers 1684-1706", family: "GAR",
    profil: { epoque: "ANCIEN", style: "PAROLE", cadre: "COLLECTIF", cause: "PEUPLE", portee: "LOCAL" },
    resume: "Prophétesse, elle a voulu réunifier le royaume du Kongo déchiré par la guerre." },
  { id: "wangari", nom: "Wangari Maathai", pays: "Kenya", epoqueTexte: "1940-2011", family: "GAR",
    profil: { epoque: "MODERNE", style: "TERRAIN", cadre: "COLLECTIF", cause: "PEUPLE", portee: "MONDE" },
    resume: "Fondatrice du Green Belt Movement, elle a fait planter des millions d'arbres. Prix Nobel de la paix 2004." },

  // Mobilisatrices
  { id: "marie_kore", nom: "Marie Koré", pays: "Côte d'Ivoire", epoqueTexte: "Vers 1910-1953", family: "MOB",
    profil: { epoque: "COLONIAL", style: "TERRAIN", cadre: "COLLECTIF", cause: "PAYS", portee: "LOCAL" },
    resume: "Figure de la marche des femmes sur Grand-Bassam en décembre 1949." },
  { id: "funmilayo", nom: "Funmilayo Ransome-Kuti", pays: "Nigeria", epoqueTexte: "1900-1978", family: "MOB",
    profil: { epoque: "COLONIAL", style: "TERRAIN", cadre: "COLLECTIF", cause: "FEMMES", portee: "LOCAL" },
    resume: "Elle a mobilisé les femmes d'Abeokuta contre des impôts injustes." },
  { id: "bibi_titi", nom: "Bibi Titi Mohammed", pays: "Tanzanie", epoqueTexte: "1926-2000", family: "MOB",
    profil: { epoque: "COLONIAL", style: "PAROLE", cadre: "COLLECTIF", cause: "PAYS", portee: "LOCAL" },
    resume: "Oratrice hors pair, elle a rallié les femmes à la lutte pour l'indépendance du Tanganyika." },
  { id: "huda", nom: "Huda Sha'arawi", pays: "Égypte", epoqueTexte: "1879-1947", family: "MOB",
    profil: { epoque: "COLONIAL", style: "PAROLE", cadre: "COLLECTIF", cause: "FEMMES", portee: "MONDE" },
    resume: "Elle a fondé l'Union féministe égyptienne en 1923." },
  { id: "aoua", nom: "Aoua Keïta", pays: "Mali", epoqueTexte: "1912-1980", family: "MOB",
    profil: { epoque: "COLONIAL", style: "TERRAIN", cadre: "SEULE", cause: "SAVOIR", portee: "LOCAL" },
    resume: "Sage-femme et militante, première femme élue députée au Mali." },
  { id: "leymah", nom: "Leymah Gbowee", pays: "Liberia", epoqueTexte: "Née en 1972", family: "MOB",
    profil: { epoque: "MODERNE", style: "TERRAIN", cadre: "COLLECTIF", cause: "PEUPLE", portee: "LOCAL" },
    resume: "Elle a réuni chrétiennes et musulmanes pour exiger la fin de la guerre. Prix Nobel de la paix 2011." },
  { id: "graca", nom: "Graça Machel", pays: "Mozambique", epoqueTexte: "Née en 1945", family: "MOB",
    profil: { epoque: "MODERNE", style: "PAROLE", cadre: "COLLECTIF", cause: "SAVOIR", portee: "MONDE" },
    resume: "Ancienne ministre de l'Éducation, elle défend les droits des enfants et des femmes." },

  // Voix libres
  { id: "mariama", nom: "Mariama Bâ", pays: "Sénégal", epoqueTexte: "1929-1981", family: "VOI",
    profil: { epoque: "MODERNE", style: "PAROLE", cadre: "SEULE", cause: "FEMMES", portee: "LOCAL" },
    resume: "Avec « Une si longue lettre », elle a raconté la vie et les combats des femmes." },
  { id: "makeba", nom: "Miriam Makeba", pays: "Afrique du Sud", epoqueTexte: "1932-2008", family: "VOI",
    profil: { epoque: "COLONIAL", style: "PAROLE", cadre: "SEULE", cause: "PAYS", portee: "MONDE" },
    resume: "« Mama Africa ». Sa voix a porté la lutte contre l'apartheid sur les scènes du monde." },
  { id: "chimamanda", nom: "Chimamanda Ngozi Adichie", pays: "Nigeria", epoqueTexte: "Née en 1977", family: "VOI",
    profil: { epoque: "MODERNE", style: "PAROLE", cadre: "SEULE", cause: "FEMMES", portee: "MONDE" },
    resume: "Écrivaine, autrice de « L'Hibiscus pourpre » et « Americanah »." },
  { id: "nawal", nom: "Nawal El Saadawi", pays: "Égypte", epoqueTexte: "1931-2021", family: "VOI",
    profil: { epoque: "MODERNE", style: "PAROLE", cadre: "SEULE", cause: "SAVOIR", portee: "MONDE" },
    resume: "Médecin et écrivaine, elle a brisé les tabous sur la santé et les droits des femmes." },
  { id: "awa", nom: "Awa Thiam", pays: "Sénégal", epoqueTexte: "Née en 1950", family: "VOI",
    profil: { epoque: "MODERNE", style: "PAROLE", cadre: "COLLECTIF", cause: "FEMMES", portee: "LOCAL" },
    resume: "Avec « La Parole aux négresses » (1978), elle a donné la parole aux femmes africaines." },

  // Savantes
  { id: "fatou_sow", nom: "Fatou Sow", pays: "Sénégal", epoqueTexte: "Née vers 1940", family: "SAV",
    profil: { epoque: "MODERNE", style: "PAROLE", cadre: "COLLECTIF", cause: "FEMMES", portee: "MONDE" },
    resume: "Sociologue, elle a rendu visibles les femmes africaines dans la recherche." },
  { id: "tawhida", nom: "Tawhida Ben Cheikh", pays: "Tunisie", epoqueTexte: "1909-2010", family: "SAV",
    profil: { epoque: "COLONIAL", style: "TERRAIN", cadre: "SEULE", cause: "SAVOIR", portee: "LOCAL" },
    resume: "Première femme médecin de Tunisie." },
  { id: "aminata", nom: "Aminata Dramane Traoré", pays: "Mali", epoqueTexte: "Née en 1947", family: "SAV",
    profil: { epoque: "MODERNE", style: "PAROLE", cadre: "SEULE", cause: "PAYS", portee: "MONDE" },
    resume: "Essayiste et ancienne ministre de la Culture, elle questionne les modèles de développement imposés à l'Afrique." },
  { id: "maxeke", nom: "Charlotte Maxeke", pays: "Afrique du Sud", epoqueTexte: "1874-1939", family: "SAV",
    profil: { epoque: "COLONIAL", style: "TERRAIN", cadre: "COLLECTIF", cause: "SAVOIR", portee: "MONDE" },
    resume: "Première Sud-Africaine noire diplômée d'université, elle a fondé une ligue de femmes." },

  // Nouvelles héroïnes (Collections 02 et 03)
  { id: "gambo_sawaba", nom: "Gambo Sawaba", pays: "Nigeria", epoqueTexte: "1933-2001", family: "MOB",
    profil: { epoque: "COLONIAL", style: "TERRAIN", cadre: "SEULE", cause: "FEMMES", portee: "LOCAL" },
    resume: "Militante du nord du Nigeria, emprisonnée seize fois pour avoir défendu le droit de vote des femmes et l'école pour les filles." },
  { id: "joyce_banda", nom: "Joyce Banda", pays: "Malawi", epoqueTexte: "Née en 1950", family: "SOU",
    profil: { epoque: "MODERNE", style: "TERRAIN", cadre: "COLLECTIF", cause: "FEMMES", portee: "LOCAL" },
    resume: "Première femme présidente du Malawi, elle a d'abord aidé des milliers de femmes à créer leur propre activité." },
  { id: "zohra_drif", nom: "Zohra Drif", pays: "Algérie", epoqueTexte: "Née en 1934", family: "RES",
    profil: { epoque: "COLONIAL", style: "TERRAIN", cadre: "COLLECTIF", cause: "PAYS", portee: "MONDE" },
    resume: "Étudiante en droit devenue combattante de l'indépendance algérienne, puis avocate et sénatrice." },
  { id: "fatima_mernissi", nom: "Fatima Mernissi", pays: "Maroc", epoqueTexte: "1940-2015", family: "SAV",
    profil: { epoque: "MODERNE", style: "PAROLE", cadre: "SEULE", cause: "FEMMES", portee: "MONDE" },
    resume: "Sociologue et écrivaine, elle a étudié la place des femmes dans les sociétés musulmanes et raconté son enfance dans un harem de Fès." },
  { id: "mabel_dove", nom: "Mabel Dove Danquah", pays: "Ghana", epoqueTexte: "1905-1984", family: "VOI",
    profil: { epoque: "COLONIAL", style: "PAROLE", cadre: "SEULE", cause: "PAYS", portee: "LOCAL" },
    resume: "Journaliste et écrivaine, elle est devenue en 1954 la première femme élue dans une assemblée législative en Afrique." },
  { id: "angelique_kidjo", nom: "Angélique Kidjo", pays: "Bénin", epoqueTexte: "Née en 1960", family: "VOI",
    profil: { epoque: "MODERNE", style: "PAROLE", cadre: "COLLECTIF", cause: "SAVOIR", portee: "MONDE" },
    resume: "Chanteuse récompensée par plusieurs Grammy Awards, elle se bat pour que les filles africaines aillent à l'école." },
  { id: "casely_hayford", nom: "Adelaide Casely-Hayford", pays: "Sierra Leone", epoqueTexte: "1868-1960", family: "SAV",
    profil: { epoque: "COLONIAL", style: "TERRAIN", cadre: "SEULE", cause: "SAVOIR", portee: "MONDE" },
    resume: "Éducatrice, elle a ouvert en 1923 à Freetown une école où les filles apprenaient un métier et l'histoire de l'Afrique." },
  { id: "lolosoli", nom: "Rebecca Lolosoli", pays: "Kenya", epoqueTexte: "Née en 1962", family: "GAR",
    profil: { epoque: "MODERNE", style: "TERRAIN", cadre: "COLLECTIF", cause: "FEMMES", portee: "LOCAL" },
    resume: "Elle a fondé Umoja, un village où les femmes samburu qui fuient la violence vivent en sécurité et en autonomie." },
  { id: "dagri_diabate", nom: "Henriette Dagri Diabaté", pays: "Côte d'Ivoire", epoqueTexte: "Née en 1935", family: "SAV",
    profil: { epoque: "MODERNE", style: "PAROLE", cadre: "COLLECTIF", cause: "SAVOIR", portee: "LOCAL" },
    resume: "Historienne, ministre de la Culture puis première femme Grande Chancelière de l'Ordre national de Côte d'Ivoire." },
  { id: "okonjo_iweala", nom: "Ngozi Okonjo-Iweala", pays: "Nigeria", epoqueTexte: "Née en 1954", family: "SOU",
    profil: { epoque: "MODERNE", style: "PAROLE", cadre: "COLLECTIF", cause: "PAYS", portee: "MONDE" },
    resume: "Économiste, deux fois ministre des Finances du Nigeria, puis première femme et première Africaine à diriger l'Organisation mondiale du commerce." },
  { id: "sahle_work", nom: "Sahle-Work Zewde", pays: "Éthiopie", epoqueTexte: "Née en 1950", family: "SOU",
    profil: { epoque: "MODERNE", style: "PAROLE", cadre: "SEULE", cause: "PEUPLE", portee: "MONDE" },
    resume: "Diplomate, elle a représenté l'Éthiopie et les Nations unies dans de nombreux pays, avant de devenir la première femme présidente de l'Éthiopie." },
  { id: "aicha_chenna", nom: "Aïcha Chenna", pays: "Maroc", epoqueTexte: "1941-2022", family: "GAR",
    profil: { epoque: "MODERNE", style: "TERRAIN", cadre: "SEULE", cause: "FEMMES", portee: "LOCAL" },
    resume: "Fondatrice de Solidarité Féminine, elle a consacré sa vie aux mères célibataires et à leurs enfants, en brisant un tabou au Maroc." },
  // Ajouts de décembre 2026 (placées en fin de liste pour garder les anciens codes de sauvegarde valides)
  { id: "yennenga", nom: "Yennenga", pays: "Burkina Faso", epoqueTexte: "Tradition (entre le XIe et le XVe siècle)", family: "RES", legende: true,
    profil: { epoque: "ANCIEN", style: "TERRAIN", cadre: "SEULE", cause: "PEUPLE", portee: "LOCAL" },
    resume: "Selon la tradition, cette princesse cavalière et guerrière est la mère du peuple mossi." },
  { id: "nandi", nom: "Nandi", pays: "Afrique du Sud", epoqueTexte: "Vers 1760-1827", family: "GAR",
    profil: { epoque: "ANCIEN", style: "TERRAIN", cadre: "SEULE", cause: "PEUPLE", portee: "LOCAL" },
    resume: "Rejetée avec son enfant, elle a protégé et élevé Shaka, futur roi des Zoulous, puis est devenue reine mère." },
  { id: "ranavalona", nom: "Ranavalona III", pays: "Madagascar", epoqueTexte: "1861-1917", family: "SOU",
    profil: { epoque: "COLONIAL", style: "PAROLE", cadre: "SEULE", cause: "PAYS", portee: "MONDE" },
    resume: "Dernière reine de Madagascar, destituée et exilée par la France en 1897." },
  { id: "hangbe", nom: "Tassi Hangbè", pays: "Bénin", epoqueTexte: "Début du XVIIIe siècle", family: "SOU",
    profil: { epoque: "ANCIEN", style: "TERRAIN", cadre: "SEULE", cause: "PAYS", portee: "LOCAL" },
    resume: "Sœur jumelle du roi Akaba, elle a gouverné le Dahomey avant d'être effacée de la liste officielle des rois." },
  { id: "saba", nom: "La reine de Saba (Makeda)", pays: "Éthiopie", epoqueTexte: "Légende (vers le Xe siècle av. J.-C.)", family: "SOU",
    profil: { epoque: "ANCIEN", style: "PAROLE", cadre: "SEULE", cause: "SAVOIR", portee: "MONDE" },
    resume: "Souveraine célèbre pour sa sagesse et sa richesse, connue par la Bible, le Coran et le Kebra Nagast éthiopien." },
  { id: "muhumusa", nom: "Muhumusa", pays: "Rwanda et Ouganda", epoqueTexte: "Morte en 1945", family: "RES",
    profil: { epoque: "COLONIAL", style: "PAROLE", cadre: "COLLECTIF", cause: "PAYS", portee: "LOCAL" },
    resume: "Médium de Nyabingi, elle a soulevé ses partisans contre les colons allemands puis britanniques." },
];

export const BADGES = {
  GARDIENNE: { seuil: 20, nom: "Gardienne du matrimoine africain" },
};

// ---------- Calcul du résultat ----------
// answers : tableau de 15 index (réponse choisie pour chaque question)

// Lit les réponses de la partie 2 (époque, style, cadre, portée, causes)
function readProfile(answers) {
  const choix = {};
  const causes = [];
  QUESTIONS.filter((q) => q.partie === 2).forEach((q) => {
    const value = q.options[answers[q.id - 1]]?.value;
    if (q.axe === "cause") causes.push(value);
    else choix[q.axe] = value;
  });
  return { choix, causes };
}

// Ressemblance d'une héroïne avec le profil (0 à 6, + 0,1 si la cause de la question 13 correspond)
function matchScore(h, { choix, causes }) {
  let score = 0;
  if (h.profil.epoque === choix.epoque) score += 1;
  if (h.profil.style === choix.style) score += 1;
  if (h.profil.cadre === choix.cadre) score += 1;
  if (h.profil.portee === choix.portee) score += 1;
  causes.forEach((c) => { if (h.profil.cause === c) score += 1; });
  if (h.profil.cause === causes[0]) score += 0.1;
  return score;
}

// Petit nombre stable tiré des réponses : mêmes réponses = même résultat, sans favoriser une famille
function answersSeed(answers) {
  return answers.reduce((a, v, i) => (a * 31 + (v + 1) * (i + 7)) >>> 0, 17);
}

// Famille = la plus choisie aux questions 1 à 9.
// Égalité : on garde la famille dont une héroïne colle le mieux aux réponses 10 à 15,
// puis, si l'égalité persiste, un tirage stable entre les familles encore à égalité.
// Les six familles sont ainsi traitées de la même façon.
export function computeFamily(answers) {
  const scores = Object.fromEntries(FAMILY_ORDER.map((f) => [f, 0]));
  QUESTIONS.filter((q) => q.partie === 1).forEach((q) => {
    const opt = q.options[answers[q.id - 1]];
    if (opt) scores[opt.family] += 1;
  });
  const max = Math.max(...Object.values(scores));
  let tied = FAMILY_ORDER.filter((f) => scores[f] === max);
  if (tied.length === 1) return tied[0];

  const profile = readProfile(answers);
  const best = (f) => Math.max(...HEROINES.filter((h) => h.family === f).map((h) => matchScore(h, profile)));
  const top = Math.max(...tied.map(best));
  tied = tied.filter((f) => best(f) === top);
  if (tied.length === 1) return tied[0];

  return tied[answersSeed(answers) % tied.length];
}

export function computeHeroine(answers, familyId) {
  const profile = readProfile(answers);
  const candidates = HEROINES.filter((h) => h.family === familyId);
  let bestScore = -1;
  let ex = [];
  candidates.forEach((h) => {
    const sc = matchScore(h, profile);
    if (sc > bestScore) { bestScore = sc; ex = [h]; }
    else if (sc === bestScore) ex.push(h);
  });
  // À égalité parfaite, tirage stable : chaque héroïne ex aequo a sa chance
  return ex[answersSeed(answers) % ex.length];
}

export function computeResult(answers) {
  const familyId = computeFamily(answers);
  return { family: FAMILIES[familyId], heroine: computeHeroine(answers, familyId) };
}
