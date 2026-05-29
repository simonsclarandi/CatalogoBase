import {
  useState,
  useEffect,
  useCallback,
} from 'react';

import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
} from 'firebase/auth';

import {
  auth,
  googleProvider,
} from './firebaseConfig';

import { ALLOWED_EMAILS } from './allowedEmails';

export function useAuth() {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');

  // ─────────────────────────────────────────────────────────
  // AUTH OBSERVER
  // ─────────────────────────────────────────────────────────
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (firebaseUser) => {
        try {
          // Usuario no logueado
          if (!firebaseUser) {
            setUser(null);
            setLoading(false);
            return;
          }

          // Validar whitelist
          const email = firebaseUser.email?.toLowerCase();

          const allowed = ALLOWED_EMAILS
            .map((e) => e.toLowerCase())
            .includes(email);

          if (!allowed) {
            await signOut(auth);

            setUser(null);

            setError(
              'Este email no tiene acceso al panel de administración.'
            );

            setLoading(false);

            return;
          }

          // Usuario válido
          setUser(firebaseUser);

          setError('');
        } catch (err) {
          console.error(err);

          setError(
            'Ocurrió un error verificando la sesión.'
          );

          setUser(null);
        } finally {
          setLoading(false);
        }
      }
    );

    return unsubscribe;
  }, []);

  // ─────────────────────────────────────────────────────────
  // LOGIN
  // ─────────────────────────────────────────────────────────
  const login = useCallback(async () => {
    setError('');

    try {
      // Persistencia explícita
      await setPersistence(
        auth,
        browserLocalPersistence
      );

      await signInWithPopup(
        auth,
        googleProvider
      );
    } catch (e) {
      console.error(e);

      switch (e.code) {
        case 'auth/popup-closed-by-user':
          break;

        case 'auth/popup-blocked':
          setError(
            'El navegador bloqueó la ventana emergente.'
          );
          break;

        case 'auth/network-request-failed':
          setError(
            'No hay conexión a internet.'
          );
          break;

        default:
          setError(
            'No se pudo iniciar sesión. Intentá nuevamente.'
          );
      }
    }
  }, []);

  // ─────────────────────────────────────────────────────────
  // LOGOUT
  // ─────────────────────────────────────────────────────────
  const logout = useCallback(async () => {
    try {
      setUser(null);

      setError('');

      await signOut(auth);
    } catch (e) {
      console.error(e);

      setError(
        'No se pudo cerrar sesión.'
      );
    }
  }, []);

  return {
    user,
    loading,
    login,
    logout,
    error,
  };
}