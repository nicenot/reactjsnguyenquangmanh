import React from "react";
import StudentManager from "./Component/StudentManager";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", background: "#1976d2", color: "white", padding: "10px" }}>
        KẾT QUẢ BÀI HỌC
      </h1>
      <StudentManager />
    </div>
  );
}

export default App;
