package com.elms.emp.dto;

import lombok.Data;

@Data
public class ProcessLeaveRequest {
    private boolean approve;
    private String comment;
}
