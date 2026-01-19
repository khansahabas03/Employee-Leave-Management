import { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import api from "../services/api";

export default function LeaveCalendar() {

  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    api.get("/leaves/all").then(res =>
      setLeaves(res.data.filter(l => l.status === "APPROVED"))
    );
  }, []);

  const tileContent = ({ date }) => {
    const d = date.toISOString().split("T")[0];

    const leave = leaves.find(
      l => d >= l.startDate && d <= l.endDate
    );

    if (!leave) return null;

    const color =
      leave.leaveType === "Vacation" ? "green" : "orange";

    return (
      <span
        title={`${leave.employeeName} (${leave.leaveType})`}
        style={{ color, fontWeight: "bold" }}
      >
        ●
      </span>
    );
  };

  return (
    <div className="card p-3 mt-3">
      <h5>Leave Calendar</h5>
      <Calendar tileContent={tileContent} />
      <small className="text-muted">
        🟢 Vacation | 🟠 Sick
      </small>
    </div>
  );
}
