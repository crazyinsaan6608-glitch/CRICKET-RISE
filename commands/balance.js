const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const User = require('../models/User');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('balance')
    .setDescription('Check your balance'),
  async execute(interaction) {
    try {
      let user = await User.findOne({ userId: interaction.user.id });
      if (!user) {
        user = new User({ userId: interaction.user.id });
        await user.save();
      }

      const embed = new EmbedBuilder()
        .setColor('#FFD700')
        .setTitle(`💰 ${interaction.user.username}'s Balance`)
        .setThumbnail(interaction.user.displayAvatarURL())
        .addFields(
          { name: '🪙 Coins', value: `${user.coins}`, inline: true },
          { name: '💎 Gems', value: `${user.gems}`, inline: true },
          { name: '🎫 Tickets', value: `${user.tickets}`, inline: true },
          { name: '⭐ Level', value: `${user.level}`, inline: true },
          { name: '📊 Experience', value: `${user.exp} / ${user.level * 1000}`, inline: true },
          { name: '🏏 Cards', value: `${user.inventory.length}`, inline: true }
        )
        .setFooter({ text: 'Keep catching to earn more!' })
        .setTimestamp();

      interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      interaction.reply({ 
        content: '❌ Error checking balance!',
        ephemeral: true 
      });
    }
  }
};
