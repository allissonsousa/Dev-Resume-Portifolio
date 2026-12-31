import { expect, test } from '@playwright/test'
import { E2E_TITLES } from '../src/data/e2eTests.js'

const FORM_ENDPOINT = 'https://api.web3forms.com/**'
const SECTIONS = [
  ['experiência', 'experiencia'],
  ['trabalhos', 'trabalhos'],
  ['skills', 'skills'],
  ['sobre', 'sobre'],
  ['contate-me', 'contato'],
]

async function fillForm(page) {
  await page.getByLabel('Seu nome').fill('Pessoa de Teste')
  await page.getByLabel('Seu e-mail').fill('teste@example.com')
  await page.getByLabel('Sua mensagem').fill('Mensagem de teste')
}

function findOverflowing(page) {
  return page.evaluate(() =>
    [...document.querySelectorAll('main :is(section, p, h1, h2, h3, form, li)')]
      .filter((el) => el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1)
      .map((el) => el.outerHTML.slice(0, 120)),
  )
}

test.beforeEach(async ({ page }) => {
  // Nenhum teste pode enviar e-mail de verdade
  await page.route(FORM_ENDPOINT, (route) => route.abort())
  await page.goto('./')
})

test(E2E_TITLES.intro, async ({ page }) => {
  const intro = page.getByText('Construindo, testando, evoluindo')
  await expect(intro).toBeVisible()
  await expect(intro).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('analista de QA')

  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(intro).toHaveCount(0)
})

test(E2E_TITLES.navigation, async ({ page, isMobile }) => {
  for (const [label, id] of SECTIONS) {
    if (isMobile) await page.getByRole('button', { name: 'Abrir menu' }).click()
    const link = page.getByRole('navigation').getByRole('link', { name: label })
    await link.click()
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    await expect(page.locator(`#${id}`).getByRole('heading', { level: 2 })).toBeInViewport()
    if (isMobile) await expect(page.locator('#menu-mobile')).toHaveCount(0)
    else await expect(link).toHaveAttribute('aria-current', 'location')
  }
})

test(E2E_TITLES.projects, async ({ page }) => {
  const cards = page.locator('#trabalhos').getByRole('link', { name: /Ver projeto/ })
  await expect(cards).toHaveCount(5)
  await expect(page.locator('#trabalhos').getByText('Código privado')).toHaveCount(1)

  for (const card of await cards.all()) {
    await expect(card).toHaveAttribute('href', /^https:\/\//)
    await expect(card).toHaveAttribute('rel', /noopener/)
  }

  await expect(page.getByRole('link', { name: 'Ver mais repositórios' })).toHaveAttribute(
    'href',
    'https://github.com/allissonsousa?tab=repositories',
  )

  for (const image of await page.locator('#trabalhos img').all()) {
    await image.scrollIntoViewIfNeeded()
    await expect.poll(() => image.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0)
  }
})

test(E2E_TITLES.social, async ({ page }) => {
  const contact = page.locator('#contato')
  for (const name of ['LinkedIn', 'GitHub', 'E-mail', 'Discord']) {
    await expect(contact.getByRole('link', { name, exact: true })).toHaveAttribute(
      'href',
      /^(https:\/\/|mailto:).+/,
    )
  }
})

test(E2E_TITLES.formValidation, async ({ page }) => {
  let requests = 0
  page.on('request', (request) => {
    if (request.url().includes('web3forms.com')) requests += 1
  })

  await page.getByRole('button', { name: 'Enviar mensagem' }).click()

  await expect(page.getByLabel('Seu nome')).toBeFocused()
  expect(requests).toBe(0)
})

test(E2E_TITLES.formSuccess, async ({ page }) => {
  let payload
  await page.route(FORM_ENDPOINT, (route) => {
    payload = route.request().postDataJSON()
    return route.fulfill({ json: { success: true } })
  })

  await fillForm(page)
  await page.getByRole('button', { name: 'Enviar mensagem' }).click()

  await expect(page.getByText('Mensagem enviada!')).toBeVisible()
  await expect(page.getByLabel('Sua mensagem')).toHaveValue('')
  expect(payload).toMatchObject({ email: 'teste@example.com', message: 'Mensagem de teste' })
})

test(E2E_TITLES.formError, async ({ page }) => {
  await page.route(FORM_ENDPOINT, (route) =>
    route.fulfill({ status: 400, json: { success: false, message: 'recusado' } }),
  )

  await fillForm(page)
  await page.getByRole('button', { name: 'Enviar mensagem' }).click()

  await expect(page.getByText('Não foi possível enviar')).toBeVisible()
  await expect(page.getByLabel('Sua mensagem')).toHaveValue('Mensagem de teste')
})

test(E2E_TITLES.overflow, async ({ page }) => {
  // Sem os deslocamentos das animações de entrada, sobra só o layout final
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    // O body usa overflow clip, então medimos os elementos e não a barra de rolagem.
    // O poll espera o navegador recalcular as medidas em vw depois do redimensionamento.
    await expect.poll(() => findOverflowing(page), { message: `largura ${width}px` }).toEqual([])
  }
})
