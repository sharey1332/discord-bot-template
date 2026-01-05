import { Events, ActivityType } from 'discord.js'
import { logger } from '../utils/logger.js'

export const name = Events.ClientReady
export const once = true

export async function execute(client) {
  logger.success(`Logged in as ${client.user.tag}`)
  logger.info(`Serving ${client.guilds.cache.size} guilds`)

  client.user.setActivity('slash commands', { type: ActivityType.Listening })
}
