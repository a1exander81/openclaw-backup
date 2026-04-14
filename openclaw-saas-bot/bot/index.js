const { Client } = require('openclaw');

const client = new Client({
  token: process.env.BOT_TOKEN,
  workspace: '/data/.openclaw/workspace/openclaw-saas-bot'
});

client.on('ready', () => {
  console.log('RightClaw Trading Bot is online!');
});

client.on('message', async (message) => {
  if (message.content === '!ping') {
    await message.reply('Pong!');
  }
});

client.login();
