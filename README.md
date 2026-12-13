# "KopiKu" Weekly TCG Tournament Recap (Mini Project 2)

Aplikasi Client-Server **Pokemon TCG Tournament Recap** menggunakan **Express.js**, **MySQL**, **Prisma ORM**, dan frontend Week 1 via `fetch()`.

## Endpoint API

- `GET /api/tournaments` | `GET /api/tournaments/:id` | `POST /api/tournaments` | `PUT/PATCH /api/tournaments/:id` | `DELETE /api/tournaments/:id`
- `GET /api/standings` (`?tournamentId=&search=`) | `GET /api/standings/:id` | `POST /api/standings` | `PUT/PATCH /api/standings/:id` | `DELETE /api/standings/:id`

## Cara Menjalankan

1. Nyalakan MySQL dan buat database `kopiku_tcg_recap`.
2. Salin `.env.example` menjadi `.env` lalu sesuaikan `DATABASE_URL`.
3. Install, migrasi, dan seed data:
   ```bash
   npm install
   npx prisma migrate dev --name init
   npm run seed
   ```
4. Jalankan server:
   ```bash
   npm start
   ```
   Buka `http://localhost:3000` (atau jalankan `npm run frontend` untuk membuka di `http://localhost:5500`).
5. Import `postman_collection.json` ke Postman / Thunder Client untuk menguji seluruh endpoint.
