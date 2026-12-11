(function () {
  "use strict";

  var TRIPS = window.TRIPS || [];
  var TRIPS_EN = window.TRIPS_EN || {};
  var AGENCY = window.AGENCY || {};
  var I18N = window.I18N || { lang: "fr", t: function (k) { return k; }, onChange: function () {} };
  var t = I18N.t;
  var BASE = window.SITE_BASE || "";           // "../" sur les pages de voyage
  function asset(p) { return BASE + p; }
  function tripUrl(trip, chosen) { return BASE + "voyages/" + trip.id + ".html" + (chosen ? "?choix=1" : ""); }
  var PREF_KEY = "cv-preferences";

  // Texte du forfait dans la langue choisie (le français sert de repli).
  function loc(trip) {
    if (I18N.lang !== "en" || !TRIPS_EN[trip.id]) return trip;
    return Object.assign({}, trip, TRIPS_EN[trip.id]);
  }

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
    if (trip.price == null) return '<span class="price">' + esc(t("price.onRequest")) + "</span>";
    var n = trip.price.toLocaleString(I18N.lang === "en" ? "en-CA" : "fr-CA");
    return '<span class="price">' + n + " " + esc(trip.currency) + "<small>" + esc(trip.priceNote) + "</small></span>";
  }
  function thumb(trip, extraClass) {
    var cls = "thumb" + (extraClass ? " " + extraClass : "");
    var tag = '<span class="tag">' + esc(trip.country) + " · " + esc(trip.duration) + "</span>";
    if (!trip.image) return '<div class="' + cls + ' placeholder">' + tag + esc(trip.title) + "</div>";
    return '<div class="' + cls + '" style="background-image:url(\'' + esc(asset(trip.image)) + '\')" role="img" aria-label="' + esc(trip.title) + '">' + tag + "</div>";
  }
  function card(trip) {
    var x = loc(trip);
    return '<article class="card">' + thumb(x) +
      '<div class="card-body">' +
      '<span class="card-meta">' + esc(x.destination) + "</span>" +
      "<h3>" + esc(x.title) + "</h3>" +
      "<p>" + esc(x.summary) + "</p>" +
      '<div class="card-foot">' + fmtPrice(x) +
      '<a class="btn btn-red" href="' + esc(tripUrl(x)) + '">' + esc(t("card.discover")) + "</a></div></div></article>";
  }

  // Préférences : on garde les clés des réponses, pour les afficher dans la langue choisie.
  function readPrefs() {
    try { var v = JSON.parse(sessionStorage.getItem(PREF_KEY) || "[]"); return Array.isArray(v) ? v : []; } catch (err) { return []; }
  }
  function prefLabels(keys) {
    return keys.map(function (k) { return String(t(k)).replace(/^[^\wÀ-ÿ]+/, "").trim(); });
  }

  // ---------- Contact ----------
  function mailtoLink(trip, prefKeys) {
    var a = AGENCY.agent || {};
    if (!a.email) return null;
    var subject = trip ? t("mail.subjectTrip", { x: trip.title }) : t("mail.subject");
    var body = t("mail.hello") + "\n\n";
    body += (trip ? t("mail.trip", { x: trip.title, d: trip.duration }) : t("mail.generic")) + "\n";
    if (prefKeys && prefKeys.length) body += "\n" + t("mail.prefs", { x: prefLabels(prefKeys).join(", ") }) + "\n";
    body += "\n" + t("mail.fields") + "\n\n" + t("mail.thanks");
    return "mailto:" + a.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  function contactLines(trip, prefKeys) {
    var a = AGENCY.agent || {};
    var out = [];
    var m = mailtoLink(trip, prefKeys);
    if (m) out.push('<a href="' + esc(m) + '"><span class="ic">✉</span>' + esc(a.email) + "</a>");
    if (a.phone) out.push('<a href="tel:' + esc(a.phone.replace(/[^+\d]/g, "")) + '"><span class="ic">☎</span>' + esc(a.phone) + "</a>");
    if (a.whatsapp) {
      var txt = trip ? t("wa.trip", { x: trip.title }) : t("wa.generic");
      out.push('<a href="https://wa.me/' + esc(a.whatsapp) + "?text=" + encodeURIComponent(txt) + '" target="_blank" rel="noopener"><span class="ic">💬</span>WhatsApp</a>');
    }
    return out.join("");
  }
  function renderContact() {
    document.querySelectorAll("[data-contact]").forEach(function (n) { n.innerHTML = contactLines(null); });
  }
  renderContact();
  I18N.onChange(renderContact);

  var cardsEl = document.getElementById("cards");
  if (cardsEl) initHome();
  var tripRoot = document.getElementById("trip-page");
  if (tripRoot) {
    renderTripPage(tripRoot);
    I18N.onChange(function () { renderTripPage(tripRoot, true); });
  }

  function initHome() {
    // ---------- Catalogue ----------
    var currentFilter = "all";
    function renderCards(filter) {
      currentFilter = filter || "all";
      cardsEl.innerHTML = TRIPS.filter(function (x) {
        if (currentFilter === "all") return true;
        if (currentFilter === "court") return x.days <= 5;
        return (x.traits[currentFilter] || 0) >= 2;
      }).map(card).join("");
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
      b.setAttribute("aria-pressed", on ? "false" : "true");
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
    function answerKeys() {
      return Array.prototype.map.call(form.querySelectorAll('.chips button[aria-pressed="true"]'), function (b) {
        return b.getAttribute("data-i18n");
      });
    }

    // Moteur de recommandation : score pondéré 0-100, calculé entièrement dans le navigateur.
    function scoreTrip(trip, a) {
      var x = loc(trip);
      var total = 0, weights = 0, reasons = [];

      if (a.envies && a.envies.length) {
        var sum = 0, hits = [];
        a.envies.forEach(function (k) {
          var v = trip.traits[k] || 0;
          sum += v;
          if (v >= 2) hits.push(t("trait." + k));
        });
        total += 50 * (sum / (3 * a.envies.length));
        weights += 50;
        if (hits.length) reasons.push(t("why.envies", { x: hits.join(", ") }));
      }

      if (a.duree && a.duree !== "any") {
        var fit = a.duree === "court" ? (trip.days <= 5 ? 1 : 0.2) : (trip.days >= 7 ? 1 : 0.3);
        total += 15 * fit; weights += 15;
        if (fit === 1) reasons.push(t("why.duree", { x: x.duration }));
      }

      if (a.budget && a.budget !== "any") {
        var order = { eco: 1, moyen: 2, confort: 3 };
        var bf;
        if (!trip.budget) bf = 0.6;
        else {
          var diff = order[trip.budget] - order[a.budget];
          bf = diff <= 0 ? 1 : diff === 1 ? 0.35 : 0;
        }
        total += 15 * bf; weights += 15;
        if (trip.budget && bf === 1) reasons.push(t("why.budget"));
        if (!trip.budget) reasons.push(t("why.noPrice"));
      }

      if (a.rythme) {
        var r = parseInt(a.rythme, 10);
        var rf = 1 - Math.abs(r - trip.rythme) / 2;
        total += 10 * rf; weights += 10;
        if (rf === 1) reasons.push(t("why.rythme", { x: t("pace." + trip.rythme) }));
      }

      if (a.groupe) {
        var gf = (trip.groups[a.groupe] || 0) / 3;
        total += 10 * gf; weights += 10;
        if (gf === 1) reasons.push(t("why.groupe", { x: t("group." + a.groupe) }));
      }

      return { trip: x, score: weights ? Math.round((total / weights) * 100) : 0, reasons: reasons };
    }

    var resultsEl = document.getElementById("results");
    var lastAnswers = null;

    function renderResults(a) {
      var ranked = TRIPS.map(function (x) { return scoreTrip(x, a); }).sort(function (p, q) { return q.score - p.score; });
      resultsEl.hidden = false;
      resultsEl.innerHTML = "<h3>" + esc(t("res.title")) + "</h3>";
      var list = el("div", { class: "result-list" });
      ranked.forEach(function (r, i) {
        var x = r.trip;
        var item = el("article", { class: "result" + (i === 0 ? " top" : "") });
        item.innerHTML = thumb(x) +
          '<div class="result-body">' +
          "<h4>" + esc(x.title) + (i === 0 ? '<span class="badge">' + esc(t("res.best")) + "</span>" : "") + "</h4>" +
          '<div class="match">' + esc(t("res.match", { x: r.score })) + "</div>" +
          '<div class="meter"><span style="width:' + r.score + '%"></span></div>' +
          (r.reasons.length ? '<ul class="reasons"><li>' + r.reasons.map(esc).join("</li><li>") + "</li></ul>" : "") +
          "</div>" +
          '<div class="result-cta"><a class="btn ' + (i === 0 ? "btn-red" : "btn-outline") + '" href="' + esc(tripUrl(x, true)) + '">' + esc(t("res.choose")) + "</a></div>";
        list.appendChild(item);
      });
      resultsEl.appendChild(list);
    }

    function clearError() {
      var old = form.querySelector(".form-error");
      if (old) old.remove();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var a = readAnswers();
      clearError();
      var answered = (a.envies && a.envies.length) || a.duree || a.budget || a.rythme || a.groupe;
      if (!answered) {
        form.querySelector(".finder-actions").insertAdjacentHTML("afterend", '<p class="form-error" data-i18n="finder.error">' + esc(t("finder.error")) + "</p>");
        return;
      }
      lastAnswers = a;
      try { sessionStorage.setItem(PREF_KEY, JSON.stringify(answerKeys())); } catch (err) {}
      renderResults(a);
      if (resultsEl.scrollIntoView) resultsEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    form.addEventListener("reset", function () {
      form.querySelectorAll(".chips button").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      resultsEl.hidden = true; resultsEl.innerHTML = ""; lastAnswers = null;
      try { sessionStorage.removeItem(PREF_KEY); } catch (err) {}
      clearError();
    });

    I18N.onChange(function () {
      renderCards(currentFilter);
      if (lastAnswers) renderResults(lastAnswers);
    });
  }

  // ---------- Page d'un voyage ----------
  function renderTripPage(root, keepScroll) {
    var base = TRIPS.filter(function (x) { return x.id === root.dataset.trip; })[0];
    if (!base) { root.innerHTML = '<div class="trip-wrap"><h2>' + esc(t("trip.notFound")) + '</h2><p><a href="' + BASE + 'index.html#forfaits">' + esc(t("trip.all")) + "</a></p></div>"; return; }
    var x = loc(base);
    var chosen = /[?&]choix=1/.test(location.search);
    var prefs = readPrefs();
    document.title = x.title + " · Compass Voyage";
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", x.summary);
    var list = function (arr) { return "<ul><li>" + arr.map(esc).join("</li><li>") + "</li></ul>"; };
    var cta =
      '<div class="cta-box" id="reserver">' +
      "<h3>" + esc(chosen ? t("cta.chosen") : t("cta.default")) + "</h3>" +
      "<p>" + esc(t("cta.text", { x: x.title, p: prefs.length ? t("cta.prefs") : "" })) + "</p>" +
      '<div class="contact-lines">' + contactLines(x, prefs) + "</div></div>";
    var others = TRIPS.filter(function (o) { return o.id !== base.id; });

    root.innerHTML =
      thumb(x, "trip-hero") +
      '<div class="trip-wrap">' +
      '<p class="crumbs"><a href="' + BASE + 'index.html#forfaits">' + esc(t("trip.crumb")) + "</a></p>" +
      (chosen ? cta : "") +
      '<div class="trip-grid"><div class="trip-main">' +
      '<p class="eyebrow">' + esc(x.destination) + " · " + esc(x.country) + "</p>" +
      "<h1>" + esc(x.title) + "</h1>" +
      '<p class="lead-dark">' + esc(x.summary) + "</p>" +
      (x.gallery && x.gallery.length ? '<div class="gallery">' + x.gallery.map(function (g) { return '<img src="' + esc(asset(g)) + '" alt="" loading="lazy">'; }).join("") + "</div>" : "") +
      "<h2>" + esc(t("h.highlights")) + "</h2>" + list(x.highlights) +
      "<h2>" + esc(t("h.program")) + "</h2>" +
      '<ol class="timeline">' + x.itinerary.map(function (d) { return "<li><b>" + esc(d.day) + "</b>" + esc(d.text) + "</li>"; }).join("") + "</ol>" +
      '<div class="two-col"><div><h2>' + esc(t("h.included")) + "</h2>" + list(x.included) + "</div>" +
      (x.notIncluded && x.notIncluded.length ? "<div><h2>" + esc(t("h.notIncluded")) + "</h2>" + list(x.notIncluded) + "</div>" : "<div></div>") + "</div>" +
      (x.notes && x.notes.length ? "<h2>" + esc(t("h.notes")) + "</h2>" + list(x.notes) : "") +
      "</div>" +
      '<aside class="trip-side"><div class="side-card">' +
      "<div>" + fmtPrice(x) + "</div>" +
      "<dl><dt>" + esc(t("side.duration")) + "</dt><dd>" + esc(x.duration) + "</dd><dt>" + esc(t("side.departure")) + "</dt><dd>" + esc(x.departure) + "</dd><dt>" + esc(t("side.meals")) + "</dt><dd>" + esc(x.meals) + "</dd><dt>" + esc(t("side.pace")) + "</dt><dd>" + esc(t("pace." + x.rythme)) + "</dd></dl>" +
      '<a class="btn btn-red" href="#reserver" style="width:100%;text-align:center">' + esc(t("side.interested")) + "</a>" +
      "</div></aside></div>" +
      (chosen ? "" : cta) +
      (others.length ? '<h2 class="others-title">' + esc(t("h.others")) + '</h2><div class="cards">' + others.map(card).join("") + "</div>" : "") +
      "</div>";
    if (chosen && !keepScroll) window.scrollTo(0, 0);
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
