import { createSlice } from '@reduxjs/toolkit';

function loadProjectsFromStorage() {
    try {
        const savedData = localStorage.getItem('my_projects');
        return savedData ? JSON.parse(savedData) : [];
    } catch (error) {
        return [];
    }
}

const projectsSlice = createSlice({
    name: 'projects',
    initialState: loadProjectsFromStorage(), 
    reducers: {
        addProject: (state, action) => {
            state.push(action.payload);
            localStorage.setItem('my_projects', JSON.stringify(state));
        },

        // שימוש בפונקציית חץ עבור מחיקה
        deleteProject: (state, action) => {
            const targetId = action.payload;
            //מסנן לי לפי מה שבחרתי
            const updatedList = state.filter(p => p.id !== targetId);

            localStorage.setItem('my_projects', JSON.stringify(updatedList));
            return updatedList;
        },

        // עדכון פרויקט ם
        updateProject: (state, action) => {
            const updatedProject = action.payload;
            //מוצא לי את מה שבחרתי
            const projectIndex = state.findIndex(p => p.id === updatedProject.id);

            if (projectIndex !== -1) {
                state[projectIndex] = updatedProject;
                localStorage.setItem('my_projects', JSON.stringify(state));
            }
        }
    }
});

// ייצוא הפעולות
export const { addProject, deleteProject, updateProject } = projectsSlice.actions;
export default projectsSlice.reducer;