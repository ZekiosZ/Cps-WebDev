import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import StatsBar from './components/StatsBar'

const STORAGE_KEY = 'taskspark:tasks'


export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
    return []
    } 
  })

  // Persistência (hook useEffect)
useEffect(() => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  // Derivados com useMemo (opcional)
const stats = useMemo(() => {
  const total = tasks.length
  const done = tasks.filter(t => t.done).length
  const high = tasks.filter(t => t.priority === 'alta').length
  return { total, done, remaining: total - done, high }
}, [tasks])

function addTask(text, priority) {
const newTask = {
  id: crypto.randomUUID(),
  text,
  priority, // 'baixa' | 'media' | 'alta'
  done: false,
  createdAt: Date.now(),
}
  setTasks(prev => [newTask, ...prev])
}

function toggleTask(id) {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
}

function removeTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
}

function clearAll() {
  if (confirm('Tem certeza que deseja apagar todas as tarefas?')) {
    setTasks([])
  }
}

return (
  <div className="min-h-screen">
    <Header onClear={clearAll} />


  <main className="mx-auto max-w-3xl px-4 pb-24">
    <section className="mt-6 card p-6">
      <TaskForm onAdd={addTask} />
    </section>


      <StatsBar {...stats} />


        <section className="mt-4 card">
          <TaskList tasks={tasks} onToggle={toggleTask} onRemove={removeTask} />
        </section>
      </main>
  </div>
  )
}