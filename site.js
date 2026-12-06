/* Tiny progressive enhancement for the static site (no framework runtime).
   1) Mobile menu  2) Contact form -> WhatsApp with details prefilled. */
(function () {
  var menu = document.getElementById('mobile-menu');
  var btn = document.querySelector('.menu-btn');
  function setMenu(open) {
    if (!menu || !btn) return;
    menu.hidden = !open;
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    btn.setAttribute('aria-expanded', String(open));
  }
  if (btn) btn.addEventListener('click', function () { setMenu(true); });
  if (menu) menu.querySelectorAll('.drawer__close, .drawer__backdrop, a').forEach(function (el) {
    el.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  var form = document.querySelector('form.form');
  if (!form) return;
  var ar = document.documentElement.lang === 'ar';
  var wa = form.getAttribute('data-wa') || '966581905170';
  function val(n) { return (form.elements[n] && form.elements[n].value || '').trim(); }
  function label(n) { var l = form.querySelector('label[for="cf-' + n + '"]'); return l ? l.firstChild.textContent.trim() : n; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var err = form.querySelector('.form__error');
    if (!val('name') || !val('phone') || !val('service')) {
      if (!err) { err = document.createElement('p'); err.className = 'form__error'; err.setAttribute('role', 'alert'); form.querySelector('button').before(err); }
      err.textContent = ar ? 'يرجى تعبئة الاسم ورقم الجوال والخدمة.' : 'Please fill in your name, phone number and service.';
      return;
    }
    if (err) err.remove();
    var lines = ['*' + (ar ? 'طلب خدمة من الموقع' : 'Service request from the website') + '*',
      label('name') + ': ' + val('name'), label('phone') + ': ' + val('phone'), label('service') + ': ' + val('service')];
    if (val('message')) lines.push(label('message') + ': ' + val('message'));
    var url = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(lines.join('\n'));
    var ok = form.querySelector('.form__ok');
    if (!ok) { ok = document.createElement('p'); ok.className = 'form__ok'; ok.setAttribute('role', 'status'); form.appendChild(ok); }
    ok.innerHTML = '';
    var a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = ar ? 'تم فتح واتساب. إذا لم يفتح، اضغط هنا للمتابعة.' : 'WhatsApp has opened. If it did not, tap here to continue.';
    ok.appendChild(a);
    var w = window.open(url, '_blank', 'noopener');
    if (!w) window.location.href = url;
  });
})();
