const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const User = require('../models/User');
const Spawn = require('../models/Spawn');
const players = require('../config/players');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('catch')
    .setDescription('Catch a wild cricket player')
    .addStringOption(option =>
      option.setName('player')
        .setDescription('Player name or ID to catch')
        .setRequired(true)
    ),
  async execute(interaction) {
    const playerInput = interaction.options.getString('player').toLowerCase();
    
    try {
      // Find active spawn in this channel
      const spawn = await Spawn.findOne({ 
        channelId: interaction.channelId,
        caughtBy: null
      });

      if (!spawn) {
        return interaction.reply({ 
          content: '❌ No wild player here! Wait for one to spawn.',
          ephemeral: true 
        });
      }

      // Check if player name/ID matches
      if (spawn.playerId !== playerInput && spawn.playerName.toLowerCase() !== playerInput) {
        return interaction.reply({ 
          content: `❌ That's not the right player! The spawned player is **${spawn.playerName}**.`,
          ephemeral: true 
        });
      }

      // Get or create user
      let user = await User.findOne({ userId: interaction.user.id });
      if (!user) {
        user = new User({ userId: interaction.user.id });
      }

      // Add player to inventory
      const player = players.find(p => p.id === spawn.playerId);
      user.inventory.push({
        playerId: player.id,
        playerName: player.name,
        rarity: player.rarity,
        ovr: player.ovr,
        role: player.role,
        team: player.team,
        value: player.value
      });

      // Add coins reward
      user.coins += Math.floor(player.value * 0.5);
      await user.save();

      // Mark spawn as caught
      await Spawn.updateOne({ _id: spawn._id }, { caughtBy: interaction.user.id });

      const embed = new EmbedBuilder()
        .setColor('#FFD700')
        .setTitle(`🎉 Caught! ${player.name}`)
        .setDescription(`**${interaction.user.username}** caught **${player.name}**!`)
        .addFields(
          { name: '⭐ Rarity', value: player.rarity, inline: true },
          { name: '📊 OVR', value: `${player.ovr}`, inline: true },
          { name: '🏏 Role', value: player.role, inline: true },
          { name: '💰 Coins Earned', value: `+${Math.floor(player.value * 0.5)}`, inline: true }
        )
        .setFooter({ text: `Total Cards: ${user.inventory.length}` })
        .setTimestamp();

      interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      interaction.reply({ 
        content: '❌ Error catching player!',
        ephemeral: true 
      });
    }
  }
};
