import { WEB3FORMS_ACCESS_KEY } from '../data/profile'

const ENDPOINT = 'https://api.web3forms.com/submit'

export async function sendContactMessage(fields) {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...fields,
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: 'Novo contato pelo portfólio!',
      from_name: 'Portfólio',
    }),
  })
  const result = await response.json()

  if (!response.ok || !result.success) {
    throw new Error(result.message ?? 'Falha ao enviar a mensagem')
  }
}
