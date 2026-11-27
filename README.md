# SenderFrontend

Frontend for Sender, built with React, TypeScript and Vite.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Current scope

The first UI iteration is a responsive dashboard mockup with sample content and a local draft composer. It does not yet connect to Supabase or the Sender API.

Backend contract: `https://github.com/m1tka051209/SenderBackend`

The API currently supports Supabase Auth and CRUD operations for scheduled post records. Delivery to Telegram, VK and Dzen is not implemented in the backend yet.
