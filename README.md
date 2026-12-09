# MY_NEXUS_LINK

NEXUS Gaming Hub download gateway and independent NEXUS LINK BOT foundation.

## Existing pages
- `index.html`: loads an active game from the Supabase `games` table, validates that its download URL is HTTP(S), and provides a user-initiated continue action.
- `bypass.html`: link-verification/interstitial page with a visible countdown before continuing to the gateway.

The current countdown is a user-experience step, not a security boundary or proof of human activity. The ad placeholder is not connected to an ad provider.

## Link Bot foundation
- `docs/LINK-BOT-ARCHITECTURE.md`: independent bot architecture, trust boundaries, API contract, privacy rules, and URL policy.
- `src/link-bot/link-policy.ts`: pure first-pass destination validation and opaque ID helper.

## Security requirements before production
- Keep destination records server-side; never accept a raw redirect target from a public query parameter.
- Enforce ownership and authorization on every link operation.
- Perform DNS/IP validation server-side at creation and resolution time; reject private, loopback, link-local, and metadata destinations.
- Use cryptographically secure random IDs generated on the server.
- Rate-limit creation and resolution; minimize analytics data and retention.
- Keep secrets out of HTML and public repositories.

## Current status
The existing HTML pages are preserved. The Link Bot files are a foundation only: no bot runtime, API server, database schema, short-link resolver, or production deployment has been configured. Link services have no permission to verify ad rewards, modify wallet balances, create withdrawal requests, or access bank/payment credentials. Any shared access must go through authenticated, narrowly scoped API_SYSTEM contracts.
