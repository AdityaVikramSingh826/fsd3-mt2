import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import { getComplaint, updateComplaint } from "../services/complaint.service";

function ComplaintDetails() {
  const { id } = useParams();

  const [complaint, setComplaint] = useState(null);

  useEffect(() => {
    getComplaint(id).then(setComplaint);
  }, [id]);

  const handleUpdate = async (e) => {
    const result = await updateComplaint(id, {
      status: e.target.value,
    });

    setComplaint(result);

    alert("Status Updated");
  };

  if (!complaint) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>Complaint Details</h1>

      <p>Name: {complaint.studentName}</p>

      <p>Roll Number: {complaint.rollNumber}</p>

      <p>Email: {complaint.email}</p>

      <p>Category: {complaint.category}</p>

      <p>Location: {complaint.location}</p>

      <p>Description: {complaint.description}</p>

      <h3>Current Status: {complaint.status}</h3>

      <select value={complaint.status} onChange={handleUpdate}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>
    </div>
  );
}

export default ComplaintDetails;
