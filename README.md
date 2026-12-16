# Welcome to masharikilife  project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

You need Node.js 22 or newer and npm.

```sh
npm install
npm run dev        # http://localhost:3000
```

| Command             | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `npm run build`     | Production build                                |
| `npm run preview`   | Build and run the Cloudflare Worker locally     |
| `npm run deploy`    | Build and deploy to the `mashariki-life` worker |
| `npm run typecheck` | Type check                                      |
| `npm test`          | Tests                                           |

Copy `.env.example` for the variable names. Public `NEXT_PUBLIC_*` values go in `.env`
and are baked in at build time; server secrets go in the Cloudflare dashboard, or in
`.dev.vars` for `npm run preview`.

## Layout

- `src/app/` routes (Next.js App Router): `(site)/` public pages, `admin/`, `api/`
- `src/views/` page components
- `src/components/`, `src/lib/` shared code

## Built with

- Next.js
- TypeScript
- React
- Tailwind CSS
- OpenNext (Cloudflare Workers adapter)
## Assets

- PNG images
- JPG images
  
