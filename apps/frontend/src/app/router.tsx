import { createBrowserRouter, Navigate } from "react-router-dom";
import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

import MainLayout from "@/layouts/MainLayout";
import ProtectedRoute from "@/app/ProtectedRoute";

import LoginPage from "@/modules/autenticacion/pages/LoginPage";

const ComprasDashboardPage = lazy(
  () => import("@/modules/compras/pages/ComprasDashboardPage")
);
const ComprasPage = lazy(() => import("@/modules/compras/pages/ComprasPage"));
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
    path: "/",
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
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
