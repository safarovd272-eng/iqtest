# 🧠 Raven IQ Test — Telegram Mini App

J. Ravenning «Progressiv Matritsalar» testiga asoslangan to'liq Telegram Mini App.

## Loyiha tuzilmasi

```
raven-iq-app/
├── frontend/          # React app (Telegram Mini App)
│   ├── src/
│   │   ├── App.js     # Asosiy komponent (barcha ekranlar)
│   │   ├── App.css    # Styling
│   │   ├── data.js    # Javoblar, IQ jadvali, hisoblash
│   │   ├── matrices.js # SVG matritsalar generatori
│   │   └── index.js   # Entry point
│   └── public/
│       └── index.html # Telegram WebApp SDK bilan
└── backend/           # Node.js + SQLite API
    └── src/
        └── index.js   # Express server
```

---

## 🚀 Deploy qilish

### 1. Backend → Railway

1. [railway.app](https://railway.app) ga kiring
2. **New Project → Deploy from GitHub repo** tanlang
3. `backend` papkasini tanlab deploy qiling
4. **Variables** bo'limida:
   ```
   PORT=3001
   FRONTEND_URL=https://sizning-vercel-url.vercel.app
   ```
5. Deploy bo'lgach URL ni saqlang: `https://xxx.railway.app`

### 2. Frontend → Vercel

1. [vercel.com](https://vercel.com) ga kiring
2. **New Project → Import GitHub repo** 
3. **Root Directory**: `frontend` tanlang
4. **Environment Variables** bo'limida:
   ```
   REACT_APP_API_URL=https://sizning-railway-url.railway.app
   ```
5. Deploy qiling → URL oling

### 3. Telegram Bot yaratish

1. [@BotFather](https://t.me/BotFather) ga yozing
2. `/newbot` → nom bering
3. Token ni saqlang
4. `/newapp` → Web App yarating
5. **URL**: Vercel URL ni kiriting
6. `/setmenubutton` → Menu tugmasi qo'shing

---

## 🛠 Local ishga tushirish

```bash
# Barcha dependency o'rnatish
npm run install:all

# Backend ishga tushirish (3001-port)
npm run dev:backend

# Frontend ishga tushirish (3000-port)
npm run dev:frontend
```

Frontend `.env` fayl:
```
REACT_APP_API_URL=http://localhost:3001
```

---

## 📡 API Endpoints

| Method | URL | Tavsif |
|--------|-----|--------|
| POST | `/api/results` | Natija saqlash |
| GET | `/api/results/:telegram_id` | Foydalanuvchi tarixi |
| GET | `/api/leaderboard` | Top 20 natijalar |
| GET | `/api/stats` | Umumiy statistika |
| GET | `/health` | Server holati |

---

## 📊 Test haqida

- **60 savol**, 5 seriya (A, B, C, D, E)
- **Javob kaliti** hujjatdan olingan (J. Raven, 1936)
- **IQ hisoblash**: Yoshga qarab normalizatsiya
- **Natija saqlash**: SQLite (Railway persistent volume)

---

## 🎨 Texnologiyalar

| | Texnologiya |
|--|--|
| Frontend | React 18, Telegram WebApp SDK |
| Backend | Node.js, Express |
| Database | SQLite (better-sqlite3) |
| Hosting | Vercel (frontend) + Railway (backend) |
| Styling | Pure CSS, Google Fonts (Onest + Space Mono) |
