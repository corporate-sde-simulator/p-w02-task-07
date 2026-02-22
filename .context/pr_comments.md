# PR #422 Review — OAuth2 Flow Handler (by Kiran Nadkarni)

## Reviewer: Divya Nair — Feb 17, 2026

---

### `oauthHandler.ts`

> **Line 28** — `handleCallback`:  
> You never validate the `state` parameter. This is a CSRF vulnerability — an attacker can craft a malicious callback URL.

> **Line 45** — `exchangeCode`:  
> You don't check if the provider response contains an error. Google returns `{error: 'invalid_grant'}` for expired codes instead of tokens. Your code tries to read `access_token` from the error response and crashes.

### `oauthConfig.ts`

> Clean config structure. Good separation of provider configurations.

---

**Kiran Nadkarni** — Feb 18, 2026

> The state validation omission is intentional-ish — I was going to add it but ran out of time. The error handling is definitely a bug.
