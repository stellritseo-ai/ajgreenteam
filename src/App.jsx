import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import GalleryPage from './pages/GalleryPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import RugCleaningPage from './pages/RugCleaningPage';
import CarpetCleaningPage from './pages/CarpetCleaningPage';
import UpholsteryCleaningPage from './pages/UpholsteryCleaningPage';
import CommercialCarpetCleaningPage from './pages/CommercialCarpetCleaningPage';
import ThankYouPage from './pages/ThankYouPage';

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/rug-cleaning-repair" element={<RugCleaningPage />} />
          <Route path="/rug-cleaning" element={<Navigate to="/rug-cleaning-repair" replace />} />
          <Route path="/carpet-cleaning" element={<CarpetCleaningPage />} />
          <Route path="/upholstery-cleaning" element={<UpholsteryCleaningPage />} />
          <Route path="/commercial-carpet-cleaning" element={<CommercialCarpetCleaningPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
