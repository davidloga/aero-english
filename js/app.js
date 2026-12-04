/* Inglés Aeronáutico QA — interfaz */
(function (root) {
  'use strict';
  var Store = root.Store, B = root.Buscador;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var app = $('#app'), layer = $('#layer');
  var PLAN = root.buildPlan();
  var S = { view: Store.ls('vista') || 'frases', cat: 'all', orden: 'es', soloFavs: false, q: '', defCat: null, defSel: null };
  var AJ = Store.ls('ajustes') || { acento: 'en-GB', lenta: false };

  /* ---------- utilidades ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hoy(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function ayer() { var d = new Date(); d.setDate(d.getDate() - 1); return hoy(d); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('on'); }, 2200); }
  var ICO_SPK = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  function spk(txt) { return '<button class="spk" data-say="' + esc(txt) + '" aria-label="Escuchar">' + ICO_SPK + '</button>'; }

  /* ---------- voz ---------- */
  var voces = [];
  function cargarVoces() { if (root.speechSynthesis) voces = speechSynthesis.getVoices(); }
  cargarVoces(); if (root.speechSynthesis) speechSynthesis.onvoiceschanged = cargarVoces;
  function hablar(txt, lento) {
    if (!root.speechSynthesis) { toast('Este dispositivo no permite reproducir audio'); return; }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(txt);
    u.lang = AJ.acento; u.rate = (lento || AJ.lenta) ? 0.7 : 0.95;
    var v = voces.filter(function (x) { return x.lang && x.lang.replace('_', '-') === AJ.acento; });
    if (v.length) u.voice = v.filter(function (x) { return /enhanced|premium|natural/i.test(x.name); })[0] || v[0];
    speechSynthesis.speak(u);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-say]'); if (!b) return;
    e.stopPropagation(); hablar(b.getAttribute('data-say'));
  }, true);

  /* ---------- progreso ---------- */
  function P() { return Store.p; }
  function esFav(id) { return P().favs.indexOf(id) > -1; }
  function toggleFav(id) { var f = P().favs, i = f.indexOf(id); if (i > -1) f.splice(i, 1); else f.push(id); Store.save(); return i < 0; }
  function sumarXP(n) {
    var p = P(), d = hoy();
    if (p.ultimoDia !== d) { p.racha = p.ultimoDia === ayer() ? (p.racha || 0) + 1 : 1; p.ultimoDia = d; }
    p.xp = (p.xp || 0) + n; p.diario[d] = (p.diario[d] || 0) + n;
    Store.save();
  }
  function rachaActual() { var p = P(); return (p.ultimoDia === hoy() || p.ultimoDia === ayer()) ? p.racha || 0 : 0; }
  function pintarRacha() { var r = rachaActual(), el = $('#streak'); el.hidden = !r; el.textContent = '🔥 ' + r; }

  /* ---------- navegación ---------- */
  var TIT = { frases: ['Frases A–Z', 'Libro de frases de inspección'], buscar: ['Buscar', '¿Cómo se dice…?'], defectos: ['Defectología', 'Defectos en español e inglés'], aprende: ['Aprende', 'Lecciones cortas cada día'], perfil: ['Perfil', ''] };
  function go(v) { S.view = v; Store.ls('vista', v); render(); scrollTo(0, 0); }
  $('#nav').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-v]'); if (!b) return;
    var v = b.dataset.v;
    if (v === 'defectos' && S.view === 'defectos') { S.defCat = null; S.defSel = null; }
    go(v);
  });

  function render() {
    $$('#nav button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === S.view); });
    var t = TIT[S.view]; $('#title').textContent = t[0]; $('#subtitle').textContent = S.view === 'perfil' ? (Store.user && Store.user.email) || '' : t[1];
    pintarRacha();
    var az = $('.az'); if (az) az.remove();
    ({ frases: vFrases, buscar: vBuscar, defectos: vDefectos, aprende: vAprende, perfil: vPerfil })[S.view]();
  }

  /* ======================= FRASES A–Z ======================= */
  function claveOrden(f) { return B.norm(S.orden === 'es' ? f.es : f.en).replace(/^(el|la|los|las|un|una|the|a|an|por favor|please)\s+/, ''); }
  function vFrases() {
    var cats = root.CATS_FRASES;
    var lista = root.FRASES.filter(function (f) { return (S.cat === 'all' || f.cat === S.cat) && (!S.soloFavs || esFav(f.id)); });
    lista.sort(function (a, b) { return claveOrden(a).localeCompare(claveOrden(b), 'es'); });
    var grupos = {}, orden = [];
    lista.forEach(function (f) { var l = (claveOrden(f)[0] || '#').toUpperCase(); if (!grupos[l]) { grupos[l] = []; orden.push(l); } grupos[l].push(f); });

    var h = '<div class="chips"><button class="chip' + (S.cat === 'all' ? ' on' : '') + '" data-cat="all">Todas</button>' +
      Object.keys(cats).map(function (k) { return '<button class="chip' + (S.cat === k ? ' on' : '') + '" data-cat="' + k + '">' + esc(cats[k]) + '</button>'; }).join('') + '</div>' +
      '<div class="tools"><div class="seg"><button data-orden="es" class="' + (S.orden === 'es' ? 'on' : '') + '">Español</button><button data-orden="en" class="' + (S.orden === 'en' ? 'on' : '') + '">English</button></div>' +
      '<button class="chip' + (S.soloFavs ? ' on' : '') + '" id="favs">★ Favoritas</button></div>' +
      '<div class="small mut" style="margin:0 4px 4px">' + lista.length + ' frases</div>';
    if (!lista.length) h += '<div class="empty">' + (S.soloFavs ? 'Aún no tienes favoritas. Toca la ★ de una frase para guardarla aquí.' : 'No hay frases.') + '</div>';
    orden.forEach(function (l) {
      h += '<div class="letter" id="L-' + l + '">' + l + '</div><div class="card list">' + grupos[l].map(function (f) {
        var a = S.orden === 'es' ? f.es : f.en, b = S.orden === 'es' ? f.en : f.es;
        return '<div class="it"><div class="tx"><div class="a">' + esc(a) + '</div><div class="b">' + esc(b) + '</div>' + (S.cat === 'all' ? '<span class="tag">' + esc(cats[f.cat]) + '</span>' : '') + '</div>' +
          '<button class="star' + (esFav(f.id) ? ' on' : '') + '" data-fav="' + f.id + '" aria-label="Favorita">★</button>' + spk(f.en) + '</div>';
      }).join('') + '</div>';
    });
    app.innerHTML = h;

    if (orden.length > 4) {
      var az = document.createElement('div'); az.className = 'az';
      az.innerHTML = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function (l) { return '<span class="' + (grupos[l] ? '' : 'off') + '">' + l + '</span>'; }).join('');
      document.body.appendChild(az);
      var salto = function (e) {
        var t = e.touches ? e.touches[0] : e, el = document.elementFromPoint(t.clientX, t.clientY);
        if (!el || el.parentNode !== az) return; var dst = $('#L-' + el.textContent);
        if (dst) { e.preventDefault(); scrollTo(0, dst.getBoundingClientRect().top + scrollY - $('.top').offsetHeight - 4); }
      };
      az.addEventListener('touchstart', salto, { passive: false }); az.addEventListener('touchmove', salto, { passive: false }); az.addEventListener('click', salto);
    }
    app.onclick = function (e) {
      var c = e.target.closest('[data-cat]'); if (c) { S.cat = c.dataset.cat; return render(); }
      var o = e.target.closest('[data-orden]'); if (o) { S.orden = o.dataset.orden; return render(); }
      if (e.target.closest('#favs')) { S.soloFavs = !S.soloFavs; return render(); }
      var f = e.target.closest('[data-fav]'); if (f) { var on = toggleFav(f.dataset.fav); f.classList.toggle('on', on); toast(on ? 'Guardada en favoritas' : 'Quitada de favoritas'); if (S.soloFavs) render(); }
    };
  }

  /* ======================= BUSCAR ======================= */
  var EJEMPLOS = ['¿Cómo digo que falta una arandela?', 'el mazo está rozando', 'sellante sin curar', 'fuera de tolerancia', 'abrir una no conformidad', 'connector not locked', '¿Puedes repetirlo?'];
  function resaltar(txt, set) {
    return esc(txt).split(/(\s+)/).map(function (w) {
      var n = B.norm(w); return n && (set[n] || set[B.stem(n)]) ? '<mark>' + w + '</mark>' : w;
    }).join('');
  }
  function vBuscar() {
    app.innerHTML = '<div class="search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--mut)"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>' +
      '<input id="q" type="text" placeholder="Escribe en español o en inglés" autocomplete="off" autocapitalize="off" enterkeyhint="search" value="' + esc(S.q) + '"><button class="x" id="qx" ' + (S.q ? '' : 'hidden') + '>✕</button></div><div id="res"></div>';
    var inp = $('#q'), t;
    inp.addEventListener('input', function () { S.q = inp.value; $('#qx').hidden = !S.q; clearTimeout(t); t = setTimeout(resultados, 120); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') inp.blur(); });
    $('#qx').onclick = function () { S.q = ''; inp.value = ''; $('#qx').hidden = true; resultados(); inp.focus(); };
    resultados();
    $('#res').onclick = function (e) {
      var ej = e.target.closest('[data-ej]'); if (ej) { S.q = ej.dataset.ej; inp.value = S.q; $('#qx').hidden = false; resultados(); return; }
      var f = e.target.closest('[data-fav]'); if (f) { var on = toggleFav(f.dataset.fav); f.classList.toggle('on', on); toast(on ? 'Guardada en favoritas' : 'Quitada de favoritas'); return; }
      var d = e.target.closest('[data-def]'); if (d) { abrirDefecto(d.dataset.def); }
    };
  }
  function resultados() {
    var res = $('#res'); if (!res) return;
    if (!S.q.trim()) {
      res.innerHTML = '<div class="h2">Prueba con</div><div class="card hint">' + EJEMPLOS.map(function (e) { return '<button data-ej="' + esc(e) + '">' + esc(e) + '</button>'; }).join('') + '</div>' +
        '<p class="small mut" style="margin:14px 6px">Entiende sinónimos (rozado, roce, chafing…), palabras en los dos idiomas y pequeñas faltas de ortografía. Funciona sin cobertura.</p>';
      return;
    }
    var r = B.buscar(S.q), set = B.marcas(S.q);
    if (!r.length) { res.innerHTML = '<div class="empty">No he encontrado nada para «' + esc(S.q) + '».<br><br>Prueba con otra palabra clave, por ejemplo el nombre del defecto o de la pieza.</div>'; return; }
    res.innerHTML = '<div class="h2">' + r.length + ' resultado' + (r.length > 1 ? 's' : '') + '</div><div class="card list">' + r.map(function (x) {
      var o = x.doc.ref;
      if (x.doc.tipo === 'defecto') {
        var c = root.CATS_DEF.filter(function (k) { return k.id === o.cat; })[0];
        return '<div class="it" data-def="' + o.id + '" style="cursor:pointer"><div class="tx"><div class="kind">Defecto · ' + esc(c.es) + '</div><div class="a">' + resaltar(o.en, set) + '</div><div class="b">' + resaltar(o.es, set) + '</div></div>' + spk(o.en) + '</div>';
      }
      return '<div class="it"><div class="tx"><div class="a">' + resaltar(o.en, set) + '</div><div class="b">' + resaltar(o.es, set) + '</div></div><button class="star' + (esFav(o.id) ? ' on' : '') + '" data-fav="' + o.id + '">★</button>' + spk(o.en) + '</div>';
    }).join('') + '</div>';
  }

  /* ======================= DEFECTOLOGÍA ======================= */
  function foto(d) { return (root.FOTOS || {})[d.en] || null; }
  function vDefectos() {
    if (S.defSel) return vDefecto();
    if (!S.defCat) {
      app.innerHTML = '<div class="grid">' + root.CATS_DEF.map(function (c) {
        var n = root.DEFECTOS.filter(function (d) { return d.cat === c.id; }).length;
        return '<button class="card tile" data-c="' + c.id + '"><div class="ico">' + c.ico + '</div><div class="t">' + esc(c.es) + '</div><div class="e">' + esc(c.en) + '</div><div class="n">' + n + ' defectos</div></button>';
      }).join('') + '</div>';
      app.onclick = function (e) { var b = e.target.closest('[data-c]'); if (b) { S.defCat = b.dataset.c; render(); scrollTo(0, 0); } };
      return;
    }
    var c = root.CATS_DEF.filter(function (k) { return k.id === S.defCat; })[0];
    var lista = root.DEFECTOS.filter(function (d) { return d.cat === S.defCat; });
    app.innerHTML = '<button class="back" id="bk">‹ Categorías</button><div class="h2" style="margin-top:0">' + c.ico + ' ' + esc(c.es) + ' · ' + esc(c.en) + '</div><div class="card">' + lista.map(function (d) {
      var f = foto(d);
      return '<button class="def" data-d="' + d.id + '"><div class="thumb" ' + (f ? 'style="background-image:url(\'' + esc(f.url) + '\')"' : '') + '>' + (f ? '' : c.ico) + '</div><div class="tx" style="flex:1"><div style="font-weight:700">' + esc(d.es) + '</div><div class="mut">' + esc(d.en) + '</div></div><span class="mut">›</span></button>';
    }).join('') + '</div>';
    app.onclick = function (e) {
      if (e.target.closest('#bk')) { S.defCat = null; return render(); }
      var b = e.target.closest('[data-d]'); if (b) { S.defSel = b.dataset.d; render(); scrollTo(0, 0); }
    };
  }
  function abrirDefecto(id) { var d = root.DEFECTOS.filter(function (x) { return x.id === id; })[0]; S.defCat = d.cat; S.defSel = id; go('defectos'); }
  function vDefecto() {
    var d = root.DEFECTOS.filter(function (x) { return x.id === S.defSel; })[0];
    var c = root.CATS_DEF.filter(function (k) { return k.id === d.cat; })[0], f = foto(d);
    app.innerHTML = '<button class="back" id="bk">‹ ' + esc(c.es) + '</button>' +
      (f ? '<div class="photo" style="background-image:url(\'' + esc(f.url) + '\')"></div><div class="credit">Foto: ' + esc(f.autor) + ' · ' + esc(f.licencia) + ' · <a href="' + esc(f.fuente) + '" target="_blank" rel="noopener">fuente</a></div>'
        : '<div class="photo none"><div><div class="ico">' + c.ico + '</div><div class="small" style="margin-top:6px">Sin foto libre de derechos todavía</div></div></div>') +
      '<div class="names"><div class="card name"><div><div class="l">Español</div><div class="v">' + esc(d.es) + '</div></div></div>' +
      '<div class="card name"><div><div class="l">English</div><div class="v">' + esc(d.en) + '</div></div>' + spk(d.en) + '</div></div>' +
      '<div class="card block"><div class="l small mut" style="font-weight:700;text-transform:uppercase;letter-spacing:.5px">Qué es</div><div style="margin-top:4px">' + esc(d.desc) + '</div></div>' +
      '<div class="card block"><div class="small mut" style="font-weight:700;text-transform:uppercase;letter-spacing:.5px">Cómo redactarlo</div><div style="display:flex;gap:10px;align-items:center;margin-top:6px"><div style="flex:1;font-weight:600">' + esc(d.ej) + '</div>' + spk(d.ej) + '</div></div>';
    app.onclick = function (e) { if (e.target.closest('#bk')) { S.defSel = null; render(); } };
  }

  /* ======================= APRENDE ======================= */
  function vAprende() {
    var p = P(), xpHoy = p.diario[hoy()] || 0, meta = p.meta || 30;
    var nErr = Object.keys(p.errores).filter(function (k) { return p.errores[k] > 0; }).length;
    var h = '<div class="stats"><div class="card stat"><div class="v">🔥 ' + rachaActual() + '</div><div class="l">días seguidos</div></div>' +
      '<div class="card stat"><div class="v">' + (p.xp || 0) + '</div><div class="l">puntos XP</div></div>' +
      '<div class="card stat"><div class="v">' + Object.keys(p.hecho).length + '</div><div class="l">lecciones</div></div></div>' +
      '<div class="card goal"><div style="display:flex;justify-content:space-between"><b>Objetivo de hoy</b><span class="mut">' + Math.min(xpHoy, meta) + ' / ' + meta + ' XP</span></div><div class="bar"><i style="width:' + Math.min(100, xpHoy / meta * 100) + '%"></i></div></div>' +
      (nErr ? '<button class="btn acc" id="repaso" style="margin-top:12px">Repasar mis fallos (' + nErr + ')</button>' : '');
    PLAN.forEach(function (u) {
      var hechas = u.lecciones.filter(function (l) { return p.hecho[l.id]; }).length, next = false;
      h += '<div class="card unit"><div class="hd"><div class="ico">' + u.ico + '</div><div style="flex:1"><div class="t">' + esc(u.t) + '</div><div class="d">' + esc(u.d) + ' · ' + hechas + '/' + u.lecciones.length + '</div></div></div><div class="lessons">' +
        u.lecciones.map(function (l) {
          var cls = p.hecho[l.id] ? 'done' : (!next ? (next = true, 'next') : 'lock');
          return '<button class="les ' + cls + '" data-l="' + l.id + '">' + (p.hecho[l.id] ? '✓' : l.n) + '</button>';
        }).join('') + '</div></div>';
    });
    app.innerHTML = h;
    app.onclick = function (e) {
      if (e.target.closest('#repaso')) return iniciarRepaso();
      var b = e.target.closest('[data-l]'); if (!b) return;
      if (b.classList.contains('lock')) return toast('Completa antes la lección anterior de esta unidad');
      var l = buscarLeccion(b.dataset.l); iniciarLeccion(l.items, l.id, l.titulo);
    };
  }
  function buscarLeccion(id) {
    var r = null; PLAN.forEach(function (u) { u.lecciones.forEach(function (l) { if (l.id === id) r = { id: l.id, items: l.items, titulo: u.t + ' · ' + l.n }; }); });
    return r;
  }
  function todosItems() { var a = []; PLAN.forEach(function (u) { a = a.concat(u.items); }); return a; }
  function iniciarRepaso() {
    var p = P(), todos = todosItems();
    var it = todos.filter(function (x) { return p.errores[x.id] > 0; }).sort(function (a, b) { return p.errores[b.id] - p.errores[a.id]; }).slice(0, 8);
    if (it.length < 4) it = it.concat(shuffle(todos.filter(function (x) { return it.indexOf(x) < 0; })).slice(0, 4 - it.length));
    iniciarLeccion(it, null, 'Repaso de fallos');
  }

  /* ---------- motor de ejercicios ---------- */
  function palabras(s) { return s.replace(/[.,?!¿¡]/g, '').split(/\s+/).filter(Boolean); }
  function distractores(item, campo, n) {
    var pool = todosItems().filter(function (x) { return x.tipo === item.tipo && x.id !== item.id && x[campo] !== item[campo]; });
    var cerca = pool.filter(function (x) { return Math.abs(x[campo].length - item[campo].length) < 25; });
    return shuffle(cerca.length >= n ? cerca : pool).slice(0, n).map(function (x) { return x[campo]; });
  }
  function generar(items) {
    var ej = [], terms = items.filter(function (x) { return x.tipo === 'term' || palabras(x.en).length <= 5; });
    shuffle(items).forEach(function (it, i) {
      var tipos = ['es2en', 'en2es', 'escucha'], n = palabras(it.en).length;
      if (it.tipo === 'frase' && n >= 3 && n <= 11) tipos.push('ordenar', 'ordenar');
      ej.push({ tipo: tipos[(i + Math.floor(Math.random() * tipos.length)) % tipos.length], item: it });
    });
    if (terms.length >= 4) ej.splice(Math.min(3, ej.length), 0, { tipo: 'pares', items: shuffle(terms).slice(0, 4) });
    var extra = shuffle(items)[0];
    if (extra) ej.push({ tipo: extra.tipo === 'frase' && palabras(extra.en).length >= 3 && palabras(extra.en).length <= 11 ? 'ordenar' : 'escucha', item: extra });
    return ej;
  }

  var L = null;
  function iniciarLeccion(items, id, titulo) {
    L = { id: id, titulo: titulo, cola: generar(items), total: 0, i: 0, fallos: 0, aciertos: 0, falladosIds: {} };
    L.total = L.cola.length;
    pintarEjercicio();
  }
  function cerrarLeccion() { layer.innerHTML = ''; L = null; if (root.speechSynthesis) speechSynthesis.cancel(); render(); }
  function marco(body, puedeComprobar) {
    var pct = Math.round(L.aciertos / L.total * 100);
    layer.innerHTML = '<div class="lesson"><div class="lt"><button class="x" id="lx" aria-label="Salir">✕</button><div class="bar"><i style="width:' + pct + '%"></i></div></div>' +
      '<div class="body">' + body + '</div><div id="foot"><button class="btn" id="chk" ' + (puedeComprobar ? '' : 'disabled') + '>Comprobar</button></div></div>';
    $('#lx').onclick = function () { if (confirmSalir()) cerrarLeccion(); };
  }
  function confirmSalir() { return L.aciertos === 0 || root.confirm('¿Salir de la lección? Perderás el avance de esta lección.'); }

  function pintarEjercicio() {
    var e = L.cola[L.i];
    if (!e) return finLeccion();
    var it = e.item, sel = null;
    if (e.tipo === 'es2en' || e.tipo === 'en2es' || e.tipo === 'escucha') {
      var campoQ = e.tipo === 'es2en' ? 'es' : 'en', campoA = e.tipo === 'en2es' ? 'es' : 'en';
      var ops = shuffle([it[campoA]].concat(distractores(it, campoA, 3)));
      var cab = e.tipo === 'escucha'
        ? '<div class="q">Escucha y elige lo que has oído</div><button class="bigspk" id="play">' + ICO_SPK + '</button><div style="text-align:center;margin-top:-12px;margin-bottom:16px"><button class="chip" id="slow">🐢 Más despacio</button></div>'
        : '<div class="q">' + (e.tipo === 'es2en' ? 'Elige la traducción en inglés' : '¿Qué significa?') + '</div><div class="prompt">' + (campoQ === 'en' ? spk(it.en) : '') + '<div class="p">' + esc(it[campoQ]) + '</div></div>';
      marco(cab + '<div class="opts">' + ops.map(function (o, k) { return '<button class="opt" data-k="' + k + '">' + esc(o) + '</button>'; }).join('') + '</div>');
      if (e.tipo === 'escucha') { setTimeout(function () { hablar(it.en); }, 250); $('#play').onclick = function () { hablar(it.en); }; $('#slow').onclick = function () { hablar(it.en, true); }; }
      else if (campoQ === 'en') setTimeout(function () { hablar(it.en); }, 250);
      $('.opts').onclick = function (ev) {
        var b = ev.target.closest('.opt'); if (!b) return;
        $$('.opt').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); sel = ops[+b.dataset.k]; $('#chk').disabled = false;
        if (campoA === 'en') hablar(sel);
      };
      $('#chk').onclick = function () {
        var ok = sel === it[campoA];
        $$('.opt').forEach(function (x) { var v = ops[+x.dataset.k]; if (v === it[campoA]) x.classList.add('good'); else if (v === sel) x.classList.add('bad'); });
        corregir(ok, it, it[campoA] + (campoA === 'en' ? '' : ' · ' + it.en));
      };
    } else if (e.tipo === 'ordenar') {
      var correctas = palabras(it.en), extra = distractores(it, 'en', 2).map(palabras).reduce(function (a, b) { return a.concat(b); }, []);
      extra = shuffle(extra.filter(function (w) { return correctas.map(function (x) { return x.toLowerCase(); }).indexOf(w.toLowerCase()) < 0; })).slice(0, Math.min(3, Math.max(1, Math.round(correctas.length / 3))));
      var banco = shuffle(correctas.concat(extra)), resp = [];
      marco('<div class="q">Traduce al inglés</div><div class="prompt"><div class="p">' + esc(it.es) + '</div></div><div class="answer" id="ans"></div><div class="bank" id="bank">' +
        banco.map(function (w, k) { return '<button class="word" data-k="' + k + '">' + esc(w) + '</button>'; }).join('') + '</div>');
      var pintar = function () {
        $('#ans').innerHTML = resp.map(function (k, pos) { return '<button class="word" data-pos="' + pos + '">' + esc(banco[k]) + '</button>'; }).join('');
        $$('#bank .word').forEach(function (b) { b.classList.toggle('used', resp.indexOf(+b.dataset.k) > -1); });
        $('#chk').disabled = !resp.length;
      };
      $('#bank').onclick = function (ev) { var b = ev.target.closest('.word'); if (!b || b.classList.contains('used')) return; resp.push(+b.dataset.k); pintar(); };
      $('#ans').onclick = function (ev) { var b = ev.target.closest('.word'); if (!b) return; resp.splice(+b.dataset.pos, 1); pintar(); };
      $('#chk').onclick = function () {
        var dada = resp.map(function (k) { return banco[k]; }).join(' ').toLowerCase(), buena = correctas.join(' ').toLowerCase();
        corregir(dada === buena, it, it.en);
      };
    } else if (e.tipo === 'pares') {
      var izq = shuffle(e.items), der = shuffle(e.items), hechos = 0, fallo = false;
      marco('<div class="q">Une cada término con su traducción</div><div class="pairs" style="margin-top:16px"><div class="col" id="cl">' +
        izq.map(function (x) { return '<button class="opt" data-id="' + x.id + '">' + esc(x.es) + '</button>'; }).join('') + '</div><div class="col" id="cr">' +
        der.map(function (x) { return '<button class="opt" data-id="' + x.id + '">' + esc(x.en) + '</button>'; }).join('') + '</div></div>');
      $('#foot').innerHTML = '';
      var pick = function (ev, lado) {
        var b = ev.target.closest('.opt'); if (!b || b.classList.contains('gone')) return;
        if (lado === 'r') hablar(b.textContent);
        $$('#c' + lado + ' .opt').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel');
        var l = $('#cl .sel'), r = $('#cr .sel'); if (!l || !r) return;
        if (l.dataset.id === r.dataset.id) {
          [l, r].forEach(function (x) { x.classList.remove('sel'); x.classList.add('good'); setTimeout(function () { x.classList.add('gone'); }, 350); });
          if (++hechos === e.items.length) setTimeout(function () { corregir(!fallo, null, null, true); }, 450);
        } else {
          fallo = true; [l, r].forEach(function (x) { x.classList.remove('sel'); x.classList.add('bad'); setTimeout(function () { x.classList.remove('bad'); }, 500); });
          var p = P(); p.errores[l.dataset.id] = (p.errores[l.dataset.id] || 0) + 1;
        }
      };
      $('#cl').onclick = function (ev) { pick(ev, 'l'); }; $('#cr').onclick = function (ev) { pick(ev, 'r'); };
    }
  }

  function corregir(ok, it, sol, esPares) {
    var p = P();
    if (it) {
      if (ok) { if (p.errores[it.id]) p.errores[it.id] = Math.max(0, p.errores[it.id] - 1); if (!p.errores[it.id]) delete p.errores[it.id]; }
      else { p.errores[it.id] = (p.errores[it.id] || 0) + 1; L.fallos++; if (!L.falladosIds[it.id]) { L.falladosIds[it.id] = 1; L.cola.push({ tipo: 'es2en', item: it }); L.total++; } }
    } else if (!ok) L.fallos++;
    if (ok) L.aciertos++;
    Store.save();
    var foot = $('#foot');
    if (ok && esPares) { L.i++; return pintarEjercicio(); }
    var frases = ok ? ['¡Correcto!', '¡Muy bien!', '¡Perfecto!', '¡Exacto!'] : ['Respuesta correcta:'];
    foot.innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'ko') + '"><div class="t">' + (ok ? frases[Math.floor(Math.random() * frases.length)] : 'No es correcto') + '</div>' +
      (!ok && sol ? '<div class="s"><b>Respuesta correcta:</b> ' + esc(sol) + '</div>' : '') + '</div><button class="btn ' + (ok ? 'ok' : 'ko') + '" id="sig">Continuar</button>';
    $$('.opt, .word').forEach(function (b) { b.disabled = true; });
    if (it) hablar(it.en);
    $('#sig').onclick = function () { L.i++; pintarEjercicio(); };
  }

  function finLeccion() {
    var xp = 10 + (L.fallos === 0 ? 5 : 0), p = P();
    if (L.id) p.hecho[L.id] = 1;
    sumarXP(xp);
    var perfecto = L.fallos === 0;
    layer.innerHTML = '<div class="lesson"><div class="body result"><div class="big">' + (perfecto ? '🏆' : '✅') + '</div><h2>' + (perfecto ? '¡Lección perfecta!' : '¡Lección completada!') + '</h2>' +
      '<div class="mut">' + esc(L.titulo || '') + '</div><div class="stats" style="margin-top:26px"><div class="card stat"><div class="v">+' + xp + '</div><div class="l">XP</div></div>' +
      '<div class="card stat"><div class="v">🔥 ' + rachaActual() + '</div><div class="l">racha</div></div><div class="card stat"><div class="v">' + L.fallos + '</div><div class="l">fallos</div></div></div></div>' +
      '<button class="btn acc" id="fin">Continuar</button></div>';
    $('#fin').onclick = cerrarLeccion;
  }

  /* ======================= PERFIL ======================= */
  function vPerfil() {
    var u = Store.user || {}, p = P(), ini = (u.nombre || '?').trim().split(/\s+/).map(function (x) { return x[0]; }).slice(0, 2).join('').toUpperCase();
    app.innerHTML = '<div class="card prof"><div class="avatar">' + esc(ini) + '</div><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:18px">' + esc(u.nombre) + '</div><div class="mut small" style="overflow:hidden;text-overflow:ellipsis">' + esc(u.email) + '</div>' +
      '<div class="small" style="margin-top:4px">' + (Store.remoto ? '☁️ Progreso guardado en tu cuenta' : '📱 Modo local: progreso solo en este móvil') + '</div></div><button class="chip" id="ren">Editar</button></div>' +
      '<div class="stats" style="margin-top:10px"><div class="card stat"><div class="v">' + (p.xp || 0) + '</div><div class="l">XP total</div></div><div class="card stat"><div class="v">🔥 ' + rachaActual() + '</div><div class="l">racha</div></div><div class="card stat"><div class="v">' + p.favs.length + '</div><div class="l">favoritas</div></div></div>' +
      '<div class="h2">Audio</div><div class="card"><div class="rowl"><span>Acento</span><div class="seg"><button data-ac="en-GB" class="' + (AJ.acento === 'en-GB' ? 'on' : '') + '">Británico</button><button data-ac="en-US" class="' + (AJ.acento === 'en-US' ? 'on' : '') + '">Americano</button></div></div>' +
      '<div class="rowl"><span>Velocidad</span><div class="seg"><button data-vel="0" class="' + (!AJ.lenta ? 'on' : '') + '">Normal</button><button data-vel="1" class="' + (AJ.lenta ? 'on' : '') + '">Lenta</button></div></div>' +
      '<div class="rowl"><span>Probar voz</span>' + spk('The inspection has been accepted.') + '</div></div>' +
      '<div class="h2">Objetivo diario</div><div class="card"><div class="rowl"><span>XP al día</span><div class="seg">' + [10, 30, 50].map(function (m) { return '<button data-meta="' + m + '" class="' + ((p.meta || 30) === m ? 'on' : '') + '">' + m + '</button>'; }).join('') + '</div></div></div>' +
      '<div class="h2">Contenido</div><div class="card block small">Todas las frases y descripciones son de redacción propia, con terminología técnica general. No contiene documentación de ninguna empresa. Las fotos, cuando las hay, son de dominio público o de licencia libre y llevan su autor y fuente.</div>' +
      '<div style="margin-top:18px"><button class="btn ghost" id="out">Cerrar sesión</button></div>' +
      '<p class="small mut" style="text-align:center;margin-top:16px">Versión ' + esc(root.APP_VERSION) + '</p>';
    app.onclick = function (e) {
      var a = e.target.closest('[data-ac]'); if (a) { AJ.acento = a.dataset.ac; Store.ls('ajustes', AJ); render(); hablar('Good morning. Ready for inspection.'); return; }
      var v = e.target.closest('[data-vel]'); if (v) { AJ.lenta = v.dataset.vel === '1'; Store.ls('ajustes', AJ); render(); return; }
      var m = e.target.closest('[data-meta]'); if (m) { P().meta = +m.dataset.meta; Store.save(); render(); return; }
      if (e.target.closest('#ren')) { var n = root.prompt('Tu nombre', u.nombre || ''); if (n && n.trim()) Store.renombrar(n.trim()).then(render); return; }
      if (e.target.closest('#out')) { if (root.confirm(Store.remoto ? '¿Cerrar sesión?' : '¿Cerrar sesión? En modo local se borrará el progreso de este móvil.')) Store.salir().then(mostrarAcceso); }
    };
  }

  /* ======================= ACCESO ======================= */
  var modo = 'entrar';
  function mostrarAcceso() {
    $('#shell').hidden = true; layer.innerHTML = '';
    var a = $('#auth'); a.hidden = false;
    var reg = modo === 'registro' || !Store.remoto;
    a.innerHTML = '<div class="auth"><img class="logo" src="icons/icon-192.png" alt=""><h1>Inglés Aeronáutico QA</h1><p>Inglés técnico para inspectores de calidad y verificadores</p>' +
      (!Store.remoto ? '<div class="note">Versión de prueba: las cuentas en la nube aún no están activadas. Tu progreso se guardará en este dispositivo.</div>' : '') +
      '<form id="f">' + (reg ? '<label class="field"><span>Nombre</span><input name="nombre" autocomplete="name" required></label>' : '') +
      '<label class="field"><span>Correo electrónico</span><input name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="off" required></label>' +
      (Store.remoto ? '<label class="field"><span>Contraseña</span><input name="pass" type="password" autocomplete="' + (reg ? 'new-password' : 'current-password') + '" minlength="6" required></label>' : '') +
      '<div class="err" id="err"></div><button class="btn" type="submit" id="go">' + (reg ? 'Crear cuenta' : 'Iniciar sesión') + '</button></form>' +
      (Store.remoto ? '<button class="link" id="sw">' + (reg ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate') + '</button>' + (!reg ? '<button class="link" id="rec">He olvidado mi contraseña</button>' : '') : '') + '</div>';
    var f = $('#f');
    f.onsubmit = function (ev) {
      ev.preventDefault();
      var nombre = f.nombre ? f.nombre.value.trim() : '', email = f.email.value.trim(), pass = f.pass ? f.pass.value : '';
      $('#go').disabled = true; $('#err').textContent = '';
      (reg ? Store.registrar(nombre, email, pass) : Store.entrar(email, pass))
        .then(arrancar).catch(function (e) { $('#err').textContent = e.message; $('#go').disabled = false; });
    };
    if ($('#sw')) $('#sw').onclick = function () { modo = reg ? 'entrar' : 'registro'; mostrarAcceso(); };
    if ($('#rec')) $('#rec').onclick = function () {
      var email = f.email.value.trim(); if (!email) { $('#err').textContent = 'Escribe tu correo y vuelve a pulsar.'; return; }
      Store.recuperar(email).then(function () { toast('Te hemos enviado un correo para cambiarla'); }).catch(function (e) { $('#err').textContent = e.message; });
    };
  }
  function arrancar() { $('#auth').hidden = true; $('#shell').hidden = false; render(); }

  Store.onChange(function () { if (!L && !$('#shell').hidden && S.view !== 'buscar') render(); });
  Store.init().then(function (u) { if (u) arrancar(); else mostrarAcceso(); });

  /* ======================= ACTUALIZACIONES ======================= */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      var avisar = function (w) {
        if ($('.update')) return;
        var d = document.createElement('div'); d.className = 'update';
        d.innerHTML = '<div><b>Nueva versión disponible</b><br>Actualiza para ver las mejoras.</div><button>Actualizar</button>';
        d.querySelector('button').onclick = function () { w.postMessage('skip'); };
        document.body.appendChild(d);
      };
      if (reg.waiting && navigator.serviceWorker.controller) avisar(reg.waiting);
      reg.addEventListener('updatefound', function () {
        var w = reg.installing;
        w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) avisar(w); });
      });
      document.addEventListener('visibilitychange', function () { if (!document.hidden) reg.update().catch(function () {}); });
    });
    var recargado = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (!recargado) { recargado = true; location.reload(); } });
  }
})(window);
