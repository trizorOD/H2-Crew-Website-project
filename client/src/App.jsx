import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ScrollManager from './components/ScrollManager.jsx';
import SvgDefs from './components/SvgDefs.jsx';
import Services from './pages/Services.jsx';
import Recruitment from './pages/Recruitment.jsx';
import SupplementalCaps from './pages/SupplementalCaps.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

// Each page keeps its own scoped stylesheet (.pg-<slug>), so the wrapper class follows the route.
const SLUG = {
  '/': 'services',
  '/recruitment': 'recruitment',
  '/supplemental-caps': 'supplemental',
  '/contact': 'contact',
};

export default function App() {
  const { pathname } = useLocation();
  const slug = SLUG[pathname.replace(/\/+$/, '') || '/'] || 'services';
  return (
    <>
      <SvgDefs />
      <ScrollManager />
      <Layout slug={slug}>
        <Routes>
          <Route path="/" element={<Services />} />
          <Route path="/recruitment" element={<Recruitment />} />
          <Route path="/supplemental-caps" element={<SupplementalCaps />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </>
  );
}
