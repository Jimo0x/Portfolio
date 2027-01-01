/* Contenu du portfolio : tout le texte des projets, du parcours et des contacts vit ici.
   Ajouter un projet = ajouter une entrée dans PROJECTS (la carte réseau, la liste,
   la page projet, la palette de commandes et le terminal se mettent à jour seuls). */

import { VYRN, MUSIC, TEK3, PERMIS_B_BENIN } from "./data-more.js";

const GH = "https://github.com/Jimo0x";

export const PROFILE = {
  name: "Julio Dahou",
  handle: "Jimo0x",
  role: "Spécialiste cybersécurité et développeur logiciel",
  city: "Cotonou, Bénin",
  remote: true,
  email: "juliodh2006@gmail.com",
  phone: "+229 01 62 25 70 04",
  phoneHref: "tel:+2290162257004",
  github: GH,
};

export const KINDS = {
  cyber: "Cybersécurité",
  web: "Web",
  app: "Application",
  ia: "IA et données",
  outil: "Outils système",
  creatif: "Créatif",
  jeu: "Jeu vidéo",
};

export const PROJECTS = [
  {
    id: "frixx",
    name: "FrixX",
    kind: "web",
    tagline: "Générateur de sites vitrines assisté par IA, avec export statique prêt à héberger.",
    summary: "On décrit son activité, son style et ses sections ; FrixX génère le site, l'affiche en aperçu ordinateur et mobile, puis l'exporte en fichiers statiques.",
    body: [
      "FrixX s'adresse aux petites entreprises qui n'ont ni le temps ni le budget pour un site sur mesure : un restaurant, un salon de coiffure, un cabinet, un artisan. On remplit une spécification en quatre étapes (identité, style, contenu, contact) et l'IA construit un site vitrine cohérent avec le secteur et le ton choisis.",
      "Le résultat s'affiche en direct, en vue ordinateur ou mobile, puis s'exporte en site statique optimisé : pas de serveur à maintenir, un hébergement gratuit suffit. L'application s'installe aussi comme une application (PWA).",
    ],
    features: [
      "Spécification guidée : identité, style, contenu, contact",
      "Secteurs prédéfinis et ton réglable",
      "Couleur d'accent et ambiance personnalisables",
      "Aperçu ordinateur et mobile en direct",
      "Export statique optimisé pour l'hébergement",
      "Installable comme application (PWA)",
    ],
    stack: ["IA générative", "PWA", "Export statique"],
    repo: null,
    images: ["FrixX.png"],
  },
  {
    id: "phishing",
    name: "Phishing & Threat Detector",
    kind: "cyber",
    tagline: "Donne un score de risque à une URL, un fichier ou une image suspecte.",
    summary: "Analyse d'URL, de certificat, d'en-têtes, de contenu, de WHOIS, de fichiers (magic bytes, entropie, macros) et d'images (EXIF, stéganographie LSB).",
    body: [
      "Pensé pour un analyste SOC junior : on colle une URL ou on dépose un fichier, l'outil combine une dizaine de signaux et rend un score sur 100 avec un rapport HTML.",
      "Le rapport échappe tout ce qui vient de la cible : une page piégée ne peut pas exécuter de code chez l'analyste qui l'ouvre. L'outil s'utilise en menu interactif ou en ligne de commande, avec une sortie JSON pour l'automatisation.",
    ],
    features: [
      "Détection d'usurpation de marque sans faux positifs",
      "Vrai type de fichier via magic bytes, double extension",
      "Entropie de Shannon, macros VBA, strings suspectes",
      "Mode CLI, sortie JSON, tests automatisés",
    ],
    stack: ["Python", "BeautifulSoup", "WHOIS", "SSL", "pytest"],
    repo: `${GH}/Phishing-Page-Detector`,
    images: ["Phishing et Threat Detector.png"],
  },
  {
    id: "safe-install",
    name: "safe-install",
    kind: "cyber",
    tagline: "Bloque un paquet npm ou PyPI piégé avant qu'il ne s'installe.",
    summary: "Typosquatting, scripts post-install ajoutés en douce, code qui lit les clés SSH ou exfiltre vers un webhook : l'archive est inspectée en mémoire, jamais exécutée.",
    body: [
      "Les attaques par la chaîne d'approvisionnement visent le moment où un développeur tape npm install. safe-install s'intercale avant : il télécharge l'archive du paquet, la lit en mémoire et rend un verdict OK, WARN ou BLOCK.",
      "Il compare aussi les versions entre elles : un script postinstall qui apparaît dans la dernière version alors qu'il n'existait pas avant est l'un des signaux les plus forts. Zéro dépendance, utilisable en CI grâce à ses codes de sortie.",
    ],
    features: [
      "Typosquatting par distance de Damerau-Levenshtein",
      "Scripts d'installation nouveaux dans une version",
      "Motifs d'exfiltration et d'obfuscation",
      "Protection contre les archives « bombes »",
    ],
    stack: ["Python", "Supply chain", "Analyse statique", "CI"],
    repo: `${GH}/safe-install`,
    images: [],
    code: `$ safe-install npm lodahs
lodahs@1.0.1 (npm)
  score   : 100/100
  verdict : BLOCK
  raisons :
    +40  nom très proche de : lodash
    +35  'postinstall' : curl | sh
    +35  lit des clés SSH  [index.js]
    +30  script ajouté dans cette version`,
  },
  {
    id: "breach",
    name: "BREACH",
    kind: "jeu",
    tagline: "Un metroidvania où chaque pouvoir se gagne en piratant un terminal.",
    summary: "Chiffre de César pour le dash, Base64 pour le double saut, injection SQL pour traverser le pare-feu. Jouable dans le navigateur.",
    body: [
      "BREACH reprend la boucle des metroidvania, explorer, bloquer, débloquer, en remplaçant les clés par de vraies failles. Pendant le défi d'injection SQL, la requête construite par le serveur s'affiche en direct : on voit l'apostrophe casser la requête.",
      "La progression est prouvée par des tests qui simulent la physique du jeu : le fossé est infranchissable sans dash, le mur sans double saut, le pare-feu sans injection.",
    ],
    features: [
      "4 défis de sécurité, 3 capacités",
      "Un seul fichier, Canvas 2D, zéro dépendance",
      "Niveau généré par code",
      "Tests de progression dans Node",
    ],
    stack: ["JavaScript", "Canvas 2D", "Game design"],
    repo: `${GH}/Breach`,
    images: ["BREACH.png"],
  },
  {
    id: "recon",
    name: "Basic Network Recon Tool",
    kind: "cyber",
    tagline: "La phase de reconnaissance d'un pentest, en une commande.",
    summary: "Ping sweep, ARP, scan de ports parallèle, bannières, empreinte d'OS, DNS et sous-domaines.",
    body: [
      "Un outil de reconnaissance réseau écrit avec la seule bibliothèque standard de Python. Les scans tournent sur 100 threads : un ping sweep de /24 prend quelques secondes au lieu de plusieurs minutes.",
      "Toutes les entrées sont validées avant d'atteindre une commande système, et le ping s'adapte à Windows comme à Linux.",
    ],
    features: [
      "Scan de ports et ping sweep parallèles",
      "Empreinte d'OS par TTL et nmap",
      "Énumération de sous-domaines",
      "Sous-commandes CLI et tests sur Linux et Windows",
    ],
    stack: ["Python", "Sockets", "Threads", "nmap"],
    repo: `${GH}/Basic-Network-Recon-Tool`,
    images: ["Basic Network Recon Tool.png"],
  },
  {
    id: "scraper",
    name: "SE Contact Scraper",
    kind: "cyber",
    tagline: "Collecte OSINT de contacts publics pour les audits d'ingénierie sociale.",
    summary: "Crawler multi-pages qui extrait emails, téléphones et noms, avec exports CSV, JSON et HTML.",
    body: [
      "Avant un test de sensibilisation au phishing, il faut savoir quelles informations une organisation expose publiquement. Le crawler parcourt le site, respecte robots.txt et une limite de pages, puis regroupe les contacts trouvés.",
      "Les exports sont durcis : le rapport HTML échappe le contenu collecté, et le CSV neutralise les formules qu'un site piégé pourrait glisser dans Excel.",
    ],
    features: [
      "Crawler avec profondeur, délai et limite de pages",
      "Respect de robots.txt",
      "Exports CSV, JSON et rapport HTML",
      "Protection contre l'injection de formules CSV",
    ],
    stack: ["Python", "OSINT", "BeautifulSoup", "Selenium"],
    repo: `${GH}/SE-contact-scraper`,
    images: ["SE Contact Scraper1.png", "SE Contact Scraper2.png", "SE Contact Scraper3.png"],
  },
  {
    id: "synergy",
    name: "SynergyCraft",
    kind: "web",
    tagline: "Marketplace freelance où la base de données fait respecter les règles.",
    summary: "Clients et freelances se rencontrent, commandent et paient par Mobile Money. Première version en Django avec rendu 3D, puis migration vers Next.js et Supabase.",
    body: [
      "SynergyCraft met en relation des clients et des freelances, de la commande au paiement. La première version était une application Django complète : API REST, authentification JWT, messagerie temps réel avec Channels et une interface 3D en Three.js.",
      "La version actuelle a migré vers Next.js et Supabase en déplaçant la sécurité dans PostgreSQL : les politiques Row Level Security garantissent qu'un utilisateur ne lit et n'écrit que ses propres données, et des triggers empêchent un client de marquer lui-même une commande comme payée. Le paiement FedaPay est vérifié par un webhook signé.",
    ],
    features: [
      "Espaces client et freelance séparés",
      "Paiement FedaPay avec webhook signé (HMAC et horodatage)",
      "RLS sur toutes les tables, triggers de workflow",
      "Migration de Django vers Next.js et Supabase",
    ],
    stack: ["Next.js", "Supabase", "PostgreSQL", "RLS", "Django", "Three.js", "FedaPay"],
    repo: `${GH}/Project_Synergy`,
    images: ["synergy_craftt.png"],
  },
  {
    id: "maps-benin",
    name: "Maps Bénin",
    kind: "app",
    tagline: "Carte interactive des centres commerciaux et restaurants du Bénin, avec catalogues de prix.",
    summary: "Localise les centres commerciaux et restaurants d'une ville (Cotonou pour l'instant), avec fiche lieu et catalogue (nom, prix, photo), plus un écran d'administration pour gérer le contenu. Une seule base de code Flutter pour Linux, Windows, Android et iOS.",
    body: [
      "Maps Bénin affiche une carte OpenStreetMap avec les centres commerciaux et restaurants d'une ville, chacun avec sa fiche (adresse, description) et son catalogue de produits ou de plats avec leur prix. Le sélecteur de ville et le modèle de données sont prêts pour l'ajout d'autres villes béninoises.",
      "Le contenu est géré depuis un écran d'administration protégé par mot de passe (vérifié côté serveur via une fonction PostgreSQL, sans exposer le hash), avec création, édition et suppression de lieux et d'articles. Les lieux de Cotonou ont été renseignés à partir de recherches publiques (Erevan, Dantokpa, La Plage by Code Bar, etc.).",
    ],
    features: [
      "Carte OpenStreetMap, sans clé API, avec recherche et vue liste",
      "Fiche lieu avec catalogue (nom, prix, photo)",
      "Écran admin protégé par mot de passe (fonction Postgres dédiée)",
      "Backend Supabase (Postgres, RLS) et modèle multi-villes",
      "Cible Linux, Windows, Android et iOS depuis un seul code Flutter",
    ],
    stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "OpenStreetMap"],
    repo: `${GH}/maps-benin`,
    images: [],
    code: `$ Maps Bénin — Cotonou
12 lieux chargés : 4 centres commerciaux, 8 restaurants
> La Plage by Code Bar (restaurant) — Fidjrossè
> Erevan Shopping Center (centre commercial) — Haie Vive`,
  },
  {
    id: "vigie",
    name: "Vigie",
    kind: "outil",
    tagline: "Moniteur système natif pour Windows et Linux, en français et en anglais, dérivé d'Argus.",
    summary: "Fork d'Argus (Ray-lea), un gestionnaire des tâches Windows en Rust : renommé, ramené à deux langues choisies au premier lancement, et complété par une édition Linux pour Debian, Arch, Omarchy et les autres distributions.",
    body: [
      "Vigie part d'Argus 0.9.2, le gestionnaire des tâches Windows de Ray-lea et de ses contributeurs, publié sous licence AGPL-3.0. L'application Windows reste la leur, modifiée : nouvelle identité, choix du français ou de l'anglais sur le premier écran, mises à jour automatiques et liens communautaires retirés.",
      "L'édition Linux est un programme distinct, écrit pour ce projet avec egui. La collecte tourne dans son propre thread, pour qu'un pilote lent ou une demande de mot de passe ne bloque jamais la fenêtre. Elle lit /proc, /sys et systemd, et ne réveille pas une carte graphique en veille. Depuis la version 1.1.0, elle reprend le design d'Argus et garde un historique sur le disque, 7 jours par défaut.",
    ],
    features: [
      "Langue choisie au premier lancement, ou à chaque lancement sous Linux",
      "Processus, performances, services, connexions et démarrage",
      "Page Historique : de 5 minutes à 7 jours, avec les programmes les plus actifs à chaque instant (Linux)",
      "Réseau et carte graphique de chaque processus (Linux)",
      "Page Spécifications sans numéro de série, à copier ou à enregistrer en Markdown (Linux)",
      "Alertes de seuil, export CSV et relevé JSON en ligne de commande (Linux)",
      "Paquets Debian, Arch et archive générique ; installeur Windows x64 et ARM64",
    ],
    stack: ["Rust", "egui", "GPUI", "systemd", "GitHub Actions"],
    repo: `${GH}/Vigie`,
    images: ["projets/vigie-1.webp", "projets/vigie-2.webp", "projets/vigie-3.webp"],
  },
  {
    id: "cran",
    name: "Cran",
    kind: "app",
    tagline: "Application Android d'entraînement : séances, posture et repas, avec l'analyse d'image sur le téléphone.",
    summary: "Cran compose des séances selon les objectifs et le matériel, ajuste les charges après chaque série, analyse la posture de face et de profil et reconnaît les plats, sans compte ni serveur.",
    body: [
      "Cran répartit la semaine entre force, volume, HIIT, endurance et réathlétisation selon l'importance donnée à chaque objectif. Après chaque série, on note les répétitions et l'effort ressenti ; l'application en déduit la charge suivante, allège après deux échecs et prévoit une semaine légère toutes les cinq semaines.",
      "La posture (MediaPipe) et les plats (TensorFlow Lite) sont analysés sur le téléphone. Les photos de posture ne sont ni enregistrées ni envoyées, et aucune donnée ne passe par un serveur. En option, une photo de plat peut être envoyée à une IA pour estimer les grammes, si l'utilisateur ajoute sa propre clé. Un questionnaire de santé retire les exercices à risque.",
    ],
    features: [
      "Surcharge progressive calculée sur les répétitions, l'effort et le repos",
      "Comptage des répétitions par la caméra, avec conseils de technique à voix haute",
      "Démonstration animée de chaque exercice, avec l'erreur à éviter",
      "Analyse de posture en deux vues, hors ligne",
      "Reconnaissance des plats hors ligne et table FAO des aliments d'Afrique de l'Ouest",
      "Mise à jour depuis l'application, à partir des versions GitHub",
      "Plan de repas sur sept jours et liste de courses, selon les restrictions",
      "Français, anglais, espagnol ; modes clair et sombre",
    ],
    stack: ["Android", "Java", "JavaScript", "MediaPipe", "TensorFlow Lite"],
    repo: `${GH}/Cran`,
    images: ["projets/cran-1.webp", "projets/cran-2.webp"],
  },
];

