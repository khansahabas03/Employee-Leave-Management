import { useEffect, useState } from "react";
import api from "../services/api";

export default function LeaveBalance() {

    const [balance, setBalance] = useState({});

    useEffect(() => {
        const empId = localStorage.getItem("employeeId");

        api.get(`/users/balance/${empId}`)
            .then(res => setBalance(res.data));
    }, []);

    return (
        <div className="card p-3 mt-3">
            <h5>Leave Balance</h5>
            <p>Vacation: {balance.vacationBalance}</p>
            <p>Sick: {balance.sickBalance}</p>
        </div>
    );
}
