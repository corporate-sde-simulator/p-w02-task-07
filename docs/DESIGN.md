# ADR-025: OAuth2 Architecture

**Date:**  
**Status:** Accepted  
**Authors:** Divya Nair

## Decision

Use **Authorization Code flow** for OAuth2 with server-side token exchange.

## Rationale

- Most secure flow for web applications with a backend
- Tokens never exposed to the browser (exchanged server-side)
- Supports refresh tokens for long-lived sessions

## Consequences

- Requires server-side callback endpoint
- Must validate state parameter for CSRF protection
- Must handle provider-specific error responses
