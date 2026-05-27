package com.payflow.payslip.dto;

import java.math.BigDecimal;

public class DeductionsDto {

    private BigDecimal pf;
    private BigDecimal tax;
    private BigDecimal lop;
    private BigDecimal total;

    public DeductionsDto() {
    }

    public DeductionsDto(BigDecimal pf, BigDecimal tax, BigDecimal lop, BigDecimal total) {
        this.pf = pf;
        this.tax = tax;
        this.lop = lop;
        this.total = total;
    }

    public BigDecimal getPf() {
        return pf;
    }

    public void setPf(BigDecimal pf) {
        this.pf = pf;
    }

    public BigDecimal getTax() {
        return tax;
    }

    public void setTax(BigDecimal tax) {
        this.tax = tax;
    }

    public BigDecimal getLop() {
        return lop;
    }

    public void setLop(BigDecimal lop) {
        this.lop = lop;
    }

    public BigDecimal getTotal() {
        return total;
    }

    public void setTotal(BigDecimal total) {
        this.total = total;
    }
}
