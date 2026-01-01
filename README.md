# TaskArena-AI 🚀

> **Organize Your Life with AI-Powered Productivity**

TaskArena-AI is a modern, gamified task management application designed to help you stay focused, consistent, and motivated. Built with a robust **React** frontend and a scalable **Firebase** backend, it leverages **Groq AI** to break down complex tasks and **Gamification** to reward your progress.

![TaskArena Banner](https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=2832&auto=format&fit=crop)

## ✨ Features

- **🧠 AI Task Breakdown**: Instantly generate actionable subtasks for any goal using Llama-3 (via Groq).
- **🎮 Gamification**: Earn **Points** for completing tasks, maintaining streaks, and focusing.
- **🛍️ Rewards Shop**: Spend your points on unlocking new avatars and color themes.
- **⏱️ Focus Timer**: Built-in Pomodoro timer to boost productivity sessions.
- **📝 Daily Journal**: Reflect on your day ("Write About Today") and track your mood.
- **🔔 Smart Reminders**: Automated email reminders at key intervals (24h, 2h, 30m).
- **📊 Analytics**: Visualize your weekly progress and consistency.

## 🛠️ Tech Stack

### Frontend
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS, Lucide Icons
- **State/Charts**: Recharts, React Hooks

### Backend
- **Runtime**: Node.js (Express)
- **Database**: Firebase Firestore (NoSQL)
- **Auth**: Custom JWT Authentication (backed by Firestore)
- **AI Engine**: Groq SDK (Llama 3.1)
- **Email**: Nodemailer

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Firebase Project (Firestore enabled)
- Groq API Key

### Installation

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/yourusername/taskarena-ai.git
    cd taskarena-ai
    ```

2.  **Environment Setup**
    Create a `.env` file in the root directory:
    ```env
    # BACKEND
    PORT=5000
    VITE_API_URL=http://localhost:5000
    JWT_SECRET=your_jwt_secret
    
    # FIREBASE (Service Account)
    FIREBASE_PROJECT_ID=your-project-id
    FIREBASE_CLIENT_EMAIL=your-service-email@app.iam.gserviceaccount.com
    FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
    
    # AI & EMAIL
    GROQ_API_KEY=gsk_...
    MAIL_HOST=smtp.gmail.com
    MAIL_AUTH_USER=your_email
    MAIL_AUTH_PASS=your_app_password
    ```

3.  **Install Dependencies**
    ```bash
    # Install root/frontend dependencies
    npm install
    
    # Install backend dependencies
    cd server
    npm install
    ```

4.  **Run Locally**
    - **Backend**:
      ```bash
      cd server
      npm run dev
      ```
    - **Frontend** (in new terminal):
      ```bash
      npm run dev
      ```

## 🌍 Deployment

### Backend (Render / Railway)
1.  Connect your repository.
2.  Set `Root Directory` to `server`.
3.  Add all environment variables from `.env`.
4.  Build Command: `npm install && npm run build` (if TS) or just `npm install`.
5.  Start Command: `ts-node index.ts` (or `node index.js` if compiled).

### Frontend (Vercel / Netlify)
1.  Connect your repository.
2.  Set `Build Command` to `npm run build`.
3.  Set `Output Directory` to `dist`.
4.  Add `VITE_API_URL` environment variable pointing to your deployed backend URL.

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

## 📄 License

This project is licensed under the MIT License.