// le langage Vyrn et son éditeur, le lecteur de musique, puis les 30 projets Tek3 (src/data-more.js)
PROJECTS.push(...VYRN, MUSIC, ...TEK3, PERMIS_B_BENIN);

/* Projets affichés sur la carte réseau de l'accueil (les autres sont dans /projets/). */
export const MAP_IDS = ["frixx", "phishing", "safe-install", "breach", "recon", "scraper", "synergy", "music-player"];

export const TIMELINE = [
  {
    when: "En cours",
    title: "Cybersécurité et expertise informatique",
    place: "ESGIS Bénin et Epitech Bénin",
    text: "Sécurité offensive, systèmes et programmation en C.",
  },
  {
    when: "Stage",
    title: "Technicien systèmes et maintenance",
    place: "Accompli Technologie et Services, Cotonou",
    text: "Maintenance de parc, gestion de réseaux, dépannage matériel et projets embarqués sur Arduino. Certification réseaux obtenue sur place.",
  },
  {
    when: "Bac",
    title: "Baccalauréat F2, électronique",
    place: "Lycée Don Bosco",
    text: "Électronique, systèmes industriels et premières bases d'informatique.",
  },
];

export const STACK = [
  { group: "Langages", items: ["C", "Python", "JavaScript", "TypeScript", "PHP", "Java", "SQL"] },
  { group: "Sécurité", items: ["Pentest web et réseau", "Analyse SOC", "OSINT", "Kali Linux", "nmap"] },
  { group: "Web", items: ["Django", "Next.js", "Node.js", "Supabase", "Three.js"] },
  { group: "Données et outils", items: ["PostgreSQL", "MySQL", "MariaDB", "Docker", "Git", "Linux"] },
];

