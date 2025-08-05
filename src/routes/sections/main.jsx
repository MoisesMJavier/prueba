import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import MainLayout from 'src/layouts/main';
import SimpleLayout from 'src/layouts/simple';
import CompactLayout from 'src/layouts/compact';

import { SplashScreen } from 'src/components/loading-screen';

// ----------------------------------------------------------------------

export const HomePage = lazy(() => import('src/pages/home'));
const Page500 = lazy(() => import('src/pages/500'));
const Page403 = lazy(() => import('src/pages/403'));
const Page404 = lazy(() => import('src/pages/404'));
const FaqsPage = lazy(() => import('src/pages/faqs'));
const AboutPage = lazy(() => import('src/pages/about-us'));
const ContactPage = lazy(() => import('src/pages/contact-us'));
const PricingPage = lazy(() => import('src/pages/pricing'));
const PaymentPage = lazy(() => import('src/pages/payment'));
const ComingSoonPage = lazy(() => import('src/pages/coming-soon'));
const MaintenancePage = lazy(() => import('src/pages/maintenance'));
// PRODUCT
const ProductListPage = lazy(() => import('src/pages/product/list'));
const ProductDetailsPage = lazy(() => import('src/pages/product/details'));
const ProductCheckoutPage = lazy(() => import('src/pages/product/checkout'));
// BLOG
const PostListPage = lazy(() => import('src/pages/post/list'));
const PostDetailsPage = lazy(() => import('src/pages/post/details'));

// Cultura condominal
const CulturaPage = lazy(() => import('src/pages/cultura/cultura'));
const CulturaDetailPage = lazy(() => import('src/pages/cultura/details'));

// HOME
const PagoPage = lazy(() => import('src/pages/pago'));
const TerminosPage = lazy(() => import('src/pages/terminos'));
const ServiciosPage = lazy(() => import('src/pages/servicios'));
const PreguntasPage = lazy(() => import('src/pages/preguntas'));
const AcercaPage = lazy(() => import('src/pages/acerca'));
const ValoresPage = lazy(() => import('src/pages/valores'));
const OficinasPage = lazy(() => import('src/pages/oficinas'));
const ClasificadosPage = lazy(() => import('src/pages/clasificados'));
const DetalleClasificadoPage = lazy(() => import('src/pages/clasificados/detalle-clasificado'));
const AppComponentPage = lazy(() => import('src/pages/app-component'));

// ----------------------------------------------------------------------

export const mainRoutes = [
  {
    element: (
      <MainLayout>
        <Suspense fallback={<SplashScreen />}>
          <Outlet />
        </Suspense>
      </MainLayout>
    ),
    children: [
      { path: 'preguntasfrecuentes', element: <PreguntasPage /> },
      { path: 'terminoscondiciones', element: <TerminosPage /> },
      { path: 'servicios', element: <ServiciosPage /> },
      { path: 'acerca', element: <AcercaPage /> },
      { path: 'valores', element: <ValoresPage /> },
      { path: 'about-us', element: <AboutPage /> },
      { path: 'contact-us', element: <ContactPage /> },
      { path: 'oficinas', element: <OficinasPage /> },
      { path: 'clasificados', element: <ClasificadosPage /> },
      {
        path: 'detalle-clasificado',
        children: [
          { element: <DetalleClasificadoPage />, index: true },
          { path: ':id', element: <DetalleClasificadoPage /> },
        ],
      },
      { path: 'app', element: <AppComponentPage /> },
      { path: 'faqs', element: <FaqsPage /> },
      {
        path: 'cultura-condominal',
        children: [
          { element: <CulturaPage />, index: true },
          { path: 'list', element: <CulturaPage /> },
          { path: ':title', element: <CulturaDetailPage /> },
        ],
      },
      {
        path: 'product',
        children: [
          { element: <ProductListPage />, index: true },
          { path: 'list', element: <ProductListPage /> },
          { path: ':id', element: <ProductDetailsPage /> },
          { path: 'checkout', element: <ProductCheckoutPage /> },
        ],
      },
      {
        path: 'post',
        children: [
          { element: <PostListPage />, index: true },
          { path: 'list', element: <PostListPage /> },
          { path: ':title', element: <PostDetailsPage /> },
        ],
      },
    ],
  },
  {
    element: (
      <SimpleLayout>
        <Suspense fallback={<SplashScreen />}>
          <Outlet />
        </Suspense>
      </SimpleLayout>
    ),
    children: [
      { path: 'pricing', element: <PricingPage /> },
      { path: 'payment', element: <PaymentPage /> },
    ],
  },
  {
    element: (
      <CompactLayout>
        <Suspense fallback={<SplashScreen />}>
          <Outlet />
        </Suspense>
      </CompactLayout>
    ),
    children: [
      { path: 'coming-soon', element: <ComingSoonPage /> },
      { path: 'maintenance', element: <MaintenancePage /> },
      { path: '500', element: <Page500 /> },
      { path: '404', element: <Page404 /> },
      { path: '403', element: <Page403 /> },
    ],
  },
  {
    children: [
      { path: 'pago', element: <PagoPage /> },
    ],
  },
];
