/**
 * OAuth2 Provider Configuration
 * 
 * Author: Kiran Nadkarni
 * Last Modified: 2026-02-17
 */

interface ProviderConfig {
    clientId: string;
    clientSecret: string;
    authUrl: string;
    tokenUrl: string;
    redirectUri: string;
    scopes: string[];
}

const GoogleConfig: ProviderConfig = {
    clientId: process.env.GOOGLE_CLIENT_ID || 'google-client-id',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'google-client-secret',
    authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
    tokenUrl: 'https://oauth2.googleapis.com/token',
    redirectUri: 'http://localhost:3000/auth/google/callback',
    scopes: ['openid', 'email', 'profile']
};

const GitHubConfig: ProviderConfig = {
    clientId: process.env.GITHUB_CLIENT_ID || 'github-client-id',
    clientSecret: process.env.GITHUB_CLIENT_SECRET || 'github-client-secret',
    authUrl: 'https://github.com/login/oauth/authorize',
    tokenUrl: 'https://github.com/login/oauth/access_token',
    redirectUri: 'http://localhost:3000/auth/github/callback',
    scopes: ['user:email', 'read:user']
};

const OAuthConfig: Record<string, ProviderConfig> = {
    google: GoogleConfig,
    github: GitHubConfig
};

export { OAuthConfig, ProviderConfig };
