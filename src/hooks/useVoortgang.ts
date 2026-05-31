import { useAppSelector } from './reduxHooks';

/**
 * Geeft true terug als het punt met het opgegeven id al bezocht is.
 */
export const useIsBezocht = (puntId: string): boolean =>
  useAppSelector((state) => state.bezocht.puntIds.includes(puntId));

/**
 * Geeft het totale aantal bezochte punten terug.
 */
export const useAantalBezocht = (): number =>
  useAppSelector((state) => state.bezocht.puntIds.length);
