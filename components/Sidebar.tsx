import Link from "next/link"

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-zinc-900 text-white p-5">
      <h1 className="text-xl font-bold mb-8">Clinic SaaS</h1>

      <nav className="flex flex-col gap-4">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/agenda">Agenda</Link>
        <Link href="/pacientes">Pacientes</Link>
      </nav>
    </div>
  )
}
