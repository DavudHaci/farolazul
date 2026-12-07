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
  if (dialog) {
    var confirmed = false;
    try { confirmed = localStorage.getItem("farol-18") === "1"; } catch (e) { confirmed = false; }

    function lockAge() {
      document.body.classList.add("age-locked");
      if (!dialog.open) {
        if (typeof dialog.show === "function") dialog.show();
        else dialog.setAttribute("open", "");
      }
    }

    function unlockAge() {
      document.body.classList.remove("age-locked");
      if (dialog.open && typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }

    dialog.addEventListener("cancel", function (event) {
      event.preventDefault();
    });
    dialog.addEventListener("close", function () {
      var still = false;
      try { still = localStorage.getItem("farol-18") === "1"; } catch (e) { still = false; }
      if (!still) lockAge();
    });

    if (!confirmed) lockAge();

    var yes = document.getElementById("age-yes");
    if (yes) {
      yes.addEventListener("click", function () {
        try { localStorage.setItem("farol-18", "1"); } catch (e) {}
        unlockAge();
      });
    }
  }

  var form = document.getElementById("contact-form");
  if (form) {
    var sent = document.getElementById("contact-sent");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = form.getAttribute("data-email");
      var body = "Nome: " + form.nome.value + "\nEmail: " + form.email.value + "\n\n" + form.mensagem.value;
      var href = "mailto:" + email
        + "?subject=" + encodeURIComponent("Contacto — Farol Azul")
        + "&body=" + encodeURIComponent(body);
      window.location.href = href;
      if (sent) {
        sent.classList.remove("is-error");
        sent.style.display = "block";
        sent.textContent = "O teu programa de email abriu com a mensagem para " + email + ". Envia-a a partir daí. Se não abriu, escreve diretamente para esse endereço.";
      }
    });
  }
})();
