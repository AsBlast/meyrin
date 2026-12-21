import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { AuthProvider, RequireAuth } from '../../src/app/auth';
import { Header } from '../../src/components/Header';
import { MembershipForm } from '../../src/features/adhesion/MembershipForm';
import { GalleryGrid } from '../../src/features/galerie/Gallery';

const mount = (element: React.ReactNode) =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <RouterProvider router={createMemoryRouter([{ path: '*', element }])} />
    </QueryClientProvider>,
  );

describe('Header', () => {
  it('ouvre le menu puis le ferme avec Échap', async () => {
    const user = userEvent.setup();
    mount(<Header />);
    const toggle = screen.getByRole('button', { name: /menu/i });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });
});

describe('MembershipForm', () => {
  it('associe les erreurs aux champs', async () => {
    const user = userEvent.setup();
    mount(<MembershipForm />);
    await user.click(screen.getByRole('button', { name: 'Envoyer' }));
    expect(await screen.findByText(/Indiquez votre nom/)).toBeInTheDocument();
    expect(screen.getByLabelText('Nom')).toHaveAccessibleDescription(/Indiquez votre nom/);
  });
});

describe('Galerie', () => {
  it('ouvre et ferme la lightbox', async () => {
    const user = userEvent.setup();
    mount(
      <GalleryGrid albums={[{ id: 'a', title: 'Album A', sourceUrl: 'https://x.test/a.jpg' }]} />,
    );
    await user.click(screen.getByRole('button', { name: 'Agrandir : Album A' }));
    expect(screen.getByRole('dialog')).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Fermer' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('RequireAuth', () => {
  it('masque le contenu aux visiteurs anonymes', () => {
    render(
      <AuthProvider>
        <RequireAuth fallback={<p>Accès réservé</p>}>
          <p>Secret</p>
        </RequireAuth>
      </AuthProvider>,
    );
    expect(screen.getByText('Accès réservé')).toBeInTheDocument();
    expect(screen.queryByText('Secret')).not.toBeInTheDocument();
  });
});
