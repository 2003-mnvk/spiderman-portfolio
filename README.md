# 🕷️ Spider-Man Portfolio

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React"/>
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-5-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express"/>
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB"/>
</p>

<p align="center">
  <strong>A Spider-Man inspired full-stack developer portfolio.</strong>
</p>

<p align="center">
  Built with React, Vite, Express and MongoDB — combining a superhero-inspired interface with a real backend.
</p>

---

## 🕷️ About

**Spider-Man Portfolio** is my personal full-stack developer portfolio, designed around a Spider-Man inspired visual experience.

Rather than building a traditional portfolio website, I wanted to create something that reflects both sides of development:

> 🕸️ **Creativity on the frontend.**
> ⚙️ **Engineering on the backend.**

The application is built as a separate **React frontend** and **Node.js/Express backend**, with MongoDB used for persistent data storage.

The portfolio is currently being developed incrementally as I continue adding features and improving the architecture.

---

## ⚡ What Makes It Different?

This isn't just a collection of static HTML pages.

The project follows a full-stack architecture:

```text
                    🕷️ SPIDER-MAN PORTFOLIO
                              │
               ┌──────────────┴──────────────┐
               │                             │
          🕸️ FRONTEND                    ⚙️ BACKEND
               │                             │
        React + Vite                  Node.js + Express
               │                             │
        Framer Motion                 REST API
               │                             │
             Axios                         │
               │                             │
               └──────────────┬──────────────┘
                              │
                         🍃 MongoDB
```

---

## ✨ Features

### 🎨 Frontend

* 🕷️ Spider-Man inspired UI
* ⚡ React-based component architecture
* 🎬 Smooth animations with Framer Motion
* 🧭 Client-side routing with React Router
* 📱 Responsive design
* 🧩 Reusable components
* 🎨 Modern visual effects
* 🔗 API communication using Axios
* 🕸️ Spider-Man themed branding and experience

### ⚙️ Backend

* 🚀 Node.js + Express REST API
* 🍃 MongoDB database integration
* 📬 Contact form API
* 🔐 Environment variable configuration
* 🌐 CORS configuration
* 🩺 API health-check endpoint
* 🗂️ Separation of routes, controllers, models and configuration

---

## 🛠️ Tech Stack

### Frontend

| Technology    | Purpose                     |
| ------------- | --------------------------- |
| React         | UI development              |
| Vite          | Development & build tooling |
| Axios         | HTTP/API communication      |
| React Router  | Client-side routing         |
| Framer Motion | Animations                  |
| Lucide React  | Icons                       |
| React Icons   | Icon library                |
| JavaScript    | Application logic           |

### Backend

| Technology | Purpose                    |
| ---------- | -------------------------- |
| Node.js    | Runtime                    |
| Express.js | REST API                   |
| MongoDB    | Database                   |
| Mongoose   | MongoDB ODM                |
| CORS       | Cross-origin communication |
| dotenv     | Environment configuration  |
| Nodemon    | Development server         |

---

## 📂 Project Structure

```text
spiderman-portfolio/
│
├── client/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── ...
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── eslint.config.js
│
├── server/
│   │
│   ├── config/
│   │   ├── db.js
│   │   └── ...
│   │
│   ├── controllers/
│   │
│   ├── models/
│   │
│   ├── routes/
│   │   └── contactRoutes.js
│   │
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

The repository is structured with independent `client` and `server` applications, with the backend organized into configuration, controllers, models and routes.

---

# 🚀 Getting Started

## Prerequisites

Make sure you have installed:

* [Node.js](https://nodejs.org/)
* npm
* MongoDB
* Git

---

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/2003-mnvk/spiderman-portfolio.git
```

Navigate into the project:

```bash
cd spiderman-portfolio
```

---

# 🕸️ Frontend Setup

Open a terminal inside the project directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The Vite development server will provide the local URL in the terminal.

The frontend currently uses Vite with React and includes development, build, lint and preview scripts.

---

# ⚙️ Backend Setup

Open another terminal:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the development server:

```bash
npm run dev
```

Or run the production-style server:

```bash
npm start
```

The backend runs on Express and uses MongoDB through Mongoose.

---

# 🔌 API

The backend currently exposes a health-check endpoint:

```http
GET /
```

Response:

```json
{
  "message": "Web-Slinger API is running 🕷️"
}
```

The contact functionality is exposed through:

```http
/api/contact
```

The Express server mounts the contact routes under `/api/contact` and connects to MongoDB during startup.

---

# 🧠 Architecture

The application follows a simple full-stack separation:

```text
┌─────────────────────────────┐
│          Browser            │
│                             │
│      React Application       │
│          + Vite             │
└──────────────┬──────────────┘
               │
               │ HTTP / Axios
               ▼
┌─────────────────────────────┐
│       Express Server        │
│                             │
│        REST API             │
│                             │
│  Routes → Controllers       │
│              ↓              │
│           Models            │
└──────────────┬──────────────┘
               │
               │ Mongoose
               ▼
┌─────────────────────────────┐
│           MongoDB           │
└─────────────────────────────┘
```

---

# 🕷️ Development Philosophy

Spider-Man is more than the visual inspiration for this project.

The idea behind the portfolio is simple:

> **Anyone can wear the mask.**

For me, development is about learning continuously, solving problems, taking responsibility for the software I build, and improving with every project.

Every bug is another villain.

Every feature is another web.

Every solution is another step forward.

---

# 📈 Future Improvements

The portfolio is an evolving project.

Planned improvements may include:

* 🕸️ More Spider-Man themed interactions
* 🎬 Advanced animations
* 📊 More dynamic portfolio content
* 🔐 Improved backend validation
* 🛡️ Better API security
* 🗄️ Expanded MongoDB functionality
* 📬 Enhanced contact management
* 🚀 Production deployment improvements
* 📱 Further mobile optimization

---

# 🌐 Live Demo

🕷️ **Portfolio:**
https://spiderman-portfolio-beta.vercel.app/

💻 **Source Code:**
https://github.com/2003-mnvk/spiderman-portfolio

---

# 👨‍💻 Author

## Karthikeya MNV

Full-stack developer focused on building applications, learning modern technologies, and turning ideas into real-world projects.

### Technologies I Work With

```text
JavaScript
React
Node.js
Express.js
MongoDB
REST APIs
Git & GitHub
```

---

# ⭐ Support

If you like the project, consider giving the repository a ⭐ **Star**.

It helps motivate me to keep improving the project and building more.

---

<div align="center">

## 🕷️ With great power comes great responsibility.

**Built with ❤️, JavaScript & a little Spider-Sense.**

</div>
