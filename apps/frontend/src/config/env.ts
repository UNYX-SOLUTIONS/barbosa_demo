export const env = {
  appName: import.meta.env.VITE_APP_NAME || "Barbosa Guayaca",
  apiUrl: import.meta.env.VITE_API_URL || "/api",
} as const;

export type FrontendEnv = typeof env;
