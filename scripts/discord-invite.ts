// Écrit au build le code de l'invitation Discord (club.yml), dans un fichier que l'image copie
// hors du site servi : nginx/discord-counts.sh le lit pour relire les chiffres de /bio. Vide si
// l'adresse n'est pas une invitation.
import { discordInvite } from '../content.routes'

process.stdout.write(discordInvite() ?? '')
