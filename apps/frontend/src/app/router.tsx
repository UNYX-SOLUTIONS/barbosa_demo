import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

import MainLayout from "@/layouts/MainLayout";
import ProtectedRoute from "@/app/ProtectedRoute";

import LoginPage from "@/modules/autenticacion/pages/LoginPage";

const ComprasDashboardPage = lazy(
  () => import("@/modules/compras/pages/ComprasDashboardPage")
);
const ComprasPage = lazy(() => import("@/modules/compras/pages/ComprasPage"));
const CommercialLandingPage = lazy(
  () => import("@/modules/commercial-proposal/pages/CommercialLandingPage")
);
const CommercialPresentationPage = lazy(
  () => import("@/modules/commercial-proposal/pages/CommercialPresentationPage")
);
const NotFoundPage = lazy(() => import("@/modules/errors/pages/NotFoundPage"));

function withSuspense(Component: LazyExoticComponent<ComponentType>) {
  return (
    <Suspense
      fallback={
        <div className="p-10 text-center font-medium text-slate-600 dark:text-slate-400">
          Cargando...
        </div>
      }
    >
      <Component />
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/propuesta-comercial",
    element: withSuspense(CommercialPresentationPage),
  },
  {
    path: "/",
    element: withSuspense(CommercialLandingPage),
  },
  {
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "dashboard",
        element: withSuspense(ComprasDashboardPage),
      },
      {
        path: "compras",
        element: withSuspense(ComprasPage),
      },
    ],
  },
  {
    path: "*",
    element: withSuspense(NotFoundPage),
  },
]);
