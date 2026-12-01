import react from '@vitejs/plugin-react-swc';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

const remoteEntryDevPlugin = (): Plugin => ({
  name: 'billing-portal-remote-entry-dev',
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      if (request.url?.split('?')[0] !== '/assets/remoteEntry.js') {
        next();
        return;
      }

      response.statusCode = 200;
      response.setHeader('Access-Control-Allow-Origin', request.headers.origin ?? '*');
      response.setHeader('Cache-Control', 'no-store');
      response.setHeader('Content-Type', 'application/javascript');
      response.end('export { get, init } from "/src/remote/remoteEntry.ts";');
    });
  }
});

export default defineConfig({
  resolve: {
    alias: [{ find: 'src', replacement: resolve(process.cwd(), 'src') }]
  },
  plugins: [
    react({
      reactRefreshHost: 'http://localhost:3000'
    }),
    remoteEntryDevPlugin()
  ],
  server: {
    port: 4174
  },
  preview: {
    port: 4174
  },
  build: {
    rollupOptions: {
      input: {
        app: resolve(process.cwd(), 'index.html'),
        remoteEntry: resolve(process.cwd(), 'src/remote/remoteEntry.ts')
      },
      output: {
        entryFileNames: ({ name }) => (name === 'remoteEntry' ? 'assets/remoteEntry.js' : 'assets/[name]-[hash].js')
      }
    }
  }
});
