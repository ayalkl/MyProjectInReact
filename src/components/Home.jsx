import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { Button, Box, TextField, Typography, Paper, Stack } from '@mui/material';

function Home() {
    // אתחול 
    const myDispatch = useDispatch();
    const myNavigate = useNavigate();

    const currentUserData = useSelector(function(state) {
        return state.user;
    });

    // אתחול מערכת ניהול הטופס  
    const formInstance = useForm();
    const registerInput = formInstance.register;
    const handleFormSubmit = formInstance.handleSubmit;
    const inputErrors = formInstance.formState.errors;

    // פונקציה שמופעלת ברגע שאני לוחצת על התחברות
    function processLogin(formData) {
        // יצירת אובייקט  עבור ה-Reducer
        const loginAction = {
            type: "Login",
            payload: formData
        };
        
        //  עם דיספאצ שליחת הפעולה לרידקס כדי לעדכן שהמשתמש מחובר
        myDispatch(loginAction);
    }

    //בודק אם התחברתי כבר למערכת
    if (currentUserData.isLogin === true) {
        return (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80vh', gap: 3 }}>
                {/* הודעת ברוך הבא +כולל שם המשתמש */}
                <Typography variant="h3" fontWeight="bold" color="primary">
                    שלום, {currentUserData.userName}!
                </Typography>
                
                <Stack direction="row" spacing={3}>
                    {/* כפתור למעבר לרשימת הפרויקטים */}
                    <Button 
                        variant="contained" 
                        sx={{ width: '250px', height: '80px', fontSize: '1.2rem' }} 
                        component={Link} 
                        to="/projects"
                    >
                        לצפייה בפרויקטים
                    </Button>

                    {/* כפתור למעבר ללוח הבקרה (דאשבורד) */}
                    <Button 
                        variant="outlined" 
                        color="secondary"
                        sx={{ width: '250px', height: '80px', fontSize: '1.2rem', borderWidth: 2 }} 
                        component={Link} 
                        to="/dashboard"
                    >
                        לוח בקרה וסטטיסטיקה
                    </Button>
                </Stack>
            </Box>
        );
    }

    // אם המשתמש לא מחובר -  אז אני מציגה את  ההתחברות
    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
            <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 400, borderRadius: 3 }}>
                <Typography variant="h5" align="center" fontWeight="bold" sx={{ mb: 3 }}>
                    כניסה למערכת הניהול
                </Typography>
                
                <form onSubmit={handleFormSubmit(processLogin)}>
                    <Stack spacing={3}>
                        
                        {/* שדה קלט לשם משתמש עם ספריית הפורם */}
                        <TextField
                            fullWidth
                            label="שם משתמש"
                            {...registerInput("userName", { required: "שם הוא שדה חובה" })}
                            error={inputErrors.userName ? true : false}
                            helperText={inputErrors.userName?.message}
                        />
                        
                        {/*  הכנסת למספר טלפון */}
                        <TextField
                            fullWidth
                            label="מספר טלפון"
                            {...registerInput("Phone", { required: "טלפון הוא שדה חובה" })}
                            error={inputErrors.Phone ? true : false}
                            helperText={inputErrors.Phone?.message}
                        />

                        {/* כפתור שליחה */}
                        <Button type="submit" variant="contained" fullWidth size="large">
                            התחברות
                        </Button>
                        
                    </Stack>
                </form>
            </Paper>
        </Box>
    );
}

export default Home;