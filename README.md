# P8 – Secure Articles API  
Praktikum Web Service Enterprise

REST API untuk manajemen artikel dengan fitur authentication, authorization (role & owner), rate limiting, logging, dan dokumentasi API menggunakan Node.js, Express, dan MongoDB.

Project ini dibuat untuk memenuhi tugas Praktikum Web Service Enterprise (P8).

---

## Fitur
- User Register & Login (JWT)
- Authorization menggunakan Bearer Token
- Role-based access (user & admin)
- Owner-based access (pemilik artikel)
- CRUD Articles
- Request validation (Joi)
- Rate limiting
- Logging + Correlation ID
- API Documentation (Swagger)

---

## Teknologi
- Node.js
- Express.js
- MongoDB & Mongoose
- JWT (jsonwebtoken)
- Joi
- express-rate-limit
- Helmet
- Cors
- Pino Logger
- Swagger UI

---

## Struktur Folder
```
src/
├── app.js
├── server.js
├── routes/
├── controllers/
├── services/
├── models/
├── middlewares/
├── utils/
└── docs/
```

---

## Instalasi
1. Clone repository
```bash
git clone <repository-url>
cd P8-SecureArticles-230104040081
```

2. Install dependency
```bash
npm install
```

3. Buat file `.env`
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/test
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

4. Jalankan server
```bash
npm run dev
```

Server berjalan di `http://localhost:3000`

---

## Authentication
### Register
POST `/api/auth/register`
```json
{
  "name": "Muna",
  "email": "muna@mail.com",
  "password": "password123",
  "role": "user"
}
```

### Login
POST `/api/auth/login`
```json
{
  "email": "muna@mail.com",
  "password": "password123"
}
```

Response:
```json
{
  "accessToken": "JWT_TOKEN",
  "user": {
    "id": "...",
    "name": "Muna",
    "email": "muna@mail.com",
    "role": "user"
  }
}
```

Gunakan token pada setiap request protected:
```
Authorization: Bearer <JWT_TOKEN>
```

---

## Articles API
### List Articles (Public)
GET `/api/articles`

### Create Article (User / Admin)
POST `/api/articles`
```json
{
  "title": "Artikel Pertama",
  "content": "Isi artikel",
  "tags": ["wse", "secure-api"],
  "status": "published"
}
```

User yang membuat artikel otomatis menjadi **owner**.

### Update Article (Owner / Admin)
PUT `/api/articles/:id`

Hanya owner artikel atau admin yang dapat melakukan update.

### Delete Article (Admin Only)
DELETE `/api/articles/:id`

---

## Konsep Owner
Owner ditentukan dari `authorId` artikel.
```js
article.authorId === req.user.id
```

User dengan role `user` tetap bisa update artikel **selama dia pemilik artikel**.

---

## Rate Limiting
- Maksimal 60 request per menit per IP
- Response jika melebihi limit:
```json
{
  "success": false,
  "message": "Too many requests, please try again later."
}
```

---

## API Documentation
Swagger UI tersedia di:
```
http://localhost:3000/docs
```

---

## Error Handling
- 400 Validation Error
- 401 Unauthorized
- 403 Forbidden
- 404 Not Found
- 500 Internal Server Error

---

## Catatan
Project ini dibuat khusus untuk keperluan akademik / praktikum.
Bukan untuk penggunaan production.

