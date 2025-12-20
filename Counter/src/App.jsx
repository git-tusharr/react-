import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [cls, setCls] = useState("");
  const [area, setArea] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const student = { name, cls, area };

    console.log("Sending to backend:", student);

    try {
      const response = await fetch("http://localhost:8080/api/save", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(student),
});

      if (response.ok) {
        setMsg("Student saved successfully!");
        setName("");
        setCls("");
        setArea("");
      } else {
        setMsg("Failed to save student");
      }
    } catch (error) {
      console.error("Error:", error);
      setMsg("Error connecting to server");
    }
  };

  return (
    <div style={{ width: "300px", margin: "40px auto" }}>
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <label>Student Name:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", marginBottom: "10px" }}
        />

        <label>Class:</label>
        <input
          type="text"
          value={cls}
          onChange={(e) => setCls(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <label>Area:</label>
        <input
          type="text"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <button type="submit" style={{ width: "100%" }}>
          Submit
        </button>
      </form>

      {msg && <p style={{ marginTop: "10px" }}>{msg}</p>}
    </div>
  );
}

export default App;
