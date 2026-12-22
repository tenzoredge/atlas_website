# Contributing

This is the marketing website for Atlas-V, run by Tenzor Edge. Spotted a typo,
a broken link or a layout bug? Issues and pull requests are welcome. Read
[LICENSE](LICENSE) first: the code is public to read, not open source.

## Before you open a pull request

1. Open an issue first for anything bigger than a small fix, so we can agree
   on it before you spend time.
2. Branch from `main`. Keep one change per pull request.
3. Run the checks. All three must pass:

   ```bash
   npm ci
   npm run lint
   npx tsc --noEmit
   npm run build
   ```

4. Check your change at phone width (390 px) and laptop width (1366 × 650).
   On desktop, each home-page section should fit one screen.

## House rules

- **No secrets.** Never commit API keys, `.env` files or real passwords. Server
  settings live in the hosting dashboard; see [.env.example](.env.example).
  The demo password in `content/site.ts` is public on purpose.
- **No made-up claims.** Only describe features that are released in Atlas-V.
  No invented numbers, customer names or testimonials.
- **No real customer data** in screenshots or copy. Use the demo companies.
- **Copy lives in `content/*.ts`**, not inside components.
- **Write it plainly.** Short sentences, Indian English, ₹ for money, and the
  product name is always **Atlas-V**.
- **Design system.** Follow [docs/design-system/README.md](docs/design-system/README.md).
  Animations must switch off under `prefers-reduced-motion`.
- **Accessibility.** Alt text on every image, keyboard access, visible focus,
  WCAG AA contrast.

## Security problems

Don't open a public issue. See [SECURITY.md](SECURITY.md).

## Conduct

Be kind and constructive. See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
