import { defineConfig } from 'vite';
export default defineConfig({
 base: './',
 server: { proxy: { '/api': { target: 'http://127.0.0.1:4181', changeOrigin: false } } },
});
