import TaskItem from './TaskItem'


export default function TaskList({ tasks, onToggle, onRemove }) {
if (!tasks.length) {
    return (
        <div className="p-8 text-center text-slate-500">Nenhuma tarefa ainda. Comece adicionando acima 👆</div>
    )
}


return (
    <ul className="divide-y divide-slate-100">
        {tasks.map(task => (
            <TaskItem key={task.id} task={task} onToggle={onToggle} onRemove={onRemove} />)
        )}
    </ul>
    )
}