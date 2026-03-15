import React, { useState } from "react";
import { Box, Paper, CardHeader, Avatar, IconButton, Button, Typography, Divider, Stack, Menu, MenuItem } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deleteTask, updateTask } from "../Reducers/TaskUser";
import { motion, AnimatePresence } from "framer-motion";

//הגדרת מבנה העמודות של הלוחות
const kanbanColumns = [
    { id: "todo", title: "משימות שלא בוצעו", color: "#4caf50" },
    { id: "in-progress", title: "בביצוע מפתח", color: "#ff9800" },
    { id: "review", title: "מוכן לבדיקות", color: "#9c27b0" },
    { id: "done", title: "נבדקו ובוצעו", color: "#2196f3" }
];
// שליפת ה-ID של הפרויקט מכתובת ה-URL כדי לדעת אילו משימות להציג
export default function SimplePaper() {
    const { id } = useParams(); 
    const myDispatch = useDispatch();
    const myNavigate = useNavigate();
// קבלת רשימת המשימות והפרויקטים מה-Store של Redux
    const allTasksList = useSelector(state => state.Task || []);
    const allProjectsList = useSelector(state => state.projects || []);
    // מציאת הפרויקט הספציפי שאנחנו נמצאים בו כרגע
    const currentProjectData = allProjectsList.find(p => String(p.id) === String(id));
//   מנהל את המיקום של התפריטים  והמשימה שנבחרה
    const [mainMenuAnchor, setMainMenuAnchor] = useState(null);
    const [statusMenuAnchor, setStatusMenuAnchor] = useState(null);
    const [activeTask, setActiveTask] = useState(null);
//פותח את תפריט האפשרויות
    const openTaskOptions = (event, task) => {
        setMainMenuAnchor(event.currentTarget);
        setActiveTask(task);//שומר את המשימה הנוכחית אצלי כדי לבצע פעולות שונות
    };
// איפוס וסגירה של כל התפריטים
    const closeAllMenus = () => {
        setMainMenuAnchor(null);
        setStatusMenuAnchor(null);
        setActiveTask(null);
    };
// קריאה לפעולת המחיקה ב-Redux
    const execDeleteTask = () => {
        if (activeTask) myDispatch(deleteTask(activeTask.id));
        closeAllMenus();
    };
// ניווט לדף עריכת משימה עם ה-ID של המשימה שנבחרה
    const goToEditTask = () => {
        if (activeTask) myNavigate("/add-task/" + activeTask.id); 
        closeAllMenus();
    };
//עדכון סטטוס המשימה
    const changeTaskStatus = (newStatus) => {
        if (activeTask) {
            myDispatch(updateTask({ ...activeTask, Status: newStatus }));
        }
        closeAllMenus();
    };

    return (
        <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#f5f5f5" }}>
            
            {/* כותרת הפרויקט */}
            <Box sx={{ p: 4, pb: 2, width: "100%", textAlign: "center" }}>
                <Typography variant="h4" sx={{ fontWeight: "bold", color: "#333", mb: 1 }}>
                    פרויקט: {currentProjectData ? currentProjectData.name : "טעינה..."}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    {currentProjectData?.describe}
                </Typography>
                <Divider sx={{ mt: 3, mx: "auto", width: "60%" }} />
            </Box>

            {/* לוח המשימות */}
            <Box sx={{ display: "flex", gap: 2, p: 3, overflowX: "auto", flexGrow: 1 }}>
                {kanbanColumns.map(col => {
                    const filteredTasks = allTasksList.filter(t => 
                        String(t.projectId) === String(id) && t.Status === col.id
                    );

                    return (
                        <Paper key={col.id} elevation={3} sx={{ width: 300, minHeight: "500px", p: 2, bgcolor: "#ebedf0", borderRadius: 2, display: "flex", flexDirection: "column" }}>
                            <CardHeader
                                avatar={<Avatar sx={{ bgcolor: col.color }}>{col.title[0]}</Avatar>}
                                title={<Typography fontWeight="bold">{col.title}</Typography>}
                            />
                            <Divider sx={{ mb: 2 }} />

                            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, overflowY: "auto", flexGrow: 1 }}>
                                <AnimatePresence mode="popLayout">
                                    {filteredTasks.map(task => (
                                        <motion.div key={task.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                            <Paper elevation={1} sx={{ p: 1, borderRadius: 2, bgcolor: "white", borderRight: "5px solid " + col.color }}>
                                                <CardHeader
                                                    avatar={<Avatar sx={{ bgcolor: col.color, width: 30, height: 30, fontSize: "0.8rem" }}>{task.Title ? task.Title[0] : "T"}</Avatar>}
                                                    action={<IconButton size="small" onClick={e => openTaskOptions(e, task)}><MoreVertIcon /></IconButton>}
                                                    title={<Typography variant="subtitle2" fontWeight="bold">{task.Title}</Typography>}
                                                    sx={{ p: 1 }}
                                                />
                                                
                                                <Typography variant="body2" color="text.secondary" sx={{ px: 1, mb: 1 }}>
                                                    {task.Description}
                                                </Typography>

                                                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ px: 1, mt: 1 }}>
                                                    <Typography variant="caption" sx={{ bgcolor: "#eee", px: 1, borderRadius: 1 }}>
                                                        {task.Priority}
                                                    </Typography>
                                                    <Typography variant="caption" color="primary" fontWeight="bold">
                                                        {task.Date}
                                                    </Typography>
                                                </Stack>
                                            </Paper>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </Box>

                            <Button 
                                component={Link} 
                                to={`/add-task?status=${col.id}&projectId=${id}`} 
                                fullWidth 
                                sx={{ mt: 2, bgcolor: "white", color: "text.primary", fontWeight: "bold", border: "1px solid #ccc" }}
                            >
                                + הוספת משימה
                            </Button>
                        </Paper>
                    );
                })}
            </Box>

            {/* תפריטים */}
            {/* //תפריט אפשרויות למשימה */}
            <Menu anchorEl={mainMenuAnchor} open={Boolean(mainMenuAnchor)} onClose={closeAllMenus}>
                <MenuItem onClick={goToEditTask}>ערוך משימה</MenuItem>
                <MenuItem onClick={e => setStatusMenuAnchor(e.currentTarget)}>שינוי סטטוס »</MenuItem>
                <MenuItem onClick={execDeleteTask} sx={{ color: "red" }}>מחק משימה</MenuItem>
            </Menu>

            <Menu
            // {/* תפריט שני לבחירת סטטוס חדש */}
                anchorEl={statusMenuAnchor}
                open={Boolean(statusMenuAnchor)}
                onClose={() => setStatusMenuAnchor(null)}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
            >
                {kanbanColumns.map(c => (
                    <MenuItem key={c.id} onClick={() => changeTaskStatus(c.id)}>
                        {c.title}
                    </MenuItem>
                ))}
            </Menu>
        </Box>
    );
}