package com.payflow.attendance.controller;

import com.payflow.attendance.model.Attendance;
import com.payflow.attendance.service.AttendanceService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @GetMapping("/{employeeId}")
    public List<Attendance> getAttendanceByEmployee(@PathVariable Long employeeId) {
        return attendanceService.findByEmployeeId(employeeId);
    }

    @GetMapping("/{employeeId}/{month}/{year}")
    public Attendance getAttendanceByPeriod(
            @PathVariable Long employeeId,
            @PathVariable int month,
            @PathVariable int year) {
        return attendanceService.findByEmployeeIdAndMonthAndYear(employeeId, month, year);
    }

    @GetMapping(params = {"month", "year"})
    public List<Attendance> getAttendanceByMonthYear(
            @RequestParam int month,
            @RequestParam int year) {
        return attendanceService.findByMonthAndYear(month, year);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Attendance createAttendance(@RequestBody Attendance attendance) {
        return attendanceService.create(attendance);
    }

    @PutMapping("/{id}")
    public Attendance updateAttendance(@PathVariable Long id, @RequestBody Attendance attendance) {
        return attendanceService.update(id, attendance);
    }
}
