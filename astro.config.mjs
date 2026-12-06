import { defineConfig } from 'astro/config';
import config from './client.config.json' with { type: 'json' };

// Site 100 % statique : chaque page est un vrai fichier HTML, lisible par Google.
export default defineConfig({
  site: config.site.url,
  output: 'static',
});
