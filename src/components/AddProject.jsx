import React, { useState } from "react"; 
import { useDispatch } from "react-redux"; 
import { useNavigate } from "react-router-dom"; 
import Button from '@mui/material/Button';
import { addProject as addProjectAction } from "../Reducers/ProjectUser"; 

//פונקציה שמאתחלת את הפרויקט
function AddProject() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [projectDetails, setProjectDetails] = useState({ 
        name: "", 
        describe: "", 
        Date: "" 
    });

    // פונקציה שמעדכנת את  בכל שינוי  ועריכה של הפרויקט
    function onInputChange(event) {
        // שליפת האלמנט שגרם לשינוי
        const targetElement = event.target;
        // הוצאת השם והערך מהאלמנט
        const inputName = targetElement.name;
        const inputValue = targetElement.value;

        // יצירת עותק חדש של הסטייט ועדכון השדה הרלוונטי
        const updatedDetails = { ...projectDetails };
        updatedDetails[inputName] = inputValue;
        
        setProjectDetails(updatedDetails);
    }

    // פונקציה לביצוע שמירת הפרויקט
    function saveNewProject() {
        // בודק ששם הפרויקט אינו ריק
        if (projectDetails.name === "") {
            alert("נא להזין שם פרויקט");
            return; // עצירת הפונקציה אם השם ריק
        }
        
        //  כולל התאריךיצירת האובייקט הסופי שיישלח למערכת
        const finalProjectData = { 
            id: Date.now(), 
            name: projectDetails.name, 
            describe: projectDetails.describe, 
            Date: projectDetails.Date !== "" ? projectDetails.Date : new Date().toLocaleDateString() 
        };

        // שליחת האובייקט הגמור לרידקס לעדכון הסטייט הגלובלי
        dispatch(addProjectAction(finalProjectData)); 

        // מעבר חזרה לדף שמציג את רשימת הפרויקטים
        navigate("/projects");
    }

    // הגדרת עיצוב המשתנה עבור שדות הקלט 
    const myInputDesign = { 
        display: "block", 
        width: "100%", 
        padding: "12px", 
        marginBottom: "10px", 
        borderRadius: "8px", 
        border: "1px solid #ccc",
        boxSizing: "border-box" 
    };

    return (
        <div style={{ padding: "20px", textAlign: "center", maxWidth: "400px", margin: "0 auto" }}>
            <h2 style={{ color: "#333" }}>יצירת פרויקט חדש</h2>
            
            {/* שדה להזנת שם הפרויקט */}
            <input 
                name="name" 
                value={projectDetails.name} 
                placeholder="שם פרויקט" 
                onChange={onInputChange} 
                style={myInputDesign} 
            />
            
            {/* שדה להזנת תיאור הפרויקט */}
            <input 
                name="describe" 
                value={projectDetails.describe} 
                placeholder="תיאור הפרויקט" 
                onChange={onInputChange} 
                style={myInputDesign} 
            />
            
            {/* שדה לבחירת תאריך */}
            <input 
                name="Date" 
                type="date" 
                value={projectDetails.Date} 
                onChange={onInputChange} 
                style={myInputDesign} 
            />
            
            {/* כפתור השמירה המעוצב בעזרת MUI */}
            <Button 
                variant="contained" 
                onClick={saveNewProject} 
                fullWidth 
                sx={{ 
                    backgroundColor: "#ff7f50", 
                    padding: "10px", 
                    fontWeight: "bold",
                    '&:hover': { backgroundColor: "#e66a3e" } 
                }}
            >
                שמור פרויקט
            </Button>
        </div>
    );
}

export default AddProject;