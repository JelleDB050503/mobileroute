import { useAppSelector } from './reduxHooks';

/**
 * Geeft true terug als het punt met het opgegeven id in de favorieten staat.
 */
export const useIsInFavorieten = (puntId: string): boolean =>
  useAppSelector((state) =>
    state.favorieten.items.some((p) => p.id === puntId),
  );
