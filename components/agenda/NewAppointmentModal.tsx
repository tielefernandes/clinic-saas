"use client"
import { useState } from "react"

type Props = {
    open: boolean
    onClose: () => void
    onSave: (data: any) => void
}

export default function NewAppointmentModal({ open, onClose, onSave }: Props) {
    const [patient, setPatient] = useState("")
    const [date, setDate] = useState("")
    const [time, setTime] = useState("")
    const [type, setType] = useState("Consulta")

    if (!open) return null

    return (
        <div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            data-testid="modal-new-appointment"
        >
            <div className="bg-white w-full max-w-md rounded-2xl p-6 space-y-5">

                {/* header */}
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold">Nova Consulta</h2>
                    <button
                        onClick={onClose}
                        data-testid="close-modal"
                    >
                        ✕
                    </button>
                </div>

                {/* form */}
                <div className="space-y-3">

                    <input
                        data-testid="input-patient"
                        placeholder="Nome do paciente"
                        className="w-full border rounded-lg p-3"
                        value={patient}
                        onChange={(e) => setPatient(e.target.value)}
                    />

                    <input
                        data-testid="input-date"
                        type="date"
                        className="w-full border rounded-lg p-3"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />

                    <input
                        data-testid="input-time"
                        type="time"
                        className="w-full border rounded-lg p-3"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                    />

                    <select
                        data-testid="input-type"
                        className="w-full border rounded-lg p-3"
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                    >
                        <option>Consulta</option>
                        <option>Retorno</option>
                        <option>Exame</option>
                    </select>

                </div>

                {/* salvar */}
                <button
                    data-testid="save-appointment"
                    onClick={() =>
                        onSave({
                            patient,
                            date,
                            time,
                            type,
                        })
                    }
                    className="w-full bg-emerald-600 text-white py-3 rounded-lg"
                >
                    Salvar consulta
                </button>

            </div>
        </div>
    )
}
