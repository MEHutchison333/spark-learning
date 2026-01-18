// This file was part of the Genkit integration approach and is no longer actively used.
// The app now uses the direct Google Generative AI SDK in app/api/generate/route.ts.
// Keeping this file for reference only.

export function google() {
  return {
    name: 'genkit-google',
    initializer: async (_: any) => {
      // No-op initializer
    },
    models: [],
  };
}

export function model(name: string) {
  return 'google-gemini';
}

