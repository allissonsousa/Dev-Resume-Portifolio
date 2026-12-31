import discord from '../assets/icons/discord.webp'
import github from '../assets/icons/github.webp'
import linkedin from '../assets/icons/linkedin.webp'
import mail from '../assets/icons/mail.webp'

export const EMAIL = 'allissonsousa7@outlook.com'

export const REPOSITORY_URL =
  'https://github.com/allissonsousa/Dev-Resume-Portifolio'

export const COMPANY_URL = 'https://www.instagram.com/aspixelweb'

/** Textos que se alternam no título principal. */
export const HERO_FOCUS = [
  'automação de testes',
  'desenvolvimento web',
  'testes end-to-end',
  'agentes de IA',
  'análise de dados',
]

export const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    icon: linkedin,
    url: 'https://www.linkedin.com/in/alllisson-sousa-541b39296/',
  },
  { name: 'GitHub', icon: github, url: 'https://github.com/allissonsousa' },
  { name: 'E-mail', icon: mail, url: `mailto:${EMAIL}` },
  {
    name: 'Discord',
    icon: discord,
    url: 'https://discord.com/users/692403383868588066',
  },
]
