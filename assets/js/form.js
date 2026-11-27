// Formulário de orçamento: Netlify Forms (guarda + aviso WhatsApp) + FormSubmit (email com Responder = cliente)
(function () {
  var form = document.querySelector('form[name="orcamento"]');
  if (!form) return;
  var btn = form.querySelector('button[type="submit"]');
  var popup = document.getElementById('successPopup');

  function openPopup() { popup.classList.add('open'); var c = document.getElementById('popupClose'); if (c) c.focus(); }
  function closePopup() { popup.classList.remove('open'); }
  document.getElementById('popupClose').addEventListener('click', closePopup);
  popup.addEventListener('click', function (e) { if (e.target === popup) closePopup(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePopup(); });

  function setBusy(busy) {
    if (!btn) return;
    btn.disabled = busy;
    btn.textContent = busy ? 'A enviar…' : 'Pedir orçamento';
  }

  // Email para geral@ via FormSubmit (o "Responder" vai direto ao cliente, campo "email")
  function sendEmail(data) {
    var fd = new FormData();
    var get = function (k) { return (data.get(k) || '').toString(); };
    fd.append('_subject', get('subject'));
    fd.append('_template', 'table');
    fd.append('_captcha', 'false');
    fd.append('Nome', (get('nome') + ' ' + get('sobrenome')).trim());
    fd.append('email', get('email'));
    fd.append('Telefone', get('telefone') || '—');
    fd.append('Localidade', get('localidade'));
    fd.append('Data do evento', get('data_evento'));
    fd.append('Mensagem', get('mensagem'));
    return fetch('https://formsubmit.co/ajax/geral@grupomcmusic.com', {
      method: 'POST', body: fd, headers: { 'Accept': 'application/json' }
    }).then(function (r) { if (!r.ok) throw new Error('FormSubmit HTTP ' + r.status); return true; });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var nome = (data.get('nome') || '').toString().trim();
    data.set('subject', '📩 Pedido de orçamento – Site MC Music' + (nome ? ' (' + nome + ')' : ''));
    setBusy(true);

    var netlify = fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data).toString()
    }).then(function (res) { if (!res.ok) throw new Error('Netlify HTTP ' + res.status); return true; });
    var email = sendEmail(data);

    Promise.allSettled([netlify, email]).then(function (r) {
      r.forEach(function (x) { if (x.status === 'rejected') console.warn(x.reason); });
      if (r[0].status === 'rejected' && r[1].status === 'rejected') throw new Error('Envio falhou');
      form.reset();
      openPopup();
    }).catch(function (err) {
      console.error(err);
      alert('Ocorreu um erro ao enviar o seu pedido. Tente novamente ou contacte-nos pelo 933 720 090 / WhatsApp.');
    }).finally(function () { setBusy(false); });
  });
})();
