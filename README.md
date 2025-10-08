# BizScout Frontend Dashboard

A modern React dashboard for monitoring real-time API responses and user interactions from the BizScout backend service.

## Features

- 📊 **Real-time Dashboard**: Live monitoring of API responses with automatic updates
- 📱 **Responsive Design**: Mobile-friendly interface that works on all devices
- 🚀 **Modern Tech Stack**: Built with React 19, TypeScript, and Vite
- 🎨 **Ant Design**: Beautiful and consistent UI components
- 🔄 **Real-time Updates**: WebSocket integration for instant data updates
- 📈 **Data Visualization**: Tabular data display with pagination and filtering
- 💾 **State Management**: Redux Toolkit with RTK Query for efficient data fetching

## Tech Stack

- **React 19** with TypeScript
- **Vite** for fast development and building
- **Ant Design** for UI components
- **SCSS** for styling
- **Redux Toolkit** + **RTK Query** for state management and data fetching
- **Socket.IO Client** for real-time communication

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- BizScout backend server running

### Installation

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

```bash
# Edit the .env file with your backend server URL
VITE_API_BASE_URL=http://localhost:3000/api
VITE_SOCKET_URL=http://localhost:3000
```

3. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## Real-time Features

- **Socket Connection**: Automatically connects to the backend WebSocket
- **Live Updates**: Table refreshes when new data arrives
- **Connection Status**: Visual indicator showing connection state

## Backend Integration

This frontend works with the BizScout backend API and expects:

1. **REST API** at `/api/data` with pagination support
2. **WebSocket** connection for real-time updates
3. **CORS** enabled for the frontend domain

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x"
import reactDom from "eslint-plugin-react-dom"

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
