// Corre automaticamente na Netlify sempre que chega um pedido de orçamento.
// Envia um aviso para o WhatsApp através do CallMeBot.
// Precisa da variável de ambiente CALLMEBOT_APIKEY (Netlify → Project configuration → Environment variables).
export default async (req) => {
  const apikey = process.env.CALLMEBOT_APIKEY;
  const phone = process.env.CALLMEBOT_PHONE || '+351933720090';
  if (!apikey) { console.log('CALLMEBOT_APIKEY em falta: aviso WhatsApp não enviado'); return new Response('sem chave'); }

  let d = {};
  try { d = (await req.json()).payload?.data || {}; } catch (e) { console.log('Sem dados do pedido', e); }

  const nome = [d.nome, d.sobrenome].filter(Boolean).join(' ') || '—';
  const texto = [
    '🎤 Novo pedido de orçamento — MC Music',
    `Nome: ${nome}`,
    `Evento: ${d.tipo_evento || '—'}`,
    `Pessoas: ${d.pessoas || '—'}`,
    `Data: ${d.data_evento || '—'}`,
    `Local: ${d.localidade || '—'}`,
    `Telefone: ${d.telefone || '—'}`,
    `Email: ${d.email || '—'}`,
    `Mensagem: ${(d.mensagem || '—').slice(0, 300)}`
  ].join('\n');

  const url = 'https://api.callmebot.com/whatsapp.php?' + new URLSearchParams({ phone, text: texto, apikey });
  try {
    const r = await fetch(url);
    console.log('CallMeBot respondeu', r.status);
  } catch (e) {
    console.log('Falha ao contactar o CallMeBot', e);
  }
  return new Response('ok');
};
