// PayAdvanceHub - Supabase Client Initialization
// Initialize Supabase client with configuration

const { createClient } = supabase;

// Check if config exists
if (!window.SUPABASE_CONFIG) {
    console.error('Supabase configuration not found. Make sure config.js is loaded.');
    throw new Error('Missing Supabase configuration');
}

// Create Supabase client
const supabaseClient = createClient(
    window.SUPABASE_CONFIG.URL,
    window.SUPABASE_CONFIG.ANON_KEY,
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    }
);

// Export for global use
window.supabaseClient = supabaseClient;

console.log('Supabase client initialized');