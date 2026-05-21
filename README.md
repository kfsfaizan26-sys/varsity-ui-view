# Varsity UI — Document Extract

React app to upload admission documents (image, PDF, or Excel), extract student data via the Varsity API, and display results inline.

## Setup

```bash
npm install
cp .env.example .env   # optional; only needed for production builds
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Environment

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | API host for **production** builds. Defaults to `https://varsity-production.up.railway.app`. In **dev**, requests use the Vite proxy at `/api` (no env required). |

## API

- **Endpoint:** `POST /api/v1/documents/extract?document_type=admission_form`
- **Body:** `multipart/form-data` with field `file`
- **Accepted files:** images, PDF (`.pdf`), Excel (`.xlsx`, `.xls`), max 10 MB

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with API proxy |
| `npm run build` | Typecheck and production build |
| `npm run preview` | Preview production build |
