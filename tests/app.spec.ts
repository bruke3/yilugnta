import { expect, test, type Page } from '@playwright/test'
import { deck, endings } from '../src/content'

const runKey = 'yilugnta.run.v1'

// Any error on the page, including a blocked resource, fails the test.
let problems: string[] = []
test.beforeEach(({ page }) => {
  problems = []
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text())
  })
})
test.afterEach(() => expect(problems).toEqual([]))

const heading = (page: Page, name: string | RegExp) => page.getByRole('heading', { name, exact: true })
const readRun = (page: Page) =>
  page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), runKey)

async function startInEnglish(page: Page) {
  await page.addInitScript(() => {
    if (!localStorage.getItem('yilugnta.settings.v1')) {
      localStorage.setItem('yilugnta.settings.v1', '{"language":"en","address":"f"}')
    }
  })
  await page.goto('/')
  await page.getByRole('link', { name: 'Start' }).click()
  await expect(heading(page, 'Day 1')).toBeFocused()
}

async function drag(page: Page, distance: number) {
  const box = await page.getByTestId('card').boundingBox()
  if (!box) throw new Error('The card is not visible')
  const x = box.x + box.width / 2
  await page.mouse.move(x, box.y + 60)
  await page.mouse.down()
  await page.mouse.move(x + distance, box.y + 60, { steps: 5 })
}

/** Answers until the month ends and returns the number of answers. */
async function playToTheEnd(page: Page, pick: (day: number) => 'yes' | 'no') {
  for (let day = 1; day <= 30; day++) {
    await page.keyboard.press(pick(day) === 'yes' ? 'ArrowRight' : 'ArrowLeft')
    await expect.poll(async () => (await readRun(page)).history.length).toBe(day)
    if ((await readRun(page)).ending) return day
    await expect(heading(page, new RegExp(`^(Day|ቀን) ${day + 1}$`))).toBeVisible()
  }
  throw new Error('The month did not end')
}

test('opens every screen and returns with the back button', async ({ page }) => {
  await page.goto('/')
  for (const name of ['ማዕረጎች', 'ቅንብር']) {
    await page.getByRole('link', { name }).click()
    await expect(heading(page, name)).toBeFocused()
    await page.goBack()
    await expect(heading(page, 'ይሉኝታ')).toBeVisible()
  }
})

test('asks an Amharic player once how to address them', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'ጀምር' }).click()
  await page.getByRole('button', { name: 'አንቺ' }).click()
  await expect(heading(page, 'ቀን 1')).toBeFocused()
  await page.getByRole('link', { name: 'መነሻ' }).click()
  await page.getByRole('link', { name: 'አዲስ ጀምር' }).click()
  await expect(heading(page, 'ቀን 1')).toBeVisible()
})

test('a long swipe answers and a short one does not', async ({ page }) => {
  await startInEnglish(page)
  await drag(page, 60)
  expect(await page.locator('.bg-ink.rounded-full:not(.invisible)').count()).toBeGreaterThan(0)
  await page.mouse.up()
  await expect(page.getByTestId('card')).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)')
  expect((await readRun(page)).history).toEqual([])

  await drag(page, -120)
  await page.mouse.up()
  await expect(heading(page, 'Day 2')).toBeVisible()
  expect((await readRun(page)).history).toMatchObject([{ choice: 'no' }])

  await drag(page, 120)
  await page.mouse.up()
  await expect(heading(page, 'Day 3')).toBeVisible()
  expect((await readRun(page)).history).toMatchObject([{ choice: 'no' }, { choice: 'yes' }])
})

test('a double tap answers only one situation', async ({ page }) => {
  await startInEnglish(page)
  await page.getByRole('button').last().dblclick()
  await expect(heading(page, 'Day 2')).toBeVisible()
  await page.waitForTimeout(500) // Long enough for a wrong second answer to appear.
  expect((await readRun(page)).history).toHaveLength(1)
})

