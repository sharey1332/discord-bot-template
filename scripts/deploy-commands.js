import { REST, Routes } from 'discord.js'
import { config } from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { readdirSync } from 'fs'

config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const commands = []
const commandsPath = join(__dirname, '..', 'src', 'commands')
const commandFolders = readdirSync(commandsPath)

async function loadCommands() {
  for (const folder of commandFolders) {
    const folderPath = join(commandsPath, folder)
    const commandFiles = readdirSync(folderPath).filter(file => file.endsWith('.js'))

    for (const file of commandFiles) {
      const filePath = join(folderPath, file)
      const command = await import(`file://${filePath}`)

      if ('data' in command) {
        commands.push(command.data.toJSON())
      }
    }
  }
}

async function deploy() {
  await loadCommands()

  const rest = new REST({ version: '10' }).setToken(process.env.TOKEN)
  const isGlobal = process.argv.includes('--global')

  try {
    console.log(`🔄 Deploying ${commands.length} commands...`)

    if (isGlobal) {
      await rest.put(
        Routes.applicationCommands(process.env.CLIENT_ID),
        { body: commands }
      )
      console.log('✅ Commands deployed globally!')
    } else {
      await rest.put(
        Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
        { body: commands }
      )
      console.log('✅ Commands deployed to guild!')
    }
  } catch (error) {
    console.error('❌ Failed to deploy commands:', error)
  }
}

deploy()
