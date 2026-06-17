# Compare App — Wireframe Prototype (Frontend Demo)

Minimal white wireframe prototype for an **iOS & Android** image rating and user comparison app. Frontend-only — no backend, no real payments or push notifications.

## Screens

| Screen | Route | Description |
|--------|-------|-------------|
| **Gallery** | `/` | Overview of all wireframe screens |
| **Onboarding** | `/onboarding` | App intro with Login / Sign up |
| **Login / Sign up** | `/login`, `/signup` | Authentication |
| **Welcome** | `/app/welcome` | Progress toward 25 ratings to unlock comparisons |
| **Rating** | `/app/rate` | 0.0–10.0 slider with image metadata |
| **Congratulations** | (triggered on tier up) | New confidence tier achieved |
| **Home** | `/app/home` | User profile, compare by user ID (1 token) |
| **History** | `/app/history` | Past comparisons |
| **Alerts** | `/app/alerts` | New comparisons & confidence updates |
| **Insights** | `/app/insights` | Analytics + AI insights with share |
| **Settings** | `/app/settings` | Account, push toggle, subscription, legal |
| **Subscription** | `/app/subscription` | Token plans, Apple/Google/card billing UI |
| **Admin Panel** | `/admin` | 2FA-secured control panel (web) |

## Key Concepts (from spec)

- Images rated 0.0–10.0 with database metadata for comparisons
- Confidence tiers increase with more ratings
- Comparisons cost 1 token; tokens reset monthly (no rollover)
- Subscriptions via credit card, Apple Pay, Google Pay + external billing
- Push notifications toggle in settings
- Admin: users, subscribers, token balances, analytics

## Demo Logins

| Role | Email | Password |
|------|-------|----------|
| User | user@compare.app | demo123 |
| Admin | admin@compare.app | admin123 |

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## License

Private — wireframe demo for mobile app development proposal.
