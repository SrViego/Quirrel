/** Nome do companheiro (BOT_NAME no .env — muda pelo painel → Ajustes). */
function botName() {
  return (process.env.BOT_NAME || '').trim() || 'Quirrel';
}

module.exports = { botName };
