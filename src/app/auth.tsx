/**
 * Contrat d'authentification pour l'espace membres. Aucun faux login : sans fournisseur réel,
 * l'utilisateur est toujours anonyme. Le contrôle d'accès devra être fait par le serveur ;
 * ce garde côté client ne protège que l'affichage.
 */
import { createContext, useContext } from 'react';

export interface AuthState {
  status: 'loading' | 'anonymous' | 'authenticated';
  user: { id: string; displayName: string } | null;
}

const AuthContext = createContext<AuthState>({ status: 'anonymous', user: null });

export function AuthProvider({
  value = { status: 'anonymous', user: null },
  children,
}: {
  value?: AuthState;
  children: React.ReactNode;
}) {
  return <AuthContext value={value}>{children}</AuthContext>;
}

export const useAuth = () => useContext(AuthContext);

export function RequireAuth({
  fallback,
  children,
}: {
  fallback: React.ReactNode;
  children: React.ReactNode;
}) {
  return useAuth().status === 'authenticated' ? children : fallback;
}
