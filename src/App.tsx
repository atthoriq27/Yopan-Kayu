import React, { Suspense, lazy, useLayoutEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Outlet, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { WhatsAppFloat } from './components/WhatsAppFloat';

// Critical Home route kept eager for fastest LCP
import { Home } from './pages/Home';

// Lazy-loaded Public Pages (reduces initial JS payload on Homepage)
const Products = lazy(() => import('./pages/Products').then((m) => ({ default: m.Products })));
const ProductDetail = lazy(() => import('./pages/ProductDetail').then((m) => ({ default: m.ProductDetail })));
const Gallery = lazy(() => import('./pages/Gallery').then((m) => ({ default: m.Gallery })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

// Lazy-loaded Admin CMS Pages (never downloaded by public visitors)
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin').then((m) => ({ default: m.AdminLogin })));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard })));
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts').then((m) => ({ default: m.AdminProducts })));
const AdminProductForm = lazy(() => import('./pages/admin/AdminProductForm').then((m) => ({ default: m.AdminProductForm })));
const AdminCategories = lazy(() => import('./pages/admin/AdminCategories').then((m) => ({ default: m.AdminCategories })));
const AdminGallery = lazy(() => import('./pages/admin/AdminGallery').then((m) => ({ default: m.AdminGallery })));
const AdminProfile = lazy(() => import('./pages/admin/AdminProfile').then((m) => ({ default: m.AdminProfile })));

const RouteFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#faf7f2]">
    <div className="w-8 h-8 border-4 border-[#6f3c16] border-t-transparent rounded-full animate-spin" aria-label="Memuat halaman" />
  </div>
);


// Disable browser's auto scroll restoration so manual scroll management is smooth and predictable
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

// Scroll to top helper on route transition (instant reset without jarring animated scroll)
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }, [pathname]);

  return null;
};

// Persistent Public Layout Container (using Outlet so navbar NEVER unmounts or flickers)
const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-[#1c1c19] w-full max-w-full overflow-x-hidden relative">
      <Navbar />
      <main className="flex-1 pt-16 sm:pt-20 w-full max-w-full overflow-x-hidden">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav />
      <WhatsAppFloat />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* Public Routes wrapped in persistent PublicLayout */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/produk" element={<Products />} />
            <Route path="/produk/:slug" element={<ProductDetail />} />
            <Route path="/galeri" element={<Gallery />} />
            <Route path="/tentang" element={<About />} />
            <Route path="/kontak" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Pengelola CMS Routes (Accessible exclusively via /kelola) */}
          <Route path="/kelola/login" element={<AdminLogin />} />
          <Route path="/kelola" element={<AdminDashboard />} />
          <Route path="/kelola/produk" element={<AdminProducts />} />
          <Route path="/kelola/produk/tambah" element={<AdminProductForm />} />
          <Route path="/kelola/produk/:id/edit" element={<AdminProductForm />} />
          <Route path="/kelola/kategori" element={<AdminCategories />} />
          <Route path="/kelola/galeri" element={<AdminGallery />} />
          <Route path="/kelola/profil" element={<AdminProfile />} />

          {/* Security Cloaking: redirect common bot target /admin to Homepage */}
          <Route path="/admin" element={<Navigate to="/" replace />} />
          <Route path="/admin/*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default App;
