const s = {
  bar: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  searchWrapper: {
    position: 'relative',
    flex: 1,
    minWidth: '180px',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#475569',
    fontSize: '14px',
    pointerEvents: 'none',
  },
  input: {
    width: '100%',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    padding: '9px 12px 9px 34px',
    color: '#e2e8f0',
    fontSize: '14px',
    outline: 'none',
  },
  selectWrapper: {
    position: 'relative',
    minWidth: '150px',
  },
  select: {
    width: '100%',
    appearance: 'none',
    WebkitAppearance: 'none',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    padding: '9px 32px 9px 12px',
    color: '#e2e8f0',
    fontSize: '14px',
    outline: 'none',
    cursor: 'pointer',
  },
  selectArrow: {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
    color: '#475569',
    fontSize: '10px',
  },
  btnGroup: {
    display: 'flex',
    borderRadius: '10px',
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.1)',
  },
  btn: (active) => ({
    background: active ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.04)',
    border: 'none',
    borderRight: '1px solid rgba(255,255,255,0.08)',
    padding: '9px 14px',
    color: active ? '#a5b4fc' : '#64748b',
    fontSize: '13px',
    fontWeight: active ? '600' : '400',
    cursor: 'pointer',
    transition: 'background 0.15s, color 0.15s',
    whiteSpace: 'nowrap',
  }),
}

function FilterBar({ search, onSearch, categoryId, onCategoryId, status, onStatus, categories }) {
  return (
    <div style={s.bar}>
      <div style={s.searchWrapper}>
        <span style={s.searchIcon}>🔍</span>
        <input
          style={s.input}
          placeholder="Başlıkta ara..."
          value={search}
          onChange={e => onSearch(e.target.value)}
        />
      </div>

      <div style={s.selectWrapper}>
        <select
          style={s.select}
          value={categoryId}
          onChange={e => onCategoryId(e.target.value)}
        >
          <option value="">Tüm kategoriler</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
        <span style={s.selectArrow}>▼</span>
      </div>

      <div style={s.btnGroup}>
        <button style={s.btn(status === '')} onClick={() => onStatus('')}>Tümü</button>
        <button style={s.btn(status === 'pending')} onClick={() => onStatus('pending')}>Bekliyor</button>
        <button style={{ ...s.btn(status === 'done'), borderRight: 'none' }} onClick={() => onStatus('done')}>Tamamlandı</button>
      </div>
    </div>
  )
}

export default FilterBar
