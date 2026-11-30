import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Contact from './components/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
import HomePage from './pages/HomePage';
// Hidden for now (files kept): import ItalianDecorativePaint from './pages/ItalianDecorativePaint';
import VinylWrap from './pages/VinylWrap';
import WallPanel from './pages/WallPanel';
import SoundproofPanel from './pages/SoundproofPanel';
import WaterproofPanel from './pages/WaterproofPanel';
import CompositeDecking from './pages/CompositeDecking';
import CompositeSiding from './pages/CompositeSiding';

// Every page exists twice: English at "/..." and French at "/fr/...".
const PAGES: { path: string; element: React.ReactNode }[] = [
  { path: '', element: <HomePage /> },
  // Hidden for now: { path: 'products/italian-decorative-paint', element: <ItalianDecorativePaint /> },
  { path: 'products/vinyl-wrap', element: <VinylWrap /> },
  { path: 'products/modern-wall-panel', element: <WallPanel /> },
  { path: 'products/soundproof-panel', element: <SoundproofPanel /> },
  { path: 'products/waterproof-panel', element: <WaterproofPanel /> },
  { path: 'products/composite-decking', element: <CompositeDecking /> },
  { path: 'products/composite-siding', element: <CompositeSiding /> },
];
const LANG_PREFIXES = ['', '/fr'];

function App() {
  return (
    <div className="font-sans text-charcoal bg-white antialiased selection:bg-gold selection:text-white">
      <ScrollToTop />
      <Navbar />
      <Routes>
        {LANG_PREFIXES.flatMap((prefix) =>
          PAGES.map(({ path, element }) => {
            const fullPath = [prefix, path].filter(Boolean).join('/') || '/';
            return <Route key={fullPath} path={fullPath} element={element} />;
          })
        )}
      </Routes>
      <Contact />
    </div>
  );
}

export default App;
