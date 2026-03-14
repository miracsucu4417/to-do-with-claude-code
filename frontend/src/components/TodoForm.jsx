import { useEffect, useState } from 'react'

const s = {
  card: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '24px',
    backdropFilter: 'blur(10px)',
  },
  cardTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: '16px',
  },
  row: {
    display: 'flex',
    gap: '10px',
    marginBottom: '10px',
  },
  input: {
    flex: 1,
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '10px',
    padding: '10px 14px',
    color: '#e2e8f0',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  selectWrapper: {
    position: 'relative',
    minWidth: '160px',
  },
  select: {
    width: '100%',
    appearance: 'none',
    WebkitAppearance: 'none',
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '10px',
    padding: '10px 36px 10px 14px',
    color: '#e2e8f0',
    fontSize: '14px',
    outline: 'none',
    cursor: 'pointer',
  },
  selectArrow: {
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
    color: '#64748b',
    fontSize: '10px',
  },
  btnPrimary: {
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    border: 'none',
    borderRadius: '10px',
    padding: '10px 22px',
    color: '#fff',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'opacity 0.2s',
    whiteSpace: 'nowrap',
  },
  btnGhost: {
    background: 'transparent',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '10px',
    padding: '10px 18px',
    color: '#94a3b8',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
}

function TodoForm({ categories, editingTodo, onSubmit, onCancel }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title)
      setDescription(editingTodo.description || '')
      setCategoryId(editingTodo.categoryId || '')
    } else {
      setTitle('')
      setDescription('')
      setCategoryId('')
    }
  }, [editingTodo])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    setLoading(true)
    const data = { title: title.trim(), description: description.trim(), categoryId: categoryId || null }
    Promise.resolve(onSubmit(data)).finally(() => {
      setLoading(false)
      if (!editingTodo) {
        setTitle('')
        setDescription('')
        setCategoryId('')
      }
    })
  }

  return (
    <div style={s.card}>
      <div style={s.cardTitle}>{editingTodo ? '✏️ Todo düzenle' : '➕ Yeni todo'}</div>
      <form onSubmit={handleSubmit}>
        <div style={s.row}>
          <input
            style={s.input}
            placeholder="Başlık *"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </div>
        <div style={s.row}>
          <input
            style={s.input}
            placeholder="Açıklama (opsiyonel)"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'space-between' }}>
          <div style={s.selectWrapper}>
            <select
              style={s.select}
              value={categoryId}
              onChange={e => setCategoryId(e.target.value)}
            >
              <option value="">Kategori seç</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            <span style={s.selectArrow}>▼</span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {editingTodo && (
              <button type="button" style={s.btnGhost} onClick={onCancel}>
                İptal
              </button>
            )}
            <button type="submit" style={s.btnPrimary} disabled={loading}>
              {loading ? '...' : editingTodo ? 'Güncelle' : 'Ekle'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default TodoForm
