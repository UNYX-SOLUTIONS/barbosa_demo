import { useState } from "react";
import { useForm } from "react-hook-form";
import { Navigate, useNavigate } from "react-router-dom";

import { env } from "@/config/env";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";

import ActionButton from "@/components/common/ActionButton";
import InputField from "@/components/common/InputField";

interface LoginFormValues {
  email: string;
  password: string;
}

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: { email: "", password: "" },
  });

  const { login, user, loading } = useAuth();
  const { showError, showSuccess } = useToast();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  const onSubmit = async (values: LoginFormValues) => {
    setSubmitting(true);
    try {
      const loggedUser = await login(values);
      showSuccess(`Bienvenido, ${loggedUser.name || loggedUser.email}`);
      navigate("/dashboard");
    } catch (error) {
      const apiError = (error as { response?: { data?: { error?: string } } })?.response?.data
        ?.error;
      showError(apiError || "No fue posible iniciar sesión");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-screen! place-items-center! bg-slate-100 dark:bg-slate-800! p-4!">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm! space-y-5! rounded-xl! bg-white dark:bg-slate-900! p-6! shadow!"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500 text-sm font-black tracking-wide text-white">
            BG
          </span>
          <div>
            <h1 className="text-xl font-bold text-gray-950 dark:text-slate-100">
              {env.appName}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Gestión de compras
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          Ingresa con tu cuenta autorizada para administrar las compras.
        </p>

        <InputField
          label="Correo"
          type="email"
          autoComplete="username"
          placeholder="usuario@barbosaguayaca.com"
          error={errors.email?.message}
          {...register("email", { required: "El correo es requerido" })}
        />

        <InputField
          label="Contraseña"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password", { required: "La contraseña es requerida" })}
        />

        <ActionButton
          label={submitting ? "Ingresando..." : "Ingresar"}
          disabled={submitting}
          className="w-full"
          type="submit"
        />

        <p className="text-center text-[11px] text-slate-400 dark:text-slate-500">
          Acceso restringido a usuarios autorizados.
        </p>
      </form>
    </main>
  );
}
