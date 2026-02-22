import { OAuthHandler } from '../src/oauthHandler';
import { OAuthConfig } from '../src/oauthConfig';

describe('OAuthHandler', () => {
    let handler: OAuthHandler;

    beforeEach(() => {
        handler = new OAuthHandler(OAuthConfig);
    });

    test('should generate authorization URL with state', () => {
        const result = handler.getAuthorizationUrl('google');
        expect(result.url).toContain('accounts.google.com');
        expect(result.state).toBeTruthy();
    });

    test('should throw for unknown provider', () => {
        expect(() => handler.getAuthorizationUrl('unknown')).toThrow('Unknown OAuth provider');
    });

    test('should validate state parameter on callback', async () => {
        const { state } = handler.getAuthorizationUrl('google');
        const tokens = await handler.handleCallback('valid_code', state, 'google');
        expect(tokens.accessToken).toBeTruthy();
    });

    test('should reject invalid state (CSRF protection)', async () => {
        handler.getAuthorizationUrl('google');
        // Using a different state should be rejected
        await expect(
            handler.handleCallback('valid_code', 'forged_state', 'google')
        ).rejects.toThrow();
    });

    test('should handle expired authorization code', async () => {
        const { state } = handler.getAuthorizationUrl('google');
        await expect(
            handler.handleCallback('expired_code', state, 'google')
        ).rejects.toThrow();
    });

    test('should exchange valid code for tokens', async () => {
        const { state } = handler.getAuthorizationUrl('google');
        const tokens = await handler.handleCallback('valid_code', state, 'google');
        expect(tokens.accessToken).toBeTruthy();
        expect(tokens.tokenType).toBe('Bearer');
    });

    test('should cleanup expired states', () => {
        handler.getAuthorizationUrl('google');
        handler.getAuthorizationUrl('github');
        // States are fresh, so cleanup should remove 0
        const cleaned = handler.cleanupStates();
        expect(cleaned).toBe(0);
    });
});
