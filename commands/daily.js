const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const User = require('../models/User');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('daily')
    .setDescription('Claim your daily reward'),
  async execute(interaction) {
    try {
      let user = await User.findOne({ userId: interaction.user.id });
      if (!user) {
        user = new User({ userId: interaction.user.id });
      }

      const now = new Date();
      const lastDaily = user.lastDaily ? new Date(user.lastDaily) : null;

      // Check if already claimed today
      if (lastDaily && now.getDate() === lastDaily.getDate() && 
          now.getMonth() === lastDaily.getMonth() && 
          now.getFullYear() === lastDaily.getFullYear()) {
        return interaction.reply({ 
          content: '⏰ You already claimed your daily reward today! Come back tomorrow.',
          ephemeral: true 
        });
      }

      // Award daily reward
      const dailyCoins = 500;
      const dailyGems = 50;
      user.coins += dailyCoins;
      user.gems += dailyGems;
      user.lastDaily = now;
      await user.save();

      const embed = new EmbedBuilder()
        .setColor('#FFD700')
        .setTitle('🎁 Daily Reward Claimed!')
        .addFields(
          { name: '🪙 Coins', value: `+${dailyCoins}`, inline: true },
          { name: '💎 Gems', value: `+${dailyGems}`, inline: true }
        )
        .setFooter({ text: 'Come back tomorrow for more!' })
        .setTimestamp();

      interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      interaction.reply({ 
        content: '❌ Error claiming daily reward!',
        ephemeral: true 
      });
    }
  }
};
