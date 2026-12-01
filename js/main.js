// BeamX Solutions: small progressive enhancements. The site works without JS.
(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");

  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Contact form: no backend yet, so open the visitor's email app with the message filled in.
  // Swap this for a form service (Formspree, Netlify Forms, etc.) when one is chosen.
  var form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var subject = "Website enquiry: " + (d.get("interest") || "General");
      var body =
        "Name: " + d.get("name") + "\n" +
        "Company: " + (d.get("company") || "-") + "\n" +
        "Email: " + d.get("email") + "\n" +
        "Interested in: " + (d.get("interest") || "-") + "\n\n" +
        "Where we are and where we want to be:\n" + d.get("message");
      window.location.href =
        "mailto:info@beamxsolutions.com?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }
})();
