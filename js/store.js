/* Cuentas y progreso.
   Con Firebase configurado: registro con correo y contraseña, progreso en Firestore (usuarios/{uid}).
   Sin Firebase: modo local, el progreso se guarda en este dispositivo. */
(function (root) {
  'use strict';
  var V = '10.12.2', CDN = 'https://www.gstatic.com/firebasejs/' + V + '/';
  var cfg = root.FIREBASE_CONFIG || {};
  var remoto = !!(cfg.apiKey && cfg.projectId);
  var fb = null, user = null, saveTimer = null, listeners = [];

  function ls(k, v) {
    try {
      if (arguments.length === 1) { var r = localStorage.getItem('ae_' + k); return r ? JSON.parse(r) : null; }
      if (v === null) localStorage.removeItem('ae_' + k); else localStorage.setItem('ae_' + k, JSON.stringify(v));
    } catch (e) { return null; }
  }

  function vacio() { return { xp: 0, racha: 0, ultimoDia: '', hecho: {}, errores: {}, favs: [], diario: {}, meta: 30 }; }
  var P = ls('progreso') || vacio();

  function load(src) { return new Promise(function (ok, ko) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { ko(new Error('No se pudo cargar ' + src)); }; document.head.appendChild(s); }); }

  function initFirebase() {
    if (fb) return Promise.resolve(fb);
    return load(CDN + 'firebase-app-compat.js')
      .then(function () { return Promise.all([load(CDN + 'firebase-auth-compat.js'), load(CDN + 'firebase-firestore-compat.js')]); })
      .then(function () {
        root.firebase.initializeApp(cfg);
        fb = { auth: root.firebase.auth(), db: root.firebase.firestore() };
        try { fb.db.enablePersistence({ synchronizeTabs: true }).catch(function () {}); } catch (e) {}
        return fb;
      });
  }

  function mezclar(a, b) {
    /* Une progreso local y remoto quedándose con lo mejor de cada uno. */
    var r = vacio();
    r.xp = Math.max(a.xp || 0, b.xp || 0);
    var ua = a.ultimoDia || '', ub = b.ultimoDia || '';
    r.ultimoDia = ua > ub ? ua : ub; r.racha = ua > ub ? a.racha || 0 : ub > ua ? b.racha || 0 : Math.max(a.racha || 0, b.racha || 0);
    [a, b].forEach(function (p) {
      Object.keys(p.hecho || {}).forEach(function (k) { r.hecho[k] = Math.max(r.hecho[k] || 0, p.hecho[k]); });
      Object.keys(p.diario || {}).forEach(function (k) { r.diario[k] = Math.max(r.diario[k] || 0, p.diario[k]); });
      Object.keys(p.errores || {}).forEach(function (k) { r.errores[k] = Math.max(r.errores[k] || 0, p.errores[k]); });
      (p.favs || []).forEach(function (f) { if (r.favs.indexOf(f) < 0) r.favs.push(f); });
    });
    r.meta = b.meta || a.meta || 30;
    return r;
  }

  function errMsg(e) {
    var c = (e && e.code) || '';
    var M = {
      'auth/invalid-email': 'El correo no es válido.',
      'auth/missing-password': 'Escribe la contraseña.',
      'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
      'auth/email-already-in-use': 'Ya existe una cuenta con ese correo. Pulsa «Iniciar sesión».',
      'auth/invalid-credential': 'Correo o contraseña incorrectos.',
      'auth/wrong-password': 'Correo o contraseña incorrectos.',
      'auth/user-not-found': 'No hay ninguna cuenta con ese correo.',
      'auth/too-many-requests': 'Demasiados intentos. Espera unos minutos.',
      'auth/network-request-failed': 'Sin conexión. Inténtalo de nuevo cuando tengas cobertura.'
    };
    return M[c] || (e && e.message) || 'Ha ocurrido un error.';
  }

  var Store = {
    remoto: remoto,
    ls: ls,
    get p() { return P; },
    get user() { return user; },
    onChange: function (fn) { listeners.push(fn); },

    /* Arranque: devuelve el usuario si ya hay sesión. */
    init: function () {
      if (!remoto) { user = ls('usuarioLocal'); return Promise.resolve(user); }
      return initFirebase().then(function () {
        return new Promise(function (ok) {
          var first = true;
          fb.auth.onAuthStateChanged(function (u) {
            user = u ? { uid: u.uid, email: u.email, nombre: u.displayName || (u.email || '').split('@')[0] } : null;
            if (first) { first = false; (user ? Store.pull() : Promise.resolve()).then(function () { ok(user); }); }
          });
        });
      }).catch(function () { user = ls('usuarioLocal'); return user; });
    },

    registrar: function (nombre, email, pass) {
      if (!remoto) { user = { uid: 'local', email: email, nombre: nombre }; ls('usuarioLocal', user); return Promise.resolve(user); }
      return initFirebase().then(function () { return fb.auth.createUserWithEmailAndPassword(email, pass); })
        .then(function (c) { return c.user.updateProfile({ displayName: nombre }).then(function () { return c.user; }); })
        .then(function (u) {
          user = { uid: u.uid, email: u.email, nombre: nombre };
          return fb.db.collection('usuarios').doc(u.uid).set({ nombre: nombre, email: u.email, creado: new Date().toISOString(), progreso: P }).then(function () { return user; });
        }).catch(function (e) { throw new Error(errMsg(e)); });
    },

    entrar: function (email, pass) {
      return initFirebase().then(function () { return fb.auth.signInWithEmailAndPassword(email, pass); })
        .then(function (c) { user = { uid: c.user.uid, email: c.user.email, nombre: c.user.displayName || c.user.email.split('@')[0] }; return Store.pull(); })
        .then(function () { return user; })
        .catch(function (e) { throw new Error(errMsg(e)); });
    },

    recuperar: function (email) {
      return initFirebase().then(function () { return fb.auth.sendPasswordResetEmail(email); }).catch(function (e) { throw new Error(errMsg(e)); });
    },

    salir: function () {
      P = vacio(); ls('progreso', null);
      if (!remoto) { ls('usuarioLocal', null); user = null; return Promise.resolve(); }
      return fb.auth.signOut().then(function () { user = null; });
    },

    pull: function () {
      if (!remoto || !user) return Promise.resolve();
      return fb.db.collection('usuarios').doc(user.uid).get().then(function (d) {
        var rem = (d.exists && d.data().progreso) || vacio();
        P = mezclar(P, rem); ls('progreso', P);
        listeners.forEach(function (fn) { fn(); });
      }).catch(function () {});
    },

    save: function () {
      ls('progreso', P);
      if (!remoto || !user) return;
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        fb.db.collection('usuarios').doc(user.uid).set({ nombre: user.nombre, email: user.email, progreso: P, actualizado: new Date().toISOString() }, { merge: true }).catch(function () {});
      }, 800);
    },

    renombrar: function (nombre) {
      user.nombre = nombre;
      if (!remoto) { ls('usuarioLocal', user); return Promise.resolve(); }
      return fb.auth.currentUser.updateProfile({ displayName: nombre }).then(function () { Store.save(); });
    }
  };
  root.Store = Store;
})(window);
