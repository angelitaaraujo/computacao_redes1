/* Glossário em balão: marca as primeiras ocorrências de cada termo técnico e mostra
   "O que é" e "Para que serve" ao passar o mouse, focar com o teclado ou tocar.
   Para incluir um termo novo, acrescente um item em TERMOS (nomes = formas que aparecem no texto). */
(function () {
  'use strict';
  var MAX = 5; // quantas vezes por página cada termo é marcado
  var TERMOS = [
    {"id": "t0", "nomes": ["rede de computadores", "redes de computadores"], "oque": "Conjunto de equipamentos independentes ligados e que seguem as mesmas regras para trocar dados.", "serve": "Compartilhar informação e serviços entre pessoas e máquinas."},
    {"id": "t1", "nomes": ["host", "hosts", "sistema final", "sistemas finais"], "oque": "Equipamento na ponta da rede, onde os programas rodam.", "serve": "Criar e consumir os dados que a rede transporta."},
    {"id": "t2", "nomes": ["protocolo", "protocolos"], "oque": "Regras sobre formato, ordem e reação às mensagens.", "serve": "Fazer equipamentos de marcas diferentes se entenderem."}
  ];
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); }
  var mapa = {}, todos = [];
  TERMOS.forEach(function (t) {
    t.nomes.forEach(function (n) { mapa[n.toLowerCase()] = t; todos.push(n); });
  });
  todos.sort(function (a, b) { return b.length - a.length; });
  var re;
  try {
    re = new RegExp('(?<![\\p{L}\\p{N}_.-])(' + todos.map(esc).join('|') + ')(?![\\p{L}\\p{N}_-])', 'giu');
  } catch (e) { return; } // navegador antigo: o site segue funcionando sem balões
  var IGNORAR = 'CODE,PRE,BUTTON,SUMMARY,A,H1,H2,H3,H4,SELECT,OPTION,TEXTAREA,INPUT,SCRIPT,STYLE,LABEL,ABBR,.faixa,.term,.codigo,.tab th';
  var contagem = {};
  function ignorado(no) {
    for (var el = no.parentElement; el; el = el.parentElement) {
      if (el.classList && (el.classList.contains('faixa') || el.classList.contains('codigo'))) return true;
      if (IGNORAR.indexOf(el.tagName) > -1 && el.tagName.length > 0 && /^[A-Z0-9]+$/.test(el.tagName) && ('CODE,PRE,BUTTON,SUMMARY,A,H1,H2,H3,H4,SELECT,OPTION,TEXTAREA,INPUT,SCRIPT,STYLE,LABEL,ABBR').split(',').indexOf(el.tagName) > -1) return true;
    }
    return false;
  }
  function marcar(raiz) {
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null), nos = [], n;
    while ((n = w.nextNode())) { if (n.nodeValue.trim() && !ignorado(n)) nos.push(n); }
    nos.forEach(function (no) {
      var txt = no.nodeValue, ult = 0, frag = document.createDocumentFragment(), achou = false, m;
      re.lastIndex = 0;
      while ((m = re.exec(txt))) {
        var t = mapa[m[1].toLowerCase()]; if (!t) continue;
        contagem[t.id] = (contagem[t.id] || 0);
        if (contagem[t.id] >= MAX) continue;
        contagem[t.id]++; achou = true;
        frag.appendChild(document.createTextNode(txt.slice(ult, m.index)));
        var s = document.createElement('span');
        s.className = 'termo'; s.tabIndex = 0; s.setAttribute('role', 'button');
        s.setAttribute('data-termo', t.id); s.textContent = m[1];
        frag.appendChild(s); ult = m.index + m[1].length;
      }
      if (achou) { frag.appendChild(document.createTextNode(txt.slice(ult))); no.parentNode.replaceChild(frag, no); }
    });
  }
  var porId = {}; TERMOS.forEach(function (t) { porId[t.id] = t; });
  var tip, atual = null;
  function criarTip() {
    tip = document.createElement('div'); tip.id = 'balao-termo'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
    document.body.appendChild(tip);
  }
  function mostrar(el) {
    var t = porId[el.getAttribute('data-termo')]; if (!t) return;
    atual = el;
    tip.innerHTML = '<strong></strong><p><b>O que é:</b> <span class="a"></span></p><p><b>Para que serve:</b> <span class="b"></span></p>';
    tip.querySelector('strong').textContent = t.nomes[0].charAt(0).toUpperCase() + t.nomes[0].slice(1);
    tip.querySelector('.a').textContent = t.oque; tip.querySelector('.b').textContent = t.serve;
    tip.hidden = false; el.setAttribute('aria-describedby', 'balao-termo');
    var r = el.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    var x = Math.max(8, Math.min(window.innerWidth - tw - 8, r.left + r.width / 2 - tw / 2));
    var y = r.top - th - 10; if (y < 8) y = r.bottom + 10;
    tip.style.left = (x + window.scrollX) + 'px'; tip.style.top = (y + window.scrollY) + 'px';
  }
  function esconder() { if (tip) tip.hidden = true; if (atual) { atual.removeAttribute('aria-describedby'); atual = null; } }
  function iniciar() {
    var raiz = document.querySelector('.aula-corpo'); if (!raiz) return;
    marcar(raiz); criarTip();
    raiz.addEventListener('mouseover', function (e) { var el = e.target.closest && e.target.closest('.termo'); if (el) mostrar(el); });
    raiz.addEventListener('mouseout', function (e) { if (e.target.closest && e.target.closest('.termo')) esconder(); });
    raiz.addEventListener('focusin', function (e) { var el = e.target.closest && e.target.closest('.termo'); if (el) mostrar(el); });
    raiz.addEventListener('focusout', function (e) { if (e.target.closest && e.target.closest('.termo')) esconder(); });
    raiz.addEventListener('click', function (e) { var el = e.target.closest && e.target.closest('.termo'); if (el) { if (atual === el && !tip.hidden) esconder(); else mostrar(el); } });
    raiz.addEventListener('keydown', function (e) { var el = e.target.closest && e.target.closest('.termo'); if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); mostrar(el); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') esconder(); });
    document.addEventListener('click', function (e) { if (!(e.target.closest && e.target.closest('.termo'))) esconder(); });
    window.addEventListener('scroll', esconder, { passive: true });
  }
  window.GLOSSARIO_TERMOS = TERMOS;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
