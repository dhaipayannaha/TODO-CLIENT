# 📝 Todo Client

### A Modern Full-Stack Task & Team Management Application

---

## 🚀 Project Overview

**Todo Client** is a modern React-based task management application designed to help teams organize work, monitor productivity, track working hours, and manage project assignments efficiently.

Built with **React, TypeScript, Vite, Tailwind CSS, and DaisyUI**, the application provides a clean and intuitive interface for managing tasks throughout their lifecycle.

> ✨ Designed for productivity, collaboration, and efficient team workflow management.

---

## ✨ Key Features

### 📋 Task Management

* Create tasks with employee details, project assignments, dates, and Job IDs
* Edit individual or multiple tasks simultaneously
* Permanently delete tasks
* Move tasks to History (Soft Delete)
* Restore tasks from History

### 🔄 Workflow Tracking

* Move tasks between **Pending** and **Working** states
* Record work start and end times
* Track complete work session history
* Support bulk status updates

### ⏱️ Time & Performance Monitoring

* Calculate total working time automatically
* Track employee achievements through points
* Monitor individual productivity metrics

### 🔍 Search & Filtering

* Search tasks by employee name
* Filter tasks by date, project, or job ID
* Quickly locate and manage specific records

### 📦 Bulk Operations

* Select/Deselect all tasks
* Bulk delete tasks
* Bulk move tasks to Working status
* Bulk edit selected tasks

### 🛣️ Application Routes

| Route        | Description                                  |
| ------------ | -------------------------------------------- |
| `/`          | Dashboard showing Pending and Working tasks  |
| `/history`   | View and manage archived tasks               |
| `/users/:id` | Employee details and performance information |

### 💾 Local Storage Integration

* Stores Pending and Working task counts locally
* Improves user experience and performance

---

## 🛠️ Tech Stack

| Category         | Technology                  |
| ---------------- | --------------------------- |
| ⚛️ Frontend      | React 19                    |
| 🔷 Language      | TypeScript 5.9              |
| ⚡ Build Tool     | Vite 7                      |
| 🎨 Styling       | Tailwind CSS v4             |
| 🌼 UI Components | DaisyUI                     |
| 🛣️ Routing      | React Router v7             |
| 🔔 Notifications | SweetAlert2, React Toastify |
| 🎯 Icons         | Lucide React                |

---

## 📦 Dependencies

### Production Dependencies

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router": "^7.13.0",
  "tailwindcss": "^4.1.18",
  "@tailwindcss/vite": "^4.1.18",
  "lucide-react": "^0.563.0",
  "sweetalert2": "^11.26.18",
  "react-toastify": "^11.0.5",
  "@radix-ui/react-slot": "^1.2.4",
  "class-variance-authority": "^0.7.1",
  "clsx": "^2.1.1",
  "tailwind-merge": "^3.4.0"
}
```

### Development Dependencies

```json
{
  "vite": "^7.2.4",
  "typescript": "~5.9.3",
  "@vitejs/plugin-react": "^5.1.1",
  "daisyui": "^5.5.17",
  "tw-animate-css": "^1.4.0",
  "eslint": "^9.39.1",
  "typescript-eslint": "^8.46.4"
}
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure the following tools are installed:

* Node.js v18+
* npm v9+
* Git

### Installation

```bash
git clone https://github.com/your-username/TODO-CLIENT-main.git

cd TODO-CLIENT-main

npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_URL=https://todo-server-six-delta.vercel.app/users
```

### Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

### Available Commands

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## 📁 Project Structure

```text
TODO-CLIENT-main/
├── public/
├── src/
│   ├── assets/          # Static assets
│   ├── components/
│   │   ├── section/     # Core application sections
│   │   ├── ui/          # Reusable UI components
│   │   └── localstorage/
│   ├── layouts/         # Root layouts
│   ├── pages/           # Route pages
│   ├── router/          # Routing configuration
│   ├── shared/          # Shared components
│   ├── store/           # Context API & state management
│   └── types/           # TypeScript definitions
├── .env
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🔗 Links

* 🌐 **Live Demo:** [Your Live URL Here](https://spectacular-sable-b04bd8.netlify.app/)
* ⚙️ **Backend API:** https://todo-server-six-delta.vercel.app/users

---

## 👨‍💻 Author

**Dhaipayan Naha**

* GitHub: https://github.com/dhaipayannaha

---

## 📄 License

This project is licensed under the **MIT License**.

---

### ❤️ Built with React, TypeScript, Vite, and a passion for creating productive team workflows.
