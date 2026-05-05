require("dotenv").config();

const { Client, GatewayIntentBits } = require("discord.js");
const express = require("express");

// 🌐 Render webserver (VERPLICHT voor Web Service)
const app = express();
app.get("/", (req, res) => {
  res.send("Bot is alive");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Web server running on port " + PORT);
});

// 🤖 Discord client
const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// ✅ READY EVENT (nieuwe naam!)
client.on("clientReady", () => {
  console.log("Lookup Bot is online!");
});

// =======================
// 🔽 JOUW BOT CODE HIER 🔽
// =======================

// voorbeeld (vervang dit met jouw echte commands)
client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    await interaction.reply("pong!");
  }
});

// =======================
// 🔼 EINDE JOUW CODE 🔼
// =======================

// 🔑 Login (onderaan laten!)
client.login(process.env.TOKEN);