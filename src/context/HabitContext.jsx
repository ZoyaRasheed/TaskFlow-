import { createContext, useContext, useReducer, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const HabitContext = createContext(null);

function habitReducer(state, action) {
  switch (action.type) {
    case "ADD_HABIT": {
      const newHabit = {
        id: Date.now(),
        name: action.payload.name,
        emoji: action.payload.emoji || "⭐",
        color: action.payload.color || "leaf",
        streak: 0,
        bestStreak: 0,
        checkedToday: false,
        lastCheckedDate: null,
        totalCheckins: 0,
        createdAt: new Date().toISOString(),
      };
      return { ...state, habits: [newHabit, ...state.habits] };
    }

    case "TOGGLE_HABIT_TODAY": {
      const today = new Date().toDateString();
      return {
        ...state,
        habits: state.habits.map((habit) => {
          if (habit.id !== action.payload) return habit;

          if (habit.checkedToday) {
            return {
              ...habit,
              checkedToday: false,
              streak: Math.max(0, habit.streak - 1),
              totalCheckins: Math.max(0, habit.totalCheckins - 1),
              lastCheckedDate: null,
            };
          } else {
            const newStreak = habit.streak + 1;
            return {
              ...habit,
              checkedToday: true,
              streak: newStreak,
              bestStreak: Math.max(newStreak, habit.bestStreak),
              totalCheckins: habit.totalCheckins + 1,
              lastCheckedDate: today,
            };
          }
        }),
      };
    }

    case "DELETE_HABIT": {
      return {
        ...state,
        habits: state.habits.filter((h) => h.id !== action.payload),
      };
    }

    case "RESET_DAILY": {
      return {
        ...state,
        habits: state.habits.map((h) => {
          const today = new Date().toDateString();
          if (h.lastCheckedDate !== today) {
            return { ...h, checkedToday: false };
          }
          return h;
        }),
      };
    }

    default:
      return state;
  }
}

export function HabitProvider({ children }) {
  const [savedHabits, setSavedHabits] = useLocalStorage("taskflow-habits", []);

  const [state, dispatch] = useReducer(habitReducer, {
    habits: savedHabits,
  });

  const wrappedDispatch = (action) => {
    const newState = habitReducer(state, action);
    setSavedHabits(newState.habits);
    dispatch(action);
  };

  const habitStats = useMemo(
    () => ({
      total: state.habits.length,
      completedToday: state.habits.filter((h) => h.checkedToday).length,
      longestStreak: state.habits.reduce(
        (max, h) => Math.max(max, h.bestStreak),
        0,
      ),
    }),
    [state.habits],
  );

  return (
    <HabitContext.Provider
      value={{ habits: state.habits, habitStats, dispatch: wrappedDispatch }}
    >
      {children}
    </HabitContext.Provider>
  );
}

export function useHabitContext() {
  const context = useContext(HabitContext);
  if (!context)
    throw new Error("useHabitContext must be used inside <HabitProvider>");
  return context;
}
