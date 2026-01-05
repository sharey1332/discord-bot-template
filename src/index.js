import { Client, Collection, GatewayIntentBits } from 'discord.js'
import { config } from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { readdirSync } from 'fs'
import { logger } from './utils/logger.js'

config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
})

client.commands = new Collection()

async function loadCommands() {
  const commandsPath = join(__dirname, 'commands')
  const commandFolders = readdirSync(commandsPath)

  for (const folder of commandFolders) {
    const folderPath = join(commandsPath, folder)
    const commandFiles = readdirSync(folderPath).filter(file => file.endsWith('.js'))

    for (const file of commandFiles) {
      const filePath = join(folderPath, file)
      const command = await import(`file://${filePath}`)

      if ('data' in command && 'execute' in command) {
        client.commands.set(command.data.name, command)
        logger.info(`Loaded command: ${command.data.name}`)
      } else {
        logger.warn(`Command at ${filePath} missing "data" or "execute"`)
      }
    }
  }
}

async function loadEvents() {
  const eventsPath = join(__dirname, 'events')
  const eventFiles = readdirSync(eventsPath).filter(file => file.endsWith('.js'))

  for (const file of eventFiles) {
    const filePath = join(eventsPath, file)
    const event = await import(`file://${filePath}`)

    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args))
    } else {
      client.on(event.name, (...args) => event.execute(...args))
    }

    logger.info(`Loaded event: ${event.name}`)
  }
}

async function main() {
  try {
    await loadCommands()
    await loadEvents()
    await client.login(process.env.TOKEN)
  } catch (error) {
    logger.error('Failed to start bot:', error)
    process.exit(1)
  }
}

main()
