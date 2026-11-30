import { defineConfig, loadEnv } from 'vite';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // En dev, /api est redirigé vers le serveur Express : une seule origine, donc ça marche
  // aussi depuis un vrai téléphone (http://IP-du-PC:5173) sans toucher au CORS.
  const target = env.VITE_PROXY_TARGET || 'http://localhost:3000';
  const certDir = path.resolve(process.cwd(), 'certs');
  const keyPath = path.join(certDir, 'lan-key.pem');
  const certPath = path.join(certDir, 'lan.pem');
  const useHttps = env.VITE_HTTPS === 'true';
  if (useHttps && (!existsSync(keyPath) || !existsSync(certPath))) {
    throw new Error('HTTPS is enabled but certs/lan-key.pem or certs/lan.pem is missing. Generate a trusted LAN certificate with mkcert.');
  }
  const https = useHttps ? { key: readFileSync(keyPath), cert: readFileSync(certPath) } : undefined;
  return {
    plugins: [react()],
    server: { host: true, port: 5173, https, proxy: { '/api': { target, changeOrigin: true } } },
  };
});
