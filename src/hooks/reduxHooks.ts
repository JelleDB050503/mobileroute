import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, StoreState } from '../store/store';

// Gebruik deze hooks overal in de app i.p.v. de generieke useDispatch/useSelector
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = <T>(selector: (state: StoreState) => T): T =>
  useSelector<StoreState, T>(selector);
