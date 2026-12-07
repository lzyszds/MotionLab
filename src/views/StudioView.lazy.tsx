/* Lazy entry: the export studio (and its Markdown/HTML builders) only loads
   when the view is opened, keeping it out of the first screen's bundle. */
import { lazy } from 'react';

export const StudioView = lazy(() => import('./StudioView'));
