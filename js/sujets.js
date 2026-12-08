// « Qui fait quoi » : repère, dans le texte d'une carte, les mots qui désignent un acteur humain
// (personne, équipe, métier) ou une IA (outil, modèle, assistant). Ils sont toujours affichés en gras,
// les personnes soulignées d'un trait et l'IA en pointillés (css/style.css, classes .sujet--humain et
// .sujet--ia).
//
// Le vocabulaire est tenu ici, à part des cartes : une carte ajoutée ou reformulée n'a rien à déclarer.
// Si un nouveau métier ou un nouvel outil apparaît dans les cartes, ajoutez-le à la liste de chaque
// langue ; tests/sujets.test.js signale les cartes où aucun acteur n'est repéré.
//
// Chaque entrée est un motif d'expression régulière (sans drapeau), écrit en minuscules : sa première
// lettre est aussi reconnue en majuscule (début de phrase). Pluriels et compléments sont dans le motif ;
// les articles élidés (l', d', dell'…) sont pris avec le mot. Un motif plus long passe avant un plus court
// (« GitHub Copilot » avant « Copilot »). Les pronoms (il, elle, they…) ne sont pas repérés : on ne sait
// pas toujours à qui ils renvoient.

const APOS = "['’]";

export const SUJETS = {
  fr: {
    elision: `(?:(?:[ldLD]|qu|Qu)${APOS})?`,
    ia: [
      "GitHub Copilot", "Copilot 365", "Copilot", "Secure GPT", "ChatGPT", "Harmonia", "LLM",
      `(?:outils?|assistants?|agents?|modèles?|services?|fonctionnalités?|chatbots?|systèmes?) (?:d${APOS})?IA(?: générative)?`,
      "assistants? de code", "agents? conversationnels?",
      // Mots ambigus : « un assistant RH » est un chatbot, « l'assistante RH » une personne.
      "assistants? RH",
      "IA(?! responsable)(?: générative)?",
      "chatbots?", "assistants?", "systèmes?", "résumeurs?", "algorithmes?",
      // « modèle de lettre », « modèle validé » : gabarits de courrier, pas une IA.
      "modèles?(?! (?:de lettre|validés?|réutilisables?))",
      "outils?(?! classiques?)(?: de (?:transcription|lettrage|scoring|lecture))?",
    ],
    humain: [
      "PO", "Product Owners?", "assistantes? RH", "équipes?(?: (?:produit|paie|projet|data|métier))?",
      "testeurs?", "testeuses?", "développeurs?", "développeuses?", "gestionnaires?", "conseillers?", "conseillères?",
      "managers?", "Ops", "recruteurs?", "recruteuses?", "experts?(?: fraude)?", "utilisateurs?", "utilisatrices?",
      "clients?", "assurés?", "collaborateurs?", "collaboratrices?", "DPO", "RH", "BA",
      "référents?(?: IA)?(?: du (?:métier|service))?",
      "(?<=(?:le|la|les|du|des) )responsables?(?: (?:désigné|d['’]astreinte))?",
      `(?<=(?:l|d)${APOS})astreinte`, "(?<=(?:le|du) )métier", "(?<=(?:le|du) )support", `(?<=(?:le|du) )service(?! d${APOS}IA)`,
      "sponsors?", "participants?", "personne(?= ne)", "humains?", "data scientists?", "Data Science",
      "prestataires?", "fournisseurs?", "juristes?", "architectes?", "designers?", "auditeurs?", "stagiaires?",
      "intérimaires?", "alternants?", "salariés?", "salariées?", "employés?", "(?:chef )?comptables?", "candidats?", "partenaires?",
      "agences?(?: régionales)?", "(?<=(?:les|des) )métiers", "tech leads?", "formateurs?", "formatrices?", "comités?(?: IA)?", "membres?", "nouveaux arrivants", "pairs?", "gouvernance",
    ],
  },
  en: {
    elision: "",
    ia: [
      "GitHub Copilot", "Copilot 365", "Copilot", "Secure GPT", "ChatGPT", "Harmonia", "LLMs?",
      "(?:generative )?AI(?: (?:tools?|assistants?|agents?|models?|features?|chatbots?|systems?|services?))?",
      "chatbots?", "assistants?", "(?:coding|code) assistants?", "systems?",
      // « an HR assistant » (chatbot) ; « the HR assistant » est une personne (liste humain).
      "(?<=[Aa]n? )HR assistants?", "models?(?! (?:letters?|templates?))", "tools?", "algorithms?", "summari[sz]ers?",
    ],
    humain: [
      "PO", "product owners?", "(?<=[Tt]he )HR assistants?", "teams?(?: members?)?", "testers?", "developers?", "handlers?", "claims handlers?", "advisers?", "advisors?",
      "managers?", "Ops", "recruiters?", "experts?", "fraud experts?", "users?", "customers?", "clients?", "policyholders?",
      "employees?", "staff(?! files?)", "colleagues?", "DPO", "HR", "BA", "business analysts?", "AI (?:contacts?|champions?|referents?)", "contact persons?", "work-study students?", "mentors?", "accountants?", "candidates?", "partners?", "branches", "tech leads?", "trainers?", "salaried staff",
      "owners?", "on-call(?: engineers?| team)?", "sponsors?", "participants?", "nobody", "no one", "humans?", "people", "person",
      "data scientists?", "suppliers?", "vendors?", "providers?", "contractors?", "lawyers?", "legal team", "architects?", "designers?",
      "auditors?", "interns?", "trainees?", "apprentices?", "temps", "committees?", "members?", "newcomers?", "new joiners?", "peers?",
      "(?<=the )business(?! (?:rules?|context|needs?|cases?|lines?))", "department", "support(?= (?:team|agents?))", "agents?",
    ],
  },
  de: {
    elision: "",
    ia: [
      "GitHub Copilot", "Copilot 365", "Copilot", "Secure[ -]GPT", "ChatGPT", "Harmonia", "LLMs?", "Belegleser",
      // Mots composés : « Rechnungstool », « Transkriptionstool ».
      "\\p{Lu}\\p{Ll}+tools?",
      "KI-(?:Tools?|Funktion(?:en)?|Assistent(?:en)?|Modell(?:s|e)?|Agent(?:en)?|Chatbots?|Systems?|Systeme)",
      "(?:generative )?KI", "HR-Assistenten", "Chatbots?", "Assistent(?:en)?", "Modell(?:s|e|en)?", "Tools?", "Algorithm(?:us|en)", "Systems?",
    ],
    humain: [
      "PO", "Product Owner", "HR-Assistentin(?:nen)?", "Teams?", "Teammitglieder(?:n)?", "Teamleitung", "Tester(?:n|in|innen)?", "Entwickler(?:n|in|innen)?",
      "Sachbearbeiter(?:n|s|in|innen)?", "Berater(?:n|in|innen)?", "Versicherte[nr]?", "Nutzer(?:n|s|innen)?", "Kund(?:e|en|in)",
      "Mitarbeitende[n]?", "Mitarbeiter(?:n|innen)?", "Kolleg(?:e|en|in|innen)", "Anbieters?", "Dienstleister[ns]?", "Lieferant(?:en)?",
      "Verantwortliche[nr]?", "Leiter(?:in)?", "Manager(?:in)?", "Führungskr(?:aft|äfte)", "Ops", "Rufbereitschaft", "DPO",
      "Datenschutzbeauftragte[nr]?", "HR", "Personalabteilung", "BA", "Recruiter(?:in)?", "Expert(?:e|en|in)", "Betrugsexpert(?:e|en|in)",
      "Fachbereichs?", "Fachabteilung", "Abteilung", "Ansprechpartner(?:in)?", "Ansprechpersonen?", "KI-Ansprechpartner(?:in)?", "Sponsoren", "Teilnehmende[n]?",
      "niemand", "Menschen?", "Data Scientists?", "Data Science", "Jurist(?:en|in)?", "Rechtsabteilung", "Architekt(?:en|in)?",
      "Designer(?:in)?", "Prüfer(?:in)?", "Auditor(?:en)?", "Praktikant(?:en|in)?", "Auszubildende[n]?", "Gremium", "Komitee",
      "Ausschuss", "Neue(?:n)? (?:Mitarbeitende[n]?|Kolleg(?:en|innen))", "Mitglieder(?:n)?", "Kollegen", "Peers?", "Governance",
      "\\p{Lu}\\p{Ll}+teams?", "Produktions- und Überwachungsteams", "Agentur(?:en)?", "Compliance", "Buchhalter(?:n|in|innen)?",
      "Key User", "Partners?", "Tech Leads?", "Kandidat(?:en|in|innen)", "Beschäftigte[n]?", "Trainer(?:in)?", "Fachanwender(?:n|in|innen)?", "Werkstudent(?:en|in|innen)?", "Mentor(?:in)?", "Neuankömmlinge[n]?", "Teilnehmer(?:n|in|innen)?",
    ],
  },
  it: {
    elision: `(?:(?:[lL]|[dD]ell|[aA]ll|[dD]all|[sS]ull|[nN]ell|[uU]n|[dD])${APOS})?`,
    ia: [
      "GitHub Copilot", "Copilot 365", "Copilot", "Secure GPT", "ChatGPT", "Harmonia", "LLM",
      `(?:strumenti|strumento|assistenti|assistente|agenti|agente|modelli|modello|funzionalità|chatbot|sistemi|sistema|servizio)(?: (?:di|d${APOS}))?(?: ?IA)(?: generativa)?`,
      "IA(?: generativa)?", "chatbot", "(?<=[Uu]n )assistente HR", "assistenti", "assistente", "modell[oi](?! (?:di lettera|validat[oi]))", "strument[oi]", "algoritm[oi]", "sistem[ai]",
    ],
    humain: [
      "PO", "product owner", "(?<=[Ll]['’])assistente HR", "team", "tester", "sviluppat(?:ore|ori|rice|rici)", "operat(?:ore|ori|rice|rici)", "consulent[ei]",
      "gestor[ei]", "manager", "Ops", "recruiter", "selezionat(?:ore|ori)", "espert[oi](?: (?:di )?frodi)?", "utent[ei]", "client[ei]",
      "assicurat[oie]", "collaborat(?:ore|ori|rice|rici)", "dipendenti", "colleghi", "DPO", "HR", "risorse umane", "BA",
      "referent[ei](?: IA)?", "(?<=(?:il|i|del|dei|al|ai) )responsabil[ei]", "reperibil(?:e|i|ità)", "sponsor", "partecipanti", "nessuno",
      "persone", "persona", "uman[oi]", "data scientist", "Data Science", "fornitor[ei]", "prestator[ei]", "legal[ei]", "giurist[ia]",
      "architett[oi]", "designer", "auditor", "revisor[ei]", "stagist[ia]", "tirocinant[ei]", "comitat[oi](?: IA)?", "membri",
      "nuovi assunti", "neoassunti", "nuovi arrivati", "contabil[ei]", "candidat[ie]", "partner", "agenzi[ae]", "tech lead", "formator[ei]", "lavorator[ei]", "colleg(?:a|hi|he)", "apprendist[ia]", "mentor[ei]", "pari", "(?<=(?:il|del|al|dal) )business", "(?<=(?:il|del) )supporto", "(?<=(?:il|del) )servizio", "governance",
    ],
  },
  es: {
    elision: "",
    ia: [
      "GitHub Copilot", "Copilot 365", "Copilot", "Secure GPT", "ChatGPT", "Harmonia", "LLM",
      "(?:herramientas?|asistentes?|agentes?|modelos?|funcionalidad(?:es)?|chatbots?|sistemas?|servicio)(?: de)? IA(?: generativa)?",
      "IA(?: generativa)?", "chatbots?", "(?<=[Uu]n )asistente de RR\\.? ?HH\\.?", "asistentes?", "modelos?(?! (?:de carta|validados?))", "herramientas?", "algoritmos?", "sistemas?",
    ],
    humain: [
      "PO", "product owners?", "equipos?", "(?<=[Ll]a )asistente de RR\\.? ?HH\\.?", "testers?", "desarrollador(?:es|as?)?", "gestor(?:es|as?)?", "tramitador(?:es|as?)?",
      "asesor(?:es|as?)?", "managers?", "Ops", "reclutador(?:es|as?)?", "expert[oa]s?(?: (?:en|de) fraude)?", "usuari[oa]s?",
      "clientes?", "asegurad[oa]s?", "empleados?", "colaborador(?:es|as?)?", "compañeros?", "DPO", "RR\\.? ?HH\\.?", "BA",
      "referentes?(?: (?:de )?IA)?", "(?<=(?:el|la|los|las|del) )responsables?", "(?<=(?:la|de) )guardia", "patrocinador(?:es)?", "sponsors?",
      "participantes", "nadie", "personas?", "human[oa]s?", "data scientists?", "Data Science", "proveedor(?:es)?", "prestador(?:es)?",
      "jurídic[oa]s?", "abogad[oa]s?", "arquitect[oa]s?", "diseñador(?:es|as?)?", "auditor(?:es|as?)?", "becari[oa]s?", "comités?(?: (?:de )?IA)?",
      "miembros?", "estudiantes en prácticas", "contables?", "candidat[oa]s?", "socios?", "(?<=(?:las|en las) )oficinas", "tech leads?", "formador(?:es|as?)?", "trabajador(?:es|as?)?", "mentor(?:es|as?)?", "nuevas incorporaciones", "recién llegados", "pares", "(?<=(?:el|del|al) )negocio", "(?<=(?:el|del) )soporte",
      "(?<=(?:el|del) )servicio(?! de IA)", "gobernanza",
    ],
  },
};

