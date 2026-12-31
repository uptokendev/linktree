# MemeWarzone Links

Official MemeWarzone link hub for `comms.memewar.zone`.

## Links

- App: https://app.memewar.zone
- Website: https://memewar.zone
- Docs: https://docs.memewar.zone
- X: https://x.com/memewarzone
- Telegram: https://t.me/memewarzonehq
- Discord: https://discord.gg/hhfgQNzt5Z
- Reddit: https://www.reddit.com/r/MemeWarZone/

## Local development

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

## Production build

```bash
npm run build
```

The static production output is generated in:

```txt
dist
```

## Brand assets

The page follows the MemeWarzone brand kit (Command Center, Brand, Brand kit): the launchpad's dark ground and
ember orange, Bungee for the title, Barlow for the rest. Images live in `public/assets/`:

- `scene.webp`: ruined city background
- `recruiter.webp`: recruiter soldier, signal pose
- `wordmark.webp`: gold wordmark
- `mark.webp`: MW mark, used as favicon

## Netlify

The repo includes `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

Point the custom domain to the deployed Netlify site:

```txt
comms.memewar.zone
```
