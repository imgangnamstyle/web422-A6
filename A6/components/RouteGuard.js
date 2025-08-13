import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useAtom } from 'jotai';

import { isAuthenticated } from '../lib/authenticate';
import { getFavourites, getHistory } from '../lib/userData';
import { favouritesAtom, searchHistoryAtom } from '../store';

const PUBLIC_PATHS = ['/', '/login', '/register', '/_error'];

export default function RouteGuard({ children }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  // we only need setters
  const [, setFavouritesList] = useAtom(favouritesAtom);
  const [, setSearchHistory] = useAtom(searchHistoryAtom);

  useEffect(() => {
    authCheck(router.asPath);

    const hide = () => setAuthorized(false);
    router.events.on('routeChangeStart', hide);
    router.events.on('routeChangeComplete', authCheck);

    return () => {
      router.events.off('routeChangeStart', hide);
      router.events.off('routeChangeComplete', authCheck);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function updateAtoms() {
    setFavouritesList(await getFavourites());
    setSearchHistory(await getHistory());
  }

  async function authCheck(url) {
    const path = url.split('?')[0];

    if (!PUBLIC_PATHS.includes(path) && !isAuthenticated()) {
      setAuthorized(false);
      router.push('/login');
      return;
    }

    if (isAuthenticated()) {
      await updateAtoms();
    }

    setAuthorized(true);
  }

  return authorized ? <>{children}</> : null;
}
