import { useCallback, useEffect, useState } from "react";
import { getAllStudents, deleteStudent } from "./services/studentService";
import StudentForm from "./components/StudentForm";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = useCallback(async () => {
    try {
      const data = await getAllStudents();
      setStudents(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load students");
    } finally {
      setLoading(false);
    }
  }, []);

  // Load students
  // Load students
  // Load students
  useEffect(() => {
    const loadStudents = async () => {
      await fetchStudents();
    };

    loadStudents();
  }, [fetchStudents]);

  // Edit student
  const handleEdit = (student) => {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?",
    );

    if (!confirmDelete) return;

    try {
      await deleteStudent(id);
      await fetchStudents();
      alert("Student deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete student.");
    }
  };

  return (
    <div className="app-container">
      <h1>Student Registration System</h1>

      <StudentForm
        key={editingStudent ? editingStudent.id : "new"}
        editingStudent={editingStudent}
        onStudentAdded={fetchStudents}
        onCancelEdit={handleCancelEdit}
      />

      <h2>Registered Students</h2>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <>
          <h3>Total Students: {students.length}</h3>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.firstName}</td>
                  <td>{student.lastName}</td>
                  <td>{student.email}</td>
                  <td>{student.phoneNumber}</td>
                  <td>
                    <button onClick={() => handleEdit(student)}>Edit</button>

                    <button onClick={() => handleDelete(student.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default App;
