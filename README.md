# 💸 MoneyMind AI

MoneyMind AI is a smart financial dashboard that helps users analyze their subscription behavior, detect wasted spending, and receive AI-powered recommendations to improve their financial decisions.

https://docs.google.com/presentation/d/1FD-5WDyiTLxjFbm8iLL67PmSFvnsgIcKIFP9gW_x00k/edit?usp=sharing 

<img width="1897" height="763" alt="image" src="https://github.com/user-attachments/assets/6cd18ae2-ca23-47bd-a0ab-6c5706103b62" />

---

<img width="1077" height="598" alt="image" src="https://github.com/user-attachments/assets/7a301ec7-05a6-4222-9f6b-2964c8a2bdec" />

---

## 🚀 Features

### 📊 Dashboard Overview
- View total spending, smart spending, and wasted money
- Quick financial health indicators
- Real-time dynamic data from database

### 👥 Multiple User Profiles
- Smart spender
- Average spender
- Heavy spender  
→ Demonstrates different financial behaviors

### 💳 Subscription Management
- List all active subscriptions
- Usage level tracking (low / medium / high)
- Last usage tracking
- Status classification (good / moderate / waste)

### 🧠 AI Insights (Dynamic)
- AI analyzes user behavior
- Generates personalized recommendations
- Updates dynamically each time the user opens the dashboard

### ⚠️ Auto-Cancel System
- Detects inactive subscriptions
- Suggests cancellations
- Shows potential yearly savings

### 📈 Data Visualization
- Monthly spending trends
- Smart vs wasted spending charts

### 🖱️ Interactive UI
- Hover on subscriptions → shows:
  - usage insights
  - time spent
  - improvement tips

### 🗄️ Backend & Database
- Supabase database integration
- Dynamic data fetching
- Structured relational tables:
  - users
  - subscriptions
  - monthly_trends
  - insights

---

## 🧱 Tech Stack

### Frontend
- React
- TypeScript
- Tailwind CSS
- Framer Motion

### Backend
- Python (FastAPI)
- Groq API (LLM model)

### Database
- Supabase (PostgreSQL)

---



## ⚙️ Installation & Setup

1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/moneymind-ai.git
cd moneymind-ai

2️⃣ Frontend Setup (React)

cd client
npm install
npm run dev
📍 The frontend will run on:
http://localhost:8080

3️⃣ Backend Setup (FastAPI + AI)
cd server
pip install fastapi uvicorn groq python-dotenv supabase
Run the server:
python -m uvicorn generate_ai_insights:app --reload
📍 Backend will run on:
http://localhost:8000

4️⃣ Environment Variables
Create a .env file inside the server/ folder:
GROQ_API_KEY=your_api_key_here
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key





