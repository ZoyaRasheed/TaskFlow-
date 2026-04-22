import { createContext, useContext, useReducer, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const TaskContext = createContext(null);

function taskReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK": {
      const newTask = {
        id: Date.now(),
        text: action.payload.text,
        category: action.payload.category || "general",
        priority: action.payload.priority || "medium",
        completed: false,
        createdAt: new Date().toISOString(),
        completedAt: null,
      };
      return {
        ...state,
        tasks: [newTask, ...state.tasks],
      };
    }

    case "TOGGLE_TASK": {
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? {
                ...task,
                completed: !task.completed,
                completedAt: !task.completed ? new Date().toISOString() : null,
              }
            : task,
        ),
      };
    }

    case "DELETE_TASK": {
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    }

    case "EDIT_TASK": {
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? {
                ...task,
                text: action.payload.text,
                priority: action.payload.priority,
                category: action.payload.category,
              }
            : task,
        ),
      };
    }

    case "SET_FILTER": {
      return { ...state, filter: action.payload };
    }

    case "SET_SEARCH": {
      return { ...state, search: action.payload };
    }

    case "CLEAR_COMPLETED": {
      return {
        ...state,
        tasks: state.tasks.filter((task) => !task.completed),
      };
    }

    case "LOAD_TASKS": {
      // Used to hydrate from localStorage
      return { ...state, tasks: action.payload };
    }

    default:
      return state;
  }
}

const initialState = {
  tasks: [],
  filter: "all",
  search: "",
};

export function TaskProvider({ children }) {
  const [savedTasks, setSavedTasks] = useLocalStorage("taskflow-tasks", []);

  const [state, dispatch] = useReducer(taskReducer, {
    ...initialState,
    tasks: savedTasks,
  });

  const filteredTasks = useMemo(() => {
    let result = state.tasks;

    if (state.filter === "active") {
      result = result.filter((t) => !t.completed);
    } else if (state.filter === "completed") {
      result = result.filter((t) => t.completed);
    }

    if (state.search.trim()) {
      const query = state.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.text.toLowerCase().includes(query) ||
          t.category.toLowerCase().includes(query),
      );
    }

    return result;
  }, [state.tasks, state.filter, state.search]);

  const stats = useMemo(
    () => ({
      total: state.tasks.length,
      completed: state.tasks.filter((t) => t.completed).length,
      active: state.tasks.filter((t) => !t.completed).length,
      completionRate:
        state.tasks.length > 0
          ? Math.round(
              (state.tasks.filter((t) => t.completed).length /
                state.tasks.length) *
                100,
            )
          : 0,
    }),
    [state.tasks],
  );

  const dispatchAndSave = (action) => {
    dispatch(action);
  };
  const wrappedDispatch = (action) => {
    const newState = taskReducer(state, action);
    setSavedTasks(newState.tasks);
    dispatch(action);
  };

  const value = {
    tasks: state.tasks,
    filteredTasks,
    filter: state.filter,
    search: state.search,
    stats,
    dispatch: wrappedDispatch,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTaskContext() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext must be used inside <TaskProvider>");
  }
  return context;
}
