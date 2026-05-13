const mongoose = require('mongoose');

const spawnSchema = new mongoose.Schema({
  guildId: { type: String, required: true },
  channelId: { type: String, required: true },
  messageId: { type: String, required: true },
  playerId: { type: String, required: true },
  playerName: { type: String, required: true },
  rarity: String,
  ovr: Number,
  caughtBy: { type: String, default: null },
  createdAt: { type: Date, default: Date.now, expires: 3600 }
});

module.exports = mongoose.model('Spawn', spawnSchema);
