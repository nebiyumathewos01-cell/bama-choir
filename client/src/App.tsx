import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Lazy-loaded pages for code splitting
const Home        = lazy(() => import('./pages/Home'));
const Songs       = lazy(() => import('./pages/Songs'));
const SongReader  = lazy(() => import('./pages/SongReader'));
const Gallery     = lazy(() => import('./pages/Gallery'));
const About       = lazy(() => import('./pages/About'));
const Login       = lazy(() => import('./pages/admin/Login'));
const Dashboard   = lazy(() => import('./pages/admin/Dashboard'));
const ManageSongs = lazy(() => import('./pages/admin/ManageSongs'));
const SongForm    = lazy(() => import('./pages/admin/SongForm'));
const ManageGallery = lazy(() => import('./pages/admin/ManageGallery'));

const qc = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5,
    },
  },
});

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-900">
      <div className="w-10 h-10 border-2 border-gold-500/60 border-t-transparent rounded-full animate-spin"/>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <ThemeProvider>
        <AuthProvider>
          <div className="min-h-screen bg-white dark:bg-dark-900 text-gray-900 dark:text-gray-100 transition-colors">
            <Navbar />
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Public */}
                <Route path="/"              element={<Home />} />
                <Route path="/songs"         element={<Songs />} />
                <Route path="/songs/:id"     element={<SongReader />} />
                <Route path="/gallery"       element={<Gallery />} />
                <Route path="/about"         element={<About />} />

                {/* Auth */}
                <Route path="/admin/login"   element={<Login />} />

                {/* Admin Protected */}
                <Route path="/admin"         element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/admin/songs"   element={<ProtectedRoute><ManageSongs /></ProtectedRoute>} />
                <Route path="/admin/songs/new"        element={<ProtectedRoute><SongForm /></ProtectedRoute>} />
                <Route path="/admin/songs/:id/edit"   element={<ProtectedRoute><SongForm /></ProtectedRoute>} />
                <Route path="/admin/gallery" element={<ProtectedRoute><ManageGallery /></ProtectedRoute>} />

                {/* 404 */}
                <Route path="*" element={
                  <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-6xl mb-4">😕</p>
                      <p className="font-amharic text-gray-400 text-xl">ገጹ አልተገኘም</p>
                      <a href="/" className="text-gold-500 hover:text-gold-400 text-sm mt-3 inline-block">← Home</a>
                    </div>
                  </div>
                }/>
              </Routes>
            </Suspense>
          </div>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
