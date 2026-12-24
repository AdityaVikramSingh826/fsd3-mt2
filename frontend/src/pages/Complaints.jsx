import { useEffect, useState } from "react";

import ComplaintList from "../components/ComplaintList";

import { getComplaints } from "../services/complaint.service";

function Complaints() {
  const [complaints, setComplaints] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  const loadData = async () => {
    const data = await getComplaints();
    setComplaints(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const filtered = complaints.filter((c) => {
    return (
      c.rollNumber.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" || c.category === category) &&
      (status === "" || c.status === status)
    );
  });

  return (
    <div>
      <h1>All Complaints</h1>

      <input
        placeholder="Search by Roll Number"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option>Classroom</option>
        <option>Laboratory</option>
        <option>Library</option>
        <option>Washroom</option>
        <option>Electricity</option>
        <option>Internet</option>
        <option>Other</option>
      </select>

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">All Status</option>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>

      <ComplaintList complaints={filtered} refresh={loadData} />
    </div>
  );
}

export default Complaints;
