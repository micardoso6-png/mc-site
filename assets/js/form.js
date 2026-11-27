// Formulário de orçamento: Netlify Forms (guarda, envia email com Responder = cliente, e aviso WhatsApp)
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

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var nome = (data.get('nome') || '').toString().trim();
    data.set('subject', '📩 Pedido de orçamento – Site MC Music' + (nome ? ' (' + nome + ')' : ''));
    setBusy(true);

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data).toString()
    }).then(function (res) {
      if (!res.ok) throw new Error('Netlify HTTP ' + res.status);
      form.reset();
      openPopup();
    }).catch(function (err) {
      console.error(err);
      alert('Ocorreu um erro ao enviar o seu pedido. Tente novamente ou contacte-nos pelo 933 720 090 / WhatsApp.');
    }).finally(function () { setBusy(false); });
  });
})();
