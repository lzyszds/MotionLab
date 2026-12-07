/* Lazy entry: the detail sheet's renderers only load when a demo is opened. */
import { lazy } from 'react';

export const DetailModal = lazy(() => import('./DetailModal'));
