# Mic Ramen

Welcome to the Mic Ramen e-commerce storefront! This is a modern, fast, and interactive web application built with Next.js.

## 🌟 Features

*   **Blazing Fast Navigation:** Built with Next.js App Router for a seamless user experience.
*   **Interactive UI:** Rich animations and transitions powered by Framer Motion.
*   **State Management:** Centralized cart management with Zustand.
*   **Fully Responsive:** Designed to work beautifully on all devices.
*   **3D Product Showcase:** Includes an interactive 3D manga-style scrolling experience for showcasing products, built with Three.js.

## 🚀 Tech Stack

*   **Framework:** [Next.js](https://nextjs.org/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components:** [shadcn/ui](https://ui.shadcn.com/) & [Radix UI](https://www.radix-ui.com/)
*   **State Management:** [Zustand](https://zustand-demo.pmnd.rs/)
*   **3D Rendering:** [Three.js](https://threejs.org/)
*   **Animations:** [Framer Motion](https://www.framer.com/motion/)

## 📦 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

*   [Node.js](https://nodejs.org/en/) (v20 or later recommended)
*   [pnpm](https://pnpm.io/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/micramen.git
    cd micramen
    ```

2.  **Install dependencies:**
    ```bash
    pnpm install
    ```

### Running the Development Server

Start the development server with the following command:
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 🏗️ Project Structure

```
micramen/
├── public/              # Static assets (images, fonts, etc.)
├── src/
│   ├── app/             # Next.js App Router pages and layouts
│   ├── assets/          # SVG assets
│   ├── components/      # Reusable React components (UI, custom, etc.)
│   ├── lib/             # Utility functions
│   ├── store/           # Zustand state management stores
│   ├── types/           # TypeScript type definitions
├── .env.example         # Example environment variables
├── next.config.ts       # Next.js configuration
├── package.json         # Project dependencies and scripts
└── tsconfig.json        # TypeScript configuration
```