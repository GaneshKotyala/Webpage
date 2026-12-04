import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { ScrollManager } from './lib/ScrollManager';
import { RobotsByRoute } from './lib/robots';
import Landing from './pages/Landing';

const Atelier = lazy(() => import('./concepts/demos/atelier/Atelier'));
const Solene = lazy(() => import('./concepts/demos/solene/Solene'));
const Verdure = lazy(() => import('./concepts/demos/verdure/Verdure'));
const Kronos = lazy(() => import('./concepts/demos/kronos/Kronos'));
const Plinth = lazy(() => import('./concepts/demos/nair/Nair'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return (
    <div className="fixed inset-x-0 top-0 z-[90] h-[2px] origin-left animate-pulse bg-ember" role="progressbar" aria-label="Loading page" />
  );
}

/** Old Plinth address (the concept was renamed from R. Nair Architects): keep the rest of the path. */
function OldPlinth() {
  const rest = useParams()['*'];
  return <Navigate to={`/concepts/plinth${rest ? `/${rest}` : ''}`} replace />;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <RobotsByRoute />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/concepts/atelier-09/*" element={<Atelier />} />
          <Route path="/concepts/solene-table/*" element={<Solene />} />
          <Route path="/concepts/verdure/*" element={<Verdure />} />
          <Route path="/concepts/kronos/*" element={<Kronos />} />
          <Route path="/concepts/plinth/*" element={<Plinth />} />
          <Route path="/concepts/r-nair/*" element={<OldPlinth />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}