export const imageUrl = name => "/assets/" + name.split("/").map(encodeURIComponent).join("/");

/* Chiffres clés : uniquement des valeurs vérifiables dans les dépôts. */
export const STATS = [
  { value: PROJECTS.length, suffix: "", label: "Projets réalisés" },
  { value: PROJECTS.filter(p => p.kind === "cyber").length, suffix: "", label: "Outils de cybersécurité" },
  { value: 190, suffix: "+", label: "Tests automatisés" },
  { value: PROJECTS.filter(p => p.kind === "jeu").length, suffix: "", label: "Jeux jouables" },
];

export const SERVICES = [
  { title: "Test d'intrusion", text: "Reconnaissance, recherche de failles et exploitation contrôlée sur un site, une API ou un réseau, avec un rapport clair et des correctifs priorisés." },
  { title: "Revue de sécurité du code", text: "Lecture ciblée d'une application : injections, XSS, contrôle d'accès, secrets exposés, dépendances à risque. Chaque problème arrive avec sa correction." },
  { title: "Développement web", text: "Sites et applications en Next.js, Django ou Supabase, pensés sécurisés dès le départ : RLS, validation des entrées, paiements vérifiés." },
  { title: "Outils et automatisation", text: "Scripts et outils Python sur mesure : scanners, collecte OSINT, analyse de fichiers, intégration en CI." },
  { title: "Sensibilisation au phishing", text: "Cartographie de ce qu'une organisation expose publiquement et préparation de campagnes de sensibilisation, dans un cadre autorisé." },
];
