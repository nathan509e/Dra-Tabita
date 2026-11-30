(function () {
  'use strict';

  // ---- Ano no rodapé ----
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = String(new Date().getFullYear());

  // ---- Menu mobile ----
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('menu');
  function setMenu(open) {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav.classList.toggle('is-open', open);
  }
  if (btn && nav) {
    btn.addEventListener('click', function () {
      setMenu(btn.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        btn.focus();
      }
    });
    window.matchMedia('(min-width: 1000px)').addEventListener('change', function (m) {
      if (m.matches) setMenu(false);
    });
  }

  // ---- Abas (condições) ----
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });

  // ---- Faixa com o nome: repete até cobrir a tela ----
  var track = document.querySelector('.marquee-track');
  if (track && track.children.length) {
    var label = track.children[0].textContent;
    var build = function () {
      var w = document.createElement('span');
      w.textContent = label;
      track.textContent = '';
      track.appendChild(w);
      var unit = w.getBoundingClientRect().width || 200;
      var perHalf = Math.ceil(window.innerWidth / unit) + 1;
      for (var i = 1; i < perHalf * 2; i++) {
        var s = document.createElement('span');
        s.textContent = label;
        track.appendChild(s);
      }
    };
    build();
  }

  // ---- Barra fixa de WhatsApp (celular): aparece depois do hero ----
  var dock = document.getElementById('dock');
  var hero = document.getElementById('inicio');
  var cta = document.getElementById('contato');
  if (dock && hero && 'IntersectionObserver' in window) {
    var heroGone = false, ctaOn = false;
    var update = function () { dock.classList.toggle('is-visible', heroGone && !ctaOn); };
    new IntersectionObserver(function (e) { heroGone = !e[0].isIntersecting; update(); }).observe(hero);
    if (cta) new IntersectionObserver(function (e) { ctaOn = e[0].isIntersecting; update(); }).observe(cta);
  } else if (dock) {
    dock.classList.add('is-visible');
  }
})();
