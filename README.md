# Komic 📚

**Komic** is a high-performance, modern comic reader built with Next.js 15, Shadcn UI, and Tailwind CSS. It provides a seamless reading experience with a focus on speed, aesthetics, and accessibility.

## ✨ Features

- **🚀 Performance-First**: Built on Next.js 15 with Turbopack and optimized for fast image loading.
- **🔍 Global Search**: A powerful `Cmd+K` (or `Ctrl+K`) search palette to find comics instantly.
- **📖 Intuitive Chapter Viewer**:
  - Continuous vertical layout with lazy-loaded images.
  - Full keyboard control: `ArrowLeft`/`ArrowRight` for navigation, `T` to go to top, `M` for the chapter menu, and `H` to return home.
  - Floating navigation bars for distraction-free reading.
- **🌓 Theme Switching**: Native support for Dark, Light, and System modes.
- **📱 Fully Responsive**: Optimized for desktop, tablet, and mobile devices.
- **🧭 Breadcrumb Navigation**: Never get lost with clear paths to genres and lists.
- **🏎️ Skeleton Everything**: Smooth transitions with high-fidelity loading states.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Hugeicons](https://hugeicons.com/) & [Lucide](https://lucide.dev/)
- **Data Fetching**: [TanStack Query (React Query)](https://tanstack.com/query)
- **State Management**: React Hooks & Axios

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- Bun (recommended) or npm/pnpm

### Installation

1.  **Clone the repository**:
    ```bash
    git clone git@github.com:phinguyen/komic.git
    cd komic
    ```

2.  **Install dependencies**:
    ```bash
    bun install
    # or
    npm install
    ```

3.  **Setup Environment Variables**:
    Copy `env.example` to `.env` and fill in your API endpoints:
    ```bash
    cp env.example .env
    ```

4.  **Run Development Server**:
    ```bash
    bun dev
    # or
    npm run dev
    ```

5.  **Build for Production**:
    ```bash
    bun run build
    ```

## 📜 License

This project's source code is provided as is. Please refer to the repository for licensing information.

---

Built with ❤️ by [Phi Nguyen](https://github.com/phinguyen)
