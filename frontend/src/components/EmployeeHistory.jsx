import { useEffect, useState } from "react";
import api from "../services/api";

export default function EmployeeHistory() {

  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    const empId = localStorage.getItem("employeeId");

    api.get(`/leaves/employee/${empId}`)
      .then(res => setLeaves(res.data));
  }, []);



  return (
    <div className="card p-3 mt-3">
      <h5>My Leave History</h5>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Type</th>
            <th>From</th>
            <th>To</th>
            <th>Status</th>
            <th>Reason</th>
            <th>Manager's Comment</th>

          </tr>
        </thead>
        <tbody>
          {leaves.map(l => (
            <tr key={l._id}>
              <td>{l.leaveType}</td>
              <td>{l.startDate}</td>
              <td>{l.endDate}</td>
              <td>{l.status}</td>
              <td>{l.reason}</td>
              <td>{l.managerComment || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
