const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const Spawn = require('../models/Spawn');
const players = require('../config/players');

function getRandomPlayer() {
  return players[Math.floor(Math.random() * players.length)];
}

function getRarityColor(rarity) {
  const colors = {
    'Common': '#808080',
    'Rare': '#4169E1',
    'Epic': '#9932CC',
    'Legendary': '#FFD700',
    'Mythic': '#FF1493',
    'GOAT': '#FF6347'
  };
  return colors[rarity] || '#FFFFFF';
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName('spawn')
    .setDescription('Manually spawn a cricket player'),
  async execute(interaction) {
    const player = getRandomPlayer();
    
    const embed = new EmbedBuilder()
      .setColor(getRarityColor(player.rarity))
      .setTitle(`🏏 A Wild ${player.name} appeared!`)
      .setDescription(`Type: \`/catch ${player.id}\` or \`/catch ${player.name}\``)
      .addFields(
        { name: '⭐ Rarity', value: player.rarity, inline: true },
        { name: '📊 OVR', value: `${player.ovr}`, inline: true },
        { name: '🏏 Role', value: player.role, inline: true },
        { name: '🌍 Team', value: player.team, inline: true },
        { name: '💎 Value', value: `${player.value} coins`, inline: true },
        { name: '⏱️ Expires', value: 'In 60 seconds', inline: true }
      )
      .setFooter({ text: 'First to catch gets the player!' })
      .setTimestamp();

    const message = await interaction.reply({ embeds: [embed], fetchReply: true });

    // Save spawn to database
    const spawn = new Spawn({
      guildId: interaction.guildId,
      channelId: interaction.channelId,
      messageId: message.id,
      playerId: player.id,
      playerName: player.name,
      rarity: player.rarity,
      ovr: player.ovr
    });
    await spawn.save();

    // Auto-remove after 60 seconds
    setTimeout(async () => {
      await Spawn.deleteOne({ _id: spawn._id });
      try {
        await message.edit({ 
          embeds: [embed.setFooter({ text: '❌ Player despawned!' })] 
        });
      } catch (err) {
        console.log('Message already deleted');
      }
    }, 60000);
  }
};
