package com.payflow.payslip.calculator;

import com.payflow.payslip.dto.AttendanceDto;
import com.payflow.payslip.dto.DeductionsDto;
import com.payflow.payslip.dto.EarningsDto;
import com.payflow.payslip.dto.EmployeeDto;
import com.payflow.payslip.dto.PayslipResponse;
import com.payflow.payslip.exception.EmployeeNotFoundException;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Component
public class PayslipCalculator {

    private static final BigDecimal PF_RATE = new BigDecimal("0.12");
    private static final BigDecimal TAX_RATE = new BigDecimal("0.10");
    private static final BigDecimal TAX_THRESHOLD = new BigDecimal("15000");
    private static final int PF_MIN_DAYS = 15;
    private static final int MONEY_SCALE = 2;

    public PayslipResponse calculate(EmployeeDto employee, AttendanceDto attendance, int month, int year) {
        if (employee == null) {
            throw new EmployeeNotFoundException("Employee data is required for payslip calculation");
        }
        if (attendance == null) {
            throw new IllegalArgumentException("Attendance data is required for payslip calculation");
        }

        BigDecimal baseSalary = employee.getBaseSalary();
        int daysPresent = attendance.getDaysPresent();
        int totalWorkingDays = attendance.getTotalWorkingDays();

        BigDecimal dailyRate = baseSalary.divide(
                BigDecimal.valueOf(totalWorkingDays), MONEY_SCALE, RoundingMode.HALF_UP);
        BigDecimal grossSalary = dailyRate.multiply(BigDecimal.valueOf(daysPresent))
                .setScale(MONEY_SCALE, RoundingMode.HALF_UP);

        BigDecimal pf = daysPresent >= PF_MIN_DAYS
                ? baseSalary.multiply(PF_RATE).setScale(MONEY_SCALE, RoundingMode.HALF_UP)
                : BigDecimal.ZERO.setScale(MONEY_SCALE, RoundingMode.HALF_UP);

        BigDecimal tax = grossSalary.compareTo(TAX_THRESHOLD) > 0
                ? grossSalary.multiply(TAX_RATE).setScale(MONEY_SCALE, RoundingMode.HALF_UP)
                : BigDecimal.ZERO.setScale(MONEY_SCALE, RoundingMode.HALF_UP);

        // Gross is already pro-rated by days present; LOP line is informational only (not deducted again).
        int absentDays = Math.max(0, totalWorkingDays - daysPresent);
        BigDecimal lop = dailyRate.multiply(BigDecimal.valueOf(absentDays))
                .setScale(MONEY_SCALE, RoundingMode.HALF_UP);

        BigDecimal totalDeductions = pf.add(tax).add(lop).setScale(MONEY_SCALE, RoundingMode.HALF_UP);
        BigDecimal netSalary = grossSalary.subtract(pf).subtract(tax)
                .max(BigDecimal.ZERO)
                .setScale(MONEY_SCALE, RoundingMode.HALF_UP);

        PayslipResponse response = new PayslipResponse();
        response.setEmployee(employee);
        response.setAttendance(attendance);
        response.setEarnings(new EarningsDto(dailyRate, grossSalary, daysPresent));
        response.setDeductions(new DeductionsDto(pf, tax, lop, totalDeductions));
        response.setNetSalary(netSalary);
        response.setMonth(month);
        response.setYear(year);
        return response;
    }
}
