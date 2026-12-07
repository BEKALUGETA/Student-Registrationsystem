import { useState } from "react";
import { createStudent, updateStudent } from "../services/studentService";

function StudentForm({ editingStudent, onStudentAdded, onCancelEdit }) {
  const [formData, setFormData] = useState({
    firstName: editingStudent?.firstName || "",
    lastName: editingStudent?.lastName || "",
    email: editingStudent?.email || "",
    phoneNumber: editingStudent?.phoneNumber || "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, formData);
        setMessage("Student updated successfully!");
      } else {
        await createStudent(formData);
        setMessage("Student registered successfully!");
      }

      await onStudentAdded();

      if (editingStudent) {
        onCancelEdit();
      } else {
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phoneNumber: "",
        });
      }
    } catch (error) {
      console.error(error);
      setMessage(
        editingStudent
          ? "Failed to update student."
          : "Failed to register student.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="student-form">
      <h2>{editingStudent ? "Update Student" : "Register New Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phoneNumber"
          placeholder="Phone Number"
          value={formData.phoneNumber}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading
            ? "Saving..."
            : editingStudent
              ? "Update Student"
              : "Register Student"}
        </button>

        {editingStudent && (
          <button type="button" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default StudentForm;
