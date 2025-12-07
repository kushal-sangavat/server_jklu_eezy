<h1 align="center">🖥️ JKLU Eezy – Backend (Node.js + Express + MongoDB)</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18+-green?logo=node.js" />
  &nbsp;  
  <img src="https://img.shields.io/badge/Express.js-API-blue?logo=express" />
  &nbsp;  
  <img src="https://img.shields.io/badge/MongoDB-Database-brightgreen?logo=mongodb" />
  &nbsp;  
  <img src="https://img.shields.io/badge/JWT-Authentication-orange" />
  &nbsp;  
  <img src="https://img.shields.io/badge/Status-Active-success" />
</p>

---

# 📌 Overview

This is the **backend REST API** for the **JKLU Eezy mobile application**, built using:

- **Node.js**
- **Express.js**
- **MongoDB**
- **JWT Authentication**
- **Multer (File Uploads)**
- **Puppeteer (PDF/Automation Support)**

The backend handles all business logic, data storage, authentication, and API responses for the JKLU Eezy mobile app.

---

# 🚀 Features

- 🔐 **JWT-based Authentication**
- 📚 **Student & Faculty Data Handling**
- 📝 **Announcements Management**
- 🛠️ **Complaints Module (CRUD)**
- 🍽️ **Mess Menu APIs**
- 📚 **Study Material Upload + Access**
- 📞 **Contact Directory APIs**
- 🚨 **Quick Emergency Contacts**
- 🧳 **Lost & Found Module**
- 🚌 **Bus Routes API**
- 📦 **File Upload Support (Multer)**
- 📄 **Automated PDF generation (Puppeteer)**

---


# 🛠️ Installation & Setup Guide

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/kushal-sangavat/server_jklu_eezy.git
cd server_jklu_eezy
```
## 2️⃣ Install Dependencies
```
npm install
```
## 3️⃣ Create .env File (IMPORTANT)

Create a .env file in the backend root:
```
JWT_SECRET= YOUR_JWT_SECRET
PORT=3000
MONGO_URI=mongodb+srv:// YOUR_URL
BACKEND_URL=http://localhost:3000

HOST=0.0.0.0
```
## 4️⃣ Run Backend in Development Mode
```
npm run dev
```
## 5️⃣ Run Backend in Production Mode
```
npm start
```

