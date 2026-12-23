// Entrada amb contrasenya. Les dades només es poden llegir amb la sessió iniciada (regles de Firebase).
(function () {
  const CFG = window.FB_CONFIG, APP = window.APP_SCRIPT;
  if (!firebase.apps.length) firebase.initializeApp(CFG);
  const auth = firebase.auth();
  let started = false, box = null;
  function start() {
    if (started) return; started = true;
    if (box) box.remove();
    const s = document.createElement('script'); s.src = APP; document.body.appendChild(s);
  }
  function show() {
    if (box) return;
    box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#14161b;color:#fff;display:flex;align-items:center;justify-content:center;font:16px/1.4 system-ui,sans-serif';
    box.innerHTML = '<form style="width:280px;display:flex;flex-direction:column;gap:12px">' +
      '<div style="display:flex;gap:10px"><button type="button" data-u="jana">Jana</button><button type="button" data-u="elia">Èlia</button></div>' +
      '<input type="text" name="username" autocomplete="username" autocapitalize="none" placeholder="Usuari" aria-label="Usuari">' +
      '<input type="password" name="password" autocomplete="current-password" placeholder="Contrasenya" aria-label="Contrasenya">' +
      '<button type="submit">Entrar</button><div role="alert" style="min-height:22px;color:#ff9b9b;font-size:14px"></div></form>';
    const css = 'padding:12px;border-radius:8px;border:1px solid #444a57;background:#20242c;color:#fff;font:inherit;box-sizing:border-box;margin:0;';
    const form = box.querySelector('form'), usr = box.querySelector('[name=username]'), inp = box.querySelector('[type=password]'), err = box.querySelector('[role=alert]'), us = [...box.querySelectorAll('[data-u]')];
    us.forEach(b => { b.style.cssText = css + 'flex:1;cursor:pointer'; b.onclick = () => { usr.value = b.dataset.u; us.forEach(x => x.style.borderColor = x === b ? '#7fb2ff' : '#444a57'); inp.focus(); }; });
    usr.style.cssText = inp.style.cssText = css + 'width:100%';
    box.querySelector('[type=submit]').style.cssText = css + 'background:#2f6fde;border-color:#2f6fde;cursor:pointer;width:100%';
    form.onsubmit = async e => {
      e.preventDefault();
      const who = usr.value.trim().toLowerCase();
      if (!who) { err.textContent = 'Tria qui ets'; return; }
      err.textContent = '';
      try { await auth.signInWithEmailAndPassword(who + '@nostre.app', inp.value); }
      catch (x) { err.textContent = x.code === 'auth/network-request-failed' ? 'Sense connexió' : x.code === 'auth/too-many-requests' ? 'Massa intents, espera una mica' : 'Contrasenya incorrecta'; inp.select(); }
    };
    document.body.appendChild(box);
  }
  auth.onAuthStateChanged(u => u ? start() : show());
})();
