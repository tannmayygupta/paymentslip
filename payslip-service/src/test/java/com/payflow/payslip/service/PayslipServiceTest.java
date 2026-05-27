package com.payflow.payslip.service;

import com.payflow.payslip.calculator.PayslipCalculator;
import com.payflow.payslip.client.AttendanceServiceClient;
import com.payflow.payslip.client.EmployeeServiceClient;
import com.payflow.payslip.dto.AttendanceDto;
import com.payflow.payslip.dto.EmployeeDto;
import com.payflow.payslip.dto.PayslipResponse;
import com.payflow.payslip.exception.EmployeeNotFoundException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PayslipServiceTest {

    @Mock
    private EmployeeServiceClient employeeServiceClient;

    @Mock
    private AttendanceServiceClient attendanceServiceClient;

    private PayslipService payslipService;

    private PayslipCalculator payslipCalculator;

    @BeforeEach
    void setUp() {
        payslipCalculator = new PayslipCalculator();
        payslipService = new PayslipService(employeeServiceClient, attendanceServiceClient, payslipCalculator);
    }

    @Test
    void test_fullSalaryWhenFullAttendance() {
        EmployeeDto employee = employee(1L, new BigDecimal("22000.00"));
        AttendanceDto attendance = attendance(1L, 5, 2026, 22, 22);

        when(employeeServiceClient.getEmployeeById(1L)).thenReturn(employee);
        when(attendanceServiceClient.getAttendance(eq(1L), anyInt(), anyInt())).thenReturn(attendance);

        PayslipResponse result = payslipService.generatePayslip(1L, 5, 2026);

        assertEquals(new BigDecimal("22000.00"), result.getEarnings().getGrossSalary());
        assertEquals(new BigDecimal("0.00"), result.getDeductions().getLop());
        assertEquals(22, result.getEarnings().getDaysPresent());
    }

    @Test
    void test_lopDeductionWhenAbsent() {
        EmployeeDto employee = employee(2L, new BigDecimal("22000.00"));
        AttendanceDto attendance = attendance(2L, 5, 2026, 18, 22);

        when(employeeServiceClient.getEmployeeById(2L)).thenReturn(employee);
        when(attendanceServiceClient.getAttendance(2L, 5, 2026)).thenReturn(attendance);

        PayslipResponse result = payslipService.generatePayslip(2L, 5, 2026);

        assertEquals(new BigDecimal("4000.00"), result.getDeductions().getLop());
        assertEquals(new BigDecimal("13560.00"), result.getNetSalary());
    }

    @Test
    void test_pfAppliedWhenAttendanceAboveThreshold() {
        EmployeeDto employee = employee(3L, new BigDecimal("50000.00"));
        AttendanceDto attendance = attendance(3L, 5, 2026, 15, 22);

        when(employeeServiceClient.getEmployeeById(3L)).thenReturn(employee);
        when(attendanceServiceClient.getAttendance(3L, 5, 2026)).thenReturn(attendance);

        PayslipResponse result = payslipService.generatePayslip(3L, 5, 2026);

        assertEquals(new BigDecimal("6000.00"), result.getDeductions().getPf());
    }

    @Test
    void test_taxAppliedWhenSalaryAboveThreshold() {
        EmployeeDto employee = employee(4L, new BigDecimal("50000.00"));
        AttendanceDto attendance = attendance(4L, 5, 2026, 22, 22);

        when(employeeServiceClient.getEmployeeById(4L)).thenReturn(employee);
        when(attendanceServiceClient.getAttendance(4L, 5, 2026)).thenReturn(attendance);

        PayslipResponse result = payslipService.generatePayslip(4L, 5, 2026);

        assertTrue(result.getDeductions().getTax().compareTo(new BigDecimal("4999")) > 0);
    }

    @Test
    void test_zeroSalaryWhenZeroDaysPresent() {
        EmployeeDto employee = employee(5L, new BigDecimal("75000.00"));
        AttendanceDto attendance = attendance(5L, 5, 2026, 0, 22);

        when(employeeServiceClient.getEmployeeById(5L)).thenReturn(employee);
        when(attendanceServiceClient.getAttendance(5L, 5, 2026)).thenReturn(attendance);

        PayslipResponse result = payslipService.generatePayslip(5L, 5, 2026);

        assertEquals(new BigDecimal("0.00"), result.getEarnings().getGrossSalary());
        assertEquals(new BigDecimal("0.00"), result.getDeductions().getPf());
        assertEquals(new BigDecimal("0.00"), result.getDeductions().getTax());
        assertEquals(new BigDecimal("0.00"), result.getNetSalary());
    }

    @Test
    void test_nullEmployeeThrowsException() {
        EmployeeNotFoundException ex = assertThrows(EmployeeNotFoundException.class,
                () -> payslipCalculator.calculate(null, attendance(1L, 5, 2026, 22, 22), 5, 2026));
        assertTrue(ex.getMessage().contains("Employee"));
    }

    private EmployeeDto employee(Long id, BigDecimal baseSalary) {
        EmployeeDto employee = new EmployeeDto();
        employee.setId(id);
        employee.setName("Test Employee");
        employee.setDepartment("Engineering");
        employee.setDesignation("Developer");
        employee.setBaseSalary(baseSalary);
        employee.setEmail("test@payflow.io");
        return employee;
    }

    private AttendanceDto attendance(Long employeeId, int month, int year, int daysPresent, int totalWorkingDays) {
        AttendanceDto attendance = new AttendanceDto();
        attendance.setEmployeeId(employeeId);
        attendance.setMonth(month);
        attendance.setYear(year);
        attendance.setDaysPresent(daysPresent);
        attendance.setTotalWorkingDays(totalWorkingDays);
        return attendance;
    }
}
