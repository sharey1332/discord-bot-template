# discord-bot-template

Production-ready Discord.js v14 bot template with slash commands, event handling, and modular structure.

```bash
git clone https://github.com/sharey1332/discord-bot-template.git
cd discord-bot-template
npm install
```

---

## Features

- ⚡ **Slash Commands** — Auto-loaded from `/commands` folder
- 📡 **Event Handler** — Modular event system
- 🔄 **Hot Reload** — Development mode with auto-restart
- 📝 **Logging** — Colored console output
- 🛡️ **Error Handling** — Graceful error recovery
- 💾 **TypeScript** — Full type support (optional)

---

## Quick Start

**1. Clone & Install**

```bash
git clone https://github.com/sharey1332/discord-bot-template.git
cd discord-bot-template
npm install
```

**2. Configure**

```bash
cp .env.example .env
```

Edit `.env`:

```env
TOKEN=your_bot_token
CLIENT_ID=your_client_id
GUILD_ID=your_test_guild_id
```

**3. Deploy Commands**

```bash
npm run deploy
```

**4. Start Bot**

```bash
npm start

# Development (auto-restart)
npm run dev
```

---

## Project Structure

```
discord-bot-template/
├── src/
│   ├── commands/
│   │   ├── utility/
│   │   │   ├── ping.js
│   │   │   ├── help.js
│   │   │   └── serverinfo.js
│   │   └── fun/
│   │       └── avatar.js
│   ├── events/
│   │   ├── ready.js
│   │   └── interactionCreate.js
│   ├── utils/
│   │   └── logger.js
│   └── index.js
├── scripts/
│   └── deploy-commands.js
├── .env.example
└── package.json
```

---

## Creating Commands

Create a file in `src/commands/<category>/`:

```javascript
const { SlashCommandBuilder } = require('discord.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('hello')
    .setDescription('Says hello'),

  async execute(interaction) {
    await interaction.reply(`Hello, ${interaction.user.username}!`)
  }
}
```

### Command with Options

```javascript
const { SlashCommandBuilder } = require('discord.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('echo')
    .setDescription('Echoes your message')
    .addStringOption(option =>
      option
        .setName('message')
        .setDescription('Message to echo')
        .setRequired(true)
    ),

  async execute(interaction) {
    const message = interaction.options.getString('message')
    await interaction.reply(message)
  }
}
```

### Ephemeral Response

```javascript
await interaction.reply({
  content: 'Only you can see this!',
  ephemeral: true
})
```

---

## Creating Events

Create a file in `src/events/`:

```javascript
const { Events } = require('discord.js')

module.exports = {
  name: Events.MessageCreate,
  once: false,

  async execute(message) {
    if (message.author.bot) return
    console.log(`${message.author.tag}: ${message.content}`)
  }
}
```

---

## Embeds

```javascript
const { EmbedBuilder } = require('discord.js')

const embed = new EmbedBuilder()
  .setColor(0x5865f2)
  .setTitle('Title')
  .setDescription('Description')
  .addFields(
    { name: 'Field 1', value: 'Value 1', inline: true },
    { name: 'Field 2', value: 'Value 2', inline: true }
  )
  .setFooter({ text: 'Footer' })
  .setTimestamp()

await interaction.reply({ embeds: [embed] })
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the bot |
| `npm run dev` | Start with auto-restart |
| `npm run deploy` | Deploy slash commands |
| `npm run deploy:global` | Deploy commands globally |

---

## License

MIT

---

<div align="center">
<sub>built by <a href="https://github.com/sharey1332">@sharey1332</a></sub>
</div>
