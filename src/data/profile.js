import discord from '../assets/icons/discord.webp'
import github from '../assets/icons/github.webp'
import linkedin from '../assets/icons/linkedin.webp'
import mail from '../assets/icons/mail.webp'

export const EMAIL = 'allissonsousa7@outlook.com'

/**
 * Chave do formulário de contato, gerada em https://web3forms.com.
 * É pública por definição: só permite enviar mensagens para o e-mail cadastrado.
 */
export const WEB3FORMS_ACCESS_KEY = 'COLE_SUA_CHAVE_AQUI'

export const GITHUB_URL = 'https://github.com/allissonsousa'

export const REPOSITORY_URL = `${GITHUB_URL}/Dev-Resume-Portifolio`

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
  { name: 'GitHub', icon: github, url: GITHUB_URL },
  { name: 'E-mail', icon: mail, url: `mailto:${EMAIL}` },
  {
    name: 'Discord',
    icon: discord,
    url: 'https://discord.com/users/692403383868588066',
  },
]
