import { SlashCommandBuilder, EmbedBuilder } from 'discord.js'

export const data = new SlashCommandBuilder()
  .setName('avatar')
  .setDescription('Display user avatar')
  .addUserOption(option =>
    option
      .setName('user')
      .setDescription('User to get avatar from')
      .setRequired(false)
  )

export async function execute(interaction) {
  const user = interaction.options.getUser('user') || interaction.user

  const embed = new EmbedBuilder()
    .setColor(0x5865f2)
    .setTitle(`${user.username}'s Avatar`)
    .setImage(user.displayAvatarURL({ dynamic: true, size: 512 }))
    .addFields(
      { name: 'Links', value: [
        `[PNG](${user.displayAvatarURL({ extension: 'png', size: 1024 })})`,
        `[JPG](${user.displayAvatarURL({ extension: 'jpg', size: 1024 })})`,
        `[WEBP](${user.displayAvatarURL({ extension: 'webp', size: 1024 })})`,
      ].join(' • ') }
    )
    .setFooter({ text: `Requested by ${interaction.user.username}` })
    .setTimestamp()

  await interaction.reply({ embeds: [embed] })
}
