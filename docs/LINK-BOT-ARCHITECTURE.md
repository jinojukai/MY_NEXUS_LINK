# NEXUS LINK BOT — Architecture and Safety Contract

## Purpose
An independent link-management bot for legitimate link creation, safe redirects, download-gateway status, and aggregate click analytics. It is not an exploit tool and must not bypass authentication, paywalls, access controls, or third-party link protections.

## Responsibilities
- Create opaque, random link identifiers for destinations the operator is authorized to share.
- Validate destination URLs on the server before activation.
- Resolve only active link records; show a warning/interstitial for destinations that have not been reviewed.
- Record minimal aggregate click events with rate limits and bot filtering.
- Provide link disable/revoke and audit history.
- Never collect passwords, session cookies, OTPs, payment data, or browser fingerprints.

## Trust boundaries
1. Browser submits a destination to an authenticated server endpoint.
2. Server validates the URL and verifies the caller's role/ownership.
3. Server stores the destination and an unpredictable identifier. Raw destinations are not accepted as redirect query parameters.
4. Redirect endpoint loads the destination from trusted storage, checks status again, records a minimal event, and responds with a redirect.
5. Admin actions are authenticated, authorized, rate-limited, and audited.

## URL policy
- Permit HTTPS by default. HTTP requires an explicit admin exception.
- Reject credentials in URLs, unsupported schemes, localhost, private/link-local IP ranges, and cloud metadata addresses.
- Revalidate DNS/IP resolution at request time to reduce SSRF and DNS-rebinding risk.
- Do not fetch destination pages from the server just to create a link.
- Never allow user-supplied redirect targets in the resolver endpoint.

## Suggested API
- POST /api/links — create link; authenticated owner only.
- GET /r/{opaque_id} — resolve active link.
- GET /api/links — list caller's links.
- PATCH /api/links/{id} — pause or revoke; owner/admin only.
- GET /api/links/{id}/analytics — aggregate analytics; owner/admin only.

## Event minimization
Store link ID, timestamp bucket, coarse referrer domain when available, and a short-lived abuse signal. Avoid raw IP retention; if abuse prevention requires IP processing, use a short-lived keyed hash and document retention. Do not fingerprint users.

## Bot operation
The bot may draft links and explain validation failures. Creation, activation, bulk actions, and destination changes require explicit user confirmation. The bot must not mass-message people or disguise destinations.

## Deployment status
Design and contract only. No link API, bot runtime, database migration, Telegram integration, or production redirect service is deployed by this document.
