/* Shared site behavior: announcement bar, nav, config links, season switch. */
(function () {
  var site = window.SITE || {};
  var closed = site.seasonClosed === true;
  var seasonClicksBound = false;

  function menuHref() {
    return document.getElementById("menu") ? "#menu" : "/#menu";
  }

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
  }

  function applySeason() {
    document.body.classList.toggle("season-closed", closed);

    var status = document.querySelector("[data-season-status]");
    if (status) {
      status.textContent = closed
        ? "Closed for winter · " + (site.reopenText || "Back in June 2027")
        : "Open daily 9am–8pm";
    }

    document.querySelectorAll("[data-hide-when-closed]").forEach(function (el) {
      el.hidden = closed;
    });

    var minutes = site.prepMinutes || 15;
    function withMinutes(template, fallback) {
      return String(template || fallback).replace(/\{minutes\}/g, minutes);
    }

    document.querySelectorAll("[data-order-ahead]").forEach(function (el) {
      var text = el.querySelector("[data-order-ahead-text]");
      var cta = el.querySelector("[data-order-ahead-cta]");
      if (text) {
        text.textContent = closed
          ? withMinutes(
              site.orderAheadClosedLine,
              "Passing through this summer? Order ahead and it'll be hot and ready in about {minutes} minutes."
            )
          : withMinutes(
              site.orderAheadLine,
              "Passing through? Order ahead and it'll be hot and ready in about {minutes} minutes."
            );
      }
      if (closed || !site.squareOrderUrl) {
        el.removeAttribute("href");
        el.removeAttribute("target");
        el.removeAttribute("rel");
        if (cta) cta.hidden = true;
      } else {
        el.setAttribute("href", site.squareOrderUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        if (cta) cta.hidden = false;
      }
    });

    document.querySelectorAll("[data-order-ahead-callout]").forEach(function (el) {
      el.hidden = false;
    });
    document.querySelectorAll("[data-order-ahead-menu]").forEach(function (el) {
      el.textContent = closed
        ? withMinutes(
            site.orderAheadClosedMenuLine,
            "Online ordering opens in June. Order ahead and pick up at the window in about {minutes} minutes."
          )
        : withMinutes(
            site.orderAheadMenuLine,
            "Skip the line: order online, pick up at the window in about {minutes} minutes."
          );
    });

    document.querySelectorAll("[data-order]").forEach(function (el) {
      if (closed) {
        el.textContent = el.getAttribute("data-closed-label") || "See the Menu";
        el.setAttribute("href", menuHref());
        el.removeAttribute("target");
        el.removeAttribute("rel");
      } else if (site.squareOrderUrl) {
        el.textContent = el.getAttribute("data-order-label") || "Order Now";
        el.setAttribute("href", site.squareOrderUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    });

    var itemUrls = site.squareItemUrls || {};
    document.querySelectorAll("[data-square-item]").forEach(function (card) {
      var name = card.getAttribute("data-square-item");
      var url = itemUrls[name] || site.squareOrderUrl;
      var link = card.querySelector("[data-square-link]");
      if (!link) return;
      if (closed) {
        link.textContent = "Opens in June";
        link.setAttribute("href", menuHref());
        link.removeAttribute("target");
        link.removeAttribute("rel");
        link.setAttribute("aria-label", name + " opens in June");
      } else if (url) {
        link.textContent = "Order →";
        link.setAttribute("href", url);
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
        link.setAttribute("aria-label", "Order " + name);
      }
    });

    if (!seasonClicksBound) {
      seasonClicksBound = true;
      document.addEventListener("click", function (event) {
        if (!closed) return;
        var link = event.target.closest("[data-square-link], [data-drinks-order]");
        if (link) event.preventDefault();
      });
    }

    document.querySelectorAll("[data-drinks-order]").forEach(function (link) {
      if (closed) {
        link.textContent = "Opens in June";
        link.setAttribute("href", menuHref());
        link.removeAttribute("target");
        link.removeAttribute("rel");
        link.setAttribute("aria-label", "Drinks open in June");
      } else if (site.squareOrderUrl) {
        link.textContent = "Order drinks →";
        link.setAttribute("href", site.squareOrderUrl);
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
        link.setAttribute("aria-label", "Order drinks");
      }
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

    var slot = document.getElementById("announcement-slot");
    if (!slot) return;

    fetch("/index.html")
      .then(function (res) { return res.text(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        var source = doc.getElementById("announcement-source");
        if (!source) return;
        slot.replaceWith(source);
        showAnnouncement(source);
        applyConfig();
        applySeason();
      })
      .catch(function () {});
  }

  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var panel = document.getElementById("nav-panel");
    if (!toggle || !panel) return;

    function setOpen(open) {
      panel.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    toggle.addEventListener("click", function () {
      setOpen(!panel.classList.contains("is-open"));
    });

    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && panel.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function categoryForHash() {
    var id = (location.hash || "").replace(/^#/, "");
    if (!id) return null;
    var target = document.getElementById(id);
    if (!target) return null;
    if (target.matches("details.menu-category")) return target;
    return target.closest("details.menu-category");
  }

  function scrollToCategory(details) {
    var header = document.querySelector(".site-header");
    var offset = (header ? header.getBoundingClientRect().height : 72) + 12;
    var top = details.getBoundingClientRect().top + window.scrollY - offset;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
  }

  function openMenuCategory(details, shouldScroll) {
    if (!details) return;
    details.open = true;
    if (shouldScroll) scrollToCategory(details);
  }

  function setupMenuCategories() {
    var jumps = document.querySelector(".menu-jumps");
    if (jumps) {
      jumps.querySelectorAll("a[href^='#']").forEach(function (link) {
        link.addEventListener("click", function (event) {
          var details = document.getElementById(link.getAttribute("href").slice(1));
          if (!details || !details.matches("details.menu-category")) return;
          event.preventDefault();
          if (history.pushState) history.pushState(null, "", link.getAttribute("href"));
          else location.hash = link.getAttribute("href");
          openMenuCategory(details, true);
        });
      });
    }

    function openFromHash() {
      openMenuCategory(categoryForHash(), true);
    }

    openFromHash();
    window.addEventListener("hashchange", function () {
      var details = categoryForHash();
      if (!details) return;
      openMenuCategory(details, true);
    });
  }

  applyConfig();
  applySeason();
  setupAnnouncement();
  setupNav();
  setupMenuCategories();
})();
