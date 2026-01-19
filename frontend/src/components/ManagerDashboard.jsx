import Navbar from "./Navbar";
import { useEffect, useState } from "react";
import api from "../services/api";
import Swal from "sweetalert2";
import LeaveCalendar from "./LeaveCalendar";

export default function ManagerDashboard() {

    const [leaves, setLeaves] = useState([]);

    const loadLeaves = () => {
        api.get("/leaves/all")
            .then(res => setLeaves(res.data))
            .catch(err => console.error(err));
    };

    useEffect(() => {
        loadLeaves();
    }, []);

    const processLeave = async (id, approve) => {

        const { value: comment } = await Swal.fire({
            title: approve ? "Approve Leave" : "Reject Leave",
            input: "textarea",
            inputLabel: "Manager Comment",
            inputPlaceholder: "Enter comment (optional for approval)",
            inputAttributes: {
                rows: 3
            },
            showCancelButton: true,
            confirmButtonText: approve ? "Approve" : "Reject",
            confirmButtonColor: approve ? "#198754" : "#dc3545",
            preConfirm: (value) => {
                if (!approve && (!value || value.trim() === "")) {
                    Swal.showValidationMessage(
                        "Comment is required when rejecting a leave"
                    );
                }
                return value;
            }
        });

        if (comment === undefined) return; // cancelled

        try {
            await api.put(`/leaves/process/${id}`, {
                approve,
                comment
            });

            Swal.fire(
                "Success",
                approve ? "Leave Approved" : "Leave Rejected",
                "success"
            );

            loadLeaves(); // 🔥 auto refresh

        } catch (err) {
            Swal.fire("Error", "Action failed", "error");
        }
    };


    return (
        <>
            <Navbar />

            <div className="container mt-4">

                <LeaveCalendar />

                <table className="table table-bordered mt-4">
                    <thead>
                        <tr>
                            <th>Emp ID</th>
                            <th>Name</th>
                            <th>Type</th>
                            <th>From</th>
                            <th>To</th>
                            <th>Reason</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {leaves.map(l => (
                            <tr key={l.id}>
                                <td>{l.employeeId}</td>
                                <td>{l.employeeName}</td>
                                <td>{l.leaveType}</td>
                                <td>{l.startDate}</td>
                                <td>{l.endDate}</td>
                                <td>{l.reason}</td>
                                <td>
                                    <span className={
                                        l.status === "APPROVED"
                                            ? "text-success"
                                            : l.status === "REJECTED"
                                                ? "text-danger"
                                                : "text-warning"
                                    }>
                                        {l.status}
                                    </span>
                                </td>
                                <td>
                                    {l.status === "PENDING" && (
                                        <>
                                            <button
                                                className="btn btn-success btn-sm me-2"
                                                onClick={() => processLeave(l.id, true)}
                                            >
                                                Approve
                                            </button>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => processLeave(l.id, false)}
                                            >
                                                Reject
                                            </button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </div>
        </>
    );
}
