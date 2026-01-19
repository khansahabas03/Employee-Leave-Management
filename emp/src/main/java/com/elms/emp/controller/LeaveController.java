package com.elms.emp.controller;

import com.elms.emp.dto.ProcessLeaveRequest;
import com.elms.emp.model.LeaveRequest;
import com.elms.emp.service.LeaveService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/leaves")
@CrossOrigin(origins = "http://localhost:5174")
public class LeaveController {

    @Autowired
    private LeaveService leaveService;

    @PostMapping("/apply")
    public LeaveRequest applyLeave(@RequestBody LeaveRequest leave) {
        return leaveService.applyLeave(leave);
    }

    @GetMapping("/all")
    public List<LeaveRequest> getAllLeaves() {
        return leaveService.getAllLeaves();
    }

    @GetMapping("/employee/{employeeId}")
    public List<LeaveRequest> employeeLeaves(@PathVariable String employeeId) {
        return leaveService.getEmployeeLeaves(employeeId);
    }

    @PutMapping("/process/{id}")
    public LeaveRequest processLeave(
            @PathVariable String id,
            @RequestBody ProcessLeaveRequest request) {

        return leaveService.processLeave(
                id,
                request.isApprove(),
                request.getComment()
        );
    }

}


