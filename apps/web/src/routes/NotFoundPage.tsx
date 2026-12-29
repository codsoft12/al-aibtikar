import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/button';

export function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[var(--color-surface-soft)] py-16">
      <Helmet>
        <title>Page not found | AL-AIBTIKAR</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Container className="text-center">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-brand-orange)]">
          404
        </p>
        <h1 className="mt-4 text-4xl font-bold text-[var(--color-brand-green-dark)]">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-[var(--color-text-muted)]">
          The requested page does not exist or is not available yet.
        </p>
        <Button asChild className="mt-7">
          <Link to="/en">Return to website</Link>
        </Button>
      </Container>
    </main>
  );
}
