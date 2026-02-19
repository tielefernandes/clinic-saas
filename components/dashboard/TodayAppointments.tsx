const appointments = [
    {
        time: "08:30",
        initials: "MS",
        name: "Maria Santos",
        type: "Retorno",
        status: "Confirmado",
    },
    {
        time: "09:00",
        initials: "JO",
        name: "João Oliveira",
        type: "Consulta",
        status: "Confirmado",
    },
    {
        time: "09:30",
        initials: "AF",
        name: "Ana Ferreira",
        type: "Exame",
        status: "Aguardando",
    },
    {
        time: "10:00",
        initials: "CL",
        name: "Carlos Lima",
        type: "Consulta",
        status: "Confirmado",
    },
]

export default function TodayAppointments() {
    return (
        <div className="bg-white rounded-2xl border shadow-sm" data-testid="today-appointments">

            {/* header */}
            <div className="p-6 border-b flex justify-between items-center">
                <h3 className="font-semibold text-lg">Consultas de Hoje</h3>
                <span className="text-sm text-emerald-600 cursor-pointer">
                    Ver agenda completa →
                </span>
            </div>

            {/* lista */}
            <div>
                {appointments.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between px-6 py-4 border-b last:border-none"
                        data-testid={`appointment-item-${index}`}
                    >
                        {/* left */}
                        <div className="flex items-center gap-4">

                            <div className="w-16 text-sm font-medium">
                                {item.time}
                            </div>

                            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-semibold text-sm">
                                {item.initials}
                            </div>

                            <div>
                                <div className="font-medium">{item.name}</div>
                                <div className="text-xs text-zinc-500">{item.type}</div>
                            </div>

                        </div>

                        {/* status */}
                        <div data-testid={`appointment-status-${index}`}>
                            {item.status === "Confirmado" && (
                                <span className="bg-emerald-100 text-emerald-700 text-xs px-3 py-1 rounded-full">
                                    Confirmado
                                </span>
                            )}

                            {item.status === "Aguardando" && (
                                <span className="bg-amber-100 text-amber-700 text-xs px-3 py-1 rounded-full">
                                    Aguardando
                                </span>
                            )}
                        </div>

                    </div>
                ))}
            </div>
        </div>
    )
}
