import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';

import MainLayout from '@/Layout/MainLayout';
import ComingSoon from '@/Pages/ComingSoon';
import NotFound from '@/Pages/NotFound';
import Oops from '@/Pages/Oops';
const Home = lazy(() => import('@/Pages/Home'));
const About = lazy(() => import('@/Pages/About'));

const Page = ({ children }) => {
  return <Suspense fallback={null}>{children}</Suspense>;
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,

    errorElement: <Oops />,

    children: [
      {
        index: true,
        element: (
          <Page>
            <Home />
          </Page>
        ),
      },

      {
        path: 'about',
        element: (
          <Page>
            <About />
          </Page>
        ),
      },

      {
        path: 'contact',
        element: (
          <Page>
            <ComingSoon />
          </Page>
        ),
      },

      {
        path: 'about/introduction',
        element: (
          <Page>
            <ComingSoon />
          </Page>
        ),
      },
      {
        path: 'about/legacy',
        element: (
          <Page>
            <ComingSoon />
          </Page>
        ),
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
