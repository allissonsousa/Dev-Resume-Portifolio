import { EMAIL } from '../data/profile'

const ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`

export async function sendContactMessage(fields) {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...fields,
      _subject: 'Novo contato pelo portfólio!',
      _captcha: 'false',
    }),
  })
  const result = await response.json()

  // O FormSubmit pode responder 200 e ainda assim recusar o envio
  if (!response.ok || String(result.success) !== 'true') {
    throw new Error(result.message ?? 'Falha ao enviar a mensagem')
  }
}
