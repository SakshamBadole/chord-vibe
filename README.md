# ChordVibe

The Ultimate Guitar Companion App. Detect songs, read chords, auto-scroll lyrics, and tune your guitar.

## 🧠 Tech Stack

* **Frontend**: Next.js 14 (App Router), React, TypeScript, TailwindCSS, Framer Motion
* **Backend**: FastAPI (Python), SQLAlchemy
* **Database**: PostgreSQL (Defaults to SQLite for instant local testing)
* **Auth**: Custom JWT / Google OAuth

---

## 🛠️ Local Setup Instructions

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment and activate it:
   ```bash
   python -m venv venv
   # On Windows
   .\venv\Scripts\activate
   # On macOS/Linux
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file in the `backend` directory:
   ```env
   # .env
   PROJECT_NAME="ChordVibe API"
   SECRET_KEY="your_super_secret_key"
   ALGORITHM="HS256"
   # Leave DATABASE_URL empty to use default SQLite for local testing
   # DATABASE_URL="postgresql+asyncpg://user:password@localhost/dbname"
   AUDD_API_TOKEN="your_audd_api_key_here"
   ```
5. Run the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```
   *The API will be available at `http://localhost:8000`*
   *Interactive docs at `http://localhost:8000/docs`*

### 2. Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies (Node.js required):
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   *The Next.js app will be available at `http://localhost:3000`*

---

## 🚀 Deployment Steps

### 1. Deploying the Backend (Render)

1. **Push your code to GitHub.**
2. **Create a new Web Service on Render.**
3. **Connect your GitHub repository.**
4. **Configuration:**
   - **Environment:** `Python`
   - **Build Command:** `pip install -r backend/requirements.txt`
   - **Start Command:** `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
5. **Environment Variables:** Add your `SECRET_KEY`, `DATABASE_URL` (Postgres URL from Render), and `AUDD_API_TOKEN`.
6. Click **Deploy**.

### 2. Deploying the Frontend (Vercel)

1. **Go to Vercel and Import your GitHub repository.**
2. **Framework Preset:** `Next.js`
3. **Root Directory:** Set this to `frontend`.
4. **Environment Variables:**
   - Add `NEXT_PUBLIC_API_URL` pointing to your Render backend URL (e.g., `https://chordvibe-api.onrender.com`).
5. Click **Deploy**.

---

Enjoy playing and practicing with ChordVibe!
