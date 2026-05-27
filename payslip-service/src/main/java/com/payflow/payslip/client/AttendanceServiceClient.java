package com.payflow.payslip.client;

import com.payflow.payslip.dto.AttendanceDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "attendance-service", url = "${attendance.service.url}")
public interface AttendanceServiceClient {

    @GetMapping("/attendance/{employeeId}/{month}/{year}")
    AttendanceDto getAttendance(
            @PathVariable("employeeId") Long employeeId,
            @PathVariable("month") int month,
            @PathVariable("year") int year);
}
