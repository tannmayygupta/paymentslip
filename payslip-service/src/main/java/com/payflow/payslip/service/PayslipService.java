package com.payflow.payslip.service;

import com.payflow.payslip.calculator.PayslipCalculator;
import com.payflow.payslip.client.AttendanceServiceClient;
import com.payflow.payslip.client.EmployeeServiceClient;
import com.payflow.payslip.dto.AttendanceDto;
import com.payflow.payslip.dto.EmployeeDto;
import com.payflow.payslip.dto.PayslipResponse;
import com.payflow.payslip.exception.EmployeeNotFoundException;
import feign.FeignException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;

@Service
public class PayslipService {

    private final EmployeeServiceClient employeeServiceClient;
    private final AttendanceServiceClient attendanceServiceClient;
    private final PayslipCalculator payslipCalculator;

    public PayslipService(
            EmployeeServiceClient employeeServiceClient,
            AttendanceServiceClient attendanceServiceClient,
            PayslipCalculator payslipCalculator) {
        this.employeeServiceClient = employeeServiceClient;
        this.attendanceServiceClient = attendanceServiceClient;
        this.payslipCalculator = payslipCalculator;
    }

    public PayslipResponse generatePayslip(Long employeeId, int month, int year) {
        EmployeeDto employee = fetchEmployee(employeeId);
        AttendanceDto attendance = fetchAttendance(employeeId, month, year);
        return payslipCalculator.calculate(employee, attendance, month, year);
    }

    public List<PayslipResponse> generateAllPayslips(int month, int year) {
        List<EmployeeDto> employees = employeeServiceClient.getAllEmployees();
        List<PayslipResponse> payslips = new ArrayList<>();

        for (EmployeeDto employee : employees) {
            try {
                AttendanceDto attendance = fetchAttendance(employee.getId(), month, year);
                payslips.add(payslipCalculator.calculate(employee, attendance, month, year));
            } catch (ResponseStatusException ex) {
                // Skip employees without attendance for the period
            }
        }
        return payslips;
    }

    private EmployeeDto fetchEmployee(Long employeeId) {
        try {
            EmployeeDto employee = employeeServiceClient.getEmployeeById(employeeId);
            if (employee == null) {
                throw new EmployeeNotFoundException("Employee not found: " + employeeId);
            }
            return employee;
        } catch (FeignException.NotFound e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Employee not found: " + employeeId);
        }
    }

    private AttendanceDto fetchAttendance(Long employeeId, int month, int year) {
        try {
            return attendanceServiceClient.getAttendance(employeeId, month, year);
        } catch (FeignException.NotFound e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND,
                    "Attendance not found for employee " + employeeId + " in " + month + "/" + year);
        }
    }
}
