# React Todo List

A simple React application built as an introduction to React concepts. Add, complete, and delete tasks — all running in the browser with no backend.

## Features

- Add a new task
- Mark a task as complete or incomplete
- Delete a task
- See how many tasks are remaining

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (version 18 or higher is recommended).

### Installation

1. Open this folder in VS Code.
2. Open the integrated terminal (`Ctrl + ` `` ` `` ` or `View > Terminal`).
3. Install the dependencies:

```bash
npm install
```

### Running the App

Start the development server:

```bash
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`) in your browser.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

The built files will be in the `dist` folder.

## Project Structure

```
react-todo-list/
├── index.html          # HTML entry point
├── package.json        # Project metadata and dependencies
├── vite.config.js      # Vite configuration
├── .gitignore
├── README.md
└── src/
    ├── main.jsx        # React entry point — mounts the app
    ├── App.jsx         # Main Todo List component
    ├── App.css         # Styles for the App component
    └── index.css       # Global styles
```

## How It Works

The app is built around a single `App` component that holds the list of todos in React state using the `useState` hook. Three handler functions manage the list:

- `addTodo` — adds a new task from the input field
- `deleteTodo` — removes a task by its id
- `toggleTodo` — flips the completed flag on a task

The list is re-rendered automatically by React whenever the state changes.

## Author

Babatunde Junior
