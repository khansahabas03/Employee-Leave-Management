package com.elms.emp.service;

import com.elms.emp.model.LeaveRequest;
import com.elms.emp.model.User;
import com.elms.emp.repository.LeaveRepository;
import com.elms.emp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class LeaveService {

    @Autowired
    private LeaveRepository leaveRepository;

    @Autowired
    private UserRepository userRepository;

    public LeaveRequest applyLeave(LeaveRequest leave) {

        User user = userRepository.findById(leave.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        leave.setEmployeeName(user.getUsername());
        leave.setStatus("PENDING");

        return leaveRepository.save(leave);
    }

    public LeaveRequest processLeave(String id, boolean approve, String comment) {

        LeaveRequest leave = leaveRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave not found"));

        leave.setManagerComment(comment);

        if (approve) {
            leave.setStatus("APPROVED");
            updateLeaveBalance(leave);
        } else {
            leave.setStatus("REJECTED");
        }

        return leaveRepository.save(leave);
    }



    private void updateLeaveBalance(LeaveRequest leave) {

        User user = userRepository.findById(leave.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        long days = ChronoUnit.DAYS.between(
                leave.getStartDate(), leave.getEndDate()) + 1;

        if ("Vacation".equalsIgnoreCase(leave.getLeaveType())) {
            user.setVacationBalance(user.getVacationBalance() - (int) days);
        } else if ("Sick".equalsIgnoreCase(leave.getLeaveType())) {
            user.setSickBalance(user.getSickBalance() - (int) days);
        }

        userRepository.save(user);
    }

    public List<LeaveRequest> getEmployeeLeaves(String employeeId) {
        return leaveRepository.findByEmployeeId(employeeId);
    }

    public List<LeaveRequest> getAllLeaves() {
        return leaveRepository.findAll();
    }
}




