import React from "react";
import Todoitem from "./TodoItem";

function Todolist({ tasks, deleteTask, toggleComplete }) {
  return (
    <ul>
      {tasks.map((task, index) => (
        <Todoitem
          key={index}
          task={task}
          index={index}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
        />
      ))}
    </ul>
  );
}

export default Todolist;
