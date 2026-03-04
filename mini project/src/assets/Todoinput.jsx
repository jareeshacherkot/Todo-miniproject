import React, { useState } from "react";

const Todoinput = ({ addTask }) => {
  const [input, setinput] = useState("");

  const handleAdd = () => {
     {
      addTask(input);
      setinput("");
    }
  };

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Add Morning Task"
          value={input}
          onChange={(e) => setinput(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>
    </div>
  );
};

export default Todoinput;
