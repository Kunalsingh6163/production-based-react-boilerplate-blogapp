# Production-Based React Boilerplate

A scalable, maintainable, and production-oriented React boilerplate built with **React, TypeScript, Vite, Axios, Vitest, and React Testing Library**.

This project demonstrates a structured approach to building modern React applications using feature-based architecture, reusable components, custom hooks, centralized API services, TypeScript interfaces, and automated testing.

The objective is to establish a clean and reusable foundation that developers can extend when building real-world frontend applications.

## 🚀 Live Application

**Live Demo:** [Production-Based React Boilerplate](https://production-based-react-boilerplate-seven.vercel.app/)

**GitHub Repository:** [production-based-react-boilerplate-blogapp](https://github.com/Kunalsingh6163/production-based-react-boilerplate-blogapp)

---

## 📌 Project Overview

This boilerplate follows industry-oriented frontend development practices with a focus on:

- Clean and maintainable code architecture.
- Feature-based folder organization.
- Reusable UI components.
- Type-safe development using TypeScript.
- Centralized API configuration using Axios.
- Separation of API services and UI logic.
- Custom React hooks for reusable business logic.
- Unit testing and component testing.
- Production build optimization.
- Continuous deployment through Vercel and GitHub integration.

It can be used as a starting point for applications such as dashboards, admin panels, blog platforms, SaaS products, and other React-based projects.

## 🛠️ Technology Stack

| Technology            | Purpose                                  |
| --------------------- | ---------------------------------------- |
| React                 | Component-based UI development           |
| TypeScript            | Static typing and type safety            |
| Vite                  | Development server and build tooling     |
| Axios                 | HTTP client and API integration          |
| React Hooks           | State management and component lifecycle |
| CSS Modules           | Component-scoped styling                 |
| Vitest                | Unit testing framework                   |
| React Testing Library | Component and hook testing               |
| Jest DOM              | DOM testing assertions                   |
| Vercel                | Production deployment                    |
| Git & GitHub          | Version control and source management    |

## 📂 Project Folder Structure

The application follows a feature-based architecture to keep related functionality organized and maintainable.

```text
production-based-react-boilerplate-blogapp/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   └── common/
│   │       ├── Loader.tsx
│   │       ├── ErrorMessage.tsx
│   │       └── inputfield/
│   │           └── InputField.tsx
│   │
│   ├── features/
│   │   └── posts/
│   │       │
│   │       ├── components/
│   │       │   ├── PostList.tsx
│   │       │   ├── PostList.test.tsx
│   │       │   └── Postlist.module.css
│   │       │
│   │       ├── hooks/
│   │       │   ├── usePost.ts
│   │       │   └── usePost.test.ts
│   │       │
│   │       ├── services/
│   │       │   ├── PostService.ts
│   │       │   └── PostService.test.ts
│   │       │
│   │       └── types/
│   │           └── Post.type.ts
│   │
│   ├── lib/
│   │   └── axios.ts
│   │
│   ├── test/
│   │   └── setup.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

_Note: The folder structure represents the intended architecture. Adjust individual filenames if your repository uses different names._

## 🏗️ Application Architecture

The application uses a layered, feature-oriented approach to separate UI rendering, API communication, and business logic.

### 1. Components Layer

**Location:** `src/components/` and `src/features/posts/components/`

Responsible for rendering the user interface.

Examples:

- Reusable input fields.
- Loader components.
- Error message components.
- Post list components.

The goal is to keep components reusable, focused, and easy to test.

### 2. Custom Hooks Layer

**Location:** `src/features/posts/hooks/`

Custom hooks encapsulate reusable React logic and manage component state.

Example: `usePost.ts`

Responsibilities:

- Fetch posts through the service layer.
- Manage loading state.
- Manage API error state.
- Store the retrieved posts.
- Expose state and data to components.

This keeps API-related logic out of UI components.

### 3. Services Layer

**Location:** `src/features/posts/services/`

Responsible for handling API communication.

Example: `PostService.ts`

Responsibilities:

- Define API request functions.
- Handle HTTP requests through Axios.
- Return structured API response data.
- Keep API communication separate from components and hooks.

### 4. Types Layer

**Location:** `src/features/posts/types/`

Contains TypeScript interfaces and type definitions.

Example: `Post.type.ts`

```typescript
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
```

Benefits:

- Type-safe API responses.
- Better code completion.
- Improved maintainability.
- Reduced runtime-related type mistakes.

### 5. API Configuration Layer

**Location:** `src/lib/axios.ts`

Provides a centralized Axios instance.

Responsibilities:

- Configure the API base URL.
- Set request timeout.
- Define default HTTP headers.
- Provide a reusable HTTP client.

Environment variables are used to configure the API endpoint for different environments.

## 🔄 API Integration Flow

The application follows a clear data flow:

```text
PostList Component
       |
       v
   usePost Hook
       |
       v
   PostService
       |
       v
   Axios Instance
       |
       v
    Backend API
       |
       v
   API Response
       |
       v
  Update Hook State
       |
       v
 Render UI
```

This separation makes the application easier to maintain, debug, extend, and test.

## 🧪 Testing Strategy

Testing is an important part of this boilerplate.

The project uses Vitest and React Testing Library to validate the functionality of services, custom hooks, and React components.

### Testing Technologies

- **Vitest:** Fast unit testing framework designed to work with Vite.
- **React Testing Library:** Tests React components from the user's perspective.
- **Jest DOM:** Provides useful DOM assertions.
- **Mock Functions:** Simulate API responses and isolate application logic.

### Test Coverage by Layer

| Test File             | Testing Responsibility             |
| --------------------- | ---------------------------------- |
| `PostService.test.ts` | API service functionality          |
| `usePost.test.ts`     | Custom hook state and API behavior |
| `PostList.test.tsx`   | Component rendering and UI states  |

### Test Scenarios Implemented

**PostService Tests**

- Verify that the posts API is called.
- Verify that API response data is returned correctly.

**Custom Hook Tests**

- Verify initial loading state.
- Verify successful API response.
- Verify API error handling.
- Verify loading and error state updates.

**Component Tests**

- Verify loading message rendering.
- Verify error message rendering.
- Verify successful post rendering.

### Run Tests

Run tests in watch mode:

```bash
npm run test
```

Run tests once:

```bash
npm run test:run
```

Run tests with coverage:

```bash
npm run test:coverage
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js (LTS version recommended).
- npm.
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/Kunalsingh6163/production-based-react-boilerplate-blogapp.git
```

### 2. Navigate to the Project

```bash
cd production-based-react-boilerplate-blogapp
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

```env
VITE_API_BASE_URL=https://jsonplaceholder.typicode.com
```

Replace the URL with your actual backend API endpoint when integrating another backend.

**Important:** Variables prefixed with `VITE_` are exposed to the browser. Never store private API keys, passwords, or server secrets in them.

### 5. Start Development Server

```bash
npm run dev
```

The application will be available at the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## 📦 Available NPM Scripts

| Command                 | Description                                         |
| ----------------------- | --------------------------------------------------- |
| `npm run dev`           | Starts the development server                       |
| `npm run build`         | Runs TypeScript checks and creates production build |
| `npm run preview`       | Previews the production build locally               |
| `npm run test`          | Starts Vitest in watch mode                         |
| `npm run test:run`      | Runs all tests once                                 |
| `npm run test:coverage` | Generates test coverage report                      |

## 🚀 Production Build

To create an optimized production build:

```bash
npm run build
```

Vite generates the production-ready application inside the `dist/` directory.

To preview the generated build locally:

```bash
npm run preview
```

## ☁️ Deployment and CI/CD

The application is deployed using Vercel with GitHub integration.

**Deployment platform:** Vercel

**Production URL:** [https://production-based-react-boilerplate-seven.vercel.app/](https://production-based-react-boilerplate-seven.vercel.app/)

### Deployment Configuration

| Configuration     | Value                               |
| ----------------- | ----------------------------------- |
| Framework         | Vite                                |
| Build Command     | `npm run test:run && npm run build` |
| Output Directory  | `dist`                              |
| Install Command   | `npm install`                       |
| Source Control    | GitHub                              |
| Production Branch | `main`                              |

### Deployment Workflow

1. Develop and test application features locally.
2. Run the unit tests.
3. Verify the production build.
4. Commit and push changes to GitHub.
5. Vercel detects changes in the connected repository.
6. Vercel installs dependencies and executes the configured build command.
7. Successful builds are deployed to the production environment when pushed to the production branch.

Example Git workflow:

```bash
git add .
git commit -m "feat(posts): improve post functionality"
git push origin main
```

## 💡 Key Development Practices

This boilerplate demonstrates the following development practices:

- Feature-based project architecture.
- Separation of concerns.
- Reusable React components.
- Custom hooks for reusable logic.
- Centralized Axios configuration.
- Dedicated API service modules.
- TypeScript interfaces for API data.
- Component-level CSS Modules.
- Unit testing and integration-oriented testing.
- Mocking API calls during tests.
- Environment-based API configuration.
- Production build verification.
- Git-based deployment workflow.

## 🔮 Future Enhancements

The following improvements can be added as the boilerplate evolves:

- [ ] React Router for application routing.
- [ ] TanStack Query for server-state management.
- [ ] Zustand or Redux Toolkit for global state management.
- [ ] React Hook Form and Yup/Zod for form validation.
- [ ] MSW for realistic API mocking.
- [ ] Playwright for end-to-end testing.
- [ ] Axios request and response interceptors.
- [ ] Authentication and authorization.
- [ ] Protected routes.
- [ ] Pagination, filtering, and sorting.
- [ ] ESLint and Prettier configuration.
- [ ] GitHub Actions for pull-request CI checks.
- [ ] Error boundaries and centralized error handling.

## 🎯 Project Goal

The main goal of this project is to build a reusable, scalable, and maintainable React application foundation that follows practical frontend engineering principles.

Rather than placing API calls, state management, and UI rendering into a single component, this boilerplate demonstrates how to organize an application into independent and testable layers.

It provides a foundation for developers who want to move beyond basic React applications and adopt a more structured approach to real-world frontend development.

---

## 👨‍💻 Author

**Kunal Singh**

MERN Stack Developer | React.js | Next.js | Node.js | TypeScript

**Live Application:** [View Project](https://production-based-react-boilerplate-seven.vercel.app/)

**GitHub:** [View Source Code](https://github.com/Kunalsingh6163/production-based-react-boilerplate-blogapp)

---

⭐ If you find this boilerplate useful, consider giving the repository a star!
