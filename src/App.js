import React, { useState } from "react";
import Counter from "./Counter";

function App() {
  const [username, setUsername] = useState("Zoubaida");

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Debug Checkpoint</h1>
     <Counter name={username} />
    </div>
  );
}

export default App;
