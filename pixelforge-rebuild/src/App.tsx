import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ScrollManager } from './lib/ScrollManager';
import Home from './pages/Home';

const Atelier = lazy(() => import('./demos/atelier/Atelier'));
const Solene = lazy(() => import('./demos/solene/Solene'));
const Verdure = lazy(() => import('./demos/verdure/Verdure'));
const Kronos = lazy(() => import('./demos/kronos/Kronos'));
const Nair = lazy(() => import('./demos/nair/Nair'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return <div className="fixed inset-x-0 top-0 h-[2px] origin-left animate-pulse bg-ink/40" role="progressbar" aria-label="Loading page" />;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/concepts/atelier-09/*" element={<Atelier />} />
          <Route path="/concepts/solene-table/*" element={<Solene />} />
          <Route path="/concepts/verdure/*" element={<Verdure />} />
          <Route path="/concepts/kronos/*" element={<Kronos />} />
          <Route path="/concepts/r-nair/*" element={<Nair />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}
