# PLATFORM-2867: Refactor OAuth2 authorization code flow

**Status:** In Progress · **Priority:** Medium
**Sprint:** Sprint 24 · **Story Points:** 5
**Reporter:** Nisha Gupta (Auth Team Lead) · **Assignee:** You (Intern)
**Due:** End of sprint (Friday)
**Labels:** `backend`, `security`, `typescript`, `refactor`
**Task Type:** Code Maintenance

---

## Description

The OAuth2 handler **works correctly** — all tests pass. The code has security-relevant quality issues: PKCE state is not validated properly, error callbacks don't distinguish between user denial and server error, and the token exchange mixes concerns.

## What Needs Improvement

- `// TODO (code review):` comments mark issues
- State parameter generation uses Math.random() (not cryptographically secure)
- Token exchange method handles HTTP, parsing, and validation in one function
- Error callbacks lose context (all failures return generic error)
- No PKCE (Proof Key for Code Exchange) — critical for modern OAuth2
- Redirect URL validation is case-sensitive

## Acceptance Criteria

- [ ] All `// TODO (code review):` items addressed
- [ ] State generation uses crypto-secure random
- [ ] Token exchange split into focused methods
- [ ] Error callbacks include error type/context
- [ ] Redirect URL comparison is case-insensitive
- [ ] All existing tests still pass
