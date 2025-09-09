export default function TaskItem({ task, onToggle, onRemove }) {
const priorityColor = {
    baixa: 'bg-emerald-100 text-emerald-700',
    media: 'bg-amber-100 text-amber-800',
    alta: 'bg-rose-100 text-rose-700',
}[task.priority]


return (
<li className="flex items-start gap-3 p-4 hover:bg-slate-50">
    <input
        id={task.id}
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        className="mt-1 h-5 w-5 cursor-pointer rounded border-slate-300 text-brand-600 focus:ring-brand-500"
    />


<div className="flex-1">
    <label htmlFor={task.id} className={`block text-base ${task.done ? 'line-through text-slate-400' : 'text-slate-800'}`}>
        {task.text}
    </label>
<div className="mt-1 flex items-center gap-2">
        <span className={`badge ${priorityColor}`}>Prioridade: {task.priority}</span>
        <time className="badge">{new Date(task.createdAt).toLocaleString()}</time>
    </div>
</div>


<button
    className="btn bg-rose-50 text-rose-700 hover:bg-rose-100"
    onClick={() => onRemove(task.id)}
    aria-label="Remover"
>
        Remover
        </button>
    </li>
    )
}