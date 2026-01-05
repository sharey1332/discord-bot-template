import { SlashCommandBuilder, EmbedBuilder } from 'discord.js'

export const data = new SlashCommandBuilder()
  .setName('help')
  .setDescription('List all available commands')

export async function execute(interaction) {
  const commands = interaction.client.commands

  const embed = new EmbedBuilder()
    .setColor(0x5865f2)
    .setTitle('📚 Commands')
    .setDescription('Here are all available commands:')
    .addFields(
      commands.map(cmd => ({
        name: `/${cmd.data.name}`,
        value: cmd.data.description || 'No description',
        inline: true,
      }))
    )
    .setFooter({ text: `${commands.size} commands available` })
    .setTimestamp()

  await interaction.reply({ embeds: [embed] })
}
