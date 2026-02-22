/**
 * OAuth2 Authorization Code Flow Handler
 * 
 * Author: Kiran Nadkarni
 * Last Modified: 2026-02-17
 */

import { OAuthConfig, ProviderConfig } from './oauthConfig';

interface TokenResponse {
    accessToken: string;
    refreshToken?: string;
    expiresIn: number;
    tokenType: string;
}

interface UserProfile {
    id: string;
    email: string;
    name: string;
    provider: string;
}

class OAuthHandler {
    private config: Record<string, ProviderConfig>;
    private stateStore: Map<string, { provider: string; createdAt: number }>;

    constructor(config: Record<string, ProviderConfig>) {
        this.config = config;
        this.stateStore = new Map();
    }

    /**
     * Generate the authorization URL for a provider.
     */
    getAuthorizationUrl(provider: string): { url: string; state: string } {
        const providerConfig = this.config[provider];
        if (!providerConfig) {
            throw new Error(`Unknown OAuth provider: ${provider}`);
        }

        const state = this.generateState();
        this.stateStore.set(state, { provider, createdAt: Date.now() });

        const params = new URLSearchParams({
            client_id: providerConfig.clientId,
            redirect_uri: providerConfig.redirectUri,
            scope: providerConfig.scopes.join(' '),
            response_type: 'code',
            state: state
        });

        return {
            url: `${providerConfig.authUrl}?${params.toString()}`,
            state
        };
    }

    /**
     * Handle the OAuth callback — validate state and exchange code for tokens.
     */
    async handleCallback(code: string, state: string, provider: string): Promise<TokenResponse> {
        // TODO (code review): State validation is completely missing
        // Should verify state exists in stateStore and matches, then delete it
        // Without this, CSRF attacks are possible

        const tokens = await this.exchangeCode(code, provider);
        return tokens;
    }

    /**
     * Exchange authorization code for tokens.
     */
    private async exchangeCode(code: string, provider: string): Promise<TokenResponse> {
        const providerConfig = this.config[provider];
        if (!providerConfig) {
            throw new Error(`Unknown provider: ${provider}`);
        }

        // Simulate HTTP POST to token endpoint
        const response = await this.postTokenRequest(providerConfig, code);

        // TODO (code review): Doesn't check for error response from provider
        // Provider returns {error: 'invalid_grant'} for expired codes
        // but this code assumes response always has access_token
        return {
            accessToken: response.access_token,
            refreshToken: response.refresh_token,
            expiresIn: response.expires_in,
            tokenType: response.token_type || 'Bearer'
        };
    }

    private async postTokenRequest(config: ProviderConfig, code: string): Promise<any> {
        // Simulated token exchange
        if (code === 'expired_code') {
            return { error: 'invalid_grant', error_description: 'Code has expired' };
        }
        return {
            access_token: `mock_access_${code}`,
            refresh_token: `mock_refresh_${code}`,
            expires_in: 3600,
            token_type: 'Bearer'
        };
    }

    private generateState(): string {
        return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
    }

    /**
     * Cleanup expired state entries (older than 10 minutes).
     */
    cleanupStates(): number {
        const cutoff = Date.now() - 10 * 60 * 1000;
        let cleaned = 0;
        for (const [state, data] of this.stateStore.entries()) {
            if (data.createdAt < cutoff) {
                this.stateStore.delete(state);
                cleaned++;
            }
        }
        return cleaned;
    }
}

export { OAuthHandler, TokenResponse, UserProfile };
