import { defineConfig } from 'vite';

const isWindows = process.platform === 'win32';

export default defineConfig({
  optimizeDeps: {
    exclude: ['fsevents'],
  },
  ssr: {
    noExternal: ['fsevents'],
  },
  resolve: {
    alias: isWindows
      ? { fsevents: '/@empty' }
      : {}
  },
});
