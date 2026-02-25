# Weather Shopper Playwright Framework

Playwright + TypeScript automation framework for https://weathershopper.pythonanywhere.com/ using Page Object Model and fixtures.

## Project Structure

- `pages/`
- `pages/base.page.ts` - shared helpers (price/number parsing, product extraction, cheapest selection)
- `pages/home.page.ts` - temperature read + navigation decision
- `pages/moisturizer.page.ts` - moisturizer product actions
- `pages/sunscreen.page.ts` - sunscreen product actions
- `pages/cart.page.ts` - cart validation + payment attempt + payment result validation
- `fixtures/`
- `fixtures/base.fixture.ts` - `test.extend` fixtures for all pages
- `tests/`
- `tests/weather-shopper-live.spec.ts` - live end-to-end scenario
- `playwright.config.ts` - Playwright config (Chrome project, retries, workers, trace, screenshots)
- `.env.example` - environment variables template

## Prerequisites

- Node.js 18+
- Google Chrome installed (project uses `channel: chrome`)

## Environment Setup

1. Create `.env` from template:

```bash
cp .env.example .env
```

2. Configure values in `.env`:

```env
CARD_NUMBER=
CARD_EXPIRY=
CARD_CVC=
```

## Install Dependencies

```bash
npm install
```

## Run Tests

- Run all tests:

```bash
npm test
```

- Run specific live scenario:

```bash
npx playwright test tests/weather-shopper-live.spec.ts --project=chrome
```

- Run headed mode (override `.env` with `HEADLESS=false` or use script):

```bash
npm run test:headed
```

## Code Formatting (Prettier)

Prettier is required for code style consistency.

- Format project:

```bash
npm run format
```

- Recommended: run `npm run format` before each commit.

## Notes

- Payment flow uses Stripe Checkout test form inside iframe.
- Real payment result can be `success` or `failed` (site has occasional designed failures).
