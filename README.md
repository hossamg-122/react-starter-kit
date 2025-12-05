# React Starter Kit

<div align="center">
  <h3>Modern React Application Boilerplate</h3>
  <p>Production-ready starter template with TypeScript, TanStack Router, and Tailwind CSS</p>
</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Development](#-development)
- [Architecture](#-architecture)
- [Contributing](#-contributing)
- [Scripts](#-scripts)

---

## 🎯 Overview

A comprehensive React starter kit built with modern web technologies and best practices. This template provides a solid foundation for building scalable, maintainable, and performant web applications with TypeScript, featuring authentication, internationalization, and a modular architecture.

### Key Highlights

- ⚡️ **Lightning Fast** - Powered by Vite and React 19
- 🔒 **Secure** - JWT-based authentication with automatic token refresh
- 🌐 **Multilingual** - i18next integration with RTL support
- 📱 **Responsive** - Mobile-first design with adaptive layouts
- ♿️ **Accessible** - WCAG compliant components from Radix UI
- 🎨 **Customizable** - Tailwind CSS v4 for rapid UI development
- 📊 **Data-Driven** - Reusable DataTable component with advanced features
- 🔄 **Real-Time** - Optimistic updates with TanStack Query

---

## 🛠 Tech Stack

### Core

- **[React 19.2](https://react.dev/)** - UI library with concurrent features
- **[TypeScript 5.9](https://www.typescriptlang.org/)** - Type-safe development
- **[Vite 7.2](https://vite.dev/)** - Next-generation build tool
- **[React Compiler](https://react.dev/learn/react-compiler)** - Automatic optimization

### Routing & State

- **[TanStack Router](https://tanstack.com/router)** - Type-safe file-based routing
- **[TanStack Query](https://tanstack.com/query)** - Powerful data synchronization
- **[TanStack Table](https://tanstack.com/table)** - Headless table solution

### UI & Styling

- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first CSS
- **[Radix UI](https://www.radix-ui.com/)** - Accessible component primitives
- **[Lucide Icons](https://lucide.dev/)** - Beautiful icon library
- **[CVA](https://cva.style/)** - Component variant management
- **[Sonner](https://sonner.emilkowal.ski/)** - Toast notifications

### Forms & Validation

- **[React Hook Form](https://react-hook-form.com/)** - Performant forms
- **[Zod](https://zod.dev/)** - TypeScript-first validation
- **FormEngine** - Custom dynamic form builder that renders forms from field configurations

### Data Management

- **DataTable** - Reusable table component built on TanStack Table with:
  - Column sorting and filtering
  - Pagination controls
  - Column visibility toggling
  - Row selection
  - Server-side data handling

### Internationalization

- **[i18next](https://www.i18next.com/)** - i18n framework
- **[react-i18next](https://react.i18next.com/)** - React integration

### Development Tools

- **[ESLint](https://eslint.org/)** - Code linting
- **[Prettier](https://prettier.io/)** - Code formatting
- **[Husky](https://typicode.github.io/husky/)** - Git hooks
- **[Commitlint](https://commitlint.js.org/)** - Commit message validation

---

## ✨ Features

### Authentication & Authorization

- 🔐 JWT-based authentication system
- 🔄 Automatic token refresh mechanism
- 🛡️ Protected routes with auth guards
- 👤 User profile management
- 🌍 Language preference synchronization
- 🔒 HTTP-only cookie storage for tokens

### UI Components

- 🎨 **Pre-built UI Library** - Comprehensive component collection based on Radix UI
- 📊 **DataTable** - Reusable table component with:
  - Column sorting and filtering
  - Pagination controls
  - Column visibility toggling
  - Row selection
  - Server-side data handling
- 📝 **FormEngine** - Dynamic form builder that:
  - Renders forms from field configurations
  - Built-in validation with Zod
  - Multiple field types (text, select, date, checkbox, etc.)
  - Type-safe form handling

### Internationalization

- 🌐 Multi-language support with i18next
- 🔄 RTL (Right-to-Left) layout support
- 🎯 Type-safe translations
- 💾 Language preference persistence

### Developer Experience

- 🚀 Hot Module Replacement (HMR) with Vite
- 🔍 Type-safe routing with TanStack Router
- 📦 Automatic code splitting
- 🎨 Tailwind CSS v4 with IntelliSense
- 🔧 ESLint and Prettier pre-configured
- 🪝 Git hooks with Husky and Commitlint
- 🧪 Ready for testing framework integration

### Performance & Optimization

- ⚡️ React Compiler for automatic optimization
- 📡 Smart data fetching and caching with TanStack Query
- 🔄 Optimistic UI updates
- 📦 Bundle size optimization
- 🎯 Code splitting and lazy loading

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 or **yarn** >= 1.22.0
- **Git**

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repository-url>
   cd react-starter-kit
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```bash
   cp .env.example .env
   ```

   Update the variables:

   ```env
   VITE_API_BASE_URL=https://api.example.com/v1/
   VITE_ENV=development
   ```

4. **Start development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

   The application will be available at `http://localhost:5173`

### Build for Production

```bash
yarn build
```

Preview production build:

```bash
yarn preview
```

---

## 📁 Project Structure

```
react-starter-kit/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images, fonts, etc.
│   ├── components/        # Shared components
│   │   ├── ui/           # Base UI components (Radix wrappers)
│   │   ├── app-side-bar/ # Navigation sidebar
│   │   ├── data-table/   # Reusable DataTable component (TanStack Table)
│   │   ├── form-engine/  # FormEngine - Dynamic form builder
│   │   └── skeletons/    # Loading states
│   ├── modules/          # Feature modules (domain-driven)
│   │   └── auth/        # Authentication module
│   │       ├── api/     # Auth API calls
│   │       ├── components/  # Auth-specific components
│   │       └── pages/   # Auth pages (login, etc.)
│   ├── routes/           # File-based routing
│   │   ├── __root.tsx   # Root layout
│   │   ├── _auth/       # Public routes (login, register)
│   │   └── _authenticated/  # Protected routes
│   ├── providers/        # React context providers
│   │   ├── AuthProvider.tsx    # Authentication state
│   │   ├── QueryProvider.tsx   # TanStack Query setup
│   │   └── RouterProvider.tsx  # TanStack Router setup
│   ├── lib/              # Utilities & configurations
│   │   ├── api/         # API client & types
│   │   ├── i18n/        # Internationalization setup
│   │   ├── logger/      # Logging utility
│   │   └── utils.ts     # Helper functions
│   ├── hooks/            # Custom React hooks
│   ├── constants/        # App-wide constants
│   ├── types/            # TypeScript type definitions
│   ├── App.tsx           # App component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── .env.example          # Environment variables template
├── components.json       # shadcn/ui configuration
├── commitlint.config.js  # Commit message rules
├── eslint.config.js      # ESLint configuration
├── package.json          # Dependencies & scripts
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
└── README.md
```

### Module Structure

Each feature module follows this pattern:

```
modules/feature-name/
├── api/              # API calls and endpoints
├── components/       # Feature-specific components
├── hooks/            # Feature-specific hooks
├── pages/            # Page components
├── types/            # TypeScript types
├── utils/            # Helper functions
└── index.ts          # Public exports
```

### Key Directories

- **`components/ui/`** - Base UI components built with Radix UI primitives
- **`components/data-table/`** - Reusable table component with sorting, filtering, and pagination
- **`components/form-engine/`** - Dynamic form builder with validation
- **`routes/`** - TanStack Router file-based routing
- **`modules/`** - Feature-based organization for scalability
- **`lib/`** - Shared utilities, API client, and configurations

---

## 💻 Development

### Coding Standards

#### TypeScript

- Use **strict mode**
- Define explicit return types for functions
- Use **interfaces** for object shapes
- Use **type** for unions and complex types

#### React

- Use **functional components** with hooks
- Extract complex logic into **custom hooks**
- Use **React Compiler** for automatic optimization
- Keep components small and focused (< 200 lines)

#### Forms & Tables

- Use **FormEngine** for all form implementations
  - Define forms using field configuration arrays
  - Leverage built-in validation with Zod schemas
  - Auto-generates form UI from configuration
- Use **DataTable** component for all tabular data
  - Built on TanStack Table for optimal performance
  - Supports server-side pagination, sorting, and filtering
  - Consistent UX across all tables in the application

#### Styling

- Use **Tailwind CSS** utility classes
- Follow **mobile-first** approach
- Use **CVA** for component variants
- Keep custom CSS minimal

#### File Naming

- **Components**: PascalCase (e.g., `UserProfile.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useAuth.ts`)
- **Utils**: camelCase (e.g., `formatDate.ts`)
- **Types**: PascalCase with `I` prefix for interfaces (e.g., `IUser`)

### Git Workflow

1. **Create a feature branch**

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make changes and commit**

   We use [Conventional Commits](https://www.conventionalcommits.org/):

   ```bash
   git commit -m "feat: add user profile page"
   git commit -m "fix: resolve table sorting issue"
   git commit -m "docs: update README"
   ```

   Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

3. **Push and create PR**

   ```bash
   git push origin feature/your-feature-name
   ```

### Code Quality Tools

#### Linting

```bash
yarn lint
```

#### Formatting

```bash
yarn format
```

#### Type Checking

```bash
yarn type-check
```

---

## 🏗 Architecture

### Authentication Flow

```
┌─────────────┐
│   Login     │
└──────┬──────┘
       │
       ▼
┌─────────────────────────┐
│  POST /auth/login       │
│  Returns: accessToken   │
│           refreshToken  │
└──────┬──────────────────┘
       │
       ▼
┌─────────────────────────┐
│  Store tokens in        │
│  HTTP-only cookies      │
└──────┬──────────────────┘
       │
       ▼
┌─────────────────────────┐
│  Fetch user profile     │
│  GET /me                │
└──────┬──────────────────┘
       │
       ▼
┌─────────────────────────┐
│  Update React Query     │
│  cache & localStorage   │
└──────┬──────────────────┘
       │
       ▼
┌─────────────────────────┐
│  Redirect to dashboard  │
└─────────────────────────┘
```

### API Request Flow

```
┌──────────────────┐
│  Component       │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  TanStack Query  │
│  (useQuery/      │
│   useMutation)   │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  API Client      │
│  (Axios)         │
└────────┬─────────┘
         │
         ▼
┌──────────────────────────┐
│  Request Interceptor     │
│  - Add Bearer token      │
│  - Add headers           │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────┐
│  Backend API     │
└────────┬─────────┘
         │
         ▼
┌──────────────────────────┐
│  Response Interceptor    │
│  - Handle 401            │
│  - Refresh token         │
│  - Retry request         │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────┐
│  Update Cache    │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  Re-render UI    │
└──────────────────┘
```

### State Management Strategy

- **Server State**: TanStack Query (API data, caching)
- **Auth State**: React Context + localStorage
- **UI State**: React useState/useReducer
- **Form State**: React Hook Form
- **Route State**: TanStack Router (search params)

---

## 🤝 Contributing

### Development Workflow

1. **Pick an issue** or create a new one
2. **Fork** the repository
3. **Create a branch** from `main`
4. **Make your changes**
5. **Write tests** if applicable
6. **Run linting** and fix issues
7. **Commit** with conventional commit messages
8. **Push** to your fork
9. **Create a Pull Request**

### Pull Request Guidelines

- Keep PRs focused and small
- Update documentation if needed
- Add screenshots for UI changes
- Ensure all checks pass
- Request review from maintainers

### Code Review Process

1. Automated checks (linting, type checking)
2. Manual code review
3. Testing in development environment
4. Approval from 2+ maintainers
5. Merge to main

---

## 📜 Scripts

| Command           | Description               |
| ----------------- | ------------------------- |
| `yarn dev`        | Start development server  |
| `yarn build`      | Build for production      |
| `yarn preview`    | Preview production build  |
| `yarn lint`       | Run ESLint                |
| `yarn format`     | Format code with Prettier |
| `yarn type-check` | Check TypeScript types    |
| `yarn devtools`   | Open React DevTools       |

---

## 📄 Environment Variables

| Variable            | Description          | Example                                |
| ------------------- | -------------------- | -------------------------------------- |
| `VITE_API_BASE_URL` | Backend API base URL | `https://api.example.com/v1/`          |
| `VITE_ENV`          | Environment name     | `development`, `staging`, `production` |

---

## 🔒 Security

- **No sensitive data** in environment variables
- **HTTP-only cookies** for authentication tokens
- **CORS** configured on backend
- **XSS protection** via React's built-in escaping
- **CSRF protection** via SameSite cookies
- **Secure token refresh** mechanism

---

## 🚀 Deployment

This starter kit can be deployed to various platforms:

### Vercel

```bash
npm run build
vercel --prod
```

### Netlify

```bash
npm run build
netlify deploy --prod
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

---

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TanStack Query Guide](https://tanstack.com/query/latest/docs/framework/react/overview)
- [TanStack Router Guide](https://tanstack.com/router/latest/docs/framework/react/overview)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Primitives](https://www.radix-ui.com/primitives)
- [Vite Guide](https://vite.dev/guide/)

---

## 📝 License

MIT License - feel free to use this starter kit for your projects.

---

<div align="center">
  <p>Built with ❤️ for the React community</p>
</div>
