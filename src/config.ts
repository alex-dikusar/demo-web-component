// Environment configuration for the web component
export const config = {
  appTitle: import.meta.env.VITE_APP_TITLE || 'Free2ex Component',
  apiUrl: import.meta.env.VITE_API_URL || 'https://api.example.com',
  debugMode: import.meta.env.VITE_DEBUG_MODE === 'true',
  version: import.meta.env.VITE_COMPONENT_VERSION || '1.0.0',
  
  // Build-time information
  buildTime: new Date().toISOString(),
}
