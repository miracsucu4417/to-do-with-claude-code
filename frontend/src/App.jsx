import { useEffect, useState } from 'react'
import axios from 'axios'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList.jsx'
import CategoryManager from './components/CategoryManager.jsx'
import FilterBar from './components/FilterBar.jsx'

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)',
    padding: '40px 16px',
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    color: '#e2e8f0',
  },
  container: {
    maxWidth: '680px',
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '32px',
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    margin: 0,
    background: 'linear-gradient(90deg, #818cf8, #c084fc)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  badge: {
    background: '#312e81',
    color: '#a5b4fc',
    borderRadius: '20px',
    padding: '2px 12px',
    fontSize: '13px',
    fontWeight: '600',
  },
}

function App() {
  const [todos, setTodos] = useState([])
  const [categories, setCategories] = useState([])
  const [editingTodo, setEditingTodo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('')
  const [filterStatus, setFilterStatus] = useState('')

  const fetchTodos = () =>
    axios.get('/api/todos').then(res => setTodos(res.data))

  useEffect(() => {
    Promise.all([
      axios.get('/api/todos'),
      axios.get('/api/categories'),
    ]).then(([todosRes, catsRes]) => {
      setTodos(todosRes.data)
      setCategories(catsRes.data)
    }).finally(() => setLoading(false))
  }, [])

  const handleAdd = (data) =>
    axios.post('/api/todos', data).then(res => {
      setTodos(prev => [res.data, ...prev])
    })

  const handleUpdate = (id, data) =>
    axios.put(`/api/todos/${id}`, data).then(res => {
      setTodos(prev => prev.map(t => t.id === id ? res.data : t))
      setEditingTodo(null)
    })

  const handleToggle = (todo) =>
    axios.put(`/api/todos/${todo.id}`, { completed: !todo.completed }).then(res => {
      setTodos(prev => prev.map(t => t.id === todo.id ? res.data : t))
    })

  const handleDelete = (id) =>
    axios.delete(`/api/todos/${id}`).then(() => {
      setTodos(prev => prev.filter(t => t.id !== id))
    })

  const pending = todos.filter(t => !t.completed).length

  const filteredTodos = todos.filter(t => {
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false
    if (filterCategory && t.categoryId !== filterCategory) return false
    if (filterStatus === 'pending' && t.completed) return false
    if (filterStatus === 'done' && !t.completed) return false
    return true
  })

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>To-Do App</h1>
          {!loading && <span style={styles.badge}>{pending} bekliyor</span>}
          <button
            onClick={() => { setShowForm(v => !v); setEditingTodo(null) }}
            style={{
              marginLeft: 'auto',
              background: showForm ? 'rgba(99,102,241,0.15)' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              border: showForm ? '1px solid rgba(99,102,241,0.4)' : 'none',
              borderRadius: '10px',
              padding: '8px 18px',
              color: showForm ? '#818cf8' : '#fff',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            {showForm ? '✕ Kapat' : '+ Yeni Todo'}
          </button>
        </header>

        <CategoryManager
          categories={categories}
          onCategoriesChange={setCategories}
        />

        {(showForm || editingTodo) && (
          <TodoForm
            categories={categories}
            editingTodo={editingTodo}
            onSubmit={editingTodo
              ? (data) => handleUpdate(editingTodo.id, data)
              : (data) => handleAdd(data).then(() => setShowForm(false))}
            onCancel={() => { setEditingTodo(null); setShowForm(false) }}
          />
        )}

        <FilterBar
          search={search}
          onSearch={setSearch}
          categoryId={filterCategory}
          onCategoryId={setFilterCategory}
          status={filterStatus}
          onStatus={setFilterStatus}
          categories={categories}
        />

        <TodoList
          todos={filteredTodos}
          categories={categories}
          loading={loading}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={setEditingTodo}
        />
      </div>
    </div>
  )
}

export default App
