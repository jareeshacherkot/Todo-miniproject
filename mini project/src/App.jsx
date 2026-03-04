import React, { useState } from "react";
import Header from "./assets/Header";
import Todoinput from "./assets/Todoinput";
import Todolist from "./assets/Todolist";

function App() {
  const [tasks, setTasks] = useState([
    { text: "Wake up at 6 AM", completed: false },
    { text: "Brush Teeth", completed: false },
    { text: "Drink Water", completed: false }
  ]);

  const addTask = (task) => {
    setTasks([...tasks, { text: task, completed: false }]);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  return (
    <div className="container">
      <Header />
      <Todoinput addTask={addTask} />
      <Todolist
        tasks={tasks}
        deleteTask={deleteTask}
        toggleComplete={toggleComplete}
      />
    </div>
  );
}

export default App;