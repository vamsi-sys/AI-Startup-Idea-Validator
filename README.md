# 🚀 AI Startup Idea Validator

An AI-powered web application that helps founders validate startup ideas with structured analysis and a modern SaaS-style dashboard.

This project evaluates startup ideas based on **problem clarity, customer fit, market potential, competitors, tech stack, risk level, and profitability score**, and presents insights in a visually rich, interactive UI.

---

## ✨ Features

### 🧠 AI Startup Idea Validator
- Input startup idea title & description
- AI-generated analysis including:
  - Problem clarity
  - Target customer
  - Market potential
  - Competitor landscape
  - Suggested tech stack
  - Risk level
  - Profitability score
- Smooth animations and modern floating panel UI
- Dark / Light (device-based) theme support

### 📊 SaaS Analytics Dashboard
- SaaS-style analytics UI
- Key metrics:
  - MRR (Monthly Recurring Revenue)
  - MRR growth over time
  - Active subscribers
  - Churn rate
  - Revenue breakdown
- Interactive cards with hover & cursor-based animations
- Expandable charts and smooth transitions

---

## 🛠 Tech Stack

**Frontend**
- Next.js (App Router)
- React
- Tailwind CSS
- Framer Motion (animations)

**Backend**
- Next.js API Routes
- MongoDB (Mongoose)

**AI**
- OpenAI API (with graceful fallback on quota errors)

---

## 📁 Folder Structure

schmooze-idea-validator/
├── app/
│ ├── page.tsx # AI Startup Idea Validator page
│ ├── dashboard/
│ │ └── page.tsx # SaaS Analytics Dashboard
│ ├── api/
│ │ └── ideas/
│ │ └── route.ts # Idea submission + AI analysis (with fallback)
│ └── globals.css
│
├── components/
│ ├── CursorGlow.tsx # Cursor interaction effect
│ ├── FloatingPanel.tsx
│ ├── MetricCard.tsx
│ ├── ChartCard.tsx
│ └── Button.tsx
│
├── lib/
│ ├── db.ts # MongoDB connection
│ ├── openai.ts # OpenAI client
│ └── aiFallback.ts # Fallback AI response
│
├── models/
│ └── Idea.ts # Mongoose schema
│
├── public/
│ └── screenshots/ # UI screenshots
│
├── .env.local # Environment variables (not committed)
├── tailwind.config.ts
├── package.json
└── README.md

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/schmooze-idea-validator.git
cd schmooze-idea-validator
2️⃣ Install Dependencies
bash
Copy code
npm install
3️⃣ Configure Environment Variables
Create .env.local:

env
Copy code
MONGODB_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
4️⃣ Run Development Server
bash
Copy code
npm run dev
Open:

arduino
Copy code
http://localhost:3000
🧯 AI Quota Handling
If OpenAI quota is exceeded:

The app does not crash

A graceful fallback analysis is generated

Data is still saved and displayed

This ensures smooth demos and submissions.

📸 UI Preview
Add screenshots inside public/screenshots/
Example:

bash
Copy code
/screenshots/validator.png
/screenshots/dashboard.png
🚀 Deployment
Recommended:

Vercel (best for Next.js)

Add environment variables in Vercel dashboard

Deploy in one click

📌 Future Enhancements
PDF export of AI analysis

User authentication

Idea comparison

Multi-language support

Real-time analytics

👤 Author
Vamsikrishna Sirimalla
AI / ML Engineer (Fresher)
GitHub: https://github.com/vamsi-sys
LinkedIn: https://www.linkedin.com/in/vamsikrishna-sirimalla-57554b228/

⭐ If you like this project
Give it a ⭐ on GitHub — it helps a lot!

yaml
Copy code

---

## ✅ Next Steps (Your Choice)

1️⃣ Add screenshots  
2️⃣ Deploy to Vercel  
3️⃣ Polish animations further  
4️⃣ Prepare submission explanation  

Tell me what you want next.










ChatGPT can make mistakes. 
