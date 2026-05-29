# CarMatch

AI-powered car recommendation web app that helps confused buyers shortlist the right car based on **budget**, **fuel type**, **seating**, **mileage**, **safety**, and **priorities**.

## What was built

| Feature | Description |
|--------|-------------|
| **Browse cars** | `/cars` — search + filters (fuel, body, price, seats, safety) |
| **Find My Car** | `/find` — multi-step questionnaire |
| **Recommendations** | Weighted scoring engine ranks cars and explains match reasons |
| **Compare** | Select 2–3 cars, side-by-side spec table |
| **Shortlist** | Session-based save to SQLite via REST API |
| **Reviews** | Seed data + display on car detail pages |

### Tech stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS 4**
- **Prisma** + **SQLite** (local); PostgreSQL-ready for production
- REST APIs under `/api/*`

## Folder structure

```
CarMatch/
├── prisma/
│   ├── schema.prisma    # Car, Review, Shortlist models
│   └── seed.ts          # 12 sample cars + reviews
├── src/
│   ├── app/
│   │   ├── api/         # REST: cars, recommend, shortlist, compare
│   │   ├── cars/        # Listing + detail pages
│   │   ├── find/        # Questionnaire
│   │   ├── recommendations/
│   │   ├── compare/
│   │   └── shortlist/
│   ├── components/      # UI: CarCard, FilterBar, CompareTable, etc.
│   ├── hooks/           # useSession, useShortlist
│   └── lib/
│       ├── recommendation.ts  # Scoring engine (core “AI” logic)
│       ├── cars.ts, prisma.ts, types.ts, utils.ts
└── README.md
```

## Run instructions

### Prerequisites

- Node.js 18+
- npm

### Setup

```bash
cd CarMatch
cp .env.example .env
npm install
npm run db:setup
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server |
| `npm run db:setup` | Push schema + seed data |
| `npm run build` | Production build |
| `npm run start` | Run production server |

## Deploy on Vercel

1. Push repo to GitHub and import in Vercel.
2. Add a **PostgreSQL** database (Neon, Supabase, or Vercel Postgres).
3. Set `DATABASE_URL` to your Postgres connection string.
4. Change `provider` in `prisma/schema.prisma` from `sqlite` to `postgresql`.
5. Add build command env or use default; run migrations:

   ```bash
   npx prisma db push
   npx prisma db seed
   ```

   Or add a `postbuild` script for `prisma db push` in CI.

> **Note:** SQLite does not persist on Vercel serverless. Use Postgres in production.

## Recommendation engine (“AI”)

CarMatch uses a **rule-based weighted scoring system** (not an external LLM):

1. Hard filters: budget, fuel, seats, safety, optional mileage/body type.
2. Soft scores per user priority (budget fit, mileage, safety, space, features, performance).
3. Match reasons generated from high-scoring dimensions + review ratings.

This keeps responses fast, explainable, and deployable without API keys. A future LLM layer could summarize results in natural language.

## AI usage (this project)

This codebase was scaffolded with **Cursor AI assistance** for:

- Project structure and boilerplate
- Prisma schema and seed data
- Scoring logic and REST routes
- UI components and pages

No OpenAI/Anthropic API is called at runtime.

## Intentionally skipped

- User authentication (session ID in `localStorage` only)
- Admin CRUD for cars
- Writing new reviews from the UI
- Payment / dealer integrations
- Real car image CDN licensing (Unsplash placeholders)
- Unit/E2E tests
- LLM chat interface
- Email / notifications

## Future improvements

- [ ] Postgres + Prisma migrations in CI
- [ ] User accounts and persistent shortlists
- [ ] LLM-powered “explain my top 3” summary
- [ ] More cars, variants, and on-road price
- [ ] EMI calculator and TCO estimator
- [ ] Compare chart visualizations
- [ ] PWA + offline browse

## License

MIT — demo / portfolio project.
