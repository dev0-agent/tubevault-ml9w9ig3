# TubeVault

> Your personal, local-first YouTube knowledge base.

TubeVault is a bookmarking tool for power users who want to take notes on YouTube videos without relying on external services. It allows you to save videos, annotate specific timestamps, and organize your learning library—all stored locally in your browser.

## Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS + shadcn/ui
- **State Management:** Zustand (persisted to LocalStorage)
- **Video Integration:** YouTube IFrame API
- **Icons:** Lucide React

## Features

- 📂 **Local-First:** No database, no login. Your data lives in your browser.
- 📌 **Timestamped Notes:** Click a note to instantly jump to that moment in the video.
- 🏷️ **Tagging System:** Organize videos by topic or category.
- 🔍 **Search:** Quickly find videos by title or note content.
- 💾 **Backup:** Export and Import your library as JSON to keep your data safe.

## Getting Started

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd tubevault
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open your browser:**
    Navigate to `http://localhost:5173` to start building your vault.

## Documentation

- [Task List](./TASKLIST.md): Tracking development progress.
- [Learnings](./LEARNINGS.md): Notes on technical decisions and challenges.
- [Rules](./.dev0/RULES.md): AI coding guidelines.