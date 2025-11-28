// Examples of different ways to handle environment variables in web components

// 1. Vite environment variables (recommended for build-time values)
export const viteEnv = {
  appTitle: import.meta.env.VITE_APP_TITLE || 'Default Title',
  apiUrl: import.meta.env.VITE_API_URL || 'https://api.default.com',
  debugMode: import.meta.env.VITE_DEBUG_MODE === 'true',
  version: import.meta.env.VITE_COMPONENT_VERSION || '1.0.0',
}

// 2. Build-time environment variables (standard Vite approach)
export const buildTimeEnv = {
  // These are replaced at build time by Vite
  buildTime: new Date().toISOString(),
  isProduction: import.meta.env.PROD,
  isDevelopment: import.meta.env.DEV,
}

// 3. Runtime configuration (for values that can change after build)
export const runtimeConfig = {
  // These can be set by the parent page
  theme: 'light', // Can be overridden by parent
  language: 'en', // Can be overridden by parent
  features: {
    analytics: true,
    logging: false,
  }
}

// 4. Web component attributes (for values passed from parent)
export const getWebComponentConfig = (element: HTMLElement) => {
  return {
    title: element.getAttribute('data-title') || viteEnv.appTitle,
    apiUrl: element.getAttribute('data-api-url') || viteEnv.apiUrl,
    theme: element.getAttribute('data-theme') || 'light',
    debug: element.getAttribute('data-debug') === 'true' || viteEnv.debugMode,
  }
}

// 5. Combined configuration
export const getFullConfig = (element?: HTMLElement) => {
  const webComponentConfig = element ? getWebComponentConfig(element) : {}
  
  return {
    ...viteEnv,
    ...buildTimeEnv,
    ...runtimeConfig,
    ...webComponentConfig,
  }
}
