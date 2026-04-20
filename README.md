# SyntaxSpace

**A modern, cloud-synced web development IDE playground.**

SyntaxSpace is a powerful web-based Integrated Development Environment (IDE) that lets you write HTML, CSS, and JavaScript directly in your browser. With incredibly fast live previews, integrated console output handling, and a sophisticated CodePen-inspired UI, developers can rapidly build and test web iterations.

![Welcome to SyntaxSpace](./public/auth-bg.png)

## Features
- **Live Split-Pane Workspace:** Effortlessly edit multiple languages simultaneously with a responsive, draggable interface.
- **Monaco Editor Integration:** Enjoy a true VS Code-like coding experience with intelligent syntax highlighting and autocomplete.
- **Live Preview & Device Simulation:** Watch your application render instantly on Desktop, Tablet, and Mobile simulated viewports without refreshing.
- **Embedded Console:** Instantly capture, format, and debug application output with the embedded logic console.
- **Cloud Synchronization:** Secure and persistent database storage powered by Supabase. Your workspaces are auto-saved seamlessly.
- **Dynamic Theming:** Deeply integrated professional dark and crisp light themes.

## Tech Stack
- **Framework:** React 18
- **Styling:** Tailwind CSS V4
- **Editor:** @monaco-editor/react
- **Routing:** React Router DOM
- **Backend/DB:** Supabase
- **Icons:** Lucide React

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.
You will also need a free [Supabase](https://supabase.com/) project to handle Authentication and Database storage.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/SyntaxSpace.git
   cd SyntaxSpace
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root of the project and supply your active Supabase connection credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Initialize Database**
   Log into your Supabase project's SQL editor and execute the provided table schema located within the project repository (`supabase_schema.sql`).

5. **Start the Development Server**
   ```bash
   npm run dev
   ```

6. **Open the Application**
   Navigate to `http://localhost:5173` in your web browser.

## Built For Professionals
SyntaxSpace was meticulously engineered with performance and aesthetics in mind. It eliminates the boilerplate of spinning up generic local development servers by providing an instant, cloud-ready canvas for prototyping front-end concepts.
