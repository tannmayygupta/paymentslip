package com.payflow.payslip.dto;

import java.math.BigDecimal;

public class EarningsDto {

    private BigDecimal dailyRate;
    private BigDecimal grossSalary;
    private int daysPresent;

    public EarningsDto() {
    }

    public EarningsDto(BigDecimal dailyRate, BigDecimal grossSalary, int daysPresent) {
        this.dailyRate = dailyRate;
        this.grossSalary = grossSalary;
        this.daysPresent = daysPresent;
    }

    public BigDecimal getDailyRate() {
        return dailyRate;
    }

    public void setDailyRate(BigDecimal dailyRate) {
        this.dailyRate = dailyRate;
    }

    public BigDecimal getGrossSalary() {
        return grossSalary;
    }

    public void setGrossSalary(BigDecimal grossSalary) {
        this.grossSalary = grossSalary;
    }

    public int getDaysPresent() {
        return daysPresent;
    }

    public void setDaysPresent(int daysPresent) {
        this.daysPresent = daysPresent;
    }
}
