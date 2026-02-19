"use client"
import { useState } from "react"
import NewAppointmentModal from "@/components/agenda/NewAppointmentModal"


export default function Agenda() {
  const [openModal, setOpenModal] = useState(false)

  const [appointments, setAppointments] = useState([
    {
      time: "09:00",
      patient: "Maria Santos",
      type: "Consulta",
      status: "Confirmado",
    },
  ])

  function handleCreateAppointment(data: any) {
    setAppointments((prev) => [
      ...prev,
      {
        time: data.time,
        patient: data.patient,
        type: data.type,
        status: "Confirmado",
      },
    ])

    setOpenModal(false)
  }

  return (
    <div className="p-8 space-y-6" data-testid="agenda-page">

      <div>
        <h1 className="text-2xl font-bold">Agenda</h1>
        <p className="text-zinc-500">
          Gerencie seus horários e consultas
        </p>
      </div>

      {/* header agenda */}
      <div className="bg-white rounded-2xl border p-6 flex justify-between items-center">

        <div className="flex gap-3">
          <button className="border px-4 py-2 rounded-lg text-sm">
            ←
          </button>

          <button className="border px-4 py-2 rounded-lg text-sm">
            Hoje
          </button>

          <button className="border px-4 py-2 rounded-lg text-sm">
            →
          </button>
        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm"
          data-testid="new-appointment"
        >
          + Nova consulta
        </button>

      </div>

      {/* grid agenda */}
      <div className="bg-white rounded-2xl border p-6">

        <div className="grid grid-cols-5 text-sm text-zinc-500 border-b pb-4">
          <div>Horário</div>
          <div>Paciente</div>
          <div>Tipo</div>
          <div>Status</div>
          <div>Ações</div>
        </div>

        {appointments.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-5 items-center py-4 border-b"
            data-testid={`agenda-item-${index}`}
          >
            <div>{item.time}</div>
            <div>{item.patient}</div>
            <div>{item.type}</div>

            <div>
              <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs">
                {item.status}
              </span>
            </div>

            <div>•••</div>
          </div>
        ))}


        <div
          className="grid grid-cols-5 items-center py-4"
          data-testid="agenda-item-1"
        >
          <div>09:30</div>
          <div>João Oliveira</div>
          <div>Retorno</div>
          <div>
            <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs">
              Aguardando
            </span>
          </div>
          <div>•••</div>
        </div>

      </div>

      <NewAppointmentModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSave={handleCreateAppointment}
      />

    </div>
  )
}
