/* Inglés Aeronáutico QA — interfaz (v2) */
(function (root) {
  'use strict';
  var Store = root.Store, B = root.Buscador;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var app = $('#app'), layer = $('#layer');
  var S = { view: 'inicio', stack: [], cat: 'all', orden: 'es', soloFavs: false, q: '' };
  var AJ = Store.ls('ajustes') || { acento: 'en-GB', lenta: false };
  var mq = root.matchMedia ? root.matchMedia('(prefers-color-scheme: dark)') : null;
  function aplicarTema() { var t = AJ.tema || 'auto', d = t === 'dark' || (t === 'auto' && mq && mq.matches); document.documentElement.classList.toggle('dark', d); var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = '#1E252D'; }
  aplicarTema(); if (mq && mq.addEventListener) mq.addEventListener('change', aplicarTema);

  /* ---------------- utilidades ---------------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hoy(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function ayer() { var d = new Date(); d.setDate(d.getDate() - 1); return hoy(d); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function diaN() { return Math.floor(Date.now() / 864e5); }
  function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('on'); }, 2200); }
  function lev(a, b) { var p = [], c, i, j; for (j = 0; j <= b.length; j++) p[j] = j; for (i = 1; i <= a.length; i++) { c = [i]; for (j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[b.length]; }
  function normTxt(s) { return B.norm(s).replace(/\s+/g, ' ').trim(); }
  var ICO_SPK = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  function spk(txt, cls) { return '<button class="spk ' + (cls || '') + '" data-say="' + esc(txt) + '" aria-label="Escuchar">' + ICO_SPK + '</button>'; }
  function catDef(id) { return root.CATS_DEF.filter(function (k) { return k.id === id; })[0]; }
  function defecto(id) { return root.DEFECTOS.filter(function (x) { return x.id === id; })[0]; }
  function fotos(d) { return (root.FOTOS || {})[d.en] || []; }
  function fotoReal(d) { return fotos(d).filter(function (f) { return !f.ref && !f.elem; })[0] || null; }
  function thumbDef(d, cls) { var f = fotoReal(d) || fotos(d).filter(function (x) { return !x.ref; })[0]; return f ? '<div class="' + (cls || 'mini') + ' ph"><img src="' + f.src + '" loading="lazy" alt=""></div>' : '<div class="' + (cls || 'mini') + '">' + root.ilustracion(d) + '</div>'; }
  function credito(f) { return esc(f.autor) + ' · ' + esc(f.lic) + ' · <a href="' + esc(f.fuente) + '" target="_blank" rel="noopener">fuente</a>' + (f.mod ? ' · recortada/reducida' : ''); }
  function visor(f, titulo) {
    var o = document.createElement('div'); o.className = 'visor';
    o.innerHTML = '<button class="vx" aria-label="Cerrar">✕</button><div class="vimg"><img src="' + f.src + '" alt=""></div><div class="vcap">' + (titulo ? '<b>' + esc(titulo) + '</b><br>' : '') + esc(f.pie) + '<br><span>' + credito(f) + '</span></div>';
    o.onclick = function (e) { if (e.target.closest('.vx') || e.target === o) o.remove(); };
    document.body.appendChild(o);
  }
  function unidad(id) { return root.UNIDADES.filter(function (u) { return u.id === id; })[0]; }

  /* ---------------- voz ---------------- */
  var voces = [];
  function cargarVoces() { if (root.speechSynthesis) voces = speechSynthesis.getVoices(); }
  cargarVoces(); if (root.speechSynthesis) speechSynthesis.onvoiceschanged = cargarVoces;
  function hablar(txt, lento, lang) {
    if (!root.speechSynthesis) { toast('Este dispositivo no permite reproducir audio'); return; }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(txt), L = lang || AJ.acento;
    u.lang = L; u.rate = (lento || AJ.lenta) ? 0.7 : 0.95;
    var v = voces.filter(function (x) { return x.lang && x.lang.replace('_', '-') === L; });
    if (v.length) u.voice = v.filter(function (x) { return /enhanced|premium|natural|siri/i.test(x.name); })[0] || v[0];
    speechSynthesis.speak(u);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-say]'); if (!b) return;
    e.stopPropagation(); hablar(b.getAttribute('data-say'));
    b.classList.add('playing'); setTimeout(function () { b.classList.remove('playing'); }, 900);
  }, true);

  /* ---------------- progreso ---------------- */
  function P() { var p = Store.p; if (!p.curso) p.curso = {}; if (!p.diplomas) p.diplomas = {}; return p; }
  function UP(id) { var c = P().curso; return c[id] || (c[id] = { t: 0, l: {}, e: 0 }); }
  function esFav(id) { return P().favs.indexOf(id) > -1; }
  function toggleFav(id) { var f = P().favs, i = f.indexOf(id); if (i > -1) f.splice(i, 1); else f.push(id); Store.save(); return i < 0; }
  function sumarXP(n) {
    var p = P(), d = hoy();
    if (p.ultimoDia !== d) { p.racha = p.ultimoDia === ayer() ? (p.racha || 0) + 1 : 1; p.ultimoDia = d; }
    p.xp = (p.xp || 0) + n; p.diario[d] = (p.diario[d] || 0) + n; Store.save();
  }
  function racha() { var p = P(); return (p.ultimoDia === hoy() || p.ultimoDia === ayer()) ? p.racha || 0 : 0; }

  /* ---------------- curso: items y lecciones ---------------- */
  var hash = root.hashId;
  function itemsUnidad(u) {
    var v = u.vocab.map(function (x) { return { id: 'v' + hash(x[0]), en: x[0], es: x[1], tipo: 'term' }; });
    var d = root.DEFECTOS.filter(function (x) { return u.df.indexOf(x.cat) > -1; }).map(function (x) { return { id: x.id, en: x.en, es: x.es, tipo: 'term', img: x.id }; });
    var f = root.FRASES.filter(function (x) { return u.fr.indexOf(x.cat) > -1; }).slice(0, 18).map(function (x) { return { id: x.id, en: x.en, es: x.es, tipo: 'frase' }; });
    return { v: v, d: d, f: f, todos: v.concat(d, f) };
  }
  function leccionesUnidad(u) {
    var it = itemsUnidad(u), L = [], i;
    for (i = 0; i < it.v.length; i += 6) L.push({ t: 'Vocabulario ' + (L.length + 1), items: it.v.slice(i, i + 6) });
    var resto = it.d.concat(it.f);
    for (i = 0; i < resto.length; i += 6) { var ch = resto.slice(i, i + 6); if (ch.length < 3 && L.length) L[L.length - 1].items = L[L.length - 1].items.concat(ch); else L.push({ t: (ch[0].tipo === 'frase' ? 'Frases ' : 'Defectos ') + (L.length + 1), items: ch }); }
    return L;
  }
  function progresoUnidad(u) {
    var up = UP(u.id), n = leccionesUnidad(u).length, hechas = Object.keys(up.l).length;
    return Math.round(((up.t ? 1 : 0) + hechas + (up.e >= 80 ? 2 : 0)) / (n + 3) * 100);
  }
  function siguienteUnidad() { return root.UNIDADES.filter(function (u) { return UP(u.id).e < 80; })[0] || null; }
  var POOL = null;
  function pool() {
    if (POOL) return POOL; POOL = [];
    root.UNIDADES.forEach(function (u) { POOL = POOL.concat(itemsUnidad(u).todos); });
    root.FRASES.forEach(function (f) { POOL.push({ id: f.id, en: f.en, es: f.es, tipo: 'frase' }); });
    root.DEFECTOS.forEach(function (d) { POOL.push({ id: d.id, en: d.en, es: d.es, tipo: 'term', img: d.id }); });
    return POOL;
  }

  /* ---------------- navegación ---------------- */
  function go(view, param, push) {
    if (push) S.stack.push({ view: S.view, param: S.param, y: scrollY }); else S.stack = [];
    S.view = view; S.param = param; render(); scrollTo(0, 0);
  }
  function back() { var s = S.stack.pop(); if (!s) return go('inicio'); S.view = s.view; S.param = s.param; render(); scrollTo(0, s.y || 0); }
  $('#nav').addEventListener('click', function (e) { var b = e.target.closest('button[data-v]'); if (b) go(b.dataset.v); });
  $('#back').onclick = back;
  $('#avatar').onclick = function () { go('perfil', null, true); };

  function cab(t, sub) { $('#title').textContent = t; $('#subtitle').textContent = sub || ''; }
  function render() {
    var tab = { inicio: 'inicio', curso: 'curso', unidad: 'curso', teoria: 'curso', vocab: 'curso', diploma: 'curso', consulta: 'consulta', tarjetas: 'herramientas', galeria: 'herramientas', conversor: 'herramientas', defectos: 'defectos', defecto: 'defectos', herramientas: 'herramientas', avion: 'herramientas', redactor: 'herramientas', alfabeto: 'herramientas', perfil: '' }[S.view];
    $$('#nav button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === tab); });
    $('#back').hidden = !S.stack.length;
    var r = racha(); $('#streak').innerHTML = ICO('flame') + r; $('#streak').classList.toggle('off', !r);
    var u = Store.user || {}; $('#avatar').textContent = (u.nombre || '?').trim().split(/\s+/).map(function (x) { return x[0]; }).slice(0, 2).join('').toUpperCase();
    document.body.dataset.view = S.view;
    var az = $('.az'); if (az) az.remove();
    app.onclick = null; app.oninput = null; app.onchange = null;
    V[S.view]();
  }
  var V = {};

  /* ======================= INICIO ======================= */
  V.inicio = function () {
    var u = Store.user || {}, p = P(), h = new Date().getHours();
    var saludo = h < 6 ? 'Buenas noches' : h < 14 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches';
    cab(saludo + ', ' + (u.nombre || '').split(' ')[0], 'Inglés aeronáutico para calidad');
    var xpHoy = p.diario[hoy()] || 0, meta = p.meta || 30, pct = Math.min(1, xpHoy / meta);
    var sig = siguienteUnidad(), fr = root.FRASES[diaN() % root.FRASES.length], conF = root.DEFECTOS.filter(function (x) { return fotoReal(x); }), df = conF.length ? conF[diaN() % conF.length] : root.DEFECTOS[0];
    var C = 2 * Math.PI * 30;
    app.innerHTML =
      '<div class="hero"><div class="ring"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="30" class="r0"/><circle cx="36" cy="36" r="30" class="r1" style="stroke-dasharray:' + C + ';stroke-dashoffset:' + (C * (1 - pct)) + '"/></svg><div><b>' + xpHoy + '</b><span>/' + meta + ' XP</span></div></div>' +
      '<div class="hx"><div class="ht">' + (pct >= 1 ? '¡Objetivo de hoy cumplido!' : 'Objetivo diario') + '</div><div class="hs">' + ICO('flame') + '' + racha() + ' días seguidos · ' + (p.xp || 0) + ' XP en total</div></div></div>' +
      '<button class="searchfake" id="sf"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>¿Cómo se dice…? Busca en español o en inglés</button>' +
      (sig ? '<div class="card cont" id="cont"><div class="kicker">Continúa tu curso</div><div class="row"><div class="uico">' + ICO(sig.ico) + '</div><div style="flex:1"><div class="t">' + esc(sig.t) + '</div><div class="mut small">' + esc(nivelDe(sig).t) + '</div><div class="bar"><i style="width:' + progresoUnidad(sig) + '%"></i></div></div></div><button class="btn acc" style="margin-top:12px">Continuar</button></div>'
        : '<div class="card cont"><div class="kicker">Curso</div><div class="t">¡Has aprobado todas las unidades! ' + ICO('award') + '</div></div>') +
      '<div class="h2">Frase del día</div><div class="card day"><div class="en">' + esc(fr.en) + '</div><div class="es">' + esc(fr.es) + '</div><div class="row" style="margin-top:10px">' + spk(fr.en) + '<button class="chip" data-slow="' + esc(fr.en) + '">' + ICO('slow') + 'Lento</button><span style="flex:1"></span><button class="star' + (esFav(fr.id) ? ' on' : '') + '" data-fav="' + fr.id + '">' + ICO('star') + '</button></div></div>' +
      '<div class="h2">Defecto del día</div><button class="card dday" data-def="' + df.id + '">' + thumbDef(df, 'dimg') + '<div class="dtx"><div class="kind">' + esc(catDef(df.cat).es) + '</div><div class="t">' + esc(df.en) + '</div><div class="mut">' + esc(df.es) + '</div></div></button>' +
      '<div class="h2">Herramientas</div><div class="tools4">' + HERR.map(function (t) { return '<button class="card tool" data-tool="' + t.id + '"><span>' + ICO(t.ico) + '</span>' + esc(t.t) + '</button>'; }).join('') + '</div>';
    app.onclick = function (e) {
      if (e.target.closest('#sf')) { S.cseg = 'fra'; go('consulta', { focus: 1 }); return; }
      if (e.target.closest('#cont') && sig) return go('unidad', sig.id, true);
      var s = e.target.closest('[data-slow]'); if (s) return hablar(s.dataset.slow, true);
      var f = e.target.closest('[data-fav]'); if (f) { var on = toggleFav(f.dataset.fav); f.classList.toggle('on', on); toast(on ? 'Guardada en favoritas' : 'Quitada de favoritas'); return; }
      var d = e.target.closest('[data-def]'); if (d) return go('defecto', d.dataset.def, true);
      var t = e.target.closest('[data-tool]'); if (t) return abrirTool(t.dataset.tool);
    };
  };
  function nivelDe(u) { return root.NIVELES.filter(function (n) { return n.id === u.nivel; })[0]; }

  /* ======================= CURSO ======================= */
  V.curso = function () {
    cab('Curso', 'Del nivel básico al avanzado');
    var h = '<div class="cstats"><div><b>' + root.UNIDADES.filter(function (u) { return UP(u.id).e >= 80; }).length + '/' + root.UNIDADES.length + '</b><span>unidades aprobadas</span></div><div><b>' + Object.keys(P().diplomas).length + '</b><span>certificados</span></div><div><b>' + (P().xp || 0) + '</b><span>XP</span></div></div>';
    root.NIVELES.forEach(function (n) {
      var us = root.UNIDADES.filter(function (u) { return u.nivel === n.id; }), ok = us.filter(function (u) { return UP(u.id).e >= 80; }).length;
      h += '<div class="lvl" style="--lc:' + n.color + '"><div class="lh"><div><div class="lt">' + esc(n.t) + '</div><div class="ls">' + esc(n.sub) + '</div></div><div class="lp">' + ok + '/' + us.length + '</div></div>';
      us.forEach(function (u) {
        var pr = progresoUnidad(u), up = UP(u.id);
        h += '<button class="card unit2" data-u="' + u.id + '"><div class="uico">' + ICO(u.ico) + '</div><div style="flex:1;min-width:0;text-align:left"><div class="t">' + esc(u.t) + '</div><div class="mut small">' + esc(u.d) + '</div><div class="bar"><i style="width:' + pr + '%"></i></div></div>' +
          (up.e >= 80 ? '<span class="badge ok">✓ ' + up.e + '%</span>' : '<span class="badge">' + pr + '%</span>') + '</button>';
      });
      h += (ok === us.length ? '<button class="btn acc" data-dip="' + n.id + '" style="margin-top:8px">' + ICO('award') + 'Ver certificado</button>' : '<div class="lock small">' + ICO('award') + 'Aprueba los ' + us.length + ' exámenes para obtener el certificado</div>') + '</div>';
    });
    app.innerHTML = h;
    app.onclick = function (e) {
      var b = e.target.closest('[data-u]'); if (b) return go('unidad', b.dataset.u, true);
      var d = e.target.closest('[data-dip]'); if (d) return go('diploma', d.dataset.dip, true);
    };
  };

  V.unidad = function () {
    var u = unidad(S.param), up = UP(u.id), L = leccionesUnidad(u), n = nivelDe(u);
    cab(u.t, n.t);
    var hechas = Object.keys(up.l).length;
    app.innerHTML = '<div class="uhead" style="--lc:' + n.color + '"><div class="uico big">' + ICO(u.ico) + '</div><div><div class="t">' + esc(u.t) + '</div><div class="small">' + esc(u.d) + '</div></div></div>' +
      '<div class="steps">' +
      step(1, '' + ICO('book') + '', 'Teoría', u.teoria.length + ' fichas', up.t, 'teo') +
      step(2, '' + ICO('list') + '', 'Vocabulario', u.vocab.length + ' palabras con audio', false, 'voc') +
      '<div class="card stepc"><div class="sn ' + (hechas === L.length ? 'ok' : '') + '">' + (hechas === L.length ? '✓' : 3) + '</div><div style="flex:1"><div class="t">' + ICO('target') + 'Práctica</div><div class="mut small">' + hechas + ' de ' + L.length + ' lecciones</div><div class="lessons">' +
      L.map(function (l, i) { var nx = -1; for (var k = 0; k < L.length; k++) if (!up.l[k]) { nx = k; break; } return '<button class="les ' + (up.l[i] ? 'done' : (i === nx ? 'next' : '')) + '" data-l="' + i + '">' + (up.l[i] ? '✓' : i + 1) + '</button>'; }).join('') + '</div></div></div>' +
      step(4, '' + ICO('file') + '', 'Examen de la unidad', up.e ? 'Mejor nota: ' + up.e + '%' + (up.e >= 80 ? ' · Aprobado' : ' · Necesitas 80%') : '10 preguntas · aprueba con 80%', up.e >= 80, 'exa') +
      '</div>';
    app.onclick = function (e) {
      var s = e.target.closest('[data-step]');
      if (s) { var k = s.dataset.step; if (k === 'teo') { S.ti = 0; return go('teoria', u.id, true); } if (k === 'voc') return go('vocab', u.id, true); if (k === 'exa') return examen(u); }
      var l = e.target.closest('[data-l]'); if (l) { var i = +l.dataset.l; iniciarLeccion(L[i].items, { titulo: u.t + ' · ' + L[i].t, fin: function () { UP(u.id).l[i] = 1; Store.save(); } }); }
    };
  };
  function step(n, ico, t, sub, ok, k) { return '<button class="card stepc" data-step="' + k + '"><div class="sn ' + (ok ? 'ok' : '') + '">' + (ok ? '✓' : n) + '</div><div style="flex:1;text-align:left"><div class="t">' + ico + ' ' + esc(t) + '</div><div class="mut small">' + esc(sub) + '</div></div><span class="mut">›</span></button>'; }

  V.teoria = function () {
    var u = unidad(S.param), i = S.ti || 0;
    cab('Teoría', u.t);
    var f = u.teoria[i];
    app.innerHTML = '<div class="dots">' + u.teoria.map(function (_, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      '<div class="card theory"><div class="kicker">Ficha ' + (i + 1) + ' de ' + u.teoria.length + '</div><h2>' + esc(f[0]) + '</h2><div class="th">' + f[1] + '</div></div>' +
      '<p class="small mut" style="text-align:center">Toca las palabras en inglés resaltadas para oírlas</p>' +
      '<div class="row2">' + (i > 0 ? '<button class="btn ghost" id="prev">Anterior</button>' : '<span></span>') + '<button class="btn" id="next">' + (i < u.teoria.length - 1 ? 'Siguiente' : 'Terminar') + '</button></div>';
    $$('.th b, .th td').forEach(function (b) { var t = b.textContent; if (/[a-z]/i.test(t) && !/[áéíóúñ¿¡—]/i.test(t) && t.length > 2) { b.classList.add('say'); b.setAttribute('data-say', t.replace(/\(.*?\)/g, '')); } });
    app.onclick = function (e) {
      if (e.target.closest('#prev')) { S.ti = i - 1; render(); scrollTo(0, 0); }
      if (e.target.closest('#next')) { if (i < u.teoria.length - 1) { S.ti = i + 1; render(); scrollTo(0, 0); } else { S.ti = 0; if (!UP(u.id).t) { UP(u.id).t = 1; sumarXP(5); toast('+5 XP · Teoría completada'); } back(); } }
    };
  };

  V.vocab = function () {
    var u = unidad(S.param); cab('Vocabulario', u.t);
    app.innerHTML = '<p class="small mut" style="margin:2px 4px 10px">Toca el altavoz para oír la pronunciación. Después practica con las lecciones.</p><div class="card list">' +
      u.vocab.map(function (v) { return '<div class="it"><div class="tx"><div class="a">' + esc(v[0]) + '</div><div class="b">' + esc(v[1]) + '</div></div>' + spk(v[0]) + '</div>'; }).join('') +
      '</div><button class="btn acc" id="pv" style="margin-top:14px">Practicar este vocabulario</button>';
    app.onclick = function (e) { if (e.target.closest('#pv')) iniciarLeccion(shuffle(itemsUnidad(u).v).slice(0, 8), { titulo: 'Vocabulario · ' + u.t }); };
  };

  function examen(u) {
    var it = itemsUnidad(u), qs = u.quiz.map(function (q) { return { tipo: 'quiz', q: q }; });
    var extra = shuffle(it.todos).slice(0, Math.max(3, 10 - qs.length)).map(function (x, i) { return { tipo: x.img && i % 2 ? 'imagen' : ['es2en', 'en2es', 'escucha'][i % 3], item: x }; });
    iniciarLeccion(null, { titulo: 'Examen · ' + u.t, examen: true, cola: shuffle(qs.concat(extra)).slice(0, 10), fin: function (nota) {
      var up = UP(u.id), antes = up.e; up.e = Math.max(up.e || 0, nota);
      if (nota >= 80 && antes < 80) { sumarXP(30); var n = nivelDe(u), todas = root.UNIDADES.filter(function (x) { return x.nivel === n.id; }).every(function (x) { return UP(x.id).e >= 80; }); if (todas && !P().diplomas[n.id]) { P().diplomas[n.id] = hoy(); Store.save(); return { diploma: n.id }; } }
      Store.save();
    } });
  }

  V.diploma = function () {
    var n = root.NIVELES.filter(function (x) { return x.id === S.param; })[0], f = P().diplomas[n.id], u = Store.user || {};
    cab('Certificado', n.t);
    app.innerHTML = '<div class="dip" style="--lc:' + n.color + '"><div class="seal">' + ICO('award') + '</div><div class="k">Certificado de progreso</div><div class="nm">' + esc(u.nombre) + '</div><div class="tx">ha completado y aprobado el</div><div class="lv">' + esc(n.t) + '</div><div class="tx">de Inglés Aeronáutico QA</div><div class="dt">' + (f ? new Date(f).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : '') + '</div><div class="note2">Certificado interno de progreso en la app. No es una cualificación ni tiene validez oficial.</div></div>' +
      '<p class="small mut" style="text-align:center">Haz una captura de pantalla para guardarlo o compartirlo.</p>';
  };

  /* ======================= FRASES + BUSCADOR ======================= */
  function claveOrden(f) { return B.norm(S.orden === 'es' ? f.es : f.en).replace(/^(el|la|los|las|un|una|the|a|an|por favor|please)\s+/, ''); }
  function resaltar(txt, set) { return esc(txt).split(/(\s+)/).map(function (w) { var n = B.norm(w); return n && (set[n] || set[B.stem(n)]) ? '<mark>' + w + '</mark>' : w; }).join(''); }
  var CSEG = { voc: 'Vocabulario', fra: 'Frases', sig: 'Siglas', alf: 'Alfabeto' };
  function segC() { return '<div class="seg full csg">' + Object.keys(CSEG).map(function (k) { return '<button data-cs="' + k + '" class="' + ((S.cseg || 'voc') === k ? 'on' : '') + '">' + CSEG[k] + '</button>'; }).join('') + '</div>'; }
  V.consulta = function () { ({ voc: V.vocabA, fra: V.frases, sig: V.siglas, alf: V.alfabeto })[S.cseg || 'voc'](); };
  app.addEventListener('click', function (e) { var b = e.target.closest('[data-cs]'); if (b) { e.stopPropagation(); S.cseg = b.dataset.cs; S.q = ''; render(); scrollTo(0, 0); } }, true);
  V.frases = function () {
    cab('Frases', root.FRASES.length + ' frases de trabajo · A–Z');
    app.innerHTML = segC() + '<div class="search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--mut)"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>' +
      '<input id="q" type="text" placeholder="¿Cómo se dice…? (ES o EN)" autocomplete="off" autocapitalize="off" enterkeyhint="search" value="' + esc(S.q) + '"><button class="x" id="qx" ' + (S.q ? '' : 'hidden') + '>✕</button></div><div id="fbody"></div>';
    var inp = $('#q'), t;
    inp.addEventListener('input', function () { S.q = inp.value; $('#qx').hidden = !S.q; clearTimeout(t); t = setTimeout(cuerpoFrases, 120); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') inp.blur(); });
    $('#qx').onclick = function () { S.q = ''; inp.value = ''; $('#qx').hidden = true; cuerpoFrases(); };
    cuerpoFrases();
    if (S.param && S.param.focus) { S.param = null; setTimeout(function () { inp.focus(); }, 60); }
    app.onclick = function (e) {
      var ej = e.target.closest('[data-ej]'); if (ej) { S.q = ej.dataset.ej; inp.value = S.q; $('#qx').hidden = false; return cuerpoFrases(); }
      var c = e.target.closest('[data-cat]'); if (c) { S.cat = c.dataset.cat; return cuerpoFrases(); }
      var o = e.target.closest('[data-orden]'); if (o) { S.orden = o.dataset.orden; return cuerpoFrases(); }
      if (e.target.closest('#favs')) { S.soloFavs = !S.soloFavs; return cuerpoFrases(); }
      if (e.target.closest('#cards')) { S.tj = null; return go('tarjetas', null, true); }
      var f = e.target.closest('[data-fav]'); if (f) { var on = toggleFav(f.dataset.fav); f.classList.toggle('on', on); toast(on ? 'Guardada en favoritas' : 'Quitada de favoritas'); if (S.soloFavs) cuerpoFrases(); return; }
      var d = e.target.closest('[data-def]'); if (d) return go('defecto', d.dataset.def, true);
    };
  };
  var EJEMPLOS = ['¿Cómo digo que falta una arandela?', 'el mazo está rozando', 'sellante sin curar', 'fuera de tolerancia', 'abrir una no conformidad', '¿Puedes repetirlo?'];
  function cuerpoFrases() {
    var box = $('#fbody'); if (!box) return;
    var az = $('.az'); if (az) az.remove();
    if (S.q.trim()) {
      var r = B.buscar(S.q), set = B.marcas(S.q);
      box.innerHTML = !r.length ? '<div class="empty">No he encontrado nada para «' + esc(S.q) + '».<br><br>Prueba con otra palabra clave.</div>' :
        '<div class="h2">' + r.length + ' resultado' + (r.length > 1 ? 's' : '') + '</div><div class="card list">' + r.map(function (x) {
          var o = x.doc.ref;
          if (x.doc.tipo === 'defecto') return '<div class="it" data-def="' + o.id + '" style="cursor:pointer"><div class="mini">' + (root.ilustracion(o) || '') + '</div><div class="tx"><div class="kind">Defecto · ' + esc(catDef(o.cat).es) + '</div><div class="a">' + resaltar(o.en, set) + '</div><div class="b">' + resaltar(o.es, set) + '</div></div>' + spk(o.en) + '</div>';
          return '<div class="it"><div class="tx"><div class="a">' + resaltar(o.en, set) + '</div><div class="b">' + resaltar(o.es, set) + '</div></div><button class="star' + (esFav(o.id) ? ' on' : '') + '" data-fav="' + o.id + '">' + ICO('star') + '</button>' + spk(o.en) + '</div>';
        }).join('') + '</div>';
      return;
    }
    var cats = root.CATS_FRASES;
    var lista = root.FRASES.filter(function (f) { return (S.cat === 'all' || f.cat === S.cat) && (!S.soloFavs || esFav(f.id)); });
    lista.sort(function (a, b) { return claveOrden(a).localeCompare(claveOrden(b), 'es'); });
    var grupos = {}, orden = [];
    lista.forEach(function (f) { var l = (claveOrden(f)[0] || '#').toUpperCase(); if (!grupos[l]) { grupos[l] = []; orden.push(l); } grupos[l].push(f); });
    var h = '<div class="hintrow">' + EJEMPLOS.slice(0, 3).map(function (e) { return '<button class="chip ghostc" data-ej="' + esc(e) + '">' + esc(e) + '</button>'; }).join('') + '</div>' +
      '<div class="chips"><button class="chip' + (S.cat === 'all' ? ' on' : '') + '" data-cat="all">Todas</button>' + Object.keys(cats).map(function (k) { return '<button class="chip' + (S.cat === k ? ' on' : '') + '" data-cat="' + k + '">' + esc(cats[k]) + '</button>'; }).join('') + '</div>' +
      '<div class="tools"><div class="seg"><button data-orden="es" class="' + (S.orden === 'es' ? 'on' : '') + '">ES</button><button data-orden="en" class="' + (S.orden === 'en' ? 'on' : '') + '">EN</button></div>' +
      '<div class="row"><button class="chip' + (S.soloFavs ? ' on' : '') + '" id="favs">' + ICO('star') + ' Favoritas</button><button class="chip" id="cards">' + ICO('cards') + 'Tarjetas</button></div></div>';
    if (!lista.length) h += '<div class="empty">' + (S.soloFavs ? 'Aún no tienes favoritas. Toca la ' + ICO('star') + ' de una frase para guardarla aquí.' : 'No hay frases.') + '</div>';
    orden.forEach(function (l) {
      h += '<div class="letter" id="L-' + l + '">' + l + '</div><div class="card list">' + grupos[l].map(function (f) {
        var a = S.orden === 'es' ? f.es : f.en, b = S.orden === 'es' ? f.en : f.es;
        return '<div class="it"><div class="tx"><div class="a">' + esc(a) + '</div><div class="b">' + esc(b) + '</div>' + (S.cat === 'all' ? '<span class="tag">' + esc(cats[f.cat]) + '</span>' : '') + '</div><button class="star' + (esFav(f.id) ? ' on' : '') + '" data-fav="' + f.id + '">' + ICO('star') + '</button>' + spk(f.en) + '</div>';
      }).join('') + '</div>';
    });
    box.innerHTML = h;
    if (orden.length > 4) {
      var bar = document.createElement('div'); bar.className = 'az';
      bar.innerHTML = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function (l) { return '<span class="' + (grupos[l] ? '' : 'off') + '">' + l + '</span>'; }).join('');
      document.body.appendChild(bar);
      var salto = function (e) { var t = e.touches ? e.touches[0] : e, el = document.elementFromPoint(t.clientX, t.clientY); if (!el || el.parentNode !== bar) return; var dst = $('#L-' + el.textContent); if (dst) { e.preventDefault(); scrollTo(0, dst.getBoundingClientRect().top + scrollY - $('.top').offsetHeight - 4); } };
      bar.addEventListener('touchstart', salto, { passive: false }); bar.addEventListener('touchmove', salto, { passive: false }); bar.addEventListener('click', salto);
    }
  }

  /* ======================= VOCABULARIO A–Z ======================= */
  var VOC = null;
  function vocab() {
    if (VOC) return VOC; VOC = []; var vistos = {};
    function add(en, es, grp, extra) { var k = en.toLowerCase(); if (vistos[k]) return; vistos[k] = 1; var o = { en: en, es: es, grp: grp }; for (var x in extra || {}) o[x] = extra[x]; VOC.push(o); }
    root.UNIDADES.forEach(function (u) { u.vocab.forEach(function (v) { add(v[0], v[1], 'cur', { u: u.t }); }); });
    Object.keys(root.AVION.partes).forEach(function (k) { var p = root.AVION.partes[k], f = ((root.GALERIA || {}).par || []).filter(function (g) { return g.parte === k; })[0]; add(p[0], p[1], 'avi', { foto: f && f.src }); });
    root.DEFECTOS.forEach(function (d) { var f = fotoReal(d); add(d.en, d.es, 'def', { def: d.id, foto: f && f.src }); });
    ((root.GALERIA || {}).her || []).forEach(function (g) { add(g.en, g.es, 'her', { foto: g.src }); });
    return VOC;
  }
  var GRP = { all: 'Todo', cur: 'Curso', avi: 'Avión', def: 'Defectos', her: 'Herramientas' };
  V.vocabA = function () {
    var lista = vocab(), g = S.vg || 'all';
    cab('Vocabulario', lista.length + ' términos técnicos · A–Z');
    app.innerHTML = segC() + '<div class="search">' + ICO('search') + '<input id="vq" type="text" placeholder="Busca un término (ES o EN)" autocomplete="off" autocapitalize="off" value="' + esc(S.q || '') + '"></div>' +
      '<div class="chips" style="margin-top:10px">' + Object.keys(GRP).map(function (k) { return '<button class="chip' + (g === k ? ' on' : '') + '" data-vg="' + k + '">' + GRP[k] + '</button>'; }).join('') + '</div>' +
      '<div class="tools"><div class="seg"><button data-vo="en" class="' + (S.vorden !== 'es' ? 'on' : '') + '">EN</button><button data-vo="es" class="' + (S.vorden === 'es' ? 'on' : '') + '">ES</button></div><span class="small mut" id="vn"></span></div><div id="vbody" class="cap"></div>';
    function pinta() {
      var q = B.norm(S.q || ''), az0 = $('.az'); if (az0) az0.remove();
      var L = lista.filter(function (v) { return (g === 'all' || v.grp === g) && (!q || B.norm(v.en + ' ' + v.es).indexOf(q) > -1); });
      var key = function (v) { return B.norm(S.vorden === 'es' ? v.es : v.en); };
      L.sort(function (a, b) { return key(a).localeCompare(key(b), 'es'); });
      var grupos = {}, orden = [];
      L.forEach(function (v) { var l = (key(v)[0] || '#').toUpperCase(); if (!grupos[l]) { grupos[l] = []; orden.push(l); } grupos[l].push(v); });
      $('#vn').textContent = L.length + (L.length === 1 ? ' término' : ' términos');
      $('#vbody').innerHTML = L.length ? orden.map(function (l) {
        return '<div class="letter" id="L-' + l + '">' + l + '</div><div class="card list">' + grupos[l].map(function (v) {
          var a = S.vorden === 'es' ? v.es : v.en, b = S.vorden === 'es' ? v.en : v.es;
          return '<div class="it"' + (v.def ? ' data-def="' + v.def + '" style="cursor:pointer"' : (v.foto ? ' data-vf="' + esc(v.foto) + '" data-vt="' + esc(v.en + ' · ' + v.es) + '" style="cursor:pointer"' : '')) + '>' + (v.foto ? '<div class="vth"><img src="' + v.foto + '" loading="lazy" alt=""></div>' : '') + '<div class="tx"><div class="a">' + esc(a) + '</div><div class="b">' + esc(b) + '</div><span class="tag">' + GRP[v.grp] + (v.u ? ' · ' + esc(v.u) : '') + '</span></div>' + spk(v.en) + '</div>';
        }).join('') + '</div>';
      }).join('') : '<div class="empty">Sin resultados.</div>';
      if (!q && orden.length > 4) {
        var bar = document.createElement('div'); bar.className = 'az';
        bar.innerHTML = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function (l) { return '<span class="' + (grupos[l] ? '' : 'off') + '">' + l + '</span>'; }).join('');
        document.body.appendChild(bar);
        var salto = function (e) { var tt = e.touches ? e.touches[0] : e, el = document.elementFromPoint(tt.clientX, tt.clientY); if (!el || el.parentNode !== bar) return; var dst = $('#L-' + el.textContent); if (dst) { e.preventDefault(); scrollTo(0, dst.getBoundingClientRect().top + scrollY - $('.top').offsetHeight - 4); } };
        bar.addEventListener('touchstart', salto, { passive: false }); bar.addEventListener('touchmove', salto, { passive: false }); bar.addEventListener('click', salto);
      }
    }
    pinta();
    var inp = $('#vq'), t; inp.oninput = function () { S.q = inp.value; clearTimeout(t); t = setTimeout(pinta, 150); };
    app.onclick = function (e) {
      var c = e.target.closest('[data-vg]'); if (c) { S.vg = c.dataset.vg; return render(); }
      var o = e.target.closest('[data-vo]'); if (o) { S.vorden = o.dataset.vo; return render(); }
      var d = e.target.closest('[data-def]'); if (d) return go('defecto', d.dataset.def, true);
      var f = e.target.closest('[data-vf]'); if (f) return visor({ src: f.dataset.vf, pie: '', autor: 'ver Galería técnica', lic: 'ver ficha', fuente: '#' }, f.dataset.vt);
    };
  };

  /* ======================= SIGLAS ======================= */
  V.siglas = function () {
    cab('Siglas', root.SIGLAS.length + ' siglas habituales');
    app.innerHTML = segC() + '<div class="search">' + ICO('search') + '<input id="sq" type="text" placeholder="Busca una sigla: NCR, FOD, AMM…" autocomplete="off" autocapitalize="characters" value="' + esc(S.q || '') + '"></div><div class="card list" id="sbody" style="margin-top:12px"></div>';
    function pinta() {
      var q = B.norm(S.q || ''), L = root.SIGLAS.filter(function (x) { return !q || B.norm(x.join(' ')).indexOf(q) > -1; }).sort(function (a, b) { return a[0].localeCompare(b[0]); });
      $('#sbody').innerHTML = L.length ? L.map(function (x) { return '<div class="it"><div class="sig">' + esc(x[0]) + '</div><div class="tx"><div class="a">' + esc(x[1]) + '</div><div class="b">' + esc(x[2]) + '</div></div>' + spk(x[1]) + '</div>'; }).join('') : '<div class="empty">Sin resultados.</div>';
    }
    pinta();
    var inp = $('#sq'), t; inp.oninput = function () { S.q = inp.value; clearTimeout(t); t = setTimeout(pinta, 150); };
  };

  /* ======================= CONVERSOR ======================= */
  var MAG = {
    lon: { t: 'Longitud', u: { mm: 1, cm: 10, m: 1000, 'in': 25.4, ft: 304.8 } },
    par: { t: 'Par de apriete', u: { 'N·m': 1, 'lbf·in': 0.112985, 'lbf·ft': 1.355818, 'kgf·m': 9.80665 } },
    pre: { t: 'Presión', u: { bar: 1, psi: 0.0689476, kPa: 0.01, 'kgf/cm²': 0.980665 } },
    mas: { t: 'Masa', u: { kg: 1, g: 0.001, lb: 0.453592, oz: 0.0283495 } },
    tem: { t: 'Temperatura', u: { '°C': 0, '°F': 0, K: 0 } }
  };
  function fraccion(inch) { var d = 64, n = Math.round(inch * d); if (!n) return ''; var w = Math.floor(n / d), r = n % d; while (r && r % 2 === 0) { r /= 2; d /= 2; } return (w ? w + (r ? ' ' : '') : '') + (r ? r + '/' + d : '') + '"'; }
  V.conversor = function () {
    cab('Conversor de unidades', 'Para medidas, pares y presiones');
    var C = S.cv || (S.cv = { m: 'lon', u: 'in', v: '0.25' }), M = MAG[C.m];
    if (!(C.u in M.u)) C.u = Object.keys(M.u)[0];
    app.innerHTML = '<div class="chips">' + Object.keys(MAG).map(function (k) { return '<button class="chip' + (k === C.m ? ' on' : '') + '" data-mg="' + k + '">' + MAG[k].t + '</button>'; }).join('') + '</div>' +
      '<div class="card form"><div class="g2"><label>Valor<input id="cvv" inputmode="decimal" value="' + esc(C.v) + '"></label><label>Unidad<select id="cvu">' + Object.keys(M.u).map(function (u) { return '<option' + (u === C.u ? ' selected' : '') + '>' + u + '</option>'; }).join('') + '</select></label></div></div>' +
      '<div class="card list" id="cvo" style="margin-top:12px"></div><p class="small mut" style="margin:10px 4px">Valores de referencia. Para trabajos reales usa siempre el valor y la unidad del plano o del manual.</p>';
    function calc() {
      C.v = $('#cvv').value; C.u = $('#cvu').value; var v = parseFloat(String(C.v).replace(',', '.')), out = '';
      if (isNaN(v)) { $('#cvo').innerHTML = '<div class="empty">Escribe un valor</div>'; return; }
      Object.keys(M.u).forEach(function (u) {
        if (u === C.u) return; var r;
        if (C.m === 'tem') { var c = C.u === '°C' ? v : C.u === '°F' ? (v - 32) * 5 / 9 : v - 273.15; r = u === '°C' ? c : u === '°F' ? c * 9 / 5 + 32 : c + 273.15; }
        else r = v * M.u[C.u] / M.u[u];
        var txt = (Math.abs(r) >= 100 ? r.toFixed(1) : Math.abs(r) >= 1 ? r.toFixed(3) : r.toPrecision(3)).replace(/\.?0+$/, '');
        out += '<div class="it"><div class="tx"><div class="a cvn">' + txt + ' ' + u + '</div>' + (u === 'in' ? '<div class="b">≈ ' + fraccion(r) + ' (fracción de 1/64)</div>' : '') + '</div></div>';
      });
      $('#cvo').innerHTML = out;
    }
    calc();
    app.oninput = app.onchange = function (e) { if (e.target.id === 'cvv' || e.target.id === 'cvu') calc(); };
    app.onclick = function (e) { var b = e.target.closest('[data-mg]'); if (b) { C.m = b.dataset.mg; C.u = Object.keys(MAG[C.m].u)[0]; render(); } };
  };

  /* ======================= DEFECTOLOGÍA ======================= */
  V.defectos = function () {
    cab('Defectología', root.DEFECTOS.length + ' defectos con imagen');
    var c = S.param;
    if (!c) {
      app.innerHTML = '<div class="grid">' + root.CATS_DEF.map(function (k) {
        var ds = root.DEFECTOS.filter(function (d) { return d.cat === k.id; });
        var tiene = function (d, f) { return fotos(d).some(f); }, dp = ds.filter(function (d) { return tiene(d, function (x) { return !x.ref && !x.elem && !x.noaero; }); })[0] || ds.filter(function (d) { return tiene(d, function (x) { return !x.ref && !x.noaero; }); })[0] || ds.filter(function (d) { return tiene(d, function (x) { return !x.ref; }); })[0] || ds[0];
        return '<button class="card tile2" data-c="' + k.id + '">' + thumbDef(dp, 'timg') + '<div class="tb"><div class="t">' + ICO(k.ico) + ' ' + esc(k.es) + '</div><div class="e">' + esc(k.en) + ' · ' + ds.length + '</div></div></button>';
      }).join('') + '</div><button class="btn ghost" id="qd" style="margin-top:14px">' + ICO('target') + 'Reto: ¿qué defecto es?</button>';
      app.onclick = function (e) {
        var b = e.target.closest('[data-c]'); if (b) return go('defectos', b.dataset.c, true);
        if (e.target.closest('#qd')) iniciarLeccion(null, { titulo: 'Reto de defectología', cola: shuffle(root.DEFECTOS.filter(function (d) { return fotoReal(d); }).concat(shuffle(root.DEFECTOS.filter(function (d) { return !fotoReal(d); })).slice(0, 3))).slice(0, 10).map(function (d) { return { tipo: 'imagen', item: { id: d.id, en: d.en, es: d.es, tipo: 'term', img: d.id } }; }) });
      };
      return;
    }
    var k = catDef(c), lista = root.DEFECTOS.filter(function (d) { return d.cat === c; });
    cab(k.es, k.en);
    app.innerHTML = '<div class="card">' + lista.map(function (d) {
      var n = fotos(d).length;
      return '<button class="def" data-d="' + d.id + '">' + thumbDef(d, 'mini big') + '<div class="tx" style="flex:1"><div style="font-weight:700">' + esc(d.en) + '</div><div class="mut">' + esc(d.es) + '</div>' + (n ? '<span class="tag">' + ICO('camera') + '' + n + ' foto' + (n > 1 ? 's' : '') + '</span>' : '') + '</div><span class="mut">›</span></button>';
    }).join('') + '</div>';
    app.onclick = function (e) { var b = e.target.closest('[data-d]'); if (b) { S.dmodo = null; go('defecto', b.dataset.d, true); } };
  };
  V.defecto = function () {
    var d = defecto(S.param), k = catDef(d.cat), fs = fotos(d), modo = fs.length ? (S.dmodo || 'foto') : 'ilus';
    cab(d.es, k.es);
    var media;
    if (modo === 'foto') {
      media = '<div class="gal" id="gal">' + fs.map(function (f, i) {
        return '<figure class="slide" data-i="' + i + '"><div class="gimg"><img src="' + f.src + '" alt="' + esc(d.en) + '" ' + (i ? 'loading="lazy"' : '') + '><span class="zoom">⤢</span></div>' +
          '<figcaption>' + (f.ref ? '<span class="badge2 ref">Referencia FAA</span>' : f.elem ? '<span class="badge2">Foto del elemento</span>' : '<span class="badge2 ok">Foto del defecto</span>') + (f.noaero ? '<span class="badge2">No aeronáutica</span>' : '') +
          '<div>' + esc(f.pie) + '</div><div class="credit">' + credito(f) + '</div></figcaption></figure>';
      }).join('') + '</div>' + (fs.length > 1 ? '<div class="dots" id="gdots">' + fs.map(function (_, i) { return '<i class="' + (i ? '' : 'on') + '"></i>'; }).join('') + '</div>' : '');
    } else media = '<div class="illus">' + root.ilustracion(d) + '</div><div class="credit">Ilustración esquemática propia. El defecto está marcado en rojo.</div>';
    app.innerHTML = (fs.length ? '<div class="seg full"><button data-m="foto" class="' + (modo === 'foto' ? 'on' : '') + '">' + ICO('camera') + 'Fotos (' + fs.length + ')</button><button data-m="ilus" class="' + (modo === 'ilus' ? 'on' : '') + '">' + ICO('pen') + 'Esquema</button></div>' : '') + media +
      '<div class="names"><div class="card name"><div><div class="l">English</div><div class="v">' + esc(d.en) + '</div></div>' + spk(d.en) + '</div><div class="card name"><div><div class="l">Español</div><div class="v">' + esc(d.es) + '</div></div></div></div>' +
      '<div class="card block"><div class="l2">Qué es</div><div>' + esc(d.desc) + '</div></div>' +
      '<div class="card block"><div class="l2">Cómo redactarlo</div><div class="row" style="margin-top:4px"><div style="flex:1;font-weight:600">' + esc(d.ej) + '</div>' + spk(d.ej) + '</div></div>' +
      '<p class="small mut" style="margin:10px 4px 0">Material formativo: la aceptación o el rechazo siempre se decide contra el plano, la norma o el manual aplicable.</p>' +
      '<a class="btn" style="margin-top:12px;display:flex;align-items:center;justify-content:center;gap:8px;text-decoration:none" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(d.en.replace(/\s*\(.*?\)/g, '').split(' / ')[0] + ' aircraft inspection') + '">' + ICO('external') + 'Ver fotos reales en internet</a>' +
      '<button class="btn ghost" id="red" style="margin-top:10px">' + ICO('pen') + 'Redactar este hallazgo</button>';
    var g = $('#gal');
    if (g) g.addEventListener('scroll', function () { var i = Math.round(g.scrollLeft / g.clientWidth); $$('#gdots i').forEach(function (x, k) { x.classList.toggle('on', k === i); }); }, { passive: true });
    app.onclick = function (e) {
      var m = e.target.closest('[data-m]'); if (m) { S.dmodo = m.dataset.m; render(); return; }
      var sl = e.target.closest('.gimg'); if (sl) { visor(fs[+sl.parentNode.dataset.i], d.en); return; }
      if (e.target.closest('#red')) go('redactor', { def: d.id }, true);
    };
  };

  /* ======================= HERRAMIENTAS ======================= */
  var HERR = [
    { id: 'avion', ico: 'plane', t: 'Avión interactivo', d: 'Plano técnico: toca cada zona y aprende su nombre' },
    { id: 'redactor', ico: 'pen', t: 'Redactor de hallazgos', d: 'Escribe el hallazgo en inglés en segundos' },
    { id: 'conversor', ico: 'swap', t: 'Conversor de unidades', d: 'Pulgadas, par de apriete, presión y temperatura' },
    { id: 'alfa', ico: 'abc', t: 'Alfabeto y números', d: 'Deletreo OTAN, part numbers y medidas' },
    { id: 'galeria', ico: 'camera', t: 'Galería técnica', d: 'Herramientas, partes del avión y procesos' },
    { id: 'tarjetas', ico: 'cards', t: 'Tarjetas de repaso', d: 'Repasa frases y vocabulario' }
  ];
  function abrirTool(id) { if (id === 'tarjetas') S.tj = null; if (id === 'alfa') { S.cseg = 'alf'; return go('consulta'); } go(id, null, true); }
  V.herramientas = function () {
    cab('Herramientas', 'Para usar en el día a día');
    app.innerHTML = HERR.map(function (t) { return '<button class="card htool" data-tool="' + t.id + '"><span class="hi">' + ICO(t.ico) + '</span><div style="flex:1;text-align:left"><div class="t">' + esc(t.t) + '</div><div class="mut small">' + esc(t.d) + '</div></div><span class="mut">›</span></button>'; }).join('');
    app.onclick = function (e) { var t = e.target.closest('[data-tool]'); if (t) abrirTool(t.dataset.tool); };
  };

  /* ----- Galería ----- */
  V.galeria = function () {
    var sec = S.gs || 'her', G = root.GALERIA || {}, nombres = { her: 'Herramientas', par: 'Partes del avión', pro: 'Procesos' };
    cab('Galería técnica', 'Fotos reales con su nombre en inglés');
    app.innerHTML = '<div class="seg full">' + Object.keys(nombres).map(function (k) { return '<button data-gs="' + k + '" class="' + (k === sec ? 'on' : '') + '">' + nombres[k] + '</button>'; }).join('') + '</div>' +
      '<div class="ggrid">' + (G[sec] || []).map(function (f, i) { return '<div class="card gcard"><button class="gph" data-g="' + i + '"><img src="' + f.src + '" loading="lazy" alt=""></button><div class="gtx"><div><div class="t">' + esc(f.en) + '</div><div class="mut small">' + esc(f.es) + '</div></div>' + spk(f.en) + '</div></div>'; }).join('') + '</div>' +
      '<button class="btn acc" id="gq" style="margin-top:14px">' + ICO('target') + 'Reto: ¿cómo se llama en inglés?</button>';
    app.onclick = function (e) {
      var b = e.target.closest('[data-gs]'); if (b) { S.gs = b.dataset.gs; return render(); }
      var g = e.target.closest('[data-g]'); if (g) { var f = G[sec][+g.dataset.g]; return visor(f, f.en + ' · ' + f.es); }
      if (e.target.closest('#gq')) { var it = G[sec].map(function (f) { return { id: 'g' + hash(f.en), en: f.en, es: f.es, tipo: 'term', foto: f.src }; }); iniciarLeccion(null, { titulo: 'Reto · ' + nombres[sec], cola: shuffle(it).slice(0, 10).map(function (x) { return { tipo: 'imagen', item: x, pool: it }; }) }); }
    };
  };

  /* ----- Avión interactivo ----- */
  V.avion = function () {
    var A = root.AVION, vista = S.av || 'planta', reto = S.reto;
    cab('Avión interactivo', A.vistas[vista].t);
    app.innerHTML = '<div class="seg full">' + Object.keys(A.vistas).map(function (k) { return '<button data-vw="' + k + '" class="' + (k === vista ? 'on' : '') + '">' + { planta: 'Planta', perfil: 'Perfil', estructura: 'Estructura' }[k] + '</button>'; }).join('') + '</div>' +
      '<div class="card plane" id="plane">' + A.vistas[vista].svg + '</div>' +
      (reto ? '' : '<div class="row" style="justify-content:space-between;margin:8px 2px 0"><span class="small mut">Toca una zona del plano</span><button class="chip' + (S.etq ? ' on' : '') + '" id="etq">Nombres en inglés</button></div>') +
      '<div id="pinfo"></div>' +
      '<button class="btn ' + (reto ? 'ghost' : 'acc') + '" id="rt" style="margin-top:10px">' + (reto ? 'Salir del reto' : '' + ICO('target') + 'Modo reto: «Toca el…»') + '</button>';
    var partes = []; $$('#plane [data-p]').forEach(function (el) { if (partes.indexOf(el.dataset.p) < 0) partes.push(el.dataset.p); });
    if (S.etq && !reto) { var sv = $('#plane svg'), hechos = {}; $$('#plane [data-p]').forEach(function (el) { var id = el.dataset.p; if (hechos[id]) return; hechos[id] = 1; try { var bb = el.getBBox(); var t = document.createElementNS('http://www.w3.org/2000/svg', 'text'); t.setAttribute('x', bb.x + bb.width / 2); t.setAttribute('y', bb.y + bb.height / 2 + 2.5); t.setAttribute('text-anchor', 'middle'); t.setAttribute('class', 'tag-l'); t.textContent = A.partes[id][0].split(' (')[0].split(' / ')[0]; sv.appendChild(t); } catch (er) {} }); }
    function info(id) {
      var p = A.partes[id];
      $$('#plane [data-p]').forEach(function (el) { el.classList.toggle('hl', el.dataset.p === id); });
      var fp = ((root.GALERIA || {}).par || []).filter(function (f) { return f.parte === id; })[0];
      $('#pinfo').innerHTML = '<div class="card name"><div><div class="l">English</div><div class="v">' + esc(p[0]) + '</div><div class="mut">' + esc(p[1]) + '</div></div>' + spk(p[0]) + '</div>' + (fp ? '<button class="card pphoto" id="pph"><img src="' + fp.src + '" alt=""><span>' + ICO('camera') + 'Foto real</span></button>' : '') + '<div class="card block small">' + esc(p[2]) + '</div>';
      if (fp) $('#pph').onclick = function () { visor(fp, p[0] + ' · ' + p[1]); };
      hablar(p[0]);
    }
    function nuevaPregunta() {
      reto.obj = pick(partes.filter(function (x) { return x !== reto.obj; }));
      $('#pinfo').innerHTML = '<div class="card retoq"><div class="kicker">Pregunta ' + (reto.n + 1) + ' de 10 · ' + reto.ok + ' aciertos</div><div class="row"><div class="v" style="flex:1">Toca: <b>' + esc(A.partes[reto.obj][0]) + '</b></div>' + spk(A.partes[reto.obj][0]) + '</div></div>';
      $$('#plane [data-p]').forEach(function (el) { el.classList.remove('hl', 'bad'); });
    }
    if (reto) nuevaPregunta();
    var ocupado = false;
    $('#plane').onclick = function (e) {
      var el = e.target.closest('[data-p]'); if (!el) return;
      var id = el.dataset.p;
      if (!reto) return info(id);
      if (ocupado) return; ocupado = true;
      var ok = id === reto.obj; reto.n++; if (ok) reto.ok++;
      $$('#plane [data-p]').forEach(function (x) { if (x.dataset.p === reto.obj) x.classList.add('hl'); else if (x.dataset.p === id) x.classList.add('bad'); });
      toast(ok ? '¡Correcto!' : 'Era: ' + A.partes[reto.obj][1]);
      if (reto.n >= 10) { var r = reto; S.reto = null; setTimeout(function () { sumarXP(r.ok); $('#pinfo').innerHTML = '<div class="card block" style="text-align:center"><div style="font-size:40px">' + (r.ok >= 8 ? '' + ICO('trophy') + '' : '✈️') + '</div><b>' + r.ok + ' de 10</b><div class="mut small">+' + r.ok + ' XP</div></div>'; $('#rt').textContent = '' + ICO('target') + 'Repetir reto'; $('#rt').className = 'btn acc'; }, 900); }
      else setTimeout(function () { ocupado = false; nuevaPregunta(); }, 900);
    };
    app.onclick = function (e) {
      var v = e.target.closest('[data-vw]'); if (v) { S.av = v.dataset.vw; if (S.reto) S.reto = { n: 0, ok: 0 }; return render(); }
      if (e.target.closest('#rt')) { S.reto = S.reto ? null : { n: 0, ok: 0 }; render(); }
      if (e.target.closest('#etq')) { S.etq = !S.etq; render(); }
    };
  };

  /* ----- Redactor de hallazgos ----- */
  var COMP = [['harness', 'mazo'], ['wire', 'cable'], ['connector', 'conector'], ['clamp', 'abrazadera'], ['skin', 'revestimiento'], ['frame', 'cuaderna'], ['stringer', 'larguerillo'], ['clip', 'escuadra / clip'], ['bracket', 'soporte'], ['floor beam', 'viga de suelo'], ['fillet seal', 'cordón de sellado'], ['fastener', 'fijación'], ['bolt', 'tornillo'], ['rivet', 'remache'], ['panel', 'panel'], ['pipe', 'tubería'], ['composite panel', 'panel de composite']];
  var ACC = [['', '— sin acción —', '|'], ['rework', 'Retrabajo requerido', 'Rework required.|Rework is required.'], ['ncr', 'Abrir NCR', 'NCR raised.|An NCR has been raised.'], ['eng', 'Pendiente de ingeniería', 'Engineering disposition required.|An engineering disposition is required.'], ['replace', 'Sustituir pieza', 'Part to be replaced.|The part must be replaced.'], ['clean', 'Limpiar la zona', 'Area to be cleaned.|The area must be cleaned.'], ['ok', 'Aceptable', 'Within limits. Acceptable as is.|The damage is within limits and is acceptable as is.']];
  V.redactor = function () {
    cab('Redactor de hallazgos', 'Defecto → ubicación → tamaño → acción');
    var R = S.red || (S.red = { def: root.DEFECTOS[0].id, comp: 'harness', fr: '', str: '', lado: 'LH', zona: '', med: '', tipoMed: 'long', acc: 'ncr' });
    if (S.param && S.param.def) { R.def = S.param.def; S.param = null; }
    function sel(id, ops, v) { return '<select id="' + id + '">' + ops.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>'; }
    app.innerHTML = '<div class="card form">' +
      '<label>Defecto' + sel('f-def', root.DEFECTOS.map(function (d) { return [d.id, d.es + ' · ' + d.en]; }), R.def) + '</label>' +
      '<label>Elemento afectado' + sel('f-comp', COMP.map(function (c) { return [c[0], c[1] + ' · ' + c[0]]; }), R.comp) + '</label>' +
      '<div class="g3"><label>Cuaderna (FR)<input id="f-fr" inputmode="numeric" placeholder="42" value="' + esc(R.fr) + '"></label><label>Larguerillo (STR)<input id="f-str" inputmode="numeric" placeholder="18" value="' + esc(R.str) + '"></label><label>Lado' + sel('f-lado', [['LH', 'LH'], ['RH', 'RH'], ['CTR', 'Centro']], R.lado) + '</label></div>' +
      '<label>Zona' + sel('f-zona', [['', '—'], ['upper', 'superior'], ['lower', 'inferior'], ['forward', 'delantera'], ['aft', 'trasera'], ['inboard', 'interior'], ['outboard', 'exterior']], R.zona) + '</label>' +
      '<div class="g2"><label>Medida (mm)<input id="f-med" inputmode="decimal" placeholder="5" value="' + esc(R.med) + '"></label><label>Tipo' + sel('f-tm', [['long', 'longitud'], ['deep', 'profundidad'], ['wide', 'anchura'], ['diameter', 'diámetro']], R.tipoMed) + '</label></div>' +
      '<label>Acción' + sel('f-acc', ACC.map(function (a) { return [a[0], a[1]]; }), R.acc) + '</label></div>' +
      '<div class="h2">Estilo registro (telegráfico)</div><div class="card out"><div id="o1"></div><div class="row"><button class="chip" data-copy="o1">Copiar</button><span style="flex:1"></span><button class="spk" id="s1">' + ICO_SPK + '</button></div></div>' +
      '<div class="h2">Frase completa</div><div class="card out"><div id="o2"></div><div class="row"><button class="chip" data-copy="o2">Copiar</button><span style="flex:1"></span><button class="spk" id="s2">' + ICO_SPK + '</button></div></div>';
    function leer() {
      R.def = $('#f-def').value; R.comp = $('#f-comp').value; R.fr = $('#f-fr').value.trim(); R.str = $('#f-str').value.trim(); R.lado = $('#f-lado').value; R.zona = $('#f-zona').value; R.med = $('#f-med').value.trim().replace(',', '.'); R.tipoMed = $('#f-tm').value; R.acc = $('#f-acc').value;
      var d = defecto(R.def), nombre = d.en.split(' / ')[0].replace(/\s*\(.*\)/, ''), N = nombre.charAt(0).toUpperCase() + nombre.slice(1), n = nombre.charAt(0).toLowerCase() + nombre.slice(1);
      if (/^(FOD|NCR)/.test(nombre)) n = nombre;
      var loc = []; if (R.fr) loc.push('FR ' + R.fr); if (R.str) loc.push('STR ' + R.str);
      var locT = loc.length ? loc.join(' / ') + ' ' + R.lado : (R.lado !== 'CTR' ? R.lado + ' side' : 'centre line');
      var locF = loc.length ? loc.join(', ') + ' ' + R.lado : (R.lado !== 'CTR' ? 'the ' + R.lado + ' side' : 'the centre line');
      var zona = R.zona ? R.zona + ' ' : '';
      var med = { long: 'long', deep: 'deep', wide: 'wide', diameter: 'in diameter' }[R.tipoMed];
      var a = ACC.filter(function (x) { return x[0] === R.acc; })[0][2].split('|');
      var t1 = N + ' found on ' + zona + R.comp + ' at ' + locT + '.' + (R.med ? ' ' + { long: 'Length', deep: 'Depth', wide: 'Width', diameter: 'Diameter' }[R.tipoMed] + ': ' + R.med + ' mm.' : '') + (a[0] ? ' ' + a[0] : '');
      var incontable = /(corrosion|chafing|contamination|porosity|delamination|swarf|sealant|fod|damage|squeeze-out|routing|clearance|adhesion|bonding|insulation)/i.test(nombre);
      var suj = incontable ? N : (/^[aeiou]/i.test(n) ? 'An ' : 'A ') + n;
      var t2 = suj + ' was found on the ' + zona + R.comp + ' at ' + locF + '.' + (R.med ? ' The affected area is ' + R.med + ' mm ' + med + '.' : '') + (a[1] ? ' ' + a[1] : '');
      $('#o1').textContent = t1; $('#o2').textContent = t2;
    }
    leer();
    app.oninput = app.onchange = function (e) { if (e.target.closest('.form')) leer(); };
    app.onclick = function (e) {
      var c = e.target.closest('[data-copy]'); if (c) { var t = $('#' + c.dataset.copy).textContent; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast('Copiado'); }, function () { toast('No se pudo copiar'); }); }
      if (e.target.closest('#s1')) hablar($('#o1').textContent); if (e.target.closest('#s2')) hablar($('#o2').textContent);
    };
  };

  /* ----- Alfabeto y números ----- */
  var OTAN = 'Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu'.split(' ');
  var NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  function deletrear(ref) { return ref.split('').map(function (c) { if (/[A-Z]/.test(c)) return OTAN[c.charCodeAt(0) - 65]; if (/[0-9]/.test(c)) return NUM[+c]; if (c === '-') return 'dash'; return ''; }).filter(Boolean).join(', '); }
  function refAleatoria() { var L = 'ABCDEFGHJKLMNPRSTUVWXYZ'.split(''); return pick(L) + Math.floor(Math.random() * 90 + 10) + pick(L) + '-' + Math.floor(Math.random() * 9000 + 1000); }
  var LECT = { '2.5 mm': 'two point five millimetres', '0.25 mm': 'zero point two five millimetres', '1,500 ft': 'one thousand five hundred feet', '25 N·m': 'twenty-five newton metres', '0.8 mm': 'zero point eight millimetres', '12.7 mm': 'twelve point seven millimetres', '3/16 in': 'three sixteenths of an inch', '45°': 'forty-five degrees', '10 mΩ': 'ten milliohms', '120 °C': 'one hundred and twenty degrees Celsius' };
  V.alfabeto = function () {
    cab('Alfabeto y números', 'Deletreo OTAN y lectura de medidas');
    var m = S.am || 'tabla';
    var h = segC() + '<div class="seg full sub"><button data-am="tabla" class="' + (m === 'tabla' ? 'on' : '') + '">Alfabeto</button><button data-am="dictado" class="' + (m === 'dictado' ? 'on' : '') + '">Dictado</button><button data-am="numeros" class="' + (m === 'numeros' ? 'on' : '') + '">Medidas</button></div>';
    if (m === 'tabla') {
      h += '<div class="otan">' + OTAN.map(function (w, i) { return '<button class="card ol" data-say="' + w + '"><b>' + String.fromCharCode(65 + i) + '</b><span>' + w + '</span></button>'; }).join('') + '</div>' +
        '<div class="h2">Números</div><div class="otan">' + NUM.map(function (w, i) { return '<button class="card ol" data-say="' + (i === 9 ? 'niner' : w) + '"><b>' + i + '</b><span>' + (i === 9 ? 'nine / niner' : w) + '</span></button>'; }).join('') + '</div>' +
        '<div class="card block small" style="margin-top:12px">' + ICO('info') + 'Toca una letra para oírla. En referencias se suele decir <b>zero</b> (no «oh») y en radio <b>niner</b> para el 9.</div>';
      app.innerHTML = h;
    } else if (m === 'dictado') {
      var D = S.dict || (S.dict = { ref: refAleatoria(), n: 0, ok: 0 });
      h += '<div class="card block"><div class="kicker">Escucha la referencia y escríbela</div><div class="row" style="margin:12px 0"><button class="bigspk sm" id="pl">' + ICO_SPK + '</button><button class="chip" id="plS">' + ICO('slow') + 'Lento</button><span style="flex:1"></span><span class="mut small">' + D.ok + '/' + D.n + ' aciertos</span></div>' +
        '<input class="inp" id="dr" placeholder="Ej.: D52A-1180" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false"><button class="btn" id="dc" style="margin-top:10px">Comprobar</button><div id="dres"></div></div>' +
        '<div class="card block small mut">Se dicta como en la línea: letras en alfabeto OTAN, cifras una a una y «dash» para el guion.</div>';
      app.innerHTML = h;
      var decir = function (l) { hablar(deletrear(D.ref), l); };
      setTimeout(function () { decir(); }, 300);
      $('#pl').onclick = function () { decir(); }; $('#plS').onclick = function () { decir(true); };
      $('#dc').onclick = function () {
        var v = $('#dr').value.toUpperCase().replace(/\s/g, ''), ok = v === D.ref || v.replace(/-/g, '') === D.ref.replace(/-/g, ''); D.n++; if (ok) { D.ok++; sumarXP(2); }
        $('#dres').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'ko') + '" style="margin-top:12px"><div class="t">' + (ok ? '¡Correcto!' : 'No es correcto') + '</div><div class="s"><b>' + esc(D.ref) + '</b><br><span class="small">' + esc(deletrear(D.ref)) + '</span></div></div><button class="btn acc" id="dn">Siguiente</button>';
        $('#dn').onclick = function () { D.ref = refAleatoria(); render(); };
      };
    } else {
      var vals = Object.keys(LECT), NQ = S.nq || (S.nq = { v: pick(vals) });
      var correcta = LECT[NQ.v], ops = shuffle([correcta].concat(shuffle(vals.filter(function (x) { return x !== NQ.v; })).slice(0, 3).map(function (k) { return LECT[k]; })));
      h += '<div class="card block"><div class="kicker">¿Cómo se lee?</div><div class="bignum">' + esc(NQ.v) + '</div><div class="opts">' + ops.map(function (o, i) { return '<button class="opt" data-o="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div><div id="nres"></div></div>' +
        '<div class="card block small">' + ICO('info') + 'En inglés el decimal es un <b>punto</b> (<i>point</i>) y la coma separa los miles.</div>';
      app.innerHTML = h;
      $('.opts').onclick = function (e) {
        var b = e.target.closest('.opt'); if (!b || b.disabled) return; var ok = ops[+b.dataset.o] === correcta;
        $$('.opt').forEach(function (x) { x.disabled = true; if (ops[+x.dataset.o] === correcta) x.classList.add('good'); else if (x === b) x.classList.add('bad'); });
        hablar(correcta); if (ok) sumarXP(1);
        $('#nres').innerHTML = '<button class="btn acc" id="nn" style="margin-top:12px">Siguiente</button>'; $('#nn').onclick = function () { S.nq = { v: pick(vals.filter(function (x) { return x !== NQ.v; })) }; render(); };
      };
    }
    app.onclick = function (e) { var b = e.target.closest('[data-am]'); if (b) { S.am = b.dataset.am; render(); } };
  };

  /* ----- Tarjetas ----- */
  V.tarjetas = function () {
    cab('Tarjetas de repaso', 'Toca la tarjeta para girarla');
    var T = S.tj;
    if (!T) {
      var fuentes = [['favs', '' + ICO('star') + ' Mis frases favoritas']].concat(Object.keys(root.CATS_FRASES).map(function (k) { return ['f:' + k, 'Frases · ' + root.CATS_FRASES[k]]; })).concat(root.UNIDADES.map(function (u) { return ['u:' + u.id, 'Vocabulario · ' + u.t]; }));
      app.innerHTML = '<div class="h2" style="margin-top:4px">¿Qué quieres repasar?</div><div class="card list">' + fuentes.map(function (f) { return '<button class="it" data-src="' + f[0] + '" style="width:100%;text-align:left"><div class="tx"><div class="a">' + esc(f[1]) + '</div></div><span class="mut">›</span></button>'; }).join('') + '</div>';
      app.onclick = function (e) {
        var b = e.target.closest('[data-src]'); if (!b) return; var s = b.dataset.src, items;
        if (s === 'favs') items = root.FRASES.filter(function (f) { return esFav(f.id); });
        else if (s.indexOf('f:') === 0) items = root.FRASES.filter(function (f) { return f.cat === s.slice(2); });
        else items = itemsUnidad(unidad(s.slice(2))).v;
        if (!items.length) return toast('Aún no tienes favoritas');
        S.tj = { items: shuffle(items), i: 0, sabe: 0, dorso: false }; render();
      };
      return;
    }
    var it = T.items[T.i];
    if (!it) { app.innerHTML = '<div class="result"><div class="big">' + ICO('cards') + '</div><h2>¡Repaso terminado!</h2><p class="mut">Te sabías ' + T.sabe + ' a la primera</p><button class="btn acc" id="again">Repasar otra vez</button><button class="btn ghost" id="other" style="margin-top:10px">Elegir otras</button></div>'; app.onclick = function (e) { if (e.target.closest('#again')) { S.tj = { items: shuffle(T.items), i: 0, sabe: 0 }; render(); } if (e.target.closest('#other')) { S.tj = null; render(); } }; return; }
    app.innerHTML = '<div class="small mut" style="text-align:center;margin-bottom:8px">' + (T.i + 1) + ' / ' + T.items.length + '</div><div class="flip' + (T.dorso ? ' on' : '') + '" id="fc"><div class="face front"><div class="kicker">Español</div><div class="ft">' + esc(it.es) + '</div><div class="mut small">Toca para ver en inglés</div></div><div class="face backf"><div class="kicker">English</div><div class="ft">' + esc(it.en) + '</div>' + spk(it.en) + '</div></div>' +
      '<div class="row2" style="margin-top:16px"><button class="btn ghost" id="no">' + ICO('repeat') + 'Otra vez</button><button class="btn ok" id="si">✓ La sé</button></div>';
    app.onclick = function (e) {
      if (e.target.closest('#fc') && !e.target.closest('[data-say]')) { T.dorso = !T.dorso; $('#fc').classList.toggle('on', T.dorso); if (T.dorso) hablar(it.en); }
      if (e.target.closest('#si')) { T.sabe++; T.i++; T.dorso = false; render(); }
      if (e.target.closest('#no')) { T.items.push(it); T.i++; T.dorso = false; render(); }
    };
  };

  /* ======================= LECCIONES Y EXÁMENES ======================= */
  function palabras(s) { return s.replace(/[.,?!¿¡]/g, '').split(/\s+/).filter(Boolean); }
  function distractores(item, campo, n) {
    var pl = pool().filter(function (x) { return x.tipo === item.tipo && x.id !== item.id && x[campo] !== item[campo] && (!item.img || x.img); });
    var cerca = pl.filter(function (x) { return Math.abs(x[campo].length - item[campo].length) < 25; }), out = [], src = shuffle(cerca.length >= n * 2 ? cerca : pl);
    for (var i = 0; i < src.length && out.length < n; i++) if (out.indexOf(src[i][campo]) < 0) out.push(src[i][campo]);
    return out;
  }
  function generar(items) {
    var ej = [], terms = items.filter(function (x) { return x.tipo === 'term' && palabras(x.en).length <= 5; });
    shuffle(items).forEach(function (it, i) {
      var n = palabras(it.en).length, tipos = ['es2en', 'en2es', 'escucha'];
      if (it.tipo === 'frase' && n >= 3 && n <= 11) tipos.push('ordenar', 'ordenar');
      if (it.tipo === 'term' && n <= 3 && !/[()\/]/.test(it.en)) tipos.push('escribe');
      if (it.img) tipos.push('imagen', 'imagen');
      ej.push({ tipo: tipos[(i + Math.floor(Math.random() * tipos.length)) % tipos.length], item: it });
    });
    if (terms.length >= 4) ej.splice(Math.min(2, ej.length), 0, { tipo: 'pares', items: shuffle(terms).slice(0, 4) });
    var extra = shuffle(items)[0]; if (extra) ej.push({ tipo: extra.tipo === 'frase' && palabras(extra.en).length >= 3 && palabras(extra.en).length <= 11 ? 'ordenar' : 'escucha', item: extra });
    return ej;
  }

  var L = null;
  function iniciarLeccion(items, opt) {
    L = { opt: opt, cola: opt.cola || generar(items), i: 0, fallos: 0, aciertos: 0, falladosIds: {} };
    L.total = L.cola.length; pintarEjercicio();
  }
  function cerrarLeccion() { layer.innerHTML = ''; L = null; if (root.speechSynthesis) speechSynthesis.cancel(); render(); }
  function marco(body, puede) {
    var pct = Math.round(L.i / L.total * 100);
    layer.innerHTML = '<div class="lesson"><div class="lt"><button class="x" id="lx" aria-label="Salir">✕</button><div class="bar"><i style="width:' + pct + '%"></i></div>' + (L.opt.examen ? '<span class="small mut">' + (L.i + 1) + '/' + L.total + '</span>' : '') + '</div>' +
      '<div class="body">' + body + '</div><div id="foot"><button class="btn" id="chk" ' + (puede ? '' : 'disabled') + '>Comprobar</button></div></div>';
    $('#lx').onclick = function () { if (L.i === 0 || root.confirm('¿Salir? Perderás el avance de esta ' + (L.opt.examen ? 'prueba' : 'lección') + '.')) cerrarLeccion(); };
  }
  function imgItem(it) {
    if (it.foto) return '<img src="' + it.foto + '" alt="">';
    var d = defecto(it.img), f = fotoReal(d);
    return f ? '<img src="' + f.src + '" alt="">' : root.ilustracion(d);
  }
  function opciones(ops) { return '<div class="opts">' + ops.map(function (o, k) { return '<button class="opt" data-k="' + k + '">' + esc(o) + '</button>'; }).join('') + '</div>'; }
  function pintarEjercicio() {
    var e = L.cola[L.i]; if (!e) return finLeccion();
    var it = e.item, sel = null;
    if (e.tipo === 'quiz') {
      var q = e.q;
      marco('<div class="q">Elige la respuesta correcta</div><div class="prompt"><div class="p">' + esc(q[0]) + '</div></div>' + opciones(q[1]));
      $('.opts').onclick = function (ev) { var b = ev.target.closest('.opt'); if (!b) return; $$('.opt').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); sel = +b.dataset.k; $('#chk').disabled = false; };
      $('#chk').onclick = function () { var ok = sel === q[2]; $$('.opt').forEach(function (x) { var k = +x.dataset.k; if (k === q[2]) x.classList.add('good'); else if (k === sel) x.classList.add('bad'); }); corregir(ok, null, q[1][q[2]], q[3]); };
      return;
    }
    if (e.tipo === 'es2en' || e.tipo === 'en2es' || e.tipo === 'escucha' || e.tipo === 'imagen') {
      var cq = e.tipo === 'es2en' ? 'es' : 'en', ca = e.tipo === 'en2es' ? 'es' : 'en';
      var ops = shuffle([it[ca]].concat(e.pool ? shuffle(e.pool.filter(function (x) { return x[ca] !== it[ca]; })).slice(0, 3).map(function (x) { return x[ca]; }) : distractores(it, ca, 3)));
      var cab2 = e.tipo === 'escucha' ? '<div class="q">Escucha y elige lo que has oído</div><button class="bigspk" id="play">' + ICO_SPK + '</button><div style="text-align:center;margin:-12px 0 16px"><button class="chip" id="slow">' + ICO('slow') + 'Más despacio</button></div>'
        : e.tipo === 'imagen' ? '<div class="q">' + (it.foto ? '¿Cómo se llama en inglés?' : '¿Qué defecto es?') + '</div><div class="qimg">' + imgItem(it) + '</div>'
          : '<div class="q">' + (e.tipo === 'es2en' ? 'Elige la traducción en inglés' : '¿Qué significa?') + '</div><div class="prompt">' + (cq === 'en' ? spk(it.en) : '') + '<div class="p">' + esc(it[cq]) + '</div></div>';
      marco(cab2 + opciones(ops));
      if (e.tipo === 'escucha') { setTimeout(function () { hablar(it.en); }, 250); $('#play').onclick = function () { hablar(it.en); }; $('#slow').onclick = function () { hablar(it.en, true); }; }
      else if (cq === 'en' && e.tipo !== 'imagen') setTimeout(function () { hablar(it.en); }, 250);
      $('.opts').onclick = function (ev) { var b = ev.target.closest('.opt'); if (!b) return; $$('.opt').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); sel = ops[+b.dataset.k]; $('#chk').disabled = false; if (ca === 'en' && e.tipo !== 'escucha') hablar(sel); };
      $('#chk').onclick = function () { $$('.opt').forEach(function (x) { var v = ops[+x.dataset.k]; if (v === it[ca]) x.classList.add('good'); else if (v === sel) x.classList.add('bad'); }); corregir(sel === it[ca], it, it[ca] + (ca === 'en' ? '' : ' · ' + it.en)); };
      return;
    }
    if (e.tipo === 'escribe') {
      marco('<div class="q">Escucha y escríbelo en inglés</div><button class="bigspk" id="play">' + ICO_SPK + '</button><div style="text-align:center;margin:-12px 0 16px"><button class="chip" id="slow">' + ICO('slow') + 'Más despacio</button></div><div class="mut small" style="text-align:center;margin-bottom:8px">Pista: ' + esc(it.es) + '</div><input class="inp" id="w" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Escribe aquí">');
      setTimeout(function () { hablar(it.en); }, 250);
      $('#play').onclick = function () { hablar(it.en); }; $('#slow').onclick = function () { hablar(it.en, true); };
      $('#w').oninput = function () { $('#chk').disabled = !this.value.trim(); };
      $('#w').onkeydown = function (ev) { if (ev.key === 'Enter' && this.value.trim()) $('#chk').click(); };
      $('#chk').onclick = function () { var a = normTxt($('#w').value), b = normTxt(it.en), d = lev(a, b); $('#w').disabled = true; corregir(d <= (b.length > 8 ? 2 : 1), it, it.en, d > 0 && d <= 2 ? 'Casi: revisa la ortografía.' : null); };
      return;
    }
    if (e.tipo === 'ordenar') {
      var correctas = palabras(it.en), extra = distractores(it, 'en', 2).map(palabras).reduce(function (a, b) { return a.concat(b); }, []);
      extra = shuffle(extra.filter(function (w) { return correctas.map(function (x) { return x.toLowerCase(); }).indexOf(w.toLowerCase()) < 0; })).slice(0, Math.min(3, Math.max(1, Math.round(correctas.length / 3))));
      var banco = shuffle(correctas.concat(extra)), resp = [];
      marco('<div class="q">Traduce al inglés</div><div class="prompt"><div class="p">' + esc(it.es) + '</div></div><div class="answer" id="ans"></div><div class="bank" id="bank">' + banco.map(function (w, k) { return '<button class="word" data-k="' + k + '">' + esc(w) + '</button>'; }).join('') + '</div>');
      var pintar = function () { $('#ans').innerHTML = resp.map(function (k, pos) { return '<button class="word" data-pos="' + pos + '">' + esc(banco[k]) + '</button>'; }).join(''); $$('#bank .word').forEach(function (b) { b.classList.toggle('used', resp.indexOf(+b.dataset.k) > -1); }); $('#chk').disabled = !resp.length; };
      $('#bank').onclick = function (ev) { var b = ev.target.closest('.word'); if (!b || b.classList.contains('used')) return; resp.push(+b.dataset.k); pintar(); };
      $('#ans').onclick = function (ev) { var b = ev.target.closest('.word'); if (!b) return; resp.splice(+b.dataset.pos, 1); pintar(); };
      $('#chk').onclick = function () { corregir(resp.map(function (k) { return banco[k]; }).join(' ').toLowerCase() === correctas.join(' ').toLowerCase(), it, it.en); };
      return;
    }
    if (e.tipo === 'pares') {
      var izq = shuffle(e.items), der = shuffle(e.items), hechos = 0, fallo = false;
      marco('<div class="q">Une cada término con su traducción</div><div class="pairs" style="margin-top:16px"><div class="col" id="cl">' + izq.map(function (x) { return '<button class="opt" data-id="' + x.id + '">' + esc(x.es) + '</button>'; }).join('') + '</div><div class="col" id="cr">' + der.map(function (x) { return '<button class="opt" data-id="' + x.id + '">' + esc(x.en) + '</button>'; }).join('') + '</div></div>');
      $('#foot').innerHTML = '';
      var pk = function (ev, lado) {
        var b = ev.target.closest('.opt'); if (!b || b.classList.contains('gone')) return; if (lado === 'r') hablar(b.textContent);
        $$('#c' + lado + ' .opt').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel');
        var l = $('#cl .sel'), r = $('#cr .sel'); if (!l || !r) return;
        if (l.dataset.id === r.dataset.id) { [l, r].forEach(function (x) { x.classList.remove('sel'); x.classList.add('good'); setTimeout(function () { x.classList.add('gone'); }, 350); }); if (++hechos === e.items.length) setTimeout(function () { corregir(!fallo, null, null, null, true); }, 450); }
        else { fallo = true; [l, r].forEach(function (x) { x.classList.remove('sel'); x.classList.add('bad'); setTimeout(function () { x.classList.remove('bad'); }, 500); }); var p = P(); p.errores[l.dataset.id] = (p.errores[l.dataset.id] || 0) + 1; }
      };
      $('#cl').onclick = function (ev) { pk(ev, 'l'); }; $('#cr').onclick = function (ev) { pk(ev, 'r'); };
    }
  }
  function corregir(ok, it, sol, nota, esPares) {
    var p = P();
    if (it) {
      if (ok) { if (p.errores[it.id]) { p.errores[it.id]--; if (!p.errores[it.id]) delete p.errores[it.id]; } }
      else { p.errores[it.id] = (p.errores[it.id] || 0) + 1; if (!L.opt.examen && !L.falladosIds[it.id]) { L.falladosIds[it.id] = 1; L.cola.push({ tipo: 'es2en', item: it }); L.total++; } }
    }
    if (ok) L.aciertos++; else L.fallos++;
    Store.save();
    if (esPares && ok) { L.i++; return pintarEjercicio(); }
    var frases = ['¡Correcto!', '¡Muy bien!', '¡Perfecto!', '¡Exacto!', '¡Bien hecho!'];
    $('#foot').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'ko') + '"><div class="t">' + (ok ? pick(frases) : 'No es correcto') + '</div>' + (!ok && sol ? '<div class="s"><b>Correcta:</b> ' + esc(sol) + '</div>' : '') + (nota ? '<div class="s small">' + esc(nota) + '</div>' : '') + '</div><button class="btn ' + (ok ? 'ok' : 'ko') + '" id="sig">Continuar</button>';
    $$('.opt, .word').forEach(function (b) { b.disabled = true; });
    if (it) hablar(it.en);
    $('#sig').onclick = function () { L.i++; pintarEjercicio(); };
  }
  function finLeccion() {
    var o = L.opt, res, h;
    if (o.examen) {
      var nota = Math.round(L.aciertos / L.total * 100), ap = nota >= 80;
      res = o.fin && o.fin(nota);
      if (!ap) sumarXP(5);
      h = '<div class="big">' + (ap ? '' + ICO('award') + '' : '' + ICO('book') + '') + '</div><h2>' + (ap ? '¡Examen aprobado!' : 'Casi… inténtalo otra vez') + '</h2><div class="mut">' + esc(o.titulo) + '</div><div class="score ' + (ap ? 'ok' : 'ko') + '">' + nota + '%</div><div class="mut small">' + L.aciertos + ' de ' + L.total + ' correctas · necesitas 80%</div>' +
        (res && res.diploma ? '<div class="card block" style="margin-top:16px">' + ICO('award') + '<b>¡Has completado el nivel!</b> Ya tienes tu certificado de progreso.</div>' : '');
    } else {
      var xp = 10 + (L.fallos === 0 ? 5 : 0); sumarXP(xp); if (o.fin) o.fin();
      h = '<div class="big">' + (L.fallos === 0 ? '' + ICO('trophy') + '' : '' + ICO('check') + '') + '</div><h2>' + (L.fallos === 0 ? '¡Perfecto!' : '¡Completado!') + '</h2><div class="mut">' + esc(o.titulo || '') + '</div><div class="stats" style="margin-top:26px"><div class="card stat"><div class="v">+' + xp + '</div><div class="l">XP</div></div><div class="card stat"><div class="v">' + ICO('flame') + '' + racha() + '</div><div class="l">racha</div></div><div class="card stat"><div class="v">' + L.fallos + '</div><div class="l">fallos</div></div></div>';
    }
    layer.innerHTML = '<div class="lesson"><div class="body result">' + h + '</div><button class="btn acc" id="fin">Continuar</button></div>';
    $('#fin').onclick = function () { cerrarLeccion(); if (res && res.diploma) go('diploma', res.diploma, true); };
  }

  /* ======================= PERFIL ======================= */
  V.perfil = function () {
    var u = Store.user || {}, p = P();
    cab('Perfil', u.email || '');
    var dips = root.NIVELES.filter(function (n) { return p.diplomas[n.id]; });
    var nErr = Object.keys(p.errores).filter(function (k) { return p.errores[k] > 0; }).length;
    app.innerHTML = '<div class="card prof"><div class="avatar">' + esc($('#avatar').textContent) + '</div><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:18px">' + esc(u.nombre) + '</div><div class="mut small" style="overflow:hidden;text-overflow:ellipsis">' + esc(u.email) + '</div><div class="small" style="margin-top:4px">' + (Store.remoto ? '' + ICO('cloud') + 'Progreso guardado en tu cuenta' : '' + ICO('phone') + 'Modo local: progreso solo en este móvil') + '</div></div><button class="chip" id="ren">Editar</button></div>' +
      '<div class="stats" style="margin-top:10px"><div class="card stat"><div class="v">' + (p.xp || 0) + '</div><div class="l">XP total</div></div><div class="card stat"><div class="v">' + ICO('flame') + '' + racha() + '</div><div class="l">racha</div></div><div class="card stat"><div class="v">' + dips.length + '</div><div class="l">certificados</div></div></div>' +
      (nErr ? '<button class="btn acc" id="rep" style="margin-top:12px">Repasar mis fallos (' + nErr + ')</button>' : '') +
      (dips.length ? '<div class="h2">Certificados</div><div class="card list">' + dips.map(function (n) { return '<button class="it" data-dip="' + n.id + '" style="width:100%;text-align:left"><div class="tx"><div class="a">' + ICO('award') + '' + esc(n.t) + '</div><div class="b">' + esc(p.diplomas[n.id]) + '</div></div><span class="mut">›</span></button>'; }).join('') + '</div>' : '') +
      '<div class="h2">Audio</div><div class="card"><div class="rowl"><span>Acento</span><div class="seg"><button data-ac="en-GB" class="' + (AJ.acento === 'en-GB' ? 'on' : '') + '">Británico</button><button data-ac="en-US" class="' + (AJ.acento === 'en-US' ? 'on' : '') + '">Americano</button></div></div>' +
      '<div class="rowl"><span>Velocidad</span><div class="seg"><button data-vel="0" class="' + (!AJ.lenta ? 'on' : '') + '">Normal</button><button data-vel="1" class="' + (AJ.lenta ? 'on' : '') + '">Lenta</button></div></div><div class="rowl"><span>Probar voz</span>' + spk('The inspection has been accepted.') + '</div></div>' +
      '<div class="h2">Apariencia</div><div class="card"><div class="rowl"><span>Tema</span><div class="seg">' + [['light', 'Claro'], ['dark', 'Oscuro'], ['auto', 'Automático']].map(function (o) { return '<button data-tema="' + o[0] + '" class="' + ((AJ.tema || 'auto') === o[0] ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div></div></div>' +
      '<div class="h2">Objetivo diario</div><div class="card"><div class="rowl"><span>XP al día</span><div class="seg">' + [10, 30, 50].map(function (m) { return '<button data-meta="' + m + '" class="' + ((p.meta || 30) === m ? 'on' : '') + '">' + m + '</button>'; }).join('') + '</div></div></div>' +
      '<div class="h2">Contenido</div><div class="card block small">Las frases, la teoría y las ilustraciones son de elaboración propia, con terminología técnica general. No contiene documentación de ninguna empresa. Las fotos reales proceden de Wikimedia Commons, son de dominio público o de licencia libre y llevan su autor y fuente.</div>' +
      '<div style="margin-top:18px"><button class="btn ghost" id="out">Cerrar sesión</button></div><p class="small mut" style="text-align:center;margin-top:16px">Versión ' + esc(root.APP_VERSION) + '</p>';
    app.onclick = function (e) {
      var a = e.target.closest('[data-ac]'); if (a) { AJ.acento = a.dataset.ac; Store.ls('ajustes', AJ); render(); hablar('Good morning. Ready for inspection.'); return; }
      var tm = e.target.closest('[data-tema]'); if (tm) { AJ.tema = tm.dataset.tema; Store.ls('ajustes', AJ); aplicarTema(); render(); return; }
      var v = e.target.closest('[data-vel]'); if (v) { AJ.lenta = v.dataset.vel === '1'; Store.ls('ajustes', AJ); render(); return; }
      var m = e.target.closest('[data-meta]'); if (m) { P().meta = +m.dataset.meta; Store.save(); render(); return; }
      var d = e.target.closest('[data-dip]'); if (d) return go('diploma', d.dataset.dip, true);
      if (e.target.closest('#rep')) { var all = pool(), it = []; Object.keys(p.errores).forEach(function (k) { var x = all.filter(function (y) { return y.id === k; })[0]; if (x && it.indexOf(x) < 0) it.push(x); }); if (it.length < 4) it = it.concat(shuffle(all).slice(0, 4 - it.length)); return iniciarLeccion(it.slice(0, 8), { titulo: 'Repaso de fallos' }); }
      if (e.target.closest('#ren')) { var n = root.prompt('Tu nombre', u.nombre || ''); if (n && n.trim()) Store.renombrar(n.trim()).then(render); return; }
      if (e.target.closest('#out')) { if (root.confirm(Store.remoto ? '¿Cerrar sesión?' : '¿Cerrar sesión? En modo local se borrará el progreso de este móvil.')) Store.salir().then(mostrarAcceso); }
    };
  };

  /* ======================= ACCESO ======================= */
  var modo = 'entrar';
  function mostrarAcceso() {
    $('#shell').hidden = true; layer.innerHTML = '';
    var a = $('#auth'); a.hidden = false;
    var reg = modo === 'registro' || !Store.remoto;
    a.innerHTML = '<div class="auth"><img class="logo" src="icons/icon-192.png" alt=""><h1>Inglés Aeronáutico QA</h1><p>Curso de inglés técnico para inspectores de calidad y verificadores</p>' +
      '<div class="feat"><span>' + ICO('award') + 'Curso por niveles</span><span>' + ICO('alert') + ' ' + root.DEFECTOS.length + ' defectos</span><span>' + ICO('chat') + ' ' + root.FRASES.length + ' frases</span><span>' + ICO('plane') + 'Avión interactivo</span></div>' +
      (!Store.remoto ? '<div class="note">Versión de prueba: las cuentas en la nube aún no están activadas. Tu progreso se guardará en este dispositivo.</div>' : '') +
      '<form id="f">' + (reg ? '<label class="field"><span>Nombre</span><input name="nombre" autocomplete="name" required></label>' : '') +
      '<label class="field"><span>Correo electrónico</span><input name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="off" required></label>' +
      (Store.remoto ? '<label class="field"><span>Contraseña</span><input name="pass" type="password" autocomplete="' + (reg ? 'new-password' : 'current-password') + '" minlength="6" required></label>' : '') +
      '<div class="err" id="err"></div><button class="btn" type="submit" id="go">' + (reg ? 'Crear cuenta' : 'Iniciar sesión') + '</button></form>' +
      (Store.remoto ? '<button class="link" id="sw">' + (reg ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate') + '</button>' + (!reg ? '<button class="link" id="rec">He olvidado mi contraseña</button>' : '') : '') + '</div>';
    var f = $('#f');
    f.onsubmit = function (ev) {
      ev.preventDefault(); var nombre = f.nombre ? f.nombre.value.trim() : '', email = f.email.value.trim(), pass = f.pass ? f.pass.value : '';
      $('#go').disabled = true; $('#err').textContent = '';
      (reg ? Store.registrar(nombre, email, pass) : Store.entrar(email, pass)).then(arrancar).catch(function (e) { $('#err').textContent = e.message; $('#go').disabled = false; });
    };
    if ($('#sw')) $('#sw').onclick = function () { modo = reg ? 'entrar' : 'registro'; mostrarAcceso(); };
    if ($('#rec')) $('#rec').onclick = function () { var email = f.email.value.trim(); if (!email) { $('#err').textContent = 'Escribe tu correo y vuelve a pulsar.'; return; } Store.recuperar(email).then(function () { toast('Te hemos enviado un correo para cambiarla'); }).catch(function (e) { $('#err').textContent = e.message; }); };
  }
  function arrancar() { $('#auth').hidden = true; $('#shell').hidden = false; go('inicio'); }

  Store.onChange(function () { if (!L && !$('#shell').hidden && S.view !== 'frases' && S.view !== 'redactor') render(); });
  Store.init().then(function (u) { if (u) arrancar(); else mostrarAcceso(); });

  /* ======================= ACTUALIZACIONES ======================= */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      var avisar = function (w) { if ($('.update')) return; var d = document.createElement('div'); d.className = 'update'; d.innerHTML = '<div><b>Nueva versión disponible</b><br>Actualiza para ver las mejoras.</div><button>Actualizar</button>'; d.querySelector('button').onclick = function () { w.postMessage('skip'); }; document.body.appendChild(d); };
      if (reg.waiting && navigator.serviceWorker.controller) avisar(reg.waiting);
      reg.addEventListener('updatefound', function () { var w = reg.installing; w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) avisar(w); }); });
      document.addEventListener('visibilitychange', function () { if (!document.hidden) reg.update().catch(function () {}); });
    });
    var recargado = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (!recargado) { recargado = true; location.reload(); } });
  }
})(window);
