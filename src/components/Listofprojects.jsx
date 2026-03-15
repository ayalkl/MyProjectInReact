
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux"; 
import { Link, useNavigate } from "react-router-dom";
import { deleteProject } from "../Reducers/ProjectUser"; 
import { 
    Button, Card, CardHeader, CardContent, 
    IconButton, Typography, Menu, MenuItem, Box 
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

//   להצגת כרטיס של פרויקט בודד
function ProjectCard(props) {
    // שליפת נתוני הפרויקט מתוך ה-props
    const item = props.project;
    
    const myNavigate = useNavigate();
    const myDispatch = useDispatch();
    
    // ניהול המצב של  שלוש הנקודות
    const [menuAnchor, setMenuAnchor] = useState(null);
    const isMenuOpen = Boolean(menuAnchor);

    // פתיחת תפריט האפשרויות
    function openOptionsMenu(event) {
        // מניעת לחיצה על הכרטיס כולו כשלוחצים רק על התפריט
        event.stopPropagation(); 
        setMenuAnchor(event.currentTarget);
    }

    // סגירת התפריט
    function closeOptionsMenu() {
        setMenuAnchor(null);
    }

    // מעבר לדף הפירוט של הפרויקט
    function handleCardClick() {
        myNavigate("/project/" + item.id);
    }

    // ביצוע מחיקה של פרויקט
    function execDelete(projectId) {
        myDispatch(deleteProject(projectId));
        closeOptionsMenu();
    }

    // מעבר לדף עדכון
    function goToEditPage() {
        myNavigate("/update-project/" + item.id);
        closeOptionsMenu();
    }

    return (
        <Card 
            onClick={handleCardClick} 
            sx={{ 
                width: 300, textAlign: 'right', m: 2, cursor: 'pointer',
                '&:hover': { boxShadow: 6, transform: 'scale(1.02)' },
                transition: '0.3s'
            }}
        >
            <CardHeader
                action={
                    <Box>
                        <IconButton onClick={openOptionsMenu}>
                            <MoreVertIcon />
                        </IconButton>
                        <Menu 
                            anchorEl={menuAnchor} 
                            open={isMenuOpen} 
                            onClose={closeOptionsMenu}
                        >
                            <MenuItem onClick={function(e) { e.stopPropagation(); goToEditPage(); }}>
                                עריכת נתונים
                            </MenuItem>
                            <MenuItem 
                                onClick={function(e) { e.stopPropagation(); execDelete(item.id); }} 
                                sx={{ color: 'red' }}
                            >
                                מחק פרויקט
                            </MenuItem>
                        </Menu>
                    </Box>
                }
                title={item.name}
                subheader={"תאריך יצירה: " + item.Date}
            />
            <CardContent>
                <Typography variant="body2" color="text.secondary">
                    {item.describe}
                </Typography>
            </CardContent>
        </Card>
    );
}

// הקומפוננטה הראשית שמציגה את כל הרשימה
function Listofprojects() {
    // שליפת רשימת הפרויקטים מהסטייט של רידקס
    const allMyProjects = useSelector(function(state) {
        return state.projects || [];
    });

    return (
        <Box sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                ניהול הפרויקטים שלי
            </Typography>

            {/* כפתור להוספת פרויקט חדש */}
            <Button 
                variant="contained" 
                component={Link} 
                to="/add-project" 
                sx={{ 
                    bgcolor: '#2e7d32', 
                    mb: 3, 
                    px: 4,
                    '&:hover': { bgcolor: '#1b5e20' }
                }}
            >
                + הוספת פרויקט למערכת
            </Button>

            {/* תצוגת הכרטיסים  שיכולו לעבור מכרטיס לכרטיס */}
            <Box sx={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                justifyContent: 'center',
                gap: 1 
            }}>
                {allMyProjects.map(function(currentProject) {
                    return (
                        <ProjectCard 
                            key={currentProject.id} 
                            project={currentProject} 
                        />
                    );
                })}
            </Box>
            
            {/* הצגת הודעה אם אין פרויקטים */}
            {allMyProjects.length === 0 && (
                <Typography sx={{ mt: 5, color: 'gray' }}>
                    עדיין לא נוצרו פרויקטים. לחצי על הכפתור למעלה כדי להתחיל.
                </Typography>
            )}
        </Box>
    );
}

export default Listofprojects;