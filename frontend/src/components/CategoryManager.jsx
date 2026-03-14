import { useState } from 'react'
import axios from 'axios'

const s = {
  card: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '16px',
    padding: '20px 24px',
    marginBottom: '24px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    cursor: 'pointer',
    userSelect: 'none',
  },
  headerTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  chevron: {
    color: '#475569',
    fontSize: '12px',
    transition: 'transform 0.2s',
  },
  body: {
    marginTop: '16px',
  },
  row: {
    display: 'flex',
    gap: '8px',
    marginBottom: '14px',
  },
  input: {
    flex: 1,
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '10px',
    padding: '8px 14px',
    color: '#e2e8f0',
    fontSize: '14px',
    outline: 'none',
  },
  btnAdd: {
    background: 'rgba(99,102,241,0.2)',
    border: '1px solid rgba(99,102,241,0.3)',
    borderRadius: '10px',
    padding: '8px 16px',
    color: '#a5b4fc',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  tags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  tag: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: '#1e1b4b',
    border: '1px solid rgba(99,102,241,0.2)',
    borderRadius: '20px',
    padding: '4px 10px 4px 12px',
    fontSize: '13px',
    color: '#a5b4fc',
  },
  tagDelete: {
    background: 'none',
    border: 'none',
    color: '#4338ca',
    cursor: 'pointer',
    fontSize: '14px',
    lineHeight: 1,
    padding: '0',
    display: 'flex',
    alignItems: 'center',
    transition: 'color 0.15s',
  },
  empty: {
    fontSize: '13px',
    color: '#334155',
    fontStyle: 'italic',
  },
}

function CategoryManager({ categories, onCategoriesChange }) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)

  const handleAdd = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    setLoading(true)
    axios.post('/api/categories', { name: name.trim() })
      .then(res => {
        onCategoriesChange([...categories, res.data])
        setName('')
      })
      .finally(() => setLoading(false))
  }

  const handleDelete = (id) => {
    axios.delete(`/api/categories/${id}`)
      .then(() => onCategoriesChange(categories.filter(c => c.id !== id)))
  }

  return (
    <div style={s.card}>
      <div style={s.header} onClick={() => setOpen(o => !o)}>
        <span style={s.headerTitle}>🏷️ Kategoriler ({categories.length})</span>
        <span style={{ ...s.chevron, transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>▼</span>
      </div>

      {open && (
        <div style={s.body}>
          <form onSubmit={handleAdd} style={s.row}>
            <input
              style={s.input}
              placeholder="Yeni kategori adı"
              value={name}
              onChange={e => setName(e.target.value)}
            />
            <button type="submit" style={s.btnAdd} disabled={loading}>
              {loading ? '...' : '+ Ekle'}
            </button>
          </form>

          <div style={s.tags}>
            {categories.length === 0
              ? <span style={s.empty}>Henüz kategori yok.</span>
              : categories.map(cat => (
                <div key={cat.id} style={s.tag}>
                  {cat.name}
                  <button
                    style={s.tagDelete}
                    onClick={() => handleDelete(cat.id)}
                    title="Sil"
                  >
                    ×
                  </button>
                </div>
              ))
            }
          </div>
        </div>
      )}
    </div>
  )
}

export default CategoryManager
