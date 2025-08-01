# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

Development server with hot reload:
```bash
pnpm dev
```

Build for production:
```bash
pnpm build
```

Run tests:
```bash
pnpm test
```

Code linting and formatting:
```bash
pnpm lint
pnpm format
```

## Architecture Overview

This is a Vue 3 todo list application using local state management (without Pinia store) in the main TodoApp component. The project follows a component-based architecture with clear separation of concerns:

### Key Components Structure

- **TodoApp.vue** - Main container component that manages all state locally using Vue 3 Composition API
  - Manages `todos` array and `filter` state using `ref()`
  - Contains all business logic methods (addTodo, removeTodo, updateTodo, toggleTodo, etc.)
  - Orchestrates child components via props and event handlers

- **TodoInput.vue** - Input field for adding new todos
- **TodoList.vue** - Renders the list of filtered todos
- **TodoItem.vue** - Individual todo item with edit/delete functionality
- **TodoFilter.vue** - Filter buttons (all/active/completed) and clear completed
- **TodoToggleAll.vue** - Toggle all todos complete/incomplete

### State Management Approach

The current implementation uses **local state management** in TodoApp.vue instead of the Pinia store. The Pinia store exists in `src/stores/todoStore.js` but is not currently being used by the TodoApp component.

Two implementations exist:
1. **Active**: Local state in TodoApp.vue (current branch: vitest-to-do-list-without-store)
2. **Available**: Pinia store in `src/stores/todoStore.js` (provides identical functionality)

### Technology Stack

- **Vue 3** with Composition API
- **Vite** for development and build
- **Vitest** for testing (configured with jsdom environment)
- **PrimeVue 4** UI components with Aura theme
- **TailwindCSS** for styling with PrimeUI integration
- **Auto-imports** configured for Vue, Vue Router, Pinia, and Vitest
- **ESLint + Prettier** for code quality

### Development Notes

- Server runs on port 4657 by default
- Auto-import generates type definitions in `src/auto-imports.d.ts`
- PrimeVue components are auto-imported via resolver
- Chinese localization configured for PrimeVue
- SCSS preprocessor configured with modern-compiler API
- Tests should be placed in `src/components/__tests__/` directories
- Composables are available in `src/composables/` with dedicated test files
- Single test files can be run with `pnpm test <filename>`

### Test Structure

- Component tests: `src/components/__tests__/`
- Composable tests: `src/composables/__tests__/`
- Vitest configured with jsdom environment for DOM testing

### Composables Architecture

The project includes reusable composables:
- `useTodos.js` - Core todo management logic
- `useTodoEdit.js` - Todo editing functionality

Both provide the same functionality as the local state approach but in a composable pattern.