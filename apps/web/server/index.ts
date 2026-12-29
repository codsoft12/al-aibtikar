import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import express from 'express';
import { createServer as createViteServer } from 'vite';

interface RenderResult {
  dir: 'ltr' | 'rtl';
  head: string;
  html: string;
  lang: 'en' | 'ar';
  status: number;
}

interface RenderModule {
  render(url: string): RenderResult;
}

const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.WEB_PORT ?? 5173);
const root = process.cwd();
const app = express();

const vite = isProduction
  ? undefined
  : await createViteServer({
      root,
      server: { middlewareMode: true },
      appType: 'custom',
    });

if (vite) {
  app.use(vite.middlewares);
} else {
  app.use(
    express.static(path.resolve(root, 'dist/client'), {
      index: false,
      immutable: true,
      maxAge: '1y',
    }),
  );
}

app.use(async (request, response, next) => {
  if (request.originalUrl.startsWith('/api/')) {
    response.status(502).json({
      error: {
        code: 'API_PROXY_UNAVAILABLE',
        message: 'The production reverse proxy must route /api requests to the API service.',
      },
    });
    return;
  }

  try {
    const url = request.originalUrl;
    let template: string;
    let renderModule: RenderModule;

    if (vite) {
      const sourceTemplate = await fs.readFile(path.resolve(root, 'index.html'), 'utf8');
      template = await vite.transformIndexHtml(url, sourceTemplate);
      renderModule = (await vite.ssrLoadModule('/src/entry-server.tsx')) as RenderModule;
    } else {
      template = await fs.readFile(path.resolve(root, 'dist/client/index.html'), 'utf8');
      const serverEntryUrl = pathToFileURL(path.resolve(root, 'dist/server/entry-server.js')).href;
      renderModule = (await import(serverEntryUrl)) as RenderModule;
    }

    const rendered = renderModule.render(url);
    const html = template
      .replace('<html lang="en" dir="ltr">', `<html lang="${rendered.lang}" dir="${rendered.dir}">`)
      .replace('<!--app-head-->', rendered.head)
      .replace('<!--app-html-->', rendered.html);

    response.status(rendered.status).setHeader('Content-Type', 'text/html').send(html);
  } catch (error) {
    vite?.ssrFixStacktrace(error as Error);
    next(error);
  }
});

app.listen(port, '127.0.0.1', () => {
  console.log(`AL-AIBTIKAR web foundation listening on http://127.0.0.1:${port}`);
});
