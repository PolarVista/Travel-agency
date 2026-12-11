/*
 * Compass Voyage — données du site.
 * Tout le contenu modifiable (coordonnées de l'agent, forfaits) est ici.
 * Pour ajouter un forfait : copier un objet de TRIPS et adapter les champs.
 */

window.AGENCY = {
  name: "Compass Voyage",
  tagline: "Agence de voyage",
  services: ["Billets d'avion", "Omra & Hajj", "Séjours organisés"],
  // Coordonnées de l'agent. À CONFIRMER avec Mustapha avant la mise en ligne :
  // le seul contact Compass Voyage trouvé dans ses courriels est son adresse personnelle.
  agent: {
    name: "Votre conseiller Compass Voyage",
    email: "mualev@hotmail.com",
    phone: "",        // ex. "+1 514 000-0000" (aucun numéro canadien fourni)
    whatsapp: ""      // ex. "15140000000" (chiffres seulement)
  }
};

/*
 * Caractéristiques utilisées par le moteur de recommandation (0 à 3) :
 *   desert, plage, culture, ville, detente, aventure, nature, gastronomie
 * budget : "eco" | "moyen" | "confort" | null (prix sur demande)
 * rythme : 1 tranquille … 3 bien rempli
 */
window.TRIPS = [
  {
    id: "merzouga",
    title: "Aventure au cœur des dunes du Sahara",
    destination: "Erfoud · Rissani · Merzouga",
    country: "Maroc",
    duration: "4 jours / 3 nuits",
    days: 4,
    departure: "Départ le jeudi soir de Casablanca, retour le dimanche matin",
    price: 5850,
    priceNote: "par personne",
    currency: "MAD",
    budget: "eco",
    rythme: 3,
    meals: "Pension complète les jours 1 et 2",
    traits: { desert: 3, aventure: 3, culture: 2, nature: 2, gastronomie: 2, detente: 1, plage: 0, ville: 0 },
    groups: { couple: 3, amis: 3, famille: 2, solo: 2 },
    image: "assets/img/merzouga-sable.jpg",
    gallery: [
      "assets/img/hero-caravane.jpg", "assets/img/merzouga-etoiles.jpg", "assets/img/merzouga-tente.jpg",
      "assets/img/merzouga-4x4.jpg", "assets/img/merzouga-diner.jpg", "assets/img/merzouga-the.jpg"
    ],
    summary: "Nuit en bivouac de luxe 5*, balade en dromadaire au coucher du soleil, safari en 4x4 dans les profondeurs du désert et soirée sous les étoiles au son des tam-tams.",
    highlights: [
      "Nuit en bivouac de luxe 5* au milieu du Sahara",
      "Balade en dromadaire et coucher de soleil sur les dunes",
      "Safari en 4x4 : Khamlia, Dar Gnawa, village minier de Méfis",
      "Vallée du Ziz et musée des Dinosaures d'Erfoud"
    ],
    itinerary: [
      { day: "Jeudi — Casablanca · Errachidia", text: "Rassemblement à 20h30 à l'aéroport Mohammed V, envol à 22h50 vers Errachidia, arrivée à 00h30 et transfert à l'hôtel Kenzi Errachidia 4*." },
      { day: "Vendredi — Errachidia · Erfoud · Rissani · Merzouga", text: "Safari dans le Tafilalet : vallée du Ziz, musée des Dinosaures, déjeuner à Rissani (medfouna, salade, thé). Herbier du désert, installation au bivouac de luxe 5*, balade en dromadaire, coucher du soleil, dîner et soirée astronomique au son des tam-tams. Nuit sous un ciel étoilé." },
      { day: "Samedi — Lever du soleil et safari en 4x4", text: "Grand tour dans les profondeurs du désert : frontière maroco-algérienne, tribu de Khamlia, oasis, Dar Gnawa et spectacle folklorique, village minier de Méfis, tentes nomades, coopérative de lait de chamelle, panorama de l'oasis Oulad Chaker. Quad en option (400 DH, non inclus). Retour à l'hôtel Kenzi Errachidia 4* et dîner." },
      { day: "Dimanche — Retour", text: "Petit-déjeuner, transfert à 05h30 vers l'aéroport Moulay Ali Cherif et envol à 07h00 vers Casablanca." }
    ],
    included: [
      "Vol aller-retour Casablanca / Errachidia avec la RAM",
      "Transferts aéroport d'Errachidia / hôtel",
      "2 nuits à l'hôtel Kenzi Errachidia 4* et 1 nuit en bivouac 5* à Merzouga",
      "Pension complète les jours 1 et 2",
      "Excursion de 260 km (Errachidia, vallée du Ziz, Erfoud, Rissani, Merzouga) et safari en 4x4 à Merzouga",
      "Balade en dromadaire, soirée tam-tam au bivouac, entrée au musée d'Erfoud",
      "Accompagnement durant tout le voyage"
    ],
    notIncluded: ["Tour en quad (400 DH, en option)"]
  },
  {
    id: "dakhla",
    title: "Dakhla, entre la mer et le désert",
    destination: "Dakhla",
    country: "Maroc",
    duration: "4 jours / 3 nuits",
    days: 4,
    departure: "Départ chaque jeudi de Casablanca, retour le dimanche",
    price: null,
    priceNote: "Prix sur demande",
    currency: "MAD",
    budget: null,
    rythme: 2,
    meals: "Petits-déjeuners inclus",
    traits: { plage: 3, nature: 3, aventure: 2, detente: 2, desert: 2, gastronomie: 1, culture: 0, ville: 0 },
    groups: { couple: 3, amis: 3, famille: 3, solo: 2 },
    image: "assets/img/dakhla-balancoire.jpg",
    gallery: [
      "assets/img/dakhla-lagune.jpg", "assets/img/dakhla-dune-blanche.jpg", "assets/img/dakhla-kitesurf.jpg",
      "assets/img/dakhla-4x4.jpg", "assets/img/dakhla-buggy.jpg", "assets/img/dakhla-chambre.jpg"
    ],
    summary: "Accueil VIP en 4x4, deux safaris entre lagune et désert : Sebkha d'Imlili, plage Porto Rico, source thermale Asmaa, Dune Blanche et plage PK25.",
    highlights: [
      "Accueil VIP à l'aéroport en 4x4",
      "Oasis de la Sebkha d'Imlili et bain à la source thermale Asmaa",
      "La majestueuse Dune Blanche et la plage PK25",
      "Kitesurf, jet ski ou quad sur place (en option)"
    ],
    itinerary: [
      { day: "Jeudi — Arrivée à Dakhla", text: "Vol Casablanca / Dakhla (bagage 23 kg + sac 10 kg), accueil VIP en 4x4, transfert et installation à l'hôtel. Soirée libre en ville." },
      { day: "Vendredi — Safari I", text: "Excursion en 4x4 de 130 km : Sebkha d'Imlili, une oasis de dizaines de poches d'eau abritant des poissons rares, baignade à la plage Porto Rico et bain relaxant à la source thermale Asmaa. Déjeuner libre au Parc des Huîtres (non inclus)." },
      { day: "Samedi — Safari II", text: "La Dune Blanche, baignade à la plage PK25, activités libres possibles (kitesurf, jet ski, quad, à vos frais) et visite de la réserve d'autruches." },
      { day: "Dimanche — Retour", text: "Petit-déjeuner, transfert en 4x4 vers l'aéroport et vol retour Dakhla / Casablanca." }
    ],
    included: [
      "Vol direct Casablanca / Dakhla (23 kg en soute + 10 kg en cabine)",
      "Transferts aéroport / hôtel en 4x4",
      "3 nuits en chambre double ou twin",
      "Petits-déjeuners",
      "Deux excursions sahariennes en 4x4"
    ],
    notIncluded: ["Déjeuners et dîners", "Kitesurf, jet ski, quad"]
  },
  {
    id: "bursa-istanbul",
    title: "Bursa & Istanbul",
    destination: "Bursa · Lac de Sapanca · Istanbul",
    country: "Turquie",
    duration: "9 jours / 8 nuits",
    days: 9,
    departure: "Départ de Casablanca. Prochaines dates sur demande",
    price: 8200,
    priceNote: "à partir de, par personne (formule 3★) · 8 900 MAD en formule 4★",
    currency: "MAD",
    budget: "moyen",
    rythme: 2,
    meals: "Demi-pension à Bursa, petit-déjeuner à Istanbul",
    traits: { culture: 3, ville: 3, detente: 2, gastronomie: 2, nature: 1, aventure: 0, desert: 0, plage: 0 },
    groups: { couple: 3, amis: 3, famille: 3, solo: 2 },
    image: null,
    gallery: [],
    summary: "Bursa, première capitale ottomane, et ses bains thermaux, puis Istanbul : croisière sur le Bosphore, Balat, Pierre Loti, Kadıköy, deux journées libres et du magasinage.",
    highlights: [
      "Hôtel thermal 4* avec spa à Bursa",
      "Escale au lac de Sapanca et aux cascades de Maşukiye",
      "Croisière guidée sur le Bosphore",
      "Guide professionnel arabophone"
    ],
    itinerary: [
      { day: "Jour 1 — Casablanca · Istanbul · Bursa", text: "Envol vers Istanbul, accueil par notre représentant local et transfert à Bursa, au Tiara Thermal Hotel 4*." },
      { day: "Jour 2 — Bursa et détente thermale", text: "Grande Mosquée (Ulu Cami), Tombeau Vert, marché de la soie (Koza Han), dégustation d'İskender kebap, puis sources thermales et spa de l'hôtel." },
      { day: "Jour 3 — Sapanca, Maşukiye, Istanbul", text: "Route vers Istanbul avec arrêt au lac de Sapanca et aux cascades de Maşukiye." },
      { day: "Jour 4 — Bosphore", text: "Croisière guidée sur le Bosphore, puis magasinage à l'Olivium Outlet Center." },
      { day: "Jour 5 — Çamlıca, Ortaköy, Kadıköy", text: "Vue panoramique depuis la colline de Çamlıca, quartier d'Ortaköy et balade à Kadıköy." },
      { day: "Jour 6 — Pierre Loti, Balat", text: "Vue sur la Corne d'Or depuis Pierre Loti, maisons colorées de Balat, puis Venezia Mega Outlet." },
      { day: "Jours 7 et 8 — Journées libres", text: "Sainte-Sophie, Mosquée Bleue, Grand Bazar, Marché aux épices : Istanbul à votre rythme." },
      { day: "Jour 9 — Retour", text: "Temps libre puis transfert à l'aéroport pour le vol retour vers Casablanca." }
    ],
    included: [
      "Billet d'avion aller-retour avec Royal Air Maroc",
      "2 nuits à Bursa en demi-pension (Tiara Thermal Hotel 4*)",
      "6 nuits à Istanbul avec petit-déjeuner (Grand Lara 3* ou The Parma Downtown 4*)",
      "Transferts aéroport, Bursa, Istanbul avec escale à Sapanca",
      "Guide professionnel arabophone et excursions du programme"
    ],
    notIncluded: [],
    notes: [
      "Passeport valide plus de 6 mois à la date du voyage",
      "Acompte de 50 % à la réservation, solde 10 jours avant le départ"
    ]
  }
];
