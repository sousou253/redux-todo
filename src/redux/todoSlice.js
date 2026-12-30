import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: [
    { id: 1, description: "Learn Redux Toolkit", isDone: true },
    { id: 2, description: "Build the ToDo checkpoint", isDone: false },
  ],
  filter: "all", // 'all' | 'done' | 'notDone'
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({
        id: Date.now(),
        description: action.payload,
        isDone: false,
      });
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) {
        task.isDone = !task.isDone;
      }
    },
    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) {
        task.description = description;
      }
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, editTask, deleteTask, setFilter } =
  todoSlice.actions;

export default todoSlice.reducer;
