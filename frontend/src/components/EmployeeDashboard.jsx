import Navbar from "./Navbar";
import ApplyLeave from "./ApplyLeave";
import LeaveBalance from "./LeaveBalance";
import EmployeeHistory from "./EmployeeHistory";

export default function EmployeeDashboard() {

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <ApplyLeave />
        <LeaveBalance />
        <EmployeeHistory />
      </div>
    </>
  );
}
