const s = {
  empty: {
    textAlign: 'center',
    padding: '48px 24px',
    color: '#94a3b8',
    fontSize: '15px',
    background: 'rgba(255,255,255,0.03)',
    border: '1px dashed rgba(255,255,255,0.1)',
    borderRadius: '14px',
  },
  item: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '14px',
    padding: '16px 18px',
    marginBottom: '10px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px',
    transition: 'border-color 0.2s, background 0.2s',
  },
  itemDone: {
    background: 'rgba(255,255,255,0.02)',
    borderColor: 'rgba(255,255,255,0.04)',
    opacity: 0.6,
  },
  checkbox: {
    width: '20px',
    height: '20px',
    borderRadius: '6px',
    border: '2px solid #4f46e5',
    background: 'transparent',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: '2px',
    transition: 'background 0.2s',
  },
  checkboxDone: {
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    border: 'none',
  },
  body: { flex: 1, minWidth: 0 },
  title: {
    fontSize: '15px',
    fontWeight: '600',
    color: '#e2e8f0',
    margin: '0 0 4px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  titleDone: {
    textDecoration: 'line-through',
    color: '#64748b',
  },
  description: {
    fontSize: '13px',
    color: '#94a3b8',
    margin: '0 0 8px',
  },
  meta: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' },
  tag: {
    fontSize: '11px',
    fontWeight: '600',
    padding: '2px 8px',
    borderRadius: '20px',
    background: '#1e1b4b',
    color: '#a5b4fc',
    letterSpacing: '0.04em',
  },
  tagDone: {
    background: '#0f172a',
    color: '#334155',
  },
  actions: { display: 'flex', gap: '6px', flexShrink: 0 },
  btnEdit: {
    background: 'rgba(99,102,241,0.15)',
    border: 'none',
    borderRadius: '8px',
    padding: '6px 10px',
    color: '#818cf8',
    fontSize: '12px',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  btnDelete: {
    background: 'rgba(239,68,68,0.12)',
    border: 'none',
    borderRadius: '8px',
    padding: '6px 10px',
    color: '#f87171',
    fontSize: '12px',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
}

function TodoItem({ todo, category, onToggle, onDelete, onEdit }) {
  const done = todo.completed
  return (
    <div style={{ ...s.item, ...(done ? s.itemDone : {}) }}>
      <div
        style={{ ...s.checkbox, ...(done ? s.checkboxDone : {}) }}
        onClick={() => onToggle(todo)}
        title={done ? 'Geri al' : 'Tamamlandı olarak işaretle'}
      >
        {done && <span style={{ color: '#fff', fontSize: '12px' }}>✓</span>}
      </div>
      <div style={s.body}>
        <p style={{ ...s.title, ...(done ? s.titleDone : {}) }}>{todo.title}</p>
        {todo.description && <p style={s.description}>{todo.description}</p>}
        <div style={s.meta}>
          {category && (
            <span style={{ ...s.tag, ...(done ? s.tagDone : {}) }}>
              🏷️ {category.name}
            </span>
          )}
          {done && (
            <span style={{ fontSize: '11px', color: '#334155' }}>Tamamlandı</span>
          )}
        </div>
      </div>
      <div style={s.actions}>
        {!done && (
          <button style={s.btnEdit} onClick={() => onEdit(todo)} title="Düzenle">
            ✏️
          </button>
        )}
        <button style={s.btnDelete} onClick={() => onDelete(todo.id)} title="Sil">
          🗑️
        </button>
      </div>
    </div>
  )
}

function TodoList({ todos, categories, loading, onToggle, onDelete, onEdit }) {
  const categoryMap = Object.fromEntries((categories || []).map(c => [c.id, c]))
  if (loading) return <p style={s.empty}>Yükleniyor...</p>
  if (todos.length === 0) return (
    <div style={s.empty}>
      <div style={{ fontSize: '32px', marginBottom: '12px' }}>📋</div>
      <div style={{ fontWeight: '600', marginBottom: '6px' }}>Henüz todo yok</div>
      <div style={{ fontSize: '13px', color: '#475569' }}>Sağ üstteki "+ Yeni Todo" butonuyla başlayabilirsin.</div>
    </div>
  )

  const pending = todos.filter(t => !t.completed)
  const done = todos.filter(t => t.completed)

  return (
    <div>
      {pending.map(todo => (
        <TodoItem key={todo.id} todo={todo} category={categoryMap[todo.categoryId]} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
      ))}
      {done.length > 0 && pending.length > 0 && (
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', margin: '16px 0', paddingTop: '16px' }}>
          <p style={{ fontSize: '12px', color: '#334155', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Tamamlananlar ({done.length})
          </p>
          {done.map(todo => (
            <TodoItem key={todo.id} todo={todo} category={categoryMap[todo.categoryId]} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
          ))}
        </div>
      )}
      {done.length > 0 && pending.length === 0 && (
        <>
          <p style={{ fontSize: '12px', color: '#334155', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Tamamlananlar ({done.length})
          </p>
          {done.map(todo => (
            <TodoItem key={todo.id} todo={todo} category={categoryMap[todo.categoryId]} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
          ))}
        </>
      )}
    </div>
  )
}

export default TodoList