test('continues the same day after a reload, also in the other language', async ({ page }) => {
  await startInEnglish(page)
  await page.keyboard.press('ArrowLeft')
  await expect(heading(page, 'Day 2')).toBeVisible()
  const before = await readRun(page)
  await page.reload()
  await expect(heading(page, 'Day 2')).toBeVisible()

  await page.goto('/#/settings')
  await page.getByRole('button', { name: 'አማርኛ' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'am')
  await page.goto('/#/home')
  await page.getByRole('link', { name: 'ቀጥል፣ ቀን 2' }).click()
  await expect(heading(page, 'ቀን 2')).toBeVisible()
  expect(await readRun(page)).toEqual(before)
})

test('always saying yes ends the month, earns a title and can be played again', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await startInEnglish(page)
  const day = await playToTheEnd(page, () => 'yes')
  await expect(page.getByText(`Ended on day ${day}`)).toBeVisible()
  const title = await page.getByRole('heading').innerText()

  await page.reload()
  await expect(heading(page, title)).toBeVisible()
  await page.getByRole('link', { name: 'Titles' }).click()
  await expect(page.getByText('1/12')).toBeVisible()
  await expect(page.getByText(title)).toBeVisible()

  await page.goBack()
  await page.getByRole('button', { name: 'Play again' }).click()
  await expect(heading(page, 'Day 1')).toBeVisible()
})

/** Opens the ending with the longest text. */
async function openEnding(page: Page) {
  await startInEnglish(page)
  const run = await readRun(page)
  const past = { id: deck.standalone[0]?.id, choice: 'yes' }
  await page.evaluate(({ key, value }) => localStorage.setItem(key, value), {
    key: runKey,
    value: JSON.stringify({ ...run, history: [past], ending: 'early-family' }),
  })
  await page.reload()
}

test('shares the result as an image, and closing the menu saves nothing', async ({ page }) => {
  await page.addInitScript(() => {
    const shared: File[] = []
    Object.assign(window, { shared })
    navigator.canShare = () => true
    navigator.share = async (data) => {
      shared.push(...(data?.files ?? []))
      if (shared.length > 1) throw new DOMException('Closed', 'AbortError')
    }
  })
  let downloads = 0
  page.on('download', () => downloads++)
  await openEnding(page)
  const button = page.getByRole('button', { name: 'Send to a friend' })
  await button.click()
  const sharedCount = () => page.evaluate(() => (window as unknown as { shared: File[] }).shared.length)
  await expect.poll(sharedCount).toBe(1)
  const image = await page.evaluate(async () => {
    const [file] = (window as unknown as { shared: File[] }).shared
    if (!file) return null
    const { width, height } = await createImageBitmap(file)
    return { name: file.name, type: file.type, width, height }
  })
  expect(image).toEqual({ name: 'yilugnta.png', type: 'image/png', width: 1080, height: 1350 })

  await button.click()
  await expect.poll(sharedCount).toBe(2)
  await page.waitForTimeout(300) // Long enough for a wrong download to start.
  expect(downloads).toBe(0)
  await expect(button).toBeVisible()
})

test('saves the image where sharing is not supported', async ({ page }) => {
  await page.addInitScript(() => {
    navigator.canShare = () => false
  })
  await openEnding(page)
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Send to a friend' }).click()
  expect((await download).suggestedFilename()).toBe('yilugnta.png')
  await expect(page.getByRole('button', { name: 'Image saved' })).toBeVisible()
})

test('deleting everything needs a second step', async ({ page }) => {
  await startInEnglish(page)
  await page.goto('/#/settings')
  await page.getByRole('button', { name: 'Delete everything' }).click()
  await page.getByRole('button', { name: 'Cancel' }).click()
  expect(await readRun(page)).not.toBeNull()
  await page.getByRole('button', { name: 'Delete everything' }).click()
  await page.getByRole('button', { name: 'Yes, delete' }).click()
  await expect(heading(page, 'ቅንብር')).toBeVisible()
  expect(await page.evaluate(() => localStorage.length)).toBe(0)
})

