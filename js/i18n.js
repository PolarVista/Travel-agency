/*
 * Compass Voyage — French / English.
 * The French text of the pages stays in the HTML (data-i18n="key") and is read
 * at load time; the English text is below. STR holds the text that app.js builds.
 * The chosen language is kept in localStorage ("cv-lang"); ?lang=en or ?lang=fr
 * in the address also sets it.
 */
(function () {
  "use strict";
  var LANG_KEY = "cv-lang";

  var EN = {
    "meta.title": "Compass Voyage · Travel agency",
    "meta.description": "Compass Voyage: organized trips in Morocco and beyond, flights, Umrah & Hajj. Find the trip that suits you.",
    "nav.home": "Compass Voyage, home",
    "nav.finder": "Find my trip",
    "nav.packages": "Our packages",
    "nav.services": "Services",
    "nav.contact": "Contact",
    "hero.eyebrow": "Travel agency",
    "hero.title": "Morocco and the world,<br>made to measure",
    "hero.lead": "Sahara dunes, the Dakhla lagoon, the shores of the Bosphorus: tell us what you dream of, and we'll suggest the trip that suits you.",
    "hero.cta1": "Find my trip",
    "hero.cta2": "See the packages",
    "finder.eyebrow": "Personalized recommendation",
    "finder.title": "Which trip is right for you?",
    "finder.intro": "Answer a few questions and we'll rank our packages by what you're looking for.",
    "q1": "1. What draws you?",
    "q1.hint": "(choose as many as you like)",
    "opt.desert": "🏜️ Desert & dunes",
    "opt.plage": "🏖️ Beach & sea",
    "opt.culture": "🕌 Culture & heritage",
    "opt.ville": "🏙️ City & shopping",
    "opt.detente": "♨️ Relaxation & wellness",
    "opt.aventure": "🚙 Adventure & thrills",
    "opt.nature": "🌿 Nature & scenery",
    "opt.gastronomie": "🍵 Food",
    "q2": "2. How long are you going for?",
    "opt.court": "A long weekend (3-4 days)",
    "opt.long": "A week or more",
    "opt.anyDuree": "No preference",
    "q3": "3. Your budget per person?",
    "opt.eco": "Under 6,000 MAD",
    "opt.moyen": "6,000 to 9,000 MAD",
    "opt.confort": "Over 9,000 MAD",
    "opt.anyBudget": "Not sure yet",
    "q4": "4. What pace do you prefer?",
    "opt.r1": "Relaxed",
    "opt.r2": "Balanced",
    "opt.r3": "Packed",
    "q5": "5. Who are you travelling with?",
    "opt.couple": "As a couple",
    "opt.amis": "With friends",
    "opt.famille": "With family",
    "opt.solo": "Solo",
    "finder.submit": "See my recommendations",
    "finder.reset": "Start over",
    "pk.eyebrow": "Our packages",
    "pk.title": "Organized trips",
    "pk.intro": "Flights, accommodation, transfers and excursions in a single package.",
    "f.all": "All",
    "f.desert": "Desert",
    "f.plage": "Beach",
    "f.culture": "Culture",
    "f.court": "Short trips",
    "sv.eyebrow": "Our services",
    "sv.title": "One contact for your whole trip",
    "sv.flights": "Flights",
    "sv.flights.text": "Your advisor finds and books your flights, including getting to your package's departure point.",
    "sv.omra": "Umrah & Hajj",
    "sv.omra.text": "Support to prepare your pilgrimage. Contact us for upcoming departures.",
    "sv.tours": "Organized trips",
    "sv.tours.text": "Turnkey tours in Morocco and abroad, with our partners on the ground.",
    "ct.eyebrow": "Let's talk about your trip",
    "ct.title": "Contact your advisor",
    "ct.text": "A question, a quote or a booking? Write to your advisor.",
    "ft.services": "Flights · Umrah & Hajj · Organized trips",
    "ft.note": "Prices are in Moroccan dirhams (MAD), per person, departing from Casablanca, and may change. Your advisor confirms the price and availability before any booking."
  };

  // Text built by app.js. {x} marks a value filled in at run time.
  var STR = {
    fr: {
      // Réponses du questionnaire, pour le courriel envoyé depuis une page de voyage.
      "opt.desert": "🏜️ Désert & dunes",
      "opt.plage": "🏖️ Plage & mer",
      "opt.culture": "🕌 Culture & patrimoine",
      "opt.ville": "🏙️ Ville & magasinage",
      "opt.detente": "♨️ Détente & bien-être",
      "opt.aventure": "🚙 Aventure & sensations",
      "opt.nature": "🌿 Nature & paysages",
      "opt.gastronomie": "🍵 Gastronomie",
      "opt.court": "Un long week-end (3-4 jours)",
      "opt.long": "Une semaine ou plus",
      "opt.anyDuree": "Peu importe",
      "opt.eco": "Moins de 6 000 MAD",
      "opt.moyen": "6 000 à 9 000 MAD",
      "opt.confort": "Plus de 9 000 MAD",
      "opt.anyBudget": "Je ne sais pas encore",
      "opt.r1": "Tranquille",
      "opt.r2": "Équilibré",
      "opt.r3": "Bien rempli",
      "opt.couple": "En couple",
      "opt.amis": "Entre amis",
      "opt.famille": "En famille",
      "opt.solo": "Seul·e",
      "price.onRequest": "Prix sur demande",
      "card.discover": "Découvrir",
      "finder.error": "Choisissez au moins une réponse pour voir vos recommandations.",
      "res.title": "Nos recommandations pour vous",
      "res.best": "Meilleur choix",
      "res.match": "Correspondance : {x} %",
      "res.choose": "Choisir ce voyage",
      "why.envies": "Idéal si vous aimez {x}",
      "why.duree": "Durée adaptée : {x}",
      "why.budget": "Dans votre budget",
      "why.noPrice": "Prix sur demande auprès de votre conseiller",
      "why.rythme": "Rythme {x}",
      "why.groupe": "Parfait pour voyager {x}",
      "trait.desert": "le désert et les dunes",
      "trait.plage": "la plage et la mer",
      "trait.culture": "la culture et le patrimoine",
      "trait.ville": "la ville et le magasinage",
      "trait.detente": "la détente",
      "trait.aventure": "l'aventure",
      "trait.nature": "la nature et les paysages",
      "trait.gastronomie": "la gastronomie",
      "group.couple": "en couple",
      "group.amis": "entre amis",
      "group.famille": "en famille",
      "group.solo": "en solo",
      "pace.1": "tranquille",
      "pace.2": "équilibré",
      "pace.3": "bien rempli",
      "trip.notFound": "Voyage introuvable",
      "trip.all": "Voir tous nos forfaits",
      "trip.crumb": "← Tous nos forfaits",
      "cta.chosen": "Excellent choix ! Contactez votre conseiller",
      "cta.default": "Ce voyage vous intéresse ?",
      "cta.text": "Pour connaître les prochaines dates, confirmer le prix et réserver « {x} », contactez votre conseiller Compass Voyage. Votre courriel est prérempli avec le nom du forfait{p}.",
      "cta.prefs": " et vos préférences",
      "h.highlights": "Les temps forts",
      "h.program": "Programme",
      "h.included": "Inclus",
      "h.notIncluded": "Non inclus",
      "h.notes": "À savoir",
      "h.others": "Vous aimerez aussi",
      "side.duration": "Durée",
      "side.departure": "Départ",
      "side.meals": "Repas",
      "side.pace": "Rythme",
      "side.interested": "Je suis intéressé·e",
      "mail.subjectTrip": "Demande d'information : {x}",
      "mail.subject": "Demande d'information Compass Voyage",
      "mail.hello": "Bonjour,",
      "mail.trip": "Le forfait « {x} » ({d}) m'intéresse. Pourriez-vous me donner les prochaines dates et le prix ?",
      "mail.generic": "J'aimerais avoir des informations sur vos voyages.",
      "mail.prefs": "Mes préférences : {x}",
      "mail.fields": "Nombre de voyageurs :\nDates souhaitées :\nTéléphone :",
      "mail.thanks": "Merci !",
      "wa.trip": "Bonjour, le forfait « {x} » m'intéresse.",
      "wa.generic": "Bonjour, j'aimerais des informations sur vos voyages."
    },
    en: {
      "price.onRequest": "Price on request",
      "card.discover": "Discover",
      "finder.error": "Pick at least one answer to see your recommendations.",
      "res.title": "Our recommendations for you",
      "res.best": "Best match",
      "res.match": "Match: {x}%",
      "res.choose": "Choose this trip",
      "why.envies": "Ideal if you love {x}",
      "why.duree": "Right length: {x}",
      "why.budget": "Within your budget",
      "why.noPrice": "Price on request from your advisor",
      "why.rythme": "Pace: {x}",
      "why.groupe": "Perfect for travelling {x}",
      "trait.desert": "the desert and dunes",
      "trait.plage": "the beach and the sea",
      "trait.culture": "culture and heritage",
      "trait.ville": "the city and shopping",
      "trait.detente": "relaxation",
      "trait.aventure": "adventure",
      "trait.nature": "nature and scenery",
      "trait.gastronomie": "food",
      "group.couple": "as a couple",
      "group.amis": "with friends",
      "group.famille": "with family",
      "group.solo": "solo",
      "pace.1": "relaxed",
      "pace.2": "balanced",
      "pace.3": "packed",
      "trip.notFound": "Trip not found",
      "trip.all": "See all our packages",
      "trip.crumb": "← All our packages",
      "cta.chosen": "Great choice! Contact your advisor",
      "cta.default": "Interested in this trip?",
      "cta.text": "To get the next dates, confirm the price and book “{x}”, contact your Compass Voyage advisor. Your email is pre-filled with the package name{p}.",
      "cta.prefs": " and your preferences",
      "h.highlights": "Highlights",
      "h.program": "Itinerary",
      "h.included": "Included",
      "h.notIncluded": "Not included",
      "h.notes": "Good to know",
      "h.others": "You may also like",
      "side.duration": "Length",
      "side.departure": "Departure",
      "side.meals": "Meals",
      "side.pace": "Pace",
      "side.interested": "I'm interested",
      "mail.subjectTrip": "Information request: {x}",
      "mail.subject": "Compass Voyage information request",
      "mail.hello": "Hello,",
      "mail.trip": "I'm interested in the “{x}” package ({d}). Could you tell me the next dates and the price?",
      "mail.generic": "I'd like some information about your trips.",
      "mail.prefs": "My preferences: {x}",
      "mail.fields": "Number of travellers:\nPreferred dates:\nPhone:",
      "mail.thanks": "Thank you!",
      "wa.trip": "Hello, I'm interested in the “{x}” package.",
      "wa.generic": "Hello, I'd like some information about your trips."
    }
  };

  // French text of the page, read once from the HTML.
  var FR = {};
  document.querySelectorAll("[data-i18n]").forEach(function (n) {
    var k = n.getAttribute("data-i18n");
    if (!(k in FR)) FR[k] = n.innerHTML;
  });
  document.querySelectorAll("[data-i18n-attr]").forEach(function (n) {
    n.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
      var p = pair.split(":"); var attr = p[0].trim(), k = (p[1] || "").trim();
      if (k && !(k in FR)) FR[k] = n.getAttribute(attr) || "";
    });
  });

  var DICT = {
    fr: Object.assign({}, STR.fr, FR),
    en: Object.assign({}, STR.en, EN)
  };

  function pickInitial() {
    var m = /[?&]lang=(fr|en)\b/.exec(location.search);
    if (m) return m[1];
    try { var saved = localStorage.getItem(LANG_KEY); if (saved === "fr" || saved === "en") return saved; } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "fr";
    return /^fr/i.test(nav) ? "fr" : "en";
  }

  var lang = pickInitial();
  var listeners = [];

  function t(key, vars) {
    var s = DICT[lang][key];
    if (s == null) s = DICT.fr[key];
    if (s == null) s = key;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.split("{" + v + "}").join(vars[v]); });
    return s;
  }

  function apply() {
    document.documentElement.lang = lang === "fr" ? "fr-CA" : "en-CA";
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var v = DICT[lang][n.getAttribute("data-i18n")];
      if (v != null) n.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (n) {
      n.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":"); var attr = p[0].trim(), k = (p[1] || "").trim();
        var v = DICT[lang][k];
        if (k && v != null) n.setAttribute(attr, v);
      });
    });
    document.querySelectorAll(".lang-switch button[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  function set(next) {
    if (next !== "fr" && next !== "en") return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    apply();
    listeners.forEach(function (fn) { fn(lang); });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".lang-switch button[data-lang]");
    if (b) set(b.getAttribute("data-lang"));
  });

  window.I18N = {
    get lang() { return lang; },
    t: t,
    set: set,
    onChange: function (fn) { listeners.push(fn); }
  };

  apply();
})();
