import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  // null = adding a new student; a number = editing that student's ID
  const [editingId, setEditingId] = useState(null);

  async function loadStudents() {
    const response = await fetch("/api/students");
    const data = await response.json();
    setStudents(data);
  }

  function resetForm() {
    setName("");
    setEmail("");
    setCourse("");
    setEditingId(null);
  }

  async function saveStudent(event) {
    event.preventDefault();
    const isEditing = editingId !== null;
    const response = await fetch(
      isEditing ? `/api/students?id=${editingId}` : "/api/students",
      {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, course })
      }
    );
    if (!response.ok) {
      alert(isEditing ? "Could not update student" : "Could not add student");
      return;
    }
    resetForm();
    await loadStudents();
  }

  function startEdit(student) {
    setEditingId(student.id);
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
  }

  async function deleteStudent(id) {
    const response = await fetch(`/api/students?id=${id}`, {
      method: "DELETE"
    });
    if (!response.ok) {
      alert("Could not delete student");
      return;
    }
    if (id === editingId) resetForm();
    await loadStudents();
  }

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <main>
      <h1>Student Management</h1>
      <form onSubmit={saveStudent}>
        <input
          placeholder="Name"
          value={name}
          onChange={event => setName(event.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={event => setEmail(event.target.value)}
          required
        />
        <input
          placeholder="Course"
          value={course}
          onChange={event => setCourse(event.target.value)}
          required
        />
        <button type="submit">
          {editingId !== null ? "Save Changes" : "Add Student"}
        </button>
        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>
      <h2>Student List</h2>
      {students.map(student => (
        <p key={student.id}>
          {student.name} - {student.email} - {student.course}
          <button onClick={() => startEdit(student)}>Edit</button>
          <button onClick={() => deleteStudent(student.id)}>Delete</button>
        </p>
      ))}
    </main>
  );
}

export default App;
