# OrderPang (op-front)

Nuxt 4 admin frontend based on [TailAdmin Vue](https://github.com/TailAdmin/vue-tailwind-admin-dashboard).

## Setup

```bash
npm install
```

## API

The app talks to the OP2026 API. The default base URL is `http://127.0.0.1:8000/api/v1`.
To change it, copy `.env.example` to `.env` and edit `NUXT_PUBLIC_API_BASE`.

- `app/services`: typed API calls (`authService`, `profileService`, `apiRequest`)
- `app/composables/useAuth.ts`: current user, login and logout
- `app/middleware/auth.global.ts`: requires login on every page except `/signin`

## Development Server

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

## Production

```bash
npm run build
npm run preview
```
