// js/config.js - PRODUCTION READY
const getEnvironment = () => {
    const hostname = window.location.hostname;
    const port = window.location.port;
    
    // Development environments
    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname.includes('192.168.')) {
        return 'development';
    }
    
    // Netlify preview/staging
    if (hostname.includes('netlify.app')) {
        return hostname.includes('--') ? 'preview' : 'staging';
    }
    
    // Production domain (UPDATED)
    if (hostname === 'payadvancehub.app' || hostname === 'www.payadvancehub.app') {
        return 'production';
    }
    
    // Fallback
    return 'production';
};

// Environment configurations
const ENVIRONMENTS = {
    development: {
        BASE_URL: 'http://127.0.0.1:5500',
        SITE_NAME: 'PayAdvanceHub (Local)',
        API_BASE: 'https://krrklxqfgdomewqftgzi.supabase.co'
    },
    preview: {
        BASE_URL: `https://${window.location.hostname}`, // Netlify preview
        SITE_NAME: 'PayAdvanceHub (Preview)',
        API_BASE: 'https://krrklxqfgdomewqftgzi.supabase.co'
    },
    staging: {
        // TODO: Add your actual Netlify staging URL when ready
        BASE_URL: 'https://payadvancehub-staging.netlify.app',
        SITE_NAME: 'PayAdvanceHub (Staging)',
        API_BASE: 'https://krrklxqfgdomewqftgzi.supabase.co'
    },
    production: {
        BASE_URL: 'https://payadvancehub.app', // UPDATED
        SITE_NAME: 'PayAdvanceHub',
        API_BASE: 'https://krrklxqfgdomewqftgzi.supabase.co'
    }
};

const CURRENT_ENV = getEnvironment();
const CONFIG = ENVIRONMENTS[CURRENT_ENV] || ENVIRONMENTS.production;

// Supabase Configuration
const SUPABASE_CONFIG = {
    // API Configuration
    URL: CONFIG.API_BASE,
    ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtycmtseHFmZ2RvbWV3cWZ0Z3ppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4NDYzMDcsImV4cCI6MjA4MDQyMjMwN30.y_4CVGQRCmHBudYIgQ7JNp2Og6bSXM4xr3iAnJucYGo',
    
    // Environment Info
    ENV: CURRENT_ENV,
    BASE_URL: CONFIG.BASE_URL,
    SITE_NAME: CONFIG.SITE_NAME,
    
    // Redirect Paths
    REDIRECT_PATHS: {
        SIGNUP_SUCCESS: '/dashboard.html',
        RESET_PASSWORD: '/reset-password.html',
        LOGIN_SUCCESS: '/dashboard.html',
        EMAIL_CONFIRMATION: '/dashboard.html'
    },
    
    // Feature Flags
    FEATURES: {
        EMAIL_CONFIRMATION: false,
        PASSWORD_RESET: true,
        ANALYTICS: CURRENT_ENV === 'production'
    },
    
    // External Links
    EXTERNAL_LINKS: {
        TERMS: '/terms.html',
        PRIVACY: '/privacy-policy.html',
        COOKIES: '/cookie-policy.html'
    }
};

// Helper to build full URLs
SUPABASE_CONFIG.getFullUrl = function(pathKey) {
    return this.BASE_URL + (this.REDIRECT_PATHS[pathKey] || '');
};

// Auth redirect helper
SUPABASE_CONFIG.getAuthRedirectUrl = function(type) {
    switch(type) {
        case 'signup':
            return this.getFullUrl('SIGNUP_SUCCESS');
        case 'reset':
            return this.getFullUrl('RESET_PASSWORD');
        case 'login':
            return this.getFullUrl('LOGIN_SUCCESS');
        default:
            return this.BASE_URL;
    }
};

// Make globally available
window.SUPABASE_CONFIG = SUPABASE_CONFIG;

// Log environment (only in development)
if (CURRENT_ENV === 'development') {
    console.log(`🚀 Environment: ${CURRENT_ENV}`);
    console.log(`🌐 Base URL: ${CONFIG.BASE_URL}`);
    console.log(`🏷️ Site Name: ${CONFIG.SITE_NAME}`);
}

export default SUPABASE_CONFIG;
