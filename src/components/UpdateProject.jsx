import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { updateProject as updateAction } from "../Reducers/ProjectUser"; 
import { Box, Typography, Button, TextField, Paper, Stack } from '@mui/material';

function UpdateProject() {
    const myUrlParams = useParams();
    const projectId = myUrlParams.id;

    const myDispatch = useDispatch();
    const myNavigate = useNavigate();

    // שליפת הפרויקט הנבחר מתוך רשימת הפרויקטים ברידקס
    const projectFromStore = useSelector(function(state) {
        const found = state.projects.find(function(p) {
            return String(p.id) === String(projectId);
        });
        return found;
    });

    // ניהול הסטייט המקומי עבור שדות הטופס
    const [inputName, setInputName] = useState("");
    const [inputDescription, setInputDescription] = useState("");
    const [inputDate, setInputDate] = useState("");
  
    // עדכון השדות בטופס ברגע שהנתונים נטענים מה-Store
    useEffect(function() {
        if (projectFromStore != null) {
            setInputName(projectFromStore.name);
            setInputDescription(projectFromStore.describe);
            setInputDate(projectFromStore.Date);
        }
    }, [projectFromStore]);

    // פונקציה לשמירת השינויים שבוצעו
    function handleUpdateSubmit() {
        // הכנת אובייקט עם הנתונים המעודכנים
        const updatedInfo = {
            ...projectFromStore, // שמירה על ה-ID ושאר הנתונים שלא השתנו
            name: inputName,
            describe: inputDescription,
            Date: inputDate
        };

        // שליחה ל-Redux וניווט חזרה לרשימה
        myDispatch(updateAction(updatedInfo)); 
        myNavigate('/projects'); 
    }

    // אם והפרויקט עדיין לא נטען או לא קיים
    if (!projectFromStore) {
        return (
            <Box sx={{ p: 5, textAlign: 'center' }}>
                <Typography variant="h6" color="error">
                    מצטערים, לא הצלחנו למצוא את נתוני הפרויקט המבוקש.
                </Typography>
                <Button onClick={function() { myNavigate('/projects'); }}>חזרה לרשימה</Button>
            </Box>
        );
    }

    return (
        <Box sx={{ p: 4, maxWidth: 600, mx: 'auto', direction: 'rtl' }}>
            {/* כותרת הדף */}
            <Typography variant="h5" fontWeight="bold" sx={{ mb: 3, textAlign: 'right' }}>
                עדכון נתוני פרויקט: {projectFromStore.name}
            </Typography>

            <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
                <Stack spacing={3}>
                    {/* שדה עריכת שם */}
                    <TextField
                        label="שם הפרויקט המעודכן"
                        fullWidth
                        value={inputName}
                        onChange={function(e) { setInputName(e.target.value); }}
                    />

                    {/* שדה עריכת תיאור */}
                    <TextField
                        label="תיאור מפורט"
                        fullWidth
                        multiline
                        rows={4}
                        value={inputDescription}
                        onChange={function(e) { setInputDescription(e.target.value); }}
                    />

                    {/* שדה עריכת תאריך */}
                    <TextField
                        label="תאריך יעד / יצירה"
                        fullWidth
                        type="date"
                        InputLabelProps={{ shrink: true }}
                        value={inputDate}
                        onChange={function(e) { setInputDate(e.target.value); }}
                    />

                    {/* כפתורי פעולה */}
                    <Stack direction="row" spacing={2} justifyContent="flex-end">
                        <Button variant="outlined" onClick={function() { myNavigate('/projects'); }}>
                            ביטול וחזרה
                        </Button>
                        <Button 
                            variant="contained" 
                            color="primary" 
                            onClick={handleUpdateSubmit}
                            sx={{ fontWeight: 'bold' }}
                        >
                            עדכן עכשיו
                        </Button>
                    </Stack>
                </Stack>
            </Paper>
        </Box>
    );
}

export default UpdateProject;
