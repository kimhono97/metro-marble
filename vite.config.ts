import { defineConfig } from 'vitest/config';
import { loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

/** App version shown in daily challenge share text (P-004) */
const APP_VERSION = (JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf-8')) as { version: string }).version;

function ablyDevTokenPlugin(): Plugin {
  return {
    name: 'ably-dev-token-endpoint',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      server.middlewares.use('/api/ably-token', async (req, res) => {
        try {
          const apiKey = env.ABLY_API_KEY || process.env.ABLY_API_KEY;
          if (!apiKey) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'ABLY_API_KEY is not set in .env.local' }));
            return;
          }
          const parsed = new URL(req.url || '/', 'http://localhost');
          const clientId = parsed.searchParams.get('clientId') || 'guest';
          const Ably = (await import('ably')).default;
          const rest = new Ably.Rest(apiKey);
          const tokenRequest = await rest.auth.createTokenRequest({
            clientId,
            capability: {
              'metro-marble:*': ['publish', 'subscribe', 'presence', 'history'],
            },
          });
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify(tokenRequest));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: String(err) }));
        }
      });
    },
  };
}

/**
 * Split stable third-party code out of the app chunk so a redeploy only invalidates
 * the (small, frequently changing) app chunk for returning PWA users.
 * `ably` is deliberately left out: it is only reached via a dynamic import of
 * `src/multiplayer/ablyRoom.ts`, so it stays in its own on-demand chunk.
 * City map data (`src/maps/`, every city's geometry and names in every locale) is the bulk of
 * the app's own code and changes on a different rhythm, so each city gets its own `maps-<city>`
 * chunk (the registry in `src/maps/index.ts` stays in `maps`): adding or tuning one city only
 * invalidates that city's chunk, and no single chunk grows with the number of cities.
 * `src/maps/localeOverlay.ts` is imported by every city's `*I18n.ts`, so it gets its own
 * `maps-locale` chunk: left in `maps`, each city chunk would import the registry chunk that
 * imports it back (`maps -> maps-<city> -> maps`, ISS-090).
 */
function vendorChunk(id: string): string | undefined {
  const normalized = id.replace(/\\/g, '/');
  const idx = normalized.lastIndexOf('/node_modules/');
  if (idx < 0) {
    // P-020 service & ridership data loads on demand, apart from the city's board data
    const service = /\/src\/maps\/([^/]+)\/[^/]*Service[^/]*\.ts$/.exec(normalized);
    if (service) return `service-${service[1]}`;
    const city = /\/src\/maps\/([^/]+)\//.exec(normalized);
    if (city) return `maps-${city[1]}`;
    if (normalized.endsWith('/src/maps/localeOverlay.ts')) return 'maps-locale';
    if (normalized.includes('/src/maps/')) return 'maps';
    if (normalized.includes('/src/audio/tracks/')) return 'audio-tracks';
    if (normalized.includes('/src/ui/scene/CityLandmarks.tsx')) return 'scene-landmarks';
    return undefined;
  }
  const parts = normalized.slice(idx + '/node_modules/'.length).split('/');
  const pkg = parts[0].startsWith('@') ? `${parts[0]}/${parts[1]}` : parts[0];
  if (pkg === 'ably') return undefined;
  if (pkg === 'three' || pkg === 'three-stdlib') return 'vendor-three';
  return 'vendor';
}

export default defineConfig({
  plugins: [react(), ablyDevTokenPlugin()],
  define: {
    __APP_VERSION__: JSON.stringify(APP_VERSION),
  },
  build: {
    // three.js alone is ~660 KB minified and is required on the first (globe) screen.
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks: vendorChunk,
      },
    },
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
