import { useState } from "react";
import api from "../services/api";
import Swal from "sweetalert2";

export default function ApplyLeave() {

    const [leave, setLeave] = useState({
        employeeId: localStorage.getItem("employeeId"),
        leaveType: "Vacation",
        startDate: "",
        endDate: "",
        reason: ""
    });

    const apply = async () => {
        try {
            await api.post("/leaves/apply", leave);

            Swal.fire("Success", "Leave applied successfully", "success");
        } catch (err) {
            console.error(err.response?.data || err);
            Swal.fire("Failed", "Error applying leave", "error");
        }
    };

    return (
        <div className="card shadow-sm p-4 mb-4">
            <h5 className="mb-3">Apply for Leave</h5>

            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="form-label">Leave Type</label>
                    <select
                        className="form-control"
                        onChange={e => setLeave({ ...leave, leaveType: e.target.value })}
                    >
                        <option>Vacation</option>
                        <option>Sick</option>
                        <option>Casual</option>
                        <option>Other</option>
                    </select>
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label">Reason</label>
                    <input
                        className="form-control"
                        placeholder="Enter reason"
                        onChange={e => setLeave({ ...leave, reason: e.target.value })}
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label">From Date</label>
                    <input
                        type="date"
                        className="form-control"
                        onChange={e => setLeave({ ...leave, startDate: e.target.value })}
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label">To Date</label>
                    <input
                        type="date"
                        className="form-control"
                        onChange={e => setLeave({ ...leave, endDate: e.target.value })}
                    />
                </div>
            </div>

            <div className="text-end mt-3">
                <button
                    className="btn btn-success px-4"
                    onClick={apply}
                >
                    Submit
                </button>
            </div>


        </div>
    );

}
