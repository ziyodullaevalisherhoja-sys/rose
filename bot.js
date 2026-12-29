// Замените ИМЯ_БОТА на username бота (без @). rose: короткое имя из /newapp
const APP_LINK = 'https://t.me/ИМЯ_БОТА/rose';
const SITE = 'https://flowerr-nu.vercel.app/';
const TEXT = 'для тебя 🌸';
const keyboard = button => ({ inline_keyboard: [[button]] });

module.exports = (req, res) => {
  const update = req.body || {};

  // вы пишете @бот в любом чате
  if (update.inline_query) {
    return res.status(200).json({
      method: 'answerInlineQuery',
      inline_query_id: update.inline_query.id,
      cache_time: 0,
      results: [{
        type: 'article', id: 'rose', title: TEXT,
        input_message_content: { message_text: TEXT },
        reply_markup: keyboard({ text: 'открыть', url: APP_LINK })
      }]
    });
  }

  // кто-то открыл чат с самим ботом и нажал «Старт»
  const m = update.message;
  if (m && m.chat.type === 'private') {
    return res.status(200).json({
      method: 'sendMessage', chat_id: m.chat.id, text: TEXT,
      reply_markup: keyboard({ text: 'открыть', web_app: { url: SITE } })
    });
  }

  res.status(200).send('ok');
};
