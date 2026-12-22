# Friend Experience Platform

A mobile-first personalized website made for one friend at a time.

## First friend-facing demo
- Warm editorial visual design
- Responsive mobile and desktop layout
- Personal introduction and qualities
- Memory/story sections
- Interactive personal letter reveal
- Native share sheet with clipboard fallback
- CSS motion with reduced-motion support
- SEO and Open Graph metadata

## Customize demo content
Edit `src/data/friend.ts` to change the friend's name, introduction, qualities, memories, letter, signature, and year. The current content is placeholder copy; replace it before sharing.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production
```bash
npm run build
npm start
```
Use Node.js 20 or newer. Sevalla build command: `npm run build`; start command: `npm start`.

No API keys, SMS provider, or database are needed for this visual demo.

## Roadmap
1. Friend-facing page prototype
2. Admin login and protected dashboard
3. Friend content editor
4. Template selection and publish workflow
5. Unique public links
6. Android Termux:API SMS queue integration