// Première lettre reconnue dans les deux casses : « testeur » trouve aussi « Testeur » en début de phrase.
const bothCases = (p) => p.replace(/^(\p{Ll})/u, (c) => `[${c}${c.toUpperCase()}]`);

const cache = new Map();
function matcher(lang) {
  if (!cache.has(lang)) {
    const lists = SUJETS[lang];
    if (!lists) return null;
    const parts = [
      ...lists.ia.map((p) => ({ kind: "ia", p })),
      ...lists.humain.map((p) => ({ kind: "humain", p })),
    ].sort((a, b) => b.p.length - a.p.length);
    const alt = parts.map((x, i) => `(?<g${i}>${bothCases(x.p)})`).join("|");
    // Pas de lettre ni de chiffre collés avant ou après : « IA » ne se trouve pas dans « SIAM ».
    const re = new RegExp(`(?<![\\p{L}\\p{N}])${lists.elision}(?:${alt})(?![\\p{L}\\p{N}])`, "gu");
    cache.set(lang, { re, kinds: parts.map((x) => x.kind) });
  }
  return cache.get(lang);
}

/** Les acteurs repérés dans un texte : [{ kind: "ia" | "humain", start, end }]. */
export function findSubjects(text, lang) {
  const m = matcher(lang);
  if (!m) return [];
  return [...text.matchAll(m.re)].map((match) => {
    const i = Object.keys(match.groups).findIndex((k) => match.groups[k] !== undefined);
    return { kind: m.kinds[i], start: match.index, end: match.index + match[0].length };
  });
}

/**
 * Texte d'une carte en HTML : esc() échappe chaque morceau, et chaque acteur repéré est entouré de
 * <span class="sujet sujet--ia|sujet--humain"> (mise en forme dans css/style.css).
 */
export function markSubjects(text, lang, esc) {
  let html = "";
  let last = 0;
  for (const { kind, start, end } of findSubjects(text, lang)) {
    html += esc(text.slice(last, start)) + `<span class="sujet sujet--${kind}">${esc(text.slice(start, end))}</span>`;
    last = end;
  }
  return html + esc(text.slice(last));
}
