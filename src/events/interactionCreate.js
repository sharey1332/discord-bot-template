import { Events, MessageFlags } from 'discord.js'
import { logger } from '../utils/logger.js'

export const name = Events.InteractionCreate
export const once = false

export async function execute(interaction) {
  if (!interaction.isChatInputCommand()) return

  const command = interaction.client.commands.get(interaction.commandName)

  if (!command) {
    logger.warn(`Unknown command: ${interaction.commandName}`)
    return
  }

  try {
    await command.execute(interaction)
    logger.info(`${interaction.user.tag} used /${interaction.commandName}`)
  } catch (error) {
    logger.error(`Error in /${interaction.commandName}:`, error.message)

    const errorMessage = {
      content: '❌ Something went wrong while executing this command.',
      flags: MessageFlags.Ephemeral,
    }

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp(errorMessage)
    } else {
      await interaction.reply(errorMessage)
    }
  }
}
