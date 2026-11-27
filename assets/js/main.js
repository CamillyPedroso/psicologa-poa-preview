/* Interatividade leve — sem dependências. */
(function () {
  "use strict";

  /* ---- Menu mobile ---- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // fecha ao clicar num link
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Dropdown "Atendimentos" ---- */
  var dropdowns = document.querySelectorAll(".nav-dropdown");
  dropdowns.forEach(function (dd) {
    var btn = dd.querySelector("button");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = dd.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  document.addEventListener("click", function () {
    dropdowns.forEach(function (dd) {
      dd.classList.remove("open");
      var btn = dd.querySelector("button");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      dropdowns.forEach(function (dd) { dd.classList.remove("open"); });
    }
  });

  /* ---- Revelar ao rolar ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Formulário de contato → abre WhatsApp com mensagem pronta ---- */
  var form = document.getElementById("contato-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var nome = (data.get("nome") || "").toString().trim();
      var telefone = (data.get("telefone") || "").toString().trim();
      var assunto = (data.get("assunto") || "").toString().trim();
      var mensagem = (data.get("mensagem") || "").toString().trim();
      var texto =
        "Olá, Michele! Meu nome é " + (nome || "—") + "." +
        (telefone ? " Meu telefone: " + telefone + "." : "") +
        (assunto ? "\nAssunto: " + assunto + "." : "") +
        "\n\n" + (mensagem || "Gostaria de agendar uma consulta.");
      var url = "https://wa.me/5551998529087?text=" + encodeURIComponent(texto);
      window.open(url, "_blank", "noopener");
    });
  }

  /* ---- Ano no rodapé ---- */
  var yearEl = document.getElementById("ano");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
