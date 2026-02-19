type Props = {
    title: string
    value: string
    change: string
    icon: string
    testId: string
}

export default function MetricCard({ title, value, change, icon, testId }: Props) {
    return (
        <div
            className="bg-white p-6 rounded-2xl border shadow-sm flex flex-col gap-3"
            data-testid={testId}
        >
            <div className="flex justify-between items-start">
                <div className="text-2xl">{icon}</div>
                <span className="text-zinc-400">•••</span>
            </div>

            <div
                className="text-3xl font-bold"
                data-testid={`${testId}-value`}
            >
                {value}
            </div>

            <div className="text-sm text-zinc-500">{title}</div>

            <div
                className="text-xs text-emerald-600 font-medium"
                data-testid={`${testId}-change`}
            >
                {change}
            </div>
        </div>
    )
}
