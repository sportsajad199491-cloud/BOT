const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

// 🔥 حط ID قناة الاشعارات هنا
const LOG_CHANNEL_ID = "1491756606772215808";

// 🔥 مدة منع التكرار (بالملي ثانية)
const COOLDOWN = 100000; // 10 ثواني

const cooldown = new Map();

client.on('ready', () => {
  console.log(`Bot is online as ${client.user.tag}`);
});

client.on('voiceStateUpdate', (oldState, newState) => {
  // فقط عند الدخول
  if (!oldState.channel && newState.channel) {

    const userId = newState.id;
    const now = Date.now();

    // منع التكرار
    if (cooldown.has(userId) && now - cooldown.get(userId) < COOLDOWN) return;

    cooldown.set(userId, now);

    const channel = newState.guild.channels.cache.get(LOG_CHANNEL_ID);
    if (!channel) return;

    channel.send(`🔊 ${newState.member.user.username} دخل ${newState.channel.name}`);
  }
});

client.login("TOKEN");