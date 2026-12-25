{
  // Заявка: имя и телефон или Telegram, оба поля обязательные
  const T = document.documentElement.lang === 'en' ? {
    name: 'Enter your name',
    contact: 'Enter a phone number or Telegram',
    wrong: 'Check the number, including the country code, or the Telegram name, e.g. @username'
  } : {
    name: 'Укажите имя',
    contact: 'Укажите телефон или Telegram',
    wrong: 'Проверьте номер с кодом страны или имя в Telegram, например @username'
  };
  const isPhone = v => /^\+?[\d\s().-]+$/.test(v) && /^\d{9,15}$/.test(v.replace(/\D/g, ''));
  const isTelegram = v => /^(@|(https?:\/\/)?t\.me\/)?[a-z]\w{4,31}$/i.test(v);
  const check = i => {
    const v = i.value.trim();
    if (i.name === 'name') return v ? '' : T.name;
    if (!v) return T.contact;
    return isPhone(v) || isTelegram(v) ? '' : T.wrong;
  };
  const show = i => {
    const msg = check(i);
    i.nextElementSibling.textContent = msg;
    i.setAttribute('aria-invalid', String(!!msg));
    return !msg;
  };
  document.querySelectorAll('form.form').forEach(f => {
    const fields = [...f.querySelectorAll('input[required]')], btn = f.querySelector('button[type=submit]');
    fields.forEach(i => i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') show(i); }));
    f.addEventListener('submit', async e => {
      e.preventDefault();
      f.classList.remove('sent', 'failed');
      const bad = fields.filter(i => !show(i));
      if (bad.length) { bad[0].focus(); return; }
      btn.disabled = true;
      let ok = false;
      try {
        const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
        ok = r.ok && (await r.json()).ok === true;
      } catch (err) { ok = false; }
      btn.disabled = false;
      f.classList.add(ok ? 'sent' : 'failed');
      if (ok) f.reset();
    });
  });
  const top = document.querySelector('.top'), bur = document.querySelector('.burger');
  if (bur) {
    bur.addEventListener('click', () => { const o = top.classList.toggle('open'); bur.setAttribute('aria-expanded', o); });
    top.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => { top.classList.remove('open'); bur.setAttribute('aria-expanded', 'false'); }));
  }
  const here = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav a').forEach(a => { if (a.getAttribute('href') === here) a.classList.add('on'); });
}
