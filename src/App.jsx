import './App.css';
import Home from "./components/Home";
import Listofprojects from "./components/Listofprojects";
import { store } from "./Reducers/Store";
import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddProject from "./components/AddProject";
import Project from "./components/Project";
import UpdateProject from './components/UpdateProject';
import AddTaskPage from './components/AddTask';
import Dashboard from './components/Dashboard'; 

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Listofprojects />} />
          <Route path="/project/:id" element={<Project />} />
          <Route path="/add-project" element={<AddProject />} />
          <Route path="/update-project/:id" element={<UpdateProject />} />
          <Route path="/add-task" element={<AddTaskPage />} />
          <Route path="/add-task/:taskId" element={<AddTaskPage />} />
          <Route path="/dashboard" element={<Dashboard />} /> 
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
