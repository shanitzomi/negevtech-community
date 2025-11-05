# Negev Tech Community — Full Stack (MVP)

Owner: **Shani Tzomi**

This repository contains the MVP for the **Negev Tech Community** website based on the agreed specification.
It includes a **React + Vite + TypeScript** frontend and a **FastAPI** backend.

> This build is configured for a **demo** (view-only). The registration endpoint prints the payload and returns success.
> You can later connect MongoDB Atlas and email providers per the spec.

## Project Structure

```
negev-tech-community/
├─ frontend/          # React + Vite + TypeScript
│  ├─ src/pages/      # Home, Register, AdminDashboard
│  ├─ src/components/ # Hero, etc.
│  └─ vite proxy: /api -> http://127.0.0.1:8000
└─ backend/           # FastAPI
   └─ routes/users.py # POST /api/register (stub)
```

## Local Development

### Backend (FastAPI)
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Frontend (Vite + React)
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## Deploy (Demo)

- **Frontend (Vercel)**
  - Project name: `negevtech-community`
  - Build Command: `npm run build`
  - Output Directory: `dist`
  - Upload the `frontend/` folder

- **Backend (optional for demo)**
  - Not required for view-only demo
  - For API demo use Render/Fly.io with:
    ```bash
    uvicorn main:app --host 0.0.0.0 --port 8000
    ```

## Next Steps (Optional)

- Connect MongoDB Atlas and persist registrations
- Add file upload (CV) via S3/Cloudinary
- Build Admin features: filters, export (CSV/Excel), email/SMS
- Add email delivery with an Israeli provider (inwise/ActiveTrail)
- Add authentication for Admin area (JWT)

---

© 2025 Negev Tech Community. All rights reserved.
