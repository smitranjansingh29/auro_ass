🚀 AURA Dashboard — Full Stack Assignment
🧱 Tech Stack

Frontend: Next.js 15, React 18, Tailwind CSS 3.4, Recharts, Framer Motion, Lucide Icons

Backend: Express.js, Node.js, CORS, Body-Parser

Integration: Fetch API between frontend & backend

📁 Project Structure
project-root/
├─ frontend/ (Next.js app)
│  ├─ app/
│  │  ├─ page.tsx → Dashboard Page
│  │  └─ landing/page.tsx → Landing Page Hero Section
│  ├─ components/ → Reusable UI Components
│  └─ tailwind.config.ts, next.config.mjs, etc.
│
└─ backend/
   ├─ index.js → Express API
   └─ campaigns.json → Local JSON storage

⚙️ Installation & Setup
1️⃣ Clone or extract the project
cd project-root

2️⃣ Setup and run the backend
cd backend
npm install
npm start


The server starts at → http://localhost:4000

Available API Routes:

Method	Endpoint	Description
GET	/campaigns	Fetch all campaigns
POST	/campaigns	Add a new campaign (JSON body)

Example POST body:

{
  "name": "Test Campaign",
  "objective": "Lead Generation",
  "budget": 500
}

3️⃣ Setup and run the frontend
cd ../frontend
npm install
npm run dev


Frontend runs at → http://localhost:3000

🖥️ Features
✅ Section A — Dashboard

Modern responsive layout with Tailwind CSS

Dark/Light theme toggle (using next-themes)

Interactive Recharts graphs (Line + Bar)

Live AI Activity stream + Insights panel

Stats cards & usage visualization

✅ Section B — Backend Integration

Express.js API to store campaigns in campaigns.json

Dashboard form connected via Fetch API

Validations and error handling included

CORS enabled for smooth frontend–backend communication

✅ Section C — Creative Bonus (Landing Page)

Hero section with animated headline, subtext, and CTA

Built using Framer Motion for smooth entry transitions

Gradient background and hover motion effects

“Go to Dashboard” CTA button for navigation

🧭 Access Pages
Route	Description
/	Dashboard (default)
/landing	Landing Page (Hero section)

💡 You can make the landing page default by moving app/landing/page.tsx → app/page.tsx and renaming the dashboard folder accordingly.

🧰 Development Tips

Run both servers concurrently using two terminals:

# Terminal 1
cd backend && npm start

# Terminal 2
cd frontend && npm run dev


If you get SyntaxError: Cannot use import statement outside a module,
add "type": "module" in backend’s package.json.

📊 Evaluation Focus

✅ API structure & routes (GET, POST)

✅ Data flow (request–response cycle)

✅ Validation, error handling, and CORS

✅ Frontend–Backend integration via Fetch

✅ Creative UI/UX design with animations

🏁 Author

Smit Ranjan Singh
Full Stack Developer — Saisatwik Technology Pvt Ltd
📧 smitpa2918@gmail.com
 | 🌐 GitHub