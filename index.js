const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");
require("dotenv").config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", () => {
  console.log(`Bot online als ${client.user.tag}`);
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "regelupdate") {
    const embed = new EmbedBuilder()
      .setColor("#2f3136")
      .setAuthor({
        name: "» Avorav • Regelwerksänderung"
      })
      .setTitle("Fraktions Regelwerk")
      .setDescription("Dein Regelwerk hier")
      .setFooter({
        text: "avorav-bot"
      });

    await interaction.reply({ embeds: [embed] });
  }
});

client.login(process.env.TOKEN);
