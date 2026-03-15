
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./ReducerUser"; 
import projectsReducer from "./ProjectUser"; 
import tasksReducer from "./TaskUser"; 

export const store = configureStore({
  reducer: {
    user: userReducer,
    projects: projectsReducer,
    Task: tasksReducer, 
  },
});

 