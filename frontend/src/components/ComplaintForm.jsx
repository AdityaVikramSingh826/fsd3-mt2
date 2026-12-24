import { useState } from "react";
import { addComplaint } from "../services/complaint.service";

function ComplaintForm() {
  const [form, setForm] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    category: "Classroom",
    location: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await addComplaint(form);

    if (result.complaint) {
      alert("Complaint submitted successfully!");

      setForm({
        studentName: "",
        rollNumber: "",
        email: "",
        category: "Classroom",
        location: "",
        description: "",
      });
    } else {
      alert(result.message || "Submission failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Submit Complaint</h2>

      <input
        name="studentName"
        placeholder="Student Name"
        value={form.studentName}
        onChange={handleChange}
        required
      />

      <input
        name="rollNumber"
        placeholder="Roll Number"
        value={form.rollNumber}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <select name="category" value={form.category} onChange={handleChange}>
        <option>Classroom</option>
        <option>Laboratory</option>
        <option>Library</option>
        <option>Washroom</option>
        <option>Electricity</option>
        <option>Internet</option>
        <option>Other</option>
      </select>

      <input
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Complaint Description"
        value={form.description}
        onChange={handleChange}
        required
      />

      <button type="submit">Submit Complaint</button>
    </form>
  );
}

export default ComplaintForm;
