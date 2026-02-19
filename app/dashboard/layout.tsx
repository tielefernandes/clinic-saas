export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-[#f6f8f7]">

      {/* SIDEBAR */}
      <aside
        className="w-72 bg-[#0c1e1f] text-white flex flex-col justify-between"
        data-testid="sidebar"
      >
        <div>
          {/* logo */}
          <div className="flex items-center gap-3 p-6 border-b border-white/10">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center font-bold">
              +
            </div>
            <div>
              <div className="font-semibold">MediAgenda</div>
              <div className="text-xs text-emerald-400">Plataforma Médica</div>
            </div>
          </div>

          {/* menu */}
          <nav className="p-4 space-y-2 text-sm">

            <a
              href="/dashboard"
              className="flex items-center gap-3 bg-emerald-600/20 p-3 rounded-xl"
              data-testid="nav-dashboard"
            >
              🏠 Dashboard
            </a>

            <a
              href="/agenda"
              className="flex items-center gap-3 opacity-80 hover:opacity-100 p-3"
              data-testid="nav-agenda"
            >
              📅 Agenda
            </a>

            <a
              href="/pacientes"
              className="flex items-center gap-3 opacity-80 hover:opacity-100 p-3"
              data-testid="nav-pacientes"
            >
              👥 Pacientes
            </a>

            <a
              href="/clinica"
              className="flex items-center gap-3 opacity-80 hover:opacity-100 p-3"
            >
              🏥 Clínica
            </a>

            <a
              href="/config"
              className="flex items-center gap-3 opacity-80 hover:opacity-100 p-3"
            >
              ⚙️ Configurações
            </a>

          </nav>
        </div>

        {/* user */}
        <div className="p-6 border-t border-white/10">
          <div className="text-sm font-medium">Dr. Roberto</div>
          <div className="text-xs text-zinc-400">Administrador</div>
        </div>
      </aside>

      {/* ÁREA DIREITA */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <header className="h-20 bg-white border-b flex items-center justify-between px-8">
          <div>
            <h1 className="font-semibold text-lg">Dashboard</h1>
            <p className="text-xs text-zinc-500">
              quarta-feira, 18 de fevereiro de 2026
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="border px-4 py-2 rounded-lg text-sm">
              Novo Paciente
            </button>

            <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm">
              Nova Consulta
            </button>
          </div>
        </header>

        {/* CONTEÚDO */}
        <main className="flex-1 p-8 bg-[#f6f8f7]">
          {children}
        </main>

      </div>
    </div>
  )
}
