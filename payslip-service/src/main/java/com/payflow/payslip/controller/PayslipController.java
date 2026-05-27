package com.payflow.payslip.controller;

import com.payflow.payslip.dto.PayslipResponse;
import com.payflow.payslip.service.PayslipService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/payslip")
public class PayslipController {

    private final PayslipService payslipService;

    public PayslipController(PayslipService payslipService) {
        this.payslipService = payslipService;
    }

    @GetMapping("/all")
    public List<PayslipResponse> getAllPayslips(
            @RequestParam int month,
            @RequestParam int year) {
        return payslipService.generateAllPayslips(month, year);
    }

    @GetMapping("/{employeeId}")
    public PayslipResponse getPayslip(
            @PathVariable Long employeeId,
            @RequestParam int month,
            @RequestParam int year) {
        return payslipService.generatePayslip(employeeId, month, year);
    }
}
