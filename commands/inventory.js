const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const User = require('../models/User');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('inventory')
    .setDescription('View your card collection')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('User to check (default: yourself)')
        .setRequired(false)
    ),
  async execute(interaction) {
    const targetUser = interaction.options.getUser('user') || interaction.user;
    
    try {
      let user = await User.findOne({ userId: targetUser.id });
      if (!user) {
        return interaction.reply({ 
          content: `${targetUser.username} has no cards yet!`,
          ephemeral: true 
        });
      }

      if (user.inventory.length === 0) {
        return interaction.reply({ 
          content: `${targetUser.username} has no cards yet!`,
          ephemeral: true 
        });
      }

      // Group by rarity
      const grouped = {};
      user.inventory.forEach(card => {
        if (!grouped[card.rarity]) grouped[card.rarity] = [];
        grouped[card.rarity].push(card);
      });

      const embed = new EmbedBuilder()
        .setColor('#FFD700')
        .setTitle(`🏏 ${targetUser.username}'s Collection`)
        .setThumbnail(targetUser.displayAvatarURL());

      // Calculate total value
      const totalValue = user.inventory.reduce((sum, card) => sum + card.value, 0);

      for (const [rarity, cards] of Object.entries(grouped)) {
        const cardList = cards.map((c, i) => `${i + 1}. **${c.playerName}** (${c.ovr} OVR)`).join('\n');
        embed.addFields({
          name: `${rarity} (${cards.length})`,
          value: cardList || 'None',
          inline: false
        });
      }

      embed.addFields(
        { name: '📊 Total Cards', value: `${user.inventory.length}`, inline: true },
        { name: '💰 Total Value', value: `${totalValue} coins`, inline: true },
        { name: '💵 Balance', value: `${user.coins} coins`, inline: true }
      );

      interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      interaction.reply({ 
        content: '❌ Error fetching inventory!',
        ephemeral: true 
      });
    }
  }
};
