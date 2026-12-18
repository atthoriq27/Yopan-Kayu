import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Inline small single-bundle Tailwind CSS into index.html to eliminate render-blocking CSS round-trip for faster FCP/LCP
function inlineCssPlugin(): Plugin {
  return {
    name: 'inline-css-for-lcp',
    enforce: 'post',
    apply: 'build',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      let nextHtml = html;
      for (const [fileName, asset] of Object.entries(ctx.bundle)) {
        if (asset.type === 'asset' && fileName.endsWith('.css')) {
          const cssContent = typeof asset.source === 'string'
            ? asset.source
            : Buffer.from(asset.source).toString('utf8');
          const linkPattern = new RegExp(`<link[^>]*href="/${fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`, 'g');
          if (linkPattern.test(nextHtml)) {
            nextHtml = nextHtml.replace(linkPattern, () => `<style>${cssContent}</style>`);
            delete ctx.bundle[fileName];
          }
        }
      }
      return nextHtml;
    },
  };
}

export default defineConfig({
  plugins: [react(), inlineCssPlugin()],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router', 'react-router-dom'],
          'supabase-vendor': ['@supabase/supabase-js'],
        },
      },
    },
  },
  server: {
    port: 5173,
    host: true,
    watch: {
      ignored: ['**/*.png', '**/*.jpg', '**/*.jpeg']
    }
  }
});
