import Link from "next/link"

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-[#f6f8f7]" data-testid="app-layout">

      {/* SIDEBAR */}
      <aside
        className="w-72 bg-[#0c1e1f] text-white flex flex-col justify-between"
        data-testid="sidebar"
      >
        {/* topo logo */}
        <div>
          <div className="p-6 border-b border-white/10" data-testid="sidebar-logo">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center font-bold">
                +
              </div>
              <div>
                <div className="font-semibold">MediAgenda</div>
                <div className="text-xs text-emerald-400">
                  Plataforma Médica
                </div>
              </div>
            </div>
          </div>

          {/* clínica */}
          <div className="p-4" data-testid="sidebar-clinic">
            <div className="bg-white/5 p-3 rounded-xl">
              <div className="font-medium text-sm">Clínica São Paulo</div>
              <div className="text-xs text-zinc-400">Plano Pro</div>
            </div>
          </div>

          {/* menu */}
          <nav className="px-4 space-y-2 text-sm" data-testid="sidebar-menu">

            <Link
              href="/dashboard"
              data-testid="nav-dashboard"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/10"
            >
              📊 Dashboard
            </Link>

            <Link
              href="/agenda"
              data-testid="nav-agenda"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/10"
            >
              📅 Agenda
            </Link>

            <Link
              href="/pacientes"
              data-testid="nav-pacientes"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/10"
            >
              👥 Pacientes
            </Link>

            <Link
              href="/clinica"
              data-testid="nav-clinica"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/10"
            >
              🏥 Clínica
            </Link>

            <Link
              href="/config"
              data-testid="nav-config"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/10"
            >
              ⚙️ Configurações
            </Link>

          </nav>
        </div>

        {/* usuário */}
        <div className="p-6 border-t border-white/10" data-testid="sidebar-user">
          <div className="text-sm font-medium">Dr. Roberto</div>
          <div className="text-xs text-zinc-400">Administrador</div>

          <button
            className="text-xs text-zinc-400 mt-4"
            data-testid="logout-btn"
          >
            Sair
          </button>
        </div>
      </aside>

      {/* CONTEÚDO */}
      <main className="flex-1" data-testid="app-content">
        {children}
      </main>

    </div>
  )
}
