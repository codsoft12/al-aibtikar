import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Button } from '@/components/ui/button';

describe('Button', () => {
  it('renders an accessible button with its label', () => {
    render(<Button>Request a quote</Button>);

    expect(screen.getByRole('button', { name: 'Request a quote' })).toBeEnabled();
  });
});
