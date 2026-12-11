import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import NotFound404Page from './pages/NotFound404Page';
import ProductsPAge from './pages/ProductsPAge';
import ZustandPage from './pages/ZustandPage';
import FormPage from './pages/FormPage';
import ReactHookFormPage from './pages/ReactHookFormPAge';

const router = createBrowserRouter(
  [
    {
      path: '*',
      Component: NotFound404Page,
    },
    {
      path: '',
      Component: ProductsPAge,
    },
    {
      path: 'zustand',
      Component: ZustandPage,
    },
    {
      path: 'form',
      Component: FormPage,
    },
    {
      path: 'rhf',
      Component: ReactHookFormPage,
    },
  ],
  { basename: '/dotnet-menofia-belts' },
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
