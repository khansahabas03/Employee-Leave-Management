package com.elms.emp.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;

@Document(collection = "leaves")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class LeaveRequest {

    @Id
    private String id;

    private String employeeId;
    private String employeeName;

    private String leaveType;
    private LocalDate startDate;
    private LocalDate endDate;

    private String reason;
    private String status;
    private String managerComment;
}
