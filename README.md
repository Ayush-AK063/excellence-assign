AI-Powered KnowledgeHub
A Full-Stack MERN + Next.js + Gemini LLM Article Management System
Overview
KnowledgeHub is a secure full-stack platform where users can:
- Create, edit, and manage articles
- Add tags & organize content
- Summarize content using Google Gemini AI
- Authenticate using JWT (user/admin roles)
- Admins can delete any article & view all users
- Beautiful UI with Next.js + Tailwind CSS
Tech Stack
Frontend: Next.js, Tailwind CSS, Axios, js-cookie, react-hot-toast
Backend: Node.js, Express, MongoDB, JWT Auth, Gemini AI SDK, dotenv, CORS
Authentication
- /auth/register
- /auth/login
- /auth/me
Articles API
- /articles (CRUD)
- /articles/:id/summarize (Gemini summary generation)
LLM Integration
Gemini Pro is used to summarize article content.
Setup Instructions
Backend:
1. cd server
2. npm install
3. Add .env file with PORT, MONGO_URI, JWT_SECRET, GEMINI_API_KEY
4. npm run dev
Frontend:
1. cd client
2. npm install
3. npm run dev
Project Structure
server/
client/
Author: Ayush Martand
