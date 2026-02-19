"use client"
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  return (
    <div className="min-h-screen flex" data-testid="login-page">

      {/* ===== LEFT ===== */}
      <div className="w-full md:w-1/2 bg-[#f5f7f6] flex items-center justify-center">
        <div className="w-full max-w-md px-8">

          <div className="flex items-center gap-3 mb-10" data-testid="login-logo">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white font-bold">
              +
            </div>
            <span className="font-semibold text-lg">MediAgenda</span>
          </div>

          <h1 className="text-3xl font-bold mb-2" data-testid="login-title">
            Bem-vindo de volta!
          </h1>

          <p className="text-zinc-500 mb-8">
            Entre com suas credenciais para acessar a plataforma.
          </p>

          <form className="space-y-5" data-testid="login-form">

            <div>
              <label className="text-sm font-medium">E-mail</label>
              <input
                data-testid="login-email"
                type="email"
                placeholder="clinica@exemplo.com"
                className="mt-2 w-full border border-zinc-300 rounded-xl p-3 bg-white"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label className="font-medium">Senha</label>
                <span
                  className="text-emerald-600 cursor-pointer"
                  data-testid="login-forgot"
                >
                  Esqueceu a senha?
                </span>
              </div>

              <input
                data-testid="login-password"
                type="password"
                placeholder="••••••••"
                className="mt-2 w-full border border-zinc-300 rounded-xl p-3 bg-white"
              />
            </div>

            <button
              data-testid="login-submit"
              onClick={() => router.push("/dashboard")}
              className="w-full mt-4 bg-gradient-to-r from-emerald-600 to-teal-500 text-white py-3 rounded-xl font-medium hover:opacity-95 transition"
            >
              Entrar na Plataforma →
            </button>

          </form>

          <p className="text-center text-sm text-zinc-500 mt-6">
            Não tem uma conta?{" "}
            <span
              data-testid="login-register"
              className="text-emerald-600 font-medium cursor-pointer"
            >
              Cadastre sua clínica
            </span>
          </p>

          <div className="flex justify-between mt-10 text-xs text-zinc-500">
            <div data-testid="login-security">🛡️ 100% Seguro</div>
            <div data-testid="login-support">⏱️ Suporte 24h</div>
            <div data-testid="login-clinics">🏥 +500 Clínicas</div>
          </div>

        </div>
      </div>

      {/* ===== RIGHT ===== */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[#0f2d2f] to-[#0a3b3d] text-white items-center justify-center">
        <div className="text-center max-w-lg px-10" data-testid="login-hero">

          <div className="bg-gradient-to-br from-emerald-300 to-teal-300 rounded-3xl p-8 mb-10 shadow-2xl">
            <div className="h-40 bg-white/40 rounded-xl backdrop-blur"></div>
          </div>

          <h2 className="text-3xl font-bold mb-4">
            Gestão de clínicas simplificada
          </h2>

        </div>
      </div>
    </div>
  )
}
