# LeadMasters Exam System (Student Module)

A full-stack exam-taking system built as part of the LeadMasters AI Tech Solutions assessment.  
Implements secure JWT auth, randomized MCQs, countdown timer, scoring, and result display.

---

## 🚀 Tech Stack
- Frontend: React (Vite, React Router, Axios)
- Backend: Node.js, Express.js
- Database: MongoDB
- Auth: JWT (JSON Web Tokens)

---

## 📂 Project Structure
```
project-root/
   backend/   → Node.js + Express + MongoDB
   frontend/  → React + Vite
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/leadmasters-exam.git
cd leadmasters-exam
```

### 2. Backend Setup
```bash
cd backend
cp .env.example .env   # On Windows, manually copy the file
npm install
npm run seed           # seed DB with sample questions
npm run dev
```
Backend runs at **http://localhost:4000**

### 3. MongoDB
- Install [MongoDB Community Edition](https://www.mongodb.com/try/download/community).
- Make sure `mongod` is running on port `27017`.

### 4. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at **http://localhost:5173**

---

## 📝 API Endpoints

### Auth
- `POST /api/auth/register` → Register new user
- `POST /api/auth/login` → Login, returns JWT

### Exam
- `GET /api/exam/questions` → Fetch random 5 questions (auth required)
- `POST /api/exam/submit` → Submit answers & calculate score

---

## 📌 Example User Flow
1. Register → Login
2. Start Exam → Navigate Questions
3. Submit → Score shown on Result Page

---

## 📦 Postman Collection
Import the provided `LeadMastersExam.postman_collection.json` into Postman to test APIs.

---

## ✅ Features
- JWT-based authentication
- Randomized MCQs
- Countdown timer (30 mins, auto-submit)
- Score calculation
- Clean React frontend

---

## 👤 Author
- Name: Ampa Hemanth Sai
- GitHub: [AHemanthSai](https://github.com/AHemanthSai)

---
