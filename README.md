# Cupio ☕

> Discover, rank, and share your coffee journey.

Cupio is a social coffee discovery app — think "Beli for coffee." Rate cafés and beans with an Elo-style ranking system, build your taste profile, and see what your friends are drinking.

## Tech Stack

| Layer | Tech |
|-------|------|
| Mobile | React Native (Expo) + TypeScript |
| Backend | Node.js + Express + TypeScript |
| Database | PostgreSQL + Prisma ORM |
| Auth | JWT + OAuth (Google, Apple) |
| Storage | Cloudinary (images) |
| Maps | Google Places API |

## Project Structure

```
cupio/
├── apps/
│   ├── mobile/          # Expo React Native app
│   └── api/             # Express backend
├── packages/
│   └── shared/          # Shared types & utils
├── docs/                # Project documentation
└── rules.md             # Contribution guidelines
```

## Getting Started

### Prerequisites
- Node.js 20+
- npm or yarn
- PostgreSQL 15+
- Expo CLI (`npm install -g expo-cli`)

### Setup

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/coffee-passport.git
cd coffee-passport

# Install dependencies
npm install

# Set up environment variables
cp apps/api/.env.example apps/api/.env

# Run database migrations
cd apps/api && npx prisma migrate dev

# Start the API server
npm run dev:api

# In another terminal, start the mobile app
npm run dev:mobile
```

## Roadmap

- [x] Project setup & monorepo structure
- [ ] Auth (email + Google + Apple sign-in)
- [ ] Coffee log: café, bean, origin, notes, photo
- [ ] Elo-style comparative ranking
- [ ] Personal coffee library & taste profile
- [ ] Follow friends & activity feed
- [ ] City-based discovery map
- [ ] AI bag scanner
- [ ] Taste compatibility scores
- [ ] Monthly "Coffee Wrapped"
- [ ] Café owner dashboard

## License

MIT
