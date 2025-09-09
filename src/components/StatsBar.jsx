export default function StatsBar({ total, done, remaining, high }) {
return (
    <section className="mt-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Card title="Total" value={total} />
            <Card title="Concluídas" value={done} />
            <Card title="Pendentes" value={remaining} />
            <Card title="Alta prioridade" value={high} />
        </div>
    </section>
    )
}


function Card({ title, value }) {
return (
    <div className="card p-4">
        <div className="text-sm text-slate-500">{title}</div>
        <div className="text-2xl font-bold text-slate-800">{value}</div>
    </div>
    )
}