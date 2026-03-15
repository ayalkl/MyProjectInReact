import { createSlice } from '@reduxjs/toolkit';

const loadTasksFromStorage = () => {
  try {
    const saved = localStorage.getItem('my_Task');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
};

const TasksSlice = createSlice({
  name: 'Task',
  initialState: loadTasksFromStorage(),
  reducers: {
    AddTask: (state, action) => {
      state.push(action.payload);
      localStorage.setItem('my_Task', JSON.stringify(state));
    },
  

deleteTask: (state, action) => {
      //  , אנחנו מוצאים את האינדקס ומוחקים
      const index = state.findIndex(p => p.id === action.payload);
      if (index !== -1) {
        state.splice(index, 1);
        localStorage.setItem('my_Task', JSON.stringify(state));
      }
    },



    updateTask: (state, action) => {
      const index = state.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
        localStorage.setItem('my_Task', JSON.stringify(state));
      }
    },

  },
});

export const { AddTask, deleteTask, updateTask } = TasksSlice.actions;
export default TasksSlice.reducer;