(function () {
  "use strict";

  var TRIPS = window.TRIPS || [];
  var AGENCY = window.AGENCY || {};
  var BASE = window.SITE_BASE || "";           // "../" sur les pages de voyage
  function asset(p) { return BASE + p; }
  function tripUrl(t, chosen) { return BASE + "voyages/" + t.id + ".html" + (chosen ? "?choix=1" : ""); }
  var PREF_KEY = "cv-preferences";

  var TRAIT_LABELS = {
    desert: "le désert et les dunes",
    plage: "la plage et la mer",
    culture: "la culture et le patrimoine",
    ville: "la ville et le magasinage",
    detente: "la détente",
    aventure: "l'aventure",
    nature: "la nature et les paysages",
    gastronomie: "la gastronomie"
  };
  var GROUP_LABELS = { couple: "en couple", amis: "entre amis", famille: "en famille", solo: "en solo" };
  var RYTHME_LABELS = { 1: "tranquille", 2: "équilibré", 3: "bien rempli" };

  // ---------- Helpers ----------
  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtPrice(trip) {
    if (trip.price == null) return '<span class="price">Prix sur demande</span>';
    var n = trip.price.toLocaleString("fr-CA");
    return '<span class="price">' + n + " " + esc(trip.currency) + "<small>" + esc(trip.priceNote) + "</small></span>";
  }
  function thumb(trip, extraClass) {
    var cls = "thumb" + (extraClass ? " " + extraClass : "");
    var tag = '<span class="tag">' + esc(trip.country) + " · " + esc(trip.duration) + "</span>";
    if (!trip.image) return '<div class="' + cls + ' placeholder">' + tag + esc(trip.title) + "</div>";
    return '<div class="' + cls + '" style="background-image:url(\'' + esc(asset(trip.image)) + '\')" role="img" aria-label="' + esc(trip.title) + '">' + tag + "</div>";
  }

  // ---------- Contact ----------
  function mailtoLink(trip, answers) {
    var a = AGENCY.agent || {};
    if (!a.email) return null;
    var subject = trip ? "Demande d'information : " + trip.title : "Demande d'information Compass Voyage";
    var body = "Bonjour,\n\n";
    body += trip
      ? "Le forfait « " + trip.title + " » (" + trip.duration + ") m'intéresse. Pourriez-vous me donner les prochaines dates et le prix ?\n"
      : "J'aimerais avoir des informations sur vos voyages.\n";
    if (answers && answers.length) body += "\nMes préférences : " + answers.join(", ") + "\n";
    body += "\nNombre de voyageurs :\nDates souhaitées :\nTéléphone :\n\nMerci !";
    return "mailto:" + a.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  function contactLines(trip, answers) {
    var a = AGENCY.agent || {};
    var out = [];
    var m = mailtoLink(trip, answers);
    if (m) out.push('<a href="' + esc(m) + '"><span class="ic">✉</span>' + esc(a.email) + "</a>");
    if (a.phone) out.push('<a href="tel:' + esc(a.phone.replace(/[^+\d]/g, "")) + '"><span class="ic">☎</span>' + esc(a.phone) + "</a>");
    if (a.whatsapp) {
      var txt = trip ? "Bonjour, le forfait « " + trip.title + " » m'intéresse." : "Bonjour, j'aimerais des informations sur vos voyages.";
      out.push('<a href="https://wa.me/' + esc(a.whatsapp) + "?text=" + encodeURIComponent(txt) + '" target="_blank" rel="noopener"><span class="ic">💬</span>WhatsApp</a>');
    }
    return out.join("");
  }
  document.querySelectorAll("[data-contact]").forEach(function (n) { n.innerHTML = contactLines(null); });

  var cardsEl = document.getElementById("cards");
  if (cardsEl) initHome();
  var tripRoot = document.getElementById("trip-page");
  if (tripRoot) renderTripPage(tripRoot);

  function initHome() {
  // ---------- Catalogue ----------
  function renderCards(filter) {
    cardsEl.innerHTML = "";
    TRIPS.filter(function (t) {
      if (!filter || filter === "all") return true;
      if (filter === "court") return t.days <= 5;
      return (t.traits[filter] || 0) >= 2;
    }).forEach(function (t) {
      var c = el("article", { class: "card" });
      c.innerHTML = thumb(t) +
        '<div class="card-body">' +
        '<span class="card-meta">' + esc(t.destination) + "</span>" +
        "<h3>" + esc(t.title) + "</h3>" +
        "<p>" + esc(t.summary) + "</p>" +
        '<div class="card-foot">' + fmtPrice(t) +
        '<a class="btn btn-red" href="' + esc(tripUrl(t)) + '">Découvrir</a></div></div>';
      cardsEl.appendChild(c);
    });
  }
  document.getElementById("filter-bar").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-filter]");
    if (!b) return;
    this.querySelectorAll("button").forEach(function (x) { x.classList.toggle("active", x === b); });
    renderCards(b.dataset.filter);
  });
  renderCards("all");

  // ---------- Questionnaire ----------
  var form = document.getElementById("finder-form");
  form.addEventListener("click", function (e) {
    var b = e.target.closest(".chips button");
    if (!b) return;
    var group = b.parentElement;
    var multi = group.dataset.multi === "true";
    var on = b.getAttribute("aria-pressed") === "true";
    if (!multi) group.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
    b.setAttribute("aria-pressed", on && multi ? "false" : "true");
    if (on && !multi) b.setAttribute("aria-pressed", "false");
  });
  form.querySelectorAll(".chips button").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });

  function readAnswers() {
    var a = {};
    form.querySelectorAll(".chips").forEach(function (g) {
      var vals = Array.prototype.map.call(g.querySelectorAll('button[aria-pressed="true"]'), function (b) { return b.dataset.value; });
      a[g.dataset.name] = g.dataset.multi === "true" ? vals : (vals[0] || null);
    });
    return a;
  }
  function answerSummary() {
    return Array.prototype.map.call(form.querySelectorAll('.chips button[aria-pressed="true"]'), function (b) {
      return b.textContent.replace(/^[^\wÀ-ÿ]+/, "").trim();
    });
  }

  // Moteur de recommandation : score pondéré 0-100, calculé entièrement dans le navigateur.
  function scoreTrip(t, a) {
    var total = 0, weights = 0, reasons = [];

    if (a.envies && a.envies.length) {
      var sum = 0, hits = [];
      a.envies.forEach(function (k) {
        var v = t.traits[k] || 0;
        sum += v;
        if (v >= 2) hits.push(TRAIT_LABELS[k]);
      });
      total += 50 * (sum / (3 * a.envies.length));
      weights += 50;
      if (hits.length) reasons.push("Idéal si vous aimez " + hits.join(", "));
    }

    if (a.duree && a.duree !== "any") {
      var fit = a.duree === "court" ? (t.days <= 5 ? 1 : 0.2) : (t.days >= 7 ? 1 : 0.3);
      total += 15 * fit; weights += 15;
      if (fit === 1) reasons.push("Durée adaptée : " + t.duration);
    }

    if (a.budget && a.budget !== "any") {
      var order = { eco: 1, moyen: 2, confort: 3 };
      var bf;
      if (!t.budget) bf = 0.6;
      else {
        var diff = order[t.budget] - order[a.budget];
        bf = diff <= 0 ? 1 : diff === 1 ? 0.35 : 0;
      }
      total += 15 * bf; weights += 15;
      if (t.budget && bf === 1) reasons.push("Dans votre budget");
      if (!t.budget) reasons.push("Prix sur demande auprès de votre conseiller");
    }

    if (a.rythme) {
      var r = parseInt(a.rythme, 10);
      var rf = 1 - Math.abs(r - t.rythme) / 2;
      total += 10 * rf; weights += 10;
      if (rf === 1) reasons.push("Rythme " + RYTHME_LABELS[t.rythme]);
    }

    if (a.groupe) {
      var gf = (t.groups[a.groupe] || 0) / 3;
      total += 10 * gf; weights += 10;
      if (gf === 1) reasons.push("Parfait pour voyager " + GROUP_LABELS[a.groupe]);
    }

    return { trip: t, score: weights ? Math.round((total / weights) * 100) : 0, reasons: reasons };
  }

  var resultsEl = document.getElementById("results");
  var lastAnswers = [];
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var a = readAnswers();
    var old = form.querySelector(".form-error");
    if (old) old.remove();
    var answered = (a.envies && a.envies.length) || a.duree || a.budget || a.rythme || a.groupe;
    if (!answered) {
      form.querySelector(".finder-actions").insertAdjacentHTML("afterend", '<p class="form-error">Choisissez au moins une réponse pour voir vos recommandations.</p>');
      return;
    }
    lastAnswers = answerSummary();
    try { sessionStorage.setItem(PREF_KEY, JSON.stringify(lastAnswers)); } catch (err) {}
    var ranked = TRIPS.map(function (t) { return scoreTrip(t, a); }).sort(function (x, y) { return y.score - x.score; });
    resultsEl.hidden = false;
    resultsEl.innerHTML = "<h3>Nos recommandations pour vous</h3>";
    var list = el("div", { class: "result-list" });
    ranked.forEach(function (r, i) {
      var t = r.trip;
      var item = el("article", { class: "result" + (i === 0 ? " top" : "") });
      item.innerHTML = thumb(t) +
        '<div class="result-body">' +
        "<h4>" + esc(t.title) + (i === 0 ? '<span class="badge">Meilleur choix</span>' : "") + "</h4>" +
        '<div class="match">Correspondance : ' + r.score + " %</div>" +
        '<div class="meter"><span style="width:' + r.score + '%"></span></div>' +
        (r.reasons.length ? '<ul class="reasons"><li>' + r.reasons.map(esc).join("</li><li>") + "</li></ul>" : "") +
        "</div>" +
        '<div class="result-cta"><a class="btn ' + (i === 0 ? "btn-red" : "btn-outline") + '" href="' + esc(tripUrl(t, true)) + '">Choisir ce voyage</a></div>';
      list.appendChild(item);
    });
    resultsEl.appendChild(list);
    resultsEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  form.addEventListener("reset", function () {
    form.querySelectorAll(".chips button").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
    resultsEl.hidden = true; resultsEl.innerHTML = ""; lastAnswers = [];
    try { sessionStorage.removeItem(PREF_KEY); } catch (err) {}
    var err = form.querySelector(".form-error"); if (err) err.remove();
  });

  }

  // ---------- Page d'un voyage ----------
  function renderTripPage(root) {
    var t = TRIPS.filter(function (x) { return x.id === root.dataset.trip; })[0];
    if (!t) { root.innerHTML = '<div class="trip-wrap"><h2>Voyage introuvable</h2><p><a href="' + BASE + 'index.html#forfaits">Voir tous nos forfaits</a></p></div>'; return; }
    var chosen = /[?&]choix=1/.test(location.search);
    var answers = [];
    try { answers = JSON.parse(sessionStorage.getItem(PREF_KEY) || "[]") || []; } catch (err) {}
    document.title = t.title + " · Compass Voyage";
    var list = function (arr) { return "<ul><li>" + arr.map(esc).join("</li><li>") + "</li></ul>"; };
    var cta =
      '<div class="cta-box" id="reserver">' +
      "<h3>" + (chosen ? "Excellent choix ! Contactez votre conseiller" : "Ce voyage vous intéresse ?") + "</h3>" +
      "<p>Pour connaître les prochaines dates, confirmer le prix et réserver « " + esc(t.title) + " », contactez votre conseiller Compass Voyage. Votre courriel est prérempli avec le nom du forfait" + (answers.length ? " et vos préférences" : "") + ".</p>" +
      '<div class="contact-lines">' + contactLines(t, answers) + "</div></div>";
    var others = TRIPS.filter(function (x) { return x.id !== t.id; });

    root.innerHTML =
      thumb(t, "trip-hero") +
      '<div class="trip-wrap">' +
      '<p class="crumbs"><a href="' + BASE + 'index.html#forfaits">← Tous nos forfaits</a></p>' +
      (chosen ? cta : "") +
      '<div class="trip-grid"><div class="trip-main">' +
      '<p class="eyebrow">' + esc(t.destination) + " · " + esc(t.country) + "</p>" +
      "<h1>" + esc(t.title) + "</h1>" +
      '<p class="lead-dark">' + esc(t.summary) + "</p>" +
      (t.gallery && t.gallery.length ? '<div class="gallery">' + t.gallery.map(function (g) { return '<img src="' + esc(asset(g)) + '" alt="" loading="lazy">'; }).join("") + "</div>" : "") +
      "<h2>Les temps forts</h2>" + list(t.highlights) +
      "<h2>Programme</h2>" +
      '<ol class="timeline">' + t.itinerary.map(function (d) { return "<li><b>" + esc(d.day) + "</b>" + esc(d.text) + "</li>"; }).join("") + "</ol>" +
      '<div class="two-col"><div><h2>Inclus</h2>' + list(t.included) + "</div>" +
      (t.notIncluded && t.notIncluded.length ? "<div><h2>Non inclus</h2>" + list(t.notIncluded) + "</div>" : "<div></div>") + "</div>" +
      (t.notes && t.notes.length ? "<h2>À savoir</h2>" + list(t.notes) : "") +
      "</div>" +
      '<aside class="trip-side"><div class="side-card">' +
      "<div>" + fmtPrice(t) + "</div>" +
      '<dl><dt>Durée</dt><dd>' + esc(t.duration) + "</dd><dt>Départ</dt><dd>" + esc(t.departure) + "</dd><dt>Repas</dt><dd>" + esc(t.meals) + "</dd><dt>Rythme</dt><dd>" + esc(RYTHME_LABELS[t.rythme]) + "</dd></dl>" +
      '<a class="btn btn-red" href="#reserver" style="width:100%;text-align:center">Je suis intéressé·e</a>' +
      "</div></aside></div>" +
      (chosen ? "" : cta) +
      (others.length ? '<h2 class="others-title">Vous aimerez aussi</h2><div class="cards">' + others.map(function (o) {
        return '<article class="card">' + thumb(o) + '<div class="card-body"><span class="card-meta">' + esc(o.destination) + "</span><h3>" + esc(o.title) + "</h3><p>" + esc(o.summary) + '</p><div class="card-foot">' + fmtPrice(o) + '<a class="btn btn-red" href="' + esc(tripUrl(o)) + '">Découvrir</a></div></div></article>';
      }).join("") + "</div>" : "") +
      "</div>";
    if (chosen) window.scrollTo(0, 0);
  }

  // ---------- Menu mobile ----------
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") nav.classList.remove("open"); });
})();
