# RAG Chat Frontend

This is a **React + Vite frontend** for a Retrieval-Augmented Generation (RAG) chat application. It provides a user-friendly chat interface to communicate with an AI assistant that uses a backend to retrieve contextual information from a Qdrant vector database and embeddings from Jina.

The frontend uses **SCSS for styling**, displays chat history, handles session management, and shows AI responses in a typed-out style.

---

## 🗂 Folder Structure
rag-frontend/
├─ src/
│ ├─ api/
│ │ └─ api.js # Axios API calls to backend
│ ├─ components/
│ │ ├─ Header.jsx # Chat header with reset session button
│ │ ├─ ChatMessages.jsx # Displays user and bot messages
│ │ └─ ChatInput.jsx # Input box for new messages
│ ├─ pages/
│ │ └─ ChatPage.jsx # Main chat page
│ ├─ App.jsx # Root app component
│ ├─ App.scss # SCSS styling
│ └─ main.jsx # Vite entry point
├─ package.json
└─ .env # Environment variables (optional)

## ⚙️ Features

- **Session Management:** Create and reset chat sessions.
- **Message Display:** Shows both user and bot messages.
- **Typed-Out Bot Response:** AI responses appear progressively like typing.
- **Responsive Design:** Works on desktop and mobile.
- **SCSS Styling:** Modern, clean UI with color-coded messages.
- **Integration Ready:** Works with backend endpoints for RAG retrieval.

---

## 🛠 Installation

1. Clone the repository:

```bash
git clone https://github.com/Loges2108/rag-frontend.git
cd rag-frontend
npm install
