//כל הקוד בדף הזה נכתב ע"י גימיני!!!
//כל הקוד בדף הזה נכתב ע"י גימיני!!!

import React from 'react';
import { useSelector } from 'react-redux';
import { Box, Typography, Paper, Grid, Stack } from '@mui/material';
import { PieChart } from '@mui/x-charts/PieChart';
import { BarChart } from '@mui/x-charts/BarChart';

export default function Dashboard() {
  const tasks = useSelector(state => state.Task) || [];

  // 1. עיבוד נתונים לגרף עוגה (לפי סטטוס)
  const statusCounts = {
    todo: tasks.filter(t => t.Status === 'todo').length,
    'in-progress': tasks.filter(t => t.Status === 'in-progress').length,
    review: tasks.filter(t => t.Status === 'review').length,
    done: tasks.filter(t => t.Status === 'done').length,
  };

  const pieData = [
    { id: 0, value: statusCounts.todo, label: 'ממתין', color: '#4caf50' },
    { id: 1, value: statusCounts['in-progress'], label: 'בביצוע', color: '#ff9800' },
    { id: 2, value: statusCounts.review, label: 'בבדיקה', color: '#9c27b0' },
    { id: 3, value: statusCounts.done, label: 'בוצע', color: '#2196f3' },
  ];

  // 2. עיבוד נתונים לגרף עמודות (לפי עדיפות)
  const priorityData = [
    { priority: 'Low', count: tasks.filter(t => t.Priority === 'Low').length },
    { priority: 'Medium', count: tasks.filter(t => t.Priority === 'Medium').length },
    { priority: 'High', count: tasks.filter(t => t.Priority === 'High').length },
  ];

  return (
    <Box sx={{ p: 4, bgcolor: '#f0f2f5', minHeight: '100vh' }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ mb: 4, textAlign: 'center' }}>
        לוח בקרה וסטטיסטיקות
      </Typography>

      <Grid container spacing={4}>
        {/* כרטיסי סיכום מהירים */}
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, textAlign: 'center', borderRadius: 3 }}>
            <Typography variant="h6" color="text.secondary">סה"כ משימות</Typography>
            <Typography variant="h2" fontWeight="bold">{tasks.length}</Typography>
          </Paper>
        </Grid>

        {/* גרף עוגה - התפלגות סטטוסים */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 3, height: 400 }}>
            <Typography variant="h6" gutterBottom>התפלגות סטטוסים</Typography>
            <PieChart
              series={[{ data: pieData, innerRadius: 30, paddingAngle: 5, cornerRadius: 5 }]}
              width={400}
              height={300}
            />
          </Paper>
        </Grid>

        {/* גרף עמודות - עדיפויות */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 3, height: 400 }}>
            <Typography variant="h6" gutterBottom>משימות לפי עדיפות</Typography>
            <BarChart
              dataset={priorityData}
              xAxis={[{ scaleType: 'band', dataKey: 'priority' }]}
              series={[{ dataKey: 'count', label: 'כמות משימות', color: '#1976d2' }]}
              width={450}
              height={300}
            />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}