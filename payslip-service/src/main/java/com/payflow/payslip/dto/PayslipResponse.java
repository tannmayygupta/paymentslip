package com.payflow.payslip.dto;

import java.math.BigDecimal;

public class PayslipResponse {

    private EmployeeDto employee;
    private AttendanceDto attendance;
    private EarningsDto earnings;
    private DeductionsDto deductions;
    private BigDecimal netSalary;
    private int month;
    private int year;

    public PayslipResponse() {
    }

    public EmployeeDto getEmployee() {
        return employee;
    }

    public void setEmployee(EmployeeDto employee) {
        this.employee = employee;
    }

    public AttendanceDto getAttendance() {
        return attendance;
    }

    public void setAttendance(AttendanceDto attendance) {
        this.attendance = attendance;
    }

    public EarningsDto getEarnings() {
        return earnings;
    }

    public void setEarnings(EarningsDto earnings) {
        this.earnings = earnings;
    }

    public DeductionsDto getDeductions() {
        return deductions;
    }

    public void setDeductions(DeductionsDto deductions) {
        this.deductions = deductions;
    }

    public BigDecimal getNetSalary() {
        return netSalary;
    }

    public void setNetSalary(BigDecimal netSalary) {
        this.netSalary = netSalary;
    }

    public int getMonth() {
        return month;
    }

    public void setMonth(int month) {
        this.month = month;
    }

    public int getYear() {
        return year;
    }

    public void setYear(int year) {
        this.year = year;
    }
}
