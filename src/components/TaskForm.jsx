import { useState } from 'react'


export default function TaskForm({ onAdd }) {
    const [text, setText] = useState('')
    const [priority, setPriority] = useState('media')


function handleSubmit(e) {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    onAdd(value, priority)
    setText('')
    setPriority('media')
}


return (
<form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
    <div className="flex-1">
        <label className="mb-1 block text-sm font-medium text-slate-700">Tarefa</label>
        <input
            className="input"
            placeholder="Ex.: Estudar React, revisar Tailwind, etc."
            value={text}
            onChange={e => setText(e.target.value)}
        />
        </div>


<div>
    <label className="mb-1 block text-sm font-medium text-slate-700">Prioridade</label>
    <select
    className="input"
    value={priority}
    onChange={e => setPriority(e.target.value)}
    >
        <option value="baixa">Baixa</option>
        <option value="media">Média</option>
        <option value="alta">Alta</option>
    </select>
</div>


        <button type="submit" className="btn-primary h-[42px]">Adicionar</button>
    </form>
    )
}