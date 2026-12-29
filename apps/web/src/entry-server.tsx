import { renderToString } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { StaticRouter } from 'react-router';
import type { ComponentProps } from 'react';

import { localeSchema } from '@al-aibtikar/contracts';

import { App } from '@/app/App';
import { AppProviders } from '@/app/AppProviders';
import '@/styles/globals.css';

type HelmetContext = NonNullable<ComponentProps<typeof HelmetProvider>['context']>;

export function render(url: string) {
  const firstPathSegment = url.split('?')[0]?.split('/').filter(Boolean)[0];
  const parsedLocale = localeSchema.safeParse(firstPathSegment);
  const lang = parsedLocale.success ? parsedLocale.data : 'en';
  const helmetContext: HelmetContext = {};

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <AppProviders>
          <App />
        </AppProviders>
      </StaticRouter>
    </HelmetProvider>,
  );

  const helmet = helmetContext.helmet;
  const head = helmet
    ? [
        helmet.title,
        helmet.meta,
        helmet.link,
        helmet.style,
        helmet.script,
        helmet.noscript,
        helmet.base,
      ]
        .map((item) => item.toString())
        .join('')
    : '';

  const pathname = url.split('?')[0] ?? '/';
  const isPublicRoute =
    /^\/(en|ar)(?:\/(?:about|products(?:\/[^/]+)?|import-export|quality|contact|request-quote|privacy))?\/?$/.test(
      pathname,
    );
  const isAdminRoute =
    /^\/admin(?:\/login|\/(?:dashboard|products|categories|pages|services|media|seo|inquiries|quotes|users|settings|activity-logs))?\/?$/.test(
      pathname,
    );
  const isKnownRoute = pathname === '/' || isPublicRoute || isAdminRoute;

  return {
    dir: lang === 'ar' ? ('rtl' as const) : ('ltr' as const),
    head,
    html,
    lang,
    status: isKnownRoute ? 200 : 404,
  };
}
