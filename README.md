# 🏏 Cricket Rise - El Laggron Style Spawn Bot

An interactive cricket collectible card game Discord bot with player spawning, catching, and collection mechanics.

## ✨ Features

✅ **Spawn System** - Random cricket players spawn in chat
✅ **Catch Mechanics** - Users catch players with commands
✅ **Inventory System** - Track your card collection
✅ **Economy** - Coins, gems, and rewards
✅ **Daily Rewards** - Claim daily login bonuses
✅ **Database** - MongoDB persistence
✅ **Rarity System** - Common to Legendary cards

## 🚀 Setup

### Requirements
- Node.js 16+
- Discord Bot Token
- MongoDB (local or cloud - MongoDB Atlas)

### Installation

```bash
npm install
```

### Configuration

1. Copy `.env.example` to `.env`
2. Add your Discord token and MongoDB URI
3. Add your Client ID and Guild ID

```env
TOKEN=your_bot_token
MONGODB_URI=mongodb://localhost:27017/cricket-bot
CLIENT_ID=your_client_id
GUILD_ID=your_guild_id
```

### Running

```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## 📝 Commands

| Command | Description |
|---------|-------------|
| `/spawn` | Spawn a random cricket player |
| `/catch <player>` | Catch the spawned player |
| `/inventory [user]` | View card collection |
| `/balance` | Check coins and gems |
| `/daily` | Claim daily reward |

## 📊 Database Schema

### User Model
```
- userId (unique)
- coins (default: 1000)
- gems (default: 100)
- tickets
- level
- exp
- lastDaily
- inventory[]
  - playerId
  - playerName
  - rarity
  - ovr
  - role
  - team
  - value
  - caughtAt
```

### Spawn Model
```
- guildId
- channelId
- messageId
- playerId
- playerName
- rarity
- ovr
- caughtBy
- createdAt (expires: 1 hour)
```

## 🎮 Game Flow

1. Bot spawns a random cricket player
2. Users see the player embed with stats
3. First user to `/catch <player_name>` catches it
4. Player added to catcher's inventory
5. Catcher gets coins reward

## 📁 Project Structure

```
.
├── commands/              # Slash commands
│   ├── catch.js
│   ├── spawn.js
│   ├── inventory.js
│   ├── balance.js
│   └── daily.js
├── events/                # Discord events
│   ├── ready.js
│   └── interactionCreate.js
├── models/                # MongoDB schemas
│   ├── User.js
│   └── Spawn.js
├── config/                # Configuration
│   └── players.js
├── index.js               # Main bot file
├── .env.example           # Environment template
└── package.json
```

## 🎯 Next Steps (To Implement)

- [ ] Pack system (open packs for random cards)
- [ ] Trading system
- [ ] Match simulation mode
- [ ] Card image generation with Canvas
- [ ] Leaderboards
- [ ] Special event systems
- [ ] Auto-spawn on message count
- [ ] Fusion system
- [ ] Skill/skill system

## 🔧 Customization

### Add New Players
Edit `config/players.js` and add to the array:

```javascript
{
  id: 'player-id',
  name: 'Player Name',
  rarity: 'Legendary',
  ovr: 95,
  role: 'Batter',
  team: 'Team Name',
  image: '🏏',
  value: 4500
}
```

### Adjust Rewards
Edit command files to change coin/gem amounts in `/daily`, `/catch`, etc.

## 📜 License

MIT
