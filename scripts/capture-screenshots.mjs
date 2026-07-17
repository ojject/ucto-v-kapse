import { chromium } from 'playwright'
import path from 'node:path'

const OUT = '/opt/cursor/artifacts/screenshots'
const BASE = 'http://127.0.0.1:4173'

const PROFILE = {
  displayName: 'Jakub',
  tastes: ['music', 'food', 'art', 'nightlife'],
  notificationsEnabled: true,
  remindMinutesBefore: 30,
  onboardingComplete: true,
}

async function shot(page, name) {
  const file = path.join(OUT, name)
  await page.screenshot({ path: file, fullPage: false })
  console.log('wrote', file)
}

async function seedStorage(page) {
  await page.addInitScript((profile) => {
    localStorage.setItem('scout.profile', JSON.stringify(profile))
    localStorage.setItem(
      'scout.saved',
      JSON.stringify(['evt-jazz-river', 'evt-gallery-night', 'evt-food-hall']),
    )
  }, PROFILE)
}

async function main() {
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  })

  // 1) Onboarding (fresh)
  {
    const context = await browser.newContext({
      viewport: { width: 430, height: 900 },
      deviceScaleFactor: 2,
    })
    const page = await context.newPage()
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.waitForSelector('.onboarding__card')
    await page.waitForTimeout(600)
    await shot(page, '01-onboarding.png')
    await context.close()
  }

  // 2) Map discovery
  {
    const context = await browser.newContext({
      viewport: { width: 430, height: 900 },
      deviceScaleFactor: 2,
    })
    await seedStorage(context.pages()[0] ? context : context)
    const page = await context.newPage()
    await page.addInitScript((profile) => {
      localStorage.setItem('scout.profile', JSON.stringify(profile))
      localStorage.setItem(
        'scout.saved',
        JSON.stringify(['evt-jazz-river', 'evt-gallery-night', 'evt-food-hall']),
      )
    }, PROFILE)
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.waitForSelector('.map-canvas')
    // Give tiles a moment
    await page.waitForTimeout(2500)
    await shot(page, '02-map-discovery.png')

    // 3) Event detail sheet
    await page.locator('.peek-card').first().click()
    await page.waitForSelector('.event-sheet')
    await page.waitForTimeout(700)
    await shot(page, '03-event-detail.png')

    // Close sheet so nav is unambiguous
    await page.locator('.event-sheet__close').click({ force: true })
    await page.waitForTimeout(400)

    // 4) Saved
    await page.locator('.bottom-nav button').nth(1).click()
    await page.waitForSelector('.panel--saved')
    await page.waitForTimeout(500)
    await shot(page, '04-saved.png')

    // 5) Taste profile
    await page.locator('.bottom-nav button').nth(2).click()
    await page.waitForSelector('.panel--profile')
    await page.waitForTimeout(500)
    await shot(page, '05-taste-profile.png')

    await context.close()
  }

  // 6) Desktop-ish map view
  {
    const context = await browser.newContext({
      viewport: { width: 1100, height: 720 },
      deviceScaleFactor: 1.5,
    })
    const page = await context.newPage()
    await page.addInitScript((profile) => {
      localStorage.setItem('scout.profile', JSON.stringify(profile))
      localStorage.setItem(
        'scout.saved',
        JSON.stringify(['evt-jazz-river', 'evt-gallery-night']),
      )
    }, PROFILE)
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.waitForSelector('.map-canvas')
    await page.waitForTimeout(2500)
    await shot(page, '06-map-desktop.png')
    await context.close()
  }

  await browser.close()
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
