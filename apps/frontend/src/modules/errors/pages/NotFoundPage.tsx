import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 dark:bg-slate-950">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          Barbosa Guayaca
        </p>
        <h1 className="mt-2 text-4xl font-bold text-slate-900 dark:text-slate-100">404</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          La página que buscas no existe.
        </p>
        <Link
          to="/dashboard"
          className="mt-6 inline-flex rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
        >
          Volver al dashboard
        </Link>
      </div>
    </main>
  );
}
