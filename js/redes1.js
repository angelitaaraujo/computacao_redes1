/* Biblioteca comum de Redes I (namespace R1): números, sorteio com semente, SVG,
   passo a passo, cenas de rede (pacotes andando), gráficos, testes rápidos e matrícula.
   Sem dependências. Os ícones vêm de js/icones.js (os mesmos da Bancada). */
(function () {
  'use strict';
  var R1 = window.R1 = {};
  var NS = 'http://www.w3.org/2000/svg';
  R1.$ = function (s, e) { return (e || document).querySelector(s); };
  R1.$$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  R1.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  R1.som = function (n, a) { try { if (window.AC && AC.som && AC.som[n]) AC.som[n](a); } catch (e) { /* sem som */ } };
  R1.parado = function () { return !!(window.AC && AC.semMovimento && AC.semMovimento()); };

  /* ---------- Números em português ---------- */
  R1.n = function (v, casas) {
    if (!isFinite(v)) return '∞';
    return Number(v).toLocaleString('pt-BR', { maximumFractionDigits: casas === undefined ? 2 : casas });
  };
  R1.sig = function (v, d) { return isFinite(v) ? Number(v).toLocaleString('pt-BR', { maximumSignificantDigits: d || 4 }) : '∞'; };
  R1.tempo = function (s) {
    if (!isFinite(s)) return '∞'; if (s === 0) return '0 s';
    var a = Math.abs(s);
    if (a >= 1) return R1.sig(s) + ' s'; if (a >= 1e-3) return R1.sig(s * 1e3) + ' ms';
    if (a >= 1e-6) return R1.sig(s * 1e6) + ' µs'; return R1.sig(s * 1e9) + ' ns';
  };
  R1.taxa = function (b) {
    if (!isFinite(b)) return '∞';
    if (b >= 1e9) return R1.sig(b / 1e9) + ' Gb/s'; if (b >= 1e6) return R1.sig(b / 1e6) + ' Mb/s';
    if (b >= 1e3) return R1.sig(b / 1e3) + ' kb/s'; return R1.sig(b) + ' b/s';
  };

  /* ---------- Sorteio reproduzível ---------- */
  R1.hash = function (s) { var h = 0x811c9dc5; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; };
  R1.rng = function (semente) {
    var a = semente >>> 0;
    var f = function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    f.int = function (min, max) { return min + Math.floor(f() * (max - min + 1)); };
    f.de = function (l) { return l[Math.floor(f() * l.length)]; };
    f.mistura = function (l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(f() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; };
    return f;
  };

  /* ---------- IPv4 ---------- */
  R1.ip = {
    num: function (t) { var p = String(t).trim().split('.'); if (p.length !== 4) return null; var n = 0; for (var i = 0; i < 4; i++) { if (!/^\d{1,3}$/.test(p[i]) || +p[i] > 255) return null; n = n * 256 + (+p[i]); } return n; },
    txt: function (n) { return [Math.floor(n / 16777216) % 256, Math.floor(n / 65536) % 256, Math.floor(n / 256) % 256, n % 256].join('.'); },
    tam: function (p) { return Math.pow(2, 32 - p); },
    rede: function (n, p) { var t = Math.pow(2, 32 - p); return Math.floor(n / t) * t; },
    masc: function (p) { return R1.ip.txt(4294967296 - Math.pow(2, 32 - p)); },
    cidr: function (t) { var m = /^\s*([\d.]+)\s*\/\s*(\d{1,2})\s*$/.exec(t); if (!m) return null; var n = R1.ip.num(m[1]); return n === null || +m[2] > 32 ? null : { n: n, p: +m[2] }; },
    bin: function (n) { return ('00000000000000000000000000000000' + n.toString(2)).slice(-32); }
  };

  /* ---------- SVG ---------- */
  R1.el = function (tag, at, filhos) {
    var e = document.createElementNS(NS, tag), k;
    for (k in (at || {})) if (at[k] !== undefined && at[k] !== null) e.setAttribute(k, at[k]);
    if (filhos !== undefined) (Array.isArray(filhos) ? filhos : [filhos]).forEach(function (f) { if (f !== null) e.appendChild(typeof f === 'object' ? f : document.createTextNode(f)); });
    return e;
  };
  R1.quadro = function (alvo, w, h, rotulo) {
    alvo = typeof alvo === 'string' ? R1.$(alvo) : alvo; alvo.innerHTML = '';
    var s = R1.el('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'quadro', role: 'img', 'aria-label': rotulo || '' }); alvo.appendChild(s); return s;
  };
  R1.nums = function (alvo, itens) {
    alvo = typeof alvo === 'string' ? R1.$(alvo) : alvo;
    alvo.className = 'nums'; alvo.innerHTML = itens.map(function (i) { return '<div class="num' + (i[2] ? ' forte' : '') + '"><span>' + i[0] + '</span><b>' + i[1] + '</b></div>'; }).join('');
  };
  R1.tabela = function (t) {
    return '<div class="tab-rola"><table class="tab">' + (t.titulo ? '<caption>' + t.titulo + '</caption>' : '') + '<thead><tr>' + t.cols.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
      (t.lin.length ? t.lin.map(function (l, i) { var sel = t.sel !== undefined && (Array.isArray(t.sel) ? t.sel.indexOf(i) >= 0 : t.sel === i); return '<tr' + (sel ? ' class="sel"' : '') + '>' + l.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') : '<tr><td colspan="' + t.cols.length + '">(vazia)</td></tr>') + '</tbody></table></div>';
  };

  /* Gráfico de linhas. o = {rot, x:[min,max], y:[min,max], ex, ey, series:[{nome, pts:[[x,y]], c:'la'}], marca:[x,y,texto], logx} */
  R1.grafico = function (alvo, o) {
    var W = 720, H = 340, L = 74, B = 52, T = 34, D = 16, s = R1.quadro(alvo, W, H, o.rot);
    function lx(v) { return o.logx ? Math.log(v) / Math.LN10 : v; }
    var x0 = lx(o.x[0]), x1 = lx(o.x[1]);
    function X(v) { return L + (lx(v) - x0) / (x1 - x0) * (W - L - D); }
    function Y(v) { return H - B - (v - o.y[0]) / (o.y[1] - o.y[0]) * (H - B - T); }
    var i, v;
    for (i = 0; i <= 5; i++) {
      v = o.y[0] + (o.y[1] - o.y[0]) * i / 5; s.appendChild(R1.el('line', { x1: L, x2: W - D, y1: Y(v), y2: Y(v), class: 'grade' }));
      s.appendChild(R1.el('text', { x: L - 8, y: Y(v) + 4, 'text-anchor': 'end', 'font-size': 12 }, o.fy ? o.fy(v) : R1.sig(v, 3)));
      v = o.logx ? Math.pow(10, x0 + (x1 - x0) * i / 5) : o.x[0] + (o.x[1] - o.x[0]) * i / 5;
      s.appendChild(R1.el('text', { x: X(v), y: H - B + 18, 'text-anchor': i === 5 ? 'end' : 'middle', 'font-size': 12 }, o.fx ? o.fx(v) : R1.sig(v, 3)));
    }
    s.appendChild(R1.el('line', { x1: L, x2: W - D, y1: H - B, y2: H - B, class: 'eixo' })); s.appendChild(R1.el('line', { x1: L, x2: L, y1: T, y2: H - B, class: 'eixo' }));
    s.appendChild(R1.el('text', { x: (L + W) / 2, y: H - 10, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700 }, o.ex || ''));
    s.appendChild(R1.el('text', { x: 8, y: 16, 'font-size': 13, 'font-weight': 700 }, o.ey || ''));
    var lxp = W - D;
    o.series.slice().reverse().forEach(function (se) { /* legenda à direita, no topo */
      if (!se.nome) return; var w = se.nome.length * 7 + 44; lxp -= w;
      s.appendChild(R1.el('line', { x1: lxp, x2: lxp + 26, y1: 12, y2: 12, class: se.c })); s.appendChild(R1.el('text', { x: lxp + 31, y: 16, 'font-size': 12 }, se.nome));
    });
    o.series.forEach(function (se) {
      var d = '', on = false; se.pts.forEach(function (p) { if (!isFinite(p[1])) { on = false; return; } var y = Math.max(T, Math.min(H - B, Y(p[1]))); d += (on ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + y.toFixed(1); on = true; });
      s.appendChild(R1.el('path', { d: d, class: se.c || 'la' }));
    });
    (o.marcas || []).forEach(function (m) { if (!m) return; var y = Math.max(T, Math.min(H - B, Y(m[1]))), dir = X(m[0]) > W * 0.62; s.appendChild(R1.el('circle', { cx: X(m[0]), cy: y, r: 7, class: 'fb2' })); s.appendChild(R1.el('text', { x: X(m[0]) + (dir ? -12 : 12), y: Math.max(T + 12, y - 9), 'font-size': 13, 'font-weight': 700, 'text-anchor': dir ? 'end' : 'start' }, m[2])); });
    return { X: X, Y: Y, svg: s };
  };

  document.addEventListener('keydown', function (e) { if (R1._teclado) R1._teclado(e); });

  /* ---------- Passo a passo ----------
     R1.passos('#alvo', {n: total, ver: function (i, avancou) {...}, nome: 'cena'}) cria os botões e o teclado. */
  R1.passos = function (alvo, o) {
    alvo = typeof alvo === 'string' ? R1.$(alvo) : alvo;
    alvo.className = 'ac-controles'; alvo.setAttribute('role', 'group'); alvo.setAttribute('aria-label', 'Controles do passo a passo');
    alvo.innerHTML = '<button type="button" class="ac-btn" data-p="ini">⏮ Recomeçar</button><button type="button" class="ac-btn" data-p="ant">← Anterior</button><button type="button" class="ac-btn primario" data-p="prox">Próximo passo →</button><button type="button" class="ac-btn" data-p="play" data-avancado aria-pressed="false">▶ Tocar</button><span class="passo-n" aria-live="off"></span>';
    var i = 0, tm = null, b = function (k) { return R1.$('[data-p=' + k + ']', alvo); };
    function total() { return typeof o.n === 'function' ? o.n() : o.n; }
    function parar() { if (tm) clearInterval(tm); tm = null; b('play').textContent = '▶ Tocar'; b('play').setAttribute('aria-pressed', 'false'); }
    function ir(k, av) {
      var N = total(); i = Math.max(0, Math.min(N - 1, k)); o.ver(i, av);
      b('ant').disabled = i === 0; b('ini').disabled = i === 0; b('prox').disabled = i === N - 1;
      R1.$('.passo-n', alvo).textContent = 'Passo ' + (i + 1) + ' de ' + N; if (i === N - 1) parar();
    }
    function prox() { if (i < total() - 1) { ir(i + 1, true); R1.som(i === total() - 1 ? 'fim' : 'passo'); } }
    function ant() { if (i > 0) { ir(i - 1, false); R1.som('voltar'); } }
    b('ini').onclick = function () { parar(); ir(0, false); }; b('ant').onclick = function () { parar(); ant(); }; b('prox').onclick = function () { parar(); prox(); };
    b('play').onclick = function () { if (tm) { parar(); return; } if (i === total() - 1) ir(0, false); b('play').textContent = '⏸ Pausar'; b('play').setAttribute('aria-pressed', 'true'); tm = setInterval(function () { if (document.contains(alvo)) prox(); else parar(); }, o.ritmo || 4500); };
    if (o.teclado !== false) R1._teclado = function (e) {
      if (!document.contains(alvo)) return;
      if (e.ctrlKey || e.altKey || e.metaKey || /^(INPUT|SELECT|TEXTAREA)$/.test((e.target.tagName || ''))) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); parar(); prox(); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); parar(); ant(); }
    };
    ir(0, false);
    return { ir: ir, atual: function () { return i; }, recomecar: function () { parar(); ir(0, false); } };
  };

  /* ---------- Cena de rede ----------
     cfg = {w,h, nos:{id:{x,y,i:'pc',r:'nome',s:'subtítulo'}}, elos:[['a','b',{r:'rótulo',k:'fibra|radio'}]],
            passos:[{t:'título', x:'explicação', p:[{v:['a','b'], r:'texto', k:'dado|ctrl|resp|mal', perde:true}],
                     on:['a'], elo:['a-b'], off:['a-b'], notas:{a:'texto'}, tab:[{titulo,cols,lin,sel}]}]}
     tab, off e notas continuam valendo nos passos seguintes até serem trocados. */
  R1.cena = function (cfg) {
    var raiz = R1.$(cfg.alvo || '#cena'); raiz.innerHTML = '<div class="rola"></div><div class="cena-ctl" style="margin-top:.9rem"></div><div class="ac-explica" aria-live="polite"></div><div class="cena-tabs"></div>';
    raiz.classList.add('cena');
    var est = { tab: [], off: [], notas: {} };
    cfg.passos.forEach(function (p) { ['tab', 'off', 'notas'].forEach(function (k) { if (p[k] === undefined) p[k] = est[k]; else est[k] = p[k]; }); });
    var W = cfg.w || 900, H = cfg.h || 380, raf = null;
    var svg = R1.quadro(R1.$('.rola', raiz), W, H, cfg.rot || 'Desenho da rede'); svg.setAttribute('role', 'group');
    var cam = {}, elos = {}, nos = {};
    ['elos', 'pk', 'nos'].forEach(function (k) { cam[k] = R1.el('g'); }); svg.appendChild(cam.elos); svg.appendChild(cam.nos); svg.appendChild(cam.pk);
    function meio(a, b, f) { return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }; }
    (cfg.elos || []).forEach(function (e) {
      var a = cfg.nos[e[0]], b = cfg.nos[e[1]], o = e[2] || {}, l = R1.el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'elo ' + (o.k || '') });
      cam.elos.appendChild(l); elos[e[0] + '-' + e[1]] = elos[e[1] + '-' + e[0]] = { el: l, k: o.k || '' };
      if (o.r) { var m = meio(a, b, o.f || 0.5); cam.elos.appendChild(R1.el('text', { x: m.x, y: m.y - 9 + (o.dy || 0), 'text-anchor': 'middle', class: 'elo-r' }, o.r)); }
    });
    Object.keys(cfg.nos).forEach(function (id) {
      var n = cfg.nos[id], g = R1.el('g', { class: 'no', transform: 'translate(' + n.x + ' ' + n.y + ')', role: 'img', 'aria-label': n.r + (n.s ? ', ' + String(n.s).replace(/\|/g, ', ') : '') });
      g.appendChild(R1.el('circle', { r: 33, class: 'no-base' }));
      if (n.i === 'as') { g.appendChild(R1.el('text', { y: 6, 'text-anchor': 'middle', style: 'font-size:15px;fill:#1E2421' }, n.tx || n.r)); }
      else { var d = R1.el('g', { transform: 'translate(-22 -22) scale(.92)' }); d.innerHTML = (BC.icones.corpo[n.i] || ''); g.appendChild(d); }
      var lado = n.lado === 'cima' ? -1 : 1, linhas = [n.r].concat(n.s ? String(n.s).split('|') : []);
      linhas.forEach(function (t, k) { g.appendChild(R1.el('text', { y: lado > 0 ? 49 + k * 15 : -40 - (linhas.length - 1 - k) * 15, 'text-anchor': 'middle', class: k ? 'sub' : '' }, t)); });
      var nota = R1.el('text', { y: lado > 0 ? 49 + linhas.length * 15 : -40 - linhas.length * 15, 'text-anchor': 'middle', class: 'nota' }, ''); g.appendChild(nota);
      cam.nos.appendChild(g); nos[id] = { g: g, nota: nota };
    });
    function pacote(p) {
      var g = R1.el('g', { class: 'pk ' + (p.k || 'dado') }), w = Math.max(46, String(p.r).length * 7.2 + 16), h = 25;
      if (p.k === 'ctrl') g.appendChild(R1.el('path', { d: 'M' + (-w / 2 - 9) + ' 0L' + (-w / 2 + 3) + ' ' + (-h / 2) + 'H' + (w / 2 - 3) + 'L' + (w / 2 + 9) + ' 0L' + (w / 2 - 3) + ' ' + (h / 2) + 'H' + (-w / 2 + 3) + 'Z', class: 'pk-c' }));
      else g.appendChild(R1.el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: p.k === 'resp' ? 12 : 3, class: 'pk-c' }));
      g.appendChild(R1.el('text', { y: 4 }, (p.k === 'mal' ? '✕ ' : '') + p.r)); cam.pk.appendChild(g); return g;
    }
    function pos(v, f) { var n = v.length - 1, k = Math.min(n - 1, Math.floor(f * n)), r = f * n - k; return meio(cfg.nos[v[k]], cfg.nos[v[k + 1]], r); }
    function ver(i, av) {
      var p = cfg.passos[i]; if (raf) cancelAnimationFrame(raf); cam.pk.innerHTML = '';
      Object.keys(nos).forEach(function (id) { nos[id].g.classList.toggle('ativo', (p.on || []).indexOf(id) >= 0); nos[id].nota.textContent = p.notas[id] || ''; });
      var at = {}; (p.elo || []).forEach(function (e) { at[e] = 1; });
      (p.p || []).forEach(function (q) { for (var k = 0; k < q.v.length - 1; k++) at[q.v[k] + '-' + q.v[k + 1]] = 1; });
      (cfg.elos || []).forEach(function (e) { var a = e[0] + '-' + e[1], b = e[1] + '-' + e[0], c = elos[a].el.classList; c.toggle('ativo', !!(at[a] || at[b])); c.toggle('caiu', p.off.indexOf(a) >= 0 || p.off.indexOf(b) >= 0); });
      var pk = (p.p || []).map(function (q, k) { return { q: q, g: pacote(q), dy: (q.dy || 0) }; });
      function poe(f) { pk.forEach(function (o) { var lim = o.q.perde ? 0.55 : (o.q.v.length > 2 ? 1 - 0.32 / (o.q.v.length - 1) : 0.68), z = pos(o.q.v, f * lim); o.g.setAttribute('transform', 'translate(' + z.x.toFixed(1) + ' ' + (z.y + o.dy).toFixed(1) + ')'); }); }
      if (!pk.length) { /* nada a mover */ }
      else if (!av || R1.parado()) poe(1);
      else { var t0 = null, dur = 900 + 500 * (Math.max.apply(null, pk.map(function (o) { return o.q.v.length; })) - 2); raf = requestAnimationFrame(function q(t) { if (t0 === null) t0 = t; var f = Math.min(1, (t - t0) / dur); poe(0.08 + 0.92 * f); if (f < 1) raf = requestAnimationFrame(q); }); }
      R1.$('.ac-explica', raiz).innerHTML = '<h3>' + p.t + '</h3>' + (p.x.charAt(0) === '<' ? p.x : '<p>' + p.x + '</p>');
      R1.$('.cena-tabs', raiz).innerHTML = p.tab.map(function (t) { return t.html || R1.tabela(t); }).join('');
      if (cfg.aoVer) cfg.aoVer(i);
    }
    return R1.passos(R1.$('.cena-ctl', raiz), { n: cfg.passos.length, ver: ver, ritmo: cfg.ritmo, teclado: cfg.teclado });
  };

  /* ---------- Testes rápidos (autoavaliação, sem nota) ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    R1.$$('.quiz').forEach(function (q) {
      R1.$$('button[data-o]', q).forEach(function (b) {
        b.addEventListener('click', function () {
          R1.$$('button[data-o]', q).forEach(function (x) { x.classList.remove('certo', 'errado'); });
          var ok = b.dataset.o === '1'; b.classList.add(ok ? 'certo' : 'errado'); R1.som(ok ? 'certo' : 'errado');
          R1.$('.fb', q).textContent = (ok ? '✔ ' : '✖ ') + b.dataset.f;
        });
      });
    });
  });

  /* ---------- Matrícula: valores individuais das atividades ---------- */
  R1.semente = function (mat, ativ) { return R1.hash(ativ + '|' + String(mat).replace(/\D/g, '') + '|redes1-2027'); };
  R1.atividade = function (cod, gerar) {
    var cx = R1.$('#matricula-caixa');
    cx.innerHTML = '<h3>Sua matrícula</h3><p>Os valores mudam de pessoa para pessoa. Quem usa a matrícula de outro resolve o problema de outro.</p><div class="ajustes"><label>Matrícula (só números)<input id="mat" inputmode="numeric" autocomplete="off"></label><button type="button" class="ac-btn primario" id="btn-mat">Gerar meus valores</button></div><p class="msg" id="mat-msg" role="status"></p>';
    function vai() {
      var m = R1.$('#mat').value.replace(/\D/g, ''); if (m.length < 4) { R1.$('#mat-msg').textContent = 'Digite a matrícula com pelo menos 4 números.'; R1.som('errado'); return; }
      R1.$('#mat-msg').textContent = 'Valores gerados para a matrícula ' + m + '. A mesma matrícula gera sempre os mesmos valores.';
      R1.$('#valores').hidden = false; gerar(R1.rng(R1.semente(m, cod)), m); R1.som('certo');
    }
    R1.$('#btn-mat').onclick = vai; R1.$('#mat').addEventListener('keydown', function (e) { if (e.key === 'Enter') vai(); });
  };
  R1.baixar = function (nome, texto) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([texto], { type: 'text/plain;charset=utf-8' })); a.download = nome; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
})();
