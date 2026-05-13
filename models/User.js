const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userId: { type: String, unique: true, required: true },
  coins: { type: Number, default: 1000 },
  gems: { type: Number, default: 100 },
  tickets: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  exp: { type: Number, default: 0 },
  lastDaily: { type: Date, default: null },
  inventory: [{
    playerId: String,
    playerName: String,
    rarity: String,
    ovr: Number,
    role: String,
    team: String,
    value: Number,
    caughtAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
