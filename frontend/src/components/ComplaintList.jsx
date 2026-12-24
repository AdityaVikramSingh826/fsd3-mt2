import { Link } from "react-router-dom";
import { deleteComplaint } from "../services/complaint.service";

function ComplaintList({ complaints, refresh }) {
  const handleDelete = async (id) => {
    if (window.confirm("Delete this complaint?")) {
      await deleteComplaint(id);
      refresh();
    }
  };

  return (
    <div>
      <h2>All Complaints</h2>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll Number</th>
            <th>Category</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {complaints.map((c) => (
            <tr key={c._id}>
              <td>{c.studentName}</td>

              <td>{c.rollNumber}</td>

              <td>{c.category}</td>

              <td>{c.status}</td>

              <td>
                <Link to={`/complaints/${c._id}`}>View</Link>

                {" | "}

                <button onClick={() => handleDelete(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ComplaintList;
