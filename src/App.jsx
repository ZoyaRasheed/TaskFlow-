// ============================================================
// 🏠 App.jsx — Root of the application
// ============================================================
// This is the TOP of the component tree.
//
// STRUCTURE:
// App
// ├── TaskProvider  (wraps everything — provides task context)
// │   └── HabitProvider  (wraps everything — provides habit context)
// │       ├── Header  (navigation + stats)
// │       └── Main content
// │           ├── TasksPage  (when activePage === 'tasks')
// │           └── HabitsPage  (when activePage === 'habits')
//
// WHY this structure?
// Both providers are at the top so ALL children can access
// tasks and habits without prop drilling.
//
// activePage state lives here (App) because Header reads it
// AND it controls which page renders. This is "lifting state up."
// ============================================================

import { useState } from "react";
import { TaskProvider } from "./context/TaskContext";
import { HabitProvider } from "./context/HabitContext";
import Header from "./components/layout/Header";
import TasksPage from "./pages/TasksPage";
import HabitsPage from "./pages/HabitsPage";

function App() {
  const [activePage, setActivePage] = useState("tasks");

  return (
    <TaskProvider>
      <HabitProvider>
        <div className="min-h-screen bg-ink-50">
          <Header activePage={activePage} setActivePage={setActivePage} />

          <main className="max-w-3xl mx-auto px-4 py-6">
            {activePage === "tasks" && <TasksPage />}
            {activePage === "habits" && <HabitsPage />}
          </main>

          <footer className="text-center py-8 text-xs text-ink-300"></footer>
        </div>
      </HabitProvider>
    </TaskProvider>
  );
}

export default App;
