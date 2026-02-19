import MetricCard from "@/components/dashboard/MetricCard"
import TodayAppointments from "@/components/dashboard/TodayAppointments"

export default function Dashboard() {
  return (

    <div data-testid="dashboard-content">

      <h2 className="text-2xl font-bold">
        Bom dia, Dra. Tatiana Coelho de Sampaio! 👋
      </h2>

      <p className="text-zinc-500 mt-1">
        Você tem 18 consultas agendadas para hoje.
      </p>

      {/* Botões */}
      <div className="flex gap-3">

        <button
          data-testid="btn-new-patient"
          className="border px-4 py-2 rounded-lg text-sm bg-white hover:bg-zinc-50 transition"
        >
          + Novo Paciente
        </button>

        <button
          data-testid="btn-new-appointment"
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-emerald-700 transition"
        >
          + Nova Consulta
        </button>

      </div>

      {/* CARDS */}
      <div className="grid grid-cols-4 gap-4">
        <MetricCard
          title="Consultas Hoje"
          value="18"
          change="+3 vs ontem"
          icon="📅"
          testId="metric-consultas"
        />

        <MetricCard
          title="Pacientes Ativos"
          value="342"
          change="+12 este mês"
          icon="👥"
          testId="metric-pacientes"
        />

        <MetricCard
          title="Taxa de Presença"
          value="94%"
          change="+2% vs semana"
          icon="📈"
          testId="metric-presenca"
        />

        <MetricCard
          title="Tempo Médio"
          value="28min"
          change="-2min vs mês"
          icon="⏱️"
          testId="metric-tempo"
        />

      </div>

      <div className="grid grid-cols-3 gap-6">

        <div className="col-span-2">
          <TodayAppointments />
        </div>

        <div className="bg-white rounded-2xl border p-6">
          <h3 className="font-semibold mb-4">Resumo do mês</h3>
          <p className="text-sm text-zinc-500">Em breve...</p>
        </div>

      </div>

    </div>
  )
}
