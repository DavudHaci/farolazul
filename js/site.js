(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var chips = document.querySelectorAll("[data-filter]");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var filter = chip.getAttribute("data-filter");
      chips.forEach(function (other) {
        var on = other === chip;
        other.classList.toggle("is-on", on);
        other.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var count = 0;
      document.querySelectorAll("[data-tags]").forEach(function (el) {
        var tags = (el.getAttribute("data-tags") || "").split(" ");
        var show = filter === "todas" || tags.indexOf(filter) !== -1;
        el.hidden = !show;
        if (show && el.classList.contains("brand")) count += 1;
      });
      var live = document.getElementById("filter-count");
      if (live) {
        live.textContent = count === 1
          ? "1 marca nesta leitura"
          : count + " marcas nesta leitura";
      }
    });
  });

  var dialog = document.getElementById("age");
  if (!dialog || !dialog.showModal) return;
  var ok = false;
  try { ok = localStorage.getItem("farol-18") === "1"; } catch (e) { ok = false; }
  if (!ok) dialog.showModal();

  var yes = document.getElementById("age-yes");
  if (yes) {
    yes.addEventListener("click", function () {
      try { localStorage.setItem("farol-18", "1"); } catch (e) {}
      dialog.close();
    });
  }

  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var sent = document.getElementById("contact-sent");
      if (sent) sent.style.display = "block";
      form.reset();
    });
  }
})();