test('starts cleanly when everything saved is damaged', async ({ page }) => {
  await page.addInitScript(() => {
    for (const name of ['settings', 'run', 'titles']) {
      localStorage.setItem(`yilugnta.${name}.v1`, '{broken')
    }
  })
  await page.goto('/#/game')
  await expect(page.getByRole('link', { name: 'ጀምር', exact: true })).toBeVisible()
})

test('loads the Amharic font', async ({ page }) => {
  await page.goto('/')
  const weights = await page.evaluate(async () => {
    await document.fonts.ready
    return [...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.weight)
  })
  expect(weights).toEqual(expect.arrayContaining(['500', '900']))
})

const situations = [...deck.standalone, ...deck.followUps]

/** The answer with the longest reaction, to test the tallest layout. */
const longest = situations
  .flatMap(({ id, yes, no }) => [
    { id, choice: 'yes', length: yes.reaction.en.length },
    { id, choice: 'no', length: no.reaction.en.length },
  ])
  .sort((a, b) => b.length - a.length)[0]

// Each language is split into parts so that they can run at the same time.
const fitParts = 4
const fitTests = (['am', 'en'] as const).flatMap((language) =>
  Array.from({ length: fitParts }, (_, part) => ({ language, part })),
)

for (const { language, part } of fitTests) {
  test(`every situation and ending fits a 360 by 640 phone (${language}, part ${part + 1})`, async ({ page }) => {
    test.setTimeout(90_000)
    await page.setViewportSize({ width: 360, height: 640 })
    await startInEnglish(page)
    await page.evaluate(
      (value) => localStorage.setItem('yilugnta.settings.v1', value),
      JSON.stringify({ language, address: 'f' }),
    )
    const run = await readRun(page)
    const past = { id: longest?.id, choice: longest?.choice }
    const states = [
      ...situations.map(({ id }) => ({ name: id, run: { ...run, day: 2, currentId: id, history: [past] } })),
      ...Object.keys(endings).map((ending) => ({
        name: ending,
        run: { ...run, day: 2, history: [past, { ...past, causeDay: 1 }], ending },
      })),
    ].filter((_, index) => index % fitParts === part)
    const wrong: string[] = []
    for (const state of states) {
      await page.evaluate(({ key, value }) => localStorage.setItem(key, value), {
        key: runKey,
        value: JSON.stringify(state.run),
      })
      await page.reload()
      await expect(page.getByRole('heading')).toBeVisible()
      const { down, side, unused, portrait } = await page.evaluate(async () => {
        await document.fonts.ready
        const { scrollHeight, scrollWidth, clientHeight, clientWidth } = document.documentElement
        const main = document.querySelector('main')
        const bottom = main?.lastElementChild?.getBoundingClientRect().bottom ?? 0
        return {
          down: scrollHeight - clientHeight,
          side: scrollWidth - clientWidth,
          unused: Math.round(clientHeight - bottom),
          portrait: Math.round(document.querySelector('[data-testid="portrait"]')?.clientHeight ?? 0),
        }
      })
      // Too tall, too wide, not filling the phone, or squeezing the portrait away.
      if (down > 0 || side > 0 || unused > 20 || portrait < 70) {
        wrong.push(`${state.name}: ${down} down, ${side} sideways, ${unused} unused, portrait ${portrait}`)
      }
    }
    expect(wrong).toEqual([])
  })
}

test('a leaving card does not widen the page', async ({ page }) => {
  await startInEnglish(page)
  await drag(page, 170)
  const extra = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  await page.mouse.up()
  expect(extra).toBe(0)
})

test('has no sideways scrolling at 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await startInEnglish(page)
  for (const screen of ['home', 'game', 'collection', 'settings']) {
    await page.goto(`/#/${screen}`)
    const extra = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(extra, screen).toBe(0)
  }
})

test('can be played without a connection after the first visit', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await context.setOffline(true)
  await page.reload()
  await page.getByRole('link', { name: 'ጀምር' }).click()
  await page.getByRole('button', { name: 'አንተ' }).click()
  await page.keyboard.press('ArrowRight')
  await expect(heading(page, 'ቀን 2')).toBeVisible()
})
