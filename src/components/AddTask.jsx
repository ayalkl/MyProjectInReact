import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams, useParams } from "react-router-dom";
import { AddTask, updateTask } from "../Reducers/TaskUser"; 
import { Box, Button, TextField, FormControl, InputLabel, NativeSelect, Typography, Paper, Stack } from '@mui/material';

// הגדרת הדף כפונקציה קלאסית
export default function AddTaskPage() {
  //שליפת המשימה
    const urlParameters = useParams();
    const currentTaskId = urlParameters.taskId;

    // הגדרת כלים לשימוש בדף
    const [myParams] = useSearchParams();
    const myDispatch = useDispatch();
    const myNavigate = useNavigate();

    // פונקציה שמקבלת כל רשימת המשימות מהסטייט הגלובלי
    const allExistingTasks = useSelector(function(state) {
        return state.Task || [];
    });

    // חיפוש המשימה הספציפית לעריכה לפי ה-ID שקיבלתי
    const currentTaskInfo = allExistingTasks.find(function(item) {
        return String(item.id) === String(currentTaskId);
    });

    // קביעת מזהה הפרויקט והסטטוס ההתחלתי 
    const associatedProjectId = myParams.get("projectId") || currentTaskInfo?.projectId;
    const initialTaskStatus = myParams.get("status") || currentTaskInfo?.Status || "todo";

    // אתחול מערכת ניהול הטופס עם ערכים ראשוניים
    const formTools = useForm({
        defaultValues: currentTaskInfo || {} 
    });

    // פירוק הפונקציות הנחוצות מתוך ה-formTools
    const registerField = formTools.register;
    const sendForm = formTools.handleSubmit;
    const resetForm = formTools.reset;
    const formErrors = formTools.formState.errors;

    // עדכון שדות הטופס במידה והנתונים של המשימה משתנים או נטענים
    useEffect(function() {
        if (currentTaskInfo) {
            resetForm(currentTaskInfo);
        }
    }, [currentTaskInfo, resetForm]);

    // פונקציה המופעלת בעת לחיצה על  השמירה
    function onFormSubmit(formData) {
        // מכינה את האובייקט הנתונים לעדכון או להוספה
        let taskObject = { ...formData };
        taskObject.projectId = associatedProjectId;

        // בודק אם זה עריכת משימה קיימת או ביצירת חדשה
        if (currentTaskId) {
            // עדכון משימה קיימת בתוך ה-Redux
            taskObject.id = Number(currentTaskId);
            myDispatch(updateTask(taskObject));
        } else {
            // יצירת משימה חדשה עם  IDייחודי
            taskObject.id = Date.now();
            myDispatch(AddTask(taskObject)); 
        }
        
        // חזרה לדף הראשי של הפרויקט   כשאני גומרת את הפעולה
        const targetPath = "/project/" + associatedProjectId;
        myNavigate(targetPath); 
    }

    return (
        <Box sx={{ p: 4, display: 'flex', justifyContent: 'center', bgcolor: '#f5f5f5', minHeight: '100vh' }}>
            <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 500, borderRadius: 3 }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom align="center" sx={{ mb: 3 }}>
                    {currentTaskId ? "עריכת משימה קיימת" : "הוספת משימה חדשה"}
                </Typography>
                
                <form onSubmit={sendForm(onFormSubmit)}>
                    <Stack spacing={3}>
                        
                        <TextField 
                            fullWidth 
                            label="כותרת המשימה" 
                            {...registerField("Title", { required: "חובה להזין כותרת" })} 
                            error={!!formErrors.Title}
                            helperText={formErrors.Title?.message}
                            InputLabelProps={{ shrink: true }}
                        />

                        <TextField 
                            fullWidth 
                            label="תיאור המשימה" 
                            multiline 
                            rows={3}
                            {...registerField("Description")} 
                            InputLabelProps={{ shrink: true }}
                        />

                        {/* בחירת סטטוס המשימה */}
                        <FormControl fullWidth>
                            <InputLabel variant="standard" shrink>סטטוס נוכחי</InputLabel>
                            <NativeSelect
                                defaultValue={initialTaskStatus}
                                {...registerField("Status")}
                            >
                                <option value="todo">To Do (משימות שלא בוצעו)</option>
                                <option value="in-progress">In Progress (בביצוע מפתח)</option>
                                <option value="review">In Review (מוכן לבדיקות)</option>
                                <option value="done">Done (נבדקו ובוצעו)</option>
                            </NativeSelect>
                        </FormControl>

                        {/* בחירת עדיפות המשימה */}
                        <FormControl fullWidth>
                            <InputLabel variant="standard" shrink>רמת עדיפות</InputLabel>
                            <NativeSelect
                                defaultValue={currentTaskInfo?.Priority || "Medium"}
                                {...registerField("Priority")}
                            >
                                <option value="Low">Low (נמוכה)</option>
                                <option value="Medium">Medium (בינונית)</option>
                                <option value="High">High (גבוהה)</option>
                            </NativeSelect>
                        </FormControl>

                        {/* בחירת תאריך יעד */}
                        <TextField
                            fullWidth
                            label="תאריך סיום משוער"
                            type="date"
                            InputLabelProps={{ shrink: true }}
                            {...registerField("Date")}
                        />

                        <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
                            {/* כפתור אישור הפעולה */}
                            <Button type="submit" variant="contained" fullWidth sx={{ fontWeight: 'bold' }}>
                                {currentTaskId ? "עדכן עכשיו" : "שמור משימה"}
                            </Button>
                            
                            {/* כפתור ביטול וחזרה אחורה */}
                            <Button variant="outlined" fullWidth onClick={function() { myNavigate("/project/" + associatedProjectId); }}>
                                ביטול
                            </Button>
                        </Box>

                    </Stack>
                </form>
            </Paper>
        </Box>
    );
}