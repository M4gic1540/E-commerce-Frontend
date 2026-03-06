import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Skeleton } from './components/ui/skeleton';

// Lazy load Toaster — not needed for initial render, only when a toast is triggered
const LazyToaster = lazy(() =>
  import('./components/ui/sonner').then((m) => ({ default: m.Toaster }))
);

// Eager load: HomePage (first paint)
import HomePage from './pages/store/HomePage';

// Lazy load: all other pages (code splitting)
const ProductListingPage = lazy(() => import('./pages/store/ProductListingPage'));
const ProductDetailPage = lazy(() => import('./pages/store/ProductDetailPage'));
const CartPage = lazy(() => import('./pages/store/CartPage'));
const CheckoutPage = lazy(() => import('./pages/store/CheckoutPage'));
const AccountPage = lazy(() => import('./pages/account/AccountPage'));
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const OrdersManagementPage = lazy(() => import('./pages/admin/OrdersManagementPage'));
const ProductsManagementPage = lazy(() => import('./pages/admin/ProductsManagementPage'));
const AnalyticsDashboardPage = lazy(() => import('./pages/admin/AnalyticsDashboardPage'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));

function PageLoader() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-4">
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-8">
        <Skeleton className="h-64 rounded-lg" />
        <Skeleton className="h-64 rounded-lg" />
        <Skeleton className="h-64 rounded-lg" />
      </div>
    </div>
  );
}

function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          {children}
        </Suspense>
      </main>
      <Footer />
      <Suspense fallback={null}>
        <LazyToaster />
      </Suspense>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <RootLayout>
        <HomePage />
      </RootLayout>
    ),
  },
  {
    path: '/products',
    element: (
      <RootLayout>
        <ProductListingPage />
      </RootLayout>
    ),
  },
  {
    path: '/product/:id',
    element: (
      <RootLayout>
        <ProductDetailPage />
      </RootLayout>
    ),
  },
  {
    path: '/cart',
    element: (
      <RootLayout>
        <CartPage />
      </RootLayout>
    ),
  },
  {
    path: '/checkout',
    element: (
      <RootLayout>
        <CheckoutPage />
      </RootLayout>
    ),
  },
  {
    path: '/account',
    element: (
      <RootLayout>
        <AccountPage />
      </RootLayout>
    ),
  },
  {
    path: '/login',
    element: (
      <RootLayout>
        <LoginPage />
      </RootLayout>
    ),
  },
  {
    path: '/register',
    element: (
      <RootLayout>
        <RegisterPage />
      </RootLayout>
    ),
  },
  {
    path: '/admin',
    element: (
      <RootLayout>
        <AdminDashboardPage />
      </RootLayout>
    ),
  },
  {
    path: '/admin/orders',
    element: (
      <RootLayout>
        <OrdersManagementPage />
      </RootLayout>
    ),
  },
  {
    path: '/admin/products',
    element: (
      <RootLayout>
        <ProductsManagementPage />
      </RootLayout>
    ),
  },
  {
    path: '/admin/analytics',
    element: (
      <RootLayout>
        <AnalyticsDashboardPage />
      </RootLayout>
    ),
  },
  {
    path: '*',
    element: (
      <RootLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">404</h1>
            <p className="text-muted-foreground mb-4">Página no encontrada</p>
            <a href="/" className="text-cta hover:underline">
              Volver al inicio
            </a>
          </div>
        </div>
      </RootLayout>
    ),
  },
]);
