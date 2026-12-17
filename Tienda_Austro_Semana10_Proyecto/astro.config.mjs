// La ruta base cambia automáticamente según dónde se publique el proyecto.
// En GitHub Pages usa el nombre del repositorio; en local y Vercel usa la raíz.
import { defineConfig } from 'astro/config';

const esGitHubPages = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: esGitHubPages ? 'https://felipe-312.github.io' : undefined,
  base: esGitHubPages ? '/Tienda-Austro-sem-8' : '/',
  trailingSlash: 'always',
});
