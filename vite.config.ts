import { defineConfig } from 'vitest/config';
import { loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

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

export default defineConfig({
  plugins: [react(), ablyDevTokenPlugin()],
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
