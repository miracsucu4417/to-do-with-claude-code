# To-Do App

Fullstack bir To-Do web uygulaması. Node.js + Express backend, React frontend, JSON tabanlı veri saklama.

## Tech Stack

| Katman | Teknoloji |
|--------|-----------|
| Backend | Node.js + Express |
| Frontend | React + Vite |
| Veri Saklama | JSON dosyası |
| HTTP Client | Axios |

## Özellikler

- Todo oluşturma, listeleme, güncelleme, silme (CRUD)
- Kategori oluşturma ve silme
- Her todo'ya kategori atama
- Başlığa göre arama
- Kategoriye göre filtreleme
- Tamamlandı / bekliyor filtresi
- Tamamlananlar ayrı bölümde gösterimi

## Proje Yapısı

```
todo-app/
├── backend/
│   ├── data/
│   │   ├── todos.json
│   │   └── categories.json
│   ├── routes/
│   │   ├── todos.js
│   │   └── categories.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── utils/
│   │   └── db.js
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TodoList.jsx
│   │   │   ├── TodoForm.jsx
│   │   │   ├── CategoryManager.jsx
│   │   │   └── FilterBar.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   └── package.json
└── README.md
```

## Kurulum

### Backend

```bash
cd backend
npm install
npm run dev       # node --watch ile çalışır, port 3001
```

### Frontend

```bash
cd frontend
npm install
npm run dev       # Vite dev server, port 5173
```

Frontend, `/api` isteklerini otomatik olarak `http://localhost:3001` adresine proxy'ler.

## API Endpoints

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/api/todos` | Tüm todo'ları getir |
| GET | `/api/todos?search=keyword` | Başlığa göre arama |
| GET | `/api/todos?category=id` | Kategoriye göre filtrele |
| GET | `/api/todos?completed=true` | Tamamlanma durumuna göre filtrele |
| POST | `/api/todos` | Yeni todo oluştur |
| PUT | `/api/todos/:id` | Todo güncelle |
| DELETE | `/api/todos/:id` | Todo sil |
| GET | `/api/categories` | Kategorileri getir |
| POST | `/api/categories` | Yeni kategori oluştur |
| DELETE | `/api/categories/:id` | Kategori sil |

### Todo Objesi

```json
{
  "id": "uuid",
  "title": "string",
  "description": "string",
  "categoryId": "uuid | null",
  "completed": false,
  "createdAt": "ISO 8601"
}
```

### Kategori Objesi

```json
{
  "id": "uuid",
  "name": "string",
  "createdAt": "ISO 8601"
}
```
