const { Telegraf } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
    ctx.reply('Привет!');
});

bot.on('text', (ctx) => {
    ctx.reply(`Ты написал: ${ctx.message.text}`);
});

module.exports = async (req, res) => {
    if (req.method === 'POST') {
        await bot.handleUpdate(req.body);
        return res.status(200).end();
    }

    return res.status(200).send('Bot is running');
};