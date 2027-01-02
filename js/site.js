/* Shared site behavior: announcement bar, nav, config links. */
(function () {
  var site = window.SITE || {};

  function applyConfig() {
    document.querySelectorAll("[data-phone-display]").forEach(function (el) {
      if (site.phoneDisplay) el.textContent = site.phoneDisplay;
    });
    document.querySelectorAll("[data-address]").forEach(function (el) {
      if (site.address) el.textContent = site.address;
    });
    document.querySelectorAll("[data-hours]").forEach(function (el) {
      if (site.hours) el.textContent = site.hours;
    });
    document.querySelectorAll("[data-season]").forEach(function (el) {
      if (site.season) el.textContent = site.season;
    });
    document.querySelectorAll("[data-google-name]").forEach(function (el) {
      if (site.googleListingName) el.textContent = site.googleListingName;
    });

    document.querySelectorAll("[data-tel]").forEach(function (el) {
      if (site.phoneTel) el.setAttribute("href", site.phoneTel);
    });
    document.querySelectorAll("[data-sms]").forEach(function (el) {
      if (site.phoneSms) el.setAttribute("href", site.phoneSms);
    });
    document.querySelectorAll("[data-review-read]").forEach(function (el) {
      if (site.googleReviewsUrl) el.setAttribute("href", site.googleReviewsUrl);
    });
    document.querySelectorAll("[data-review-leave]").forEach(function (el) {
      if (site.googleLeaveReviewUrl) el.setAttribute("href", site.googleLeaveReviewUrl);
    });
    document.querySelectorAll("[data-directions]").forEach(function (el) {
      if (site.directionsUrl) el.setAttribute("href", site.directionsUrl);
    });
    document.querySelectorAll("[data-map]").forEach(function (el) {
      if (site.mapEmbedUrl) el.setAttribute("src", site.mapEmbedUrl);
    });

    /* When a Square URL is added in site-config.js, every Order Now
       button points there instead of opening the phone dialer. */
    if (site.squareOrderUrl) {
      document.querySelectorAll("[data-order]").forEach(function (el) {
        el.setAttribute("href", site.squareOrderUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      });
    }

    /* Menu cards use the per-item Square links in site-config.js. */
    var itemUrls = site.squareItemUrls || {};
    document.querySelectorAll("[data-square-item]").forEach(function (card) {
      var name = card.getAttribute("data-square-item");
      var url = itemUrls[name] || site.squareOrderUrl;
      var link = card.querySelector("[data-square-link]");
      if (!link || !url) return;
      link.setAttribute("href", url);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });
  }

  function showAnnouncement(bar) {
    if (!bar) return;
    var on = String(bar.getAttribute("data-show")).toLowerCase() === "true";
    if (!on) {
      bar.hidden = true;
      return;
    }
    bar.hidden = false;
    document.body.classList.add("has-announcement");
  }

  function setupAnnouncement() {
    var local = document.getElementById("announcement-source");
    if (local) {
      showAnnouncement(local);
      return;
    }

    /* Story page: copy the announcement from the homepage so it
       only has to be edited in one place, at the top of index.html. */
    var slot = document.getElementById("announcement-slot");
    if (!slot) return;

    fetch("index.html")
      .then(function (res) { return res.text(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        var source = doc.getElementById("announcement-source");
        if (!source) return;
        slot.replaceWith(source);
        showAnnouncement(source);
      })
      .catch(function () {
        /* If the homepage cannot be read, leave the bar hidden. */
      });
  }

  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var panel = document.getElementById("nav-panel");
    if (!toggle || !panel) return;

    toggle.addEventListener("click", function () {
      var open = panel.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        panel.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  applyConfig();
  setupAnnouncement();
  setupNav();
})();
