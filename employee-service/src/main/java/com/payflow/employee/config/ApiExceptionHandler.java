package com.payflow.employee.config;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class ApiExceptionHandler {

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ProblemDetail handleDataIntegrity(DataIntegrityViolationException ex) {
        String message = "Could not save employee";
        String detail = ex.getMostSpecificCause().getMessage();
        if (detail != null && detail.toLowerCase().contains("email")) {
            message = "An employee with this email already exists";
        } else if (detail != null && detail.toLowerCase().contains("primary")) {
            message = "Employee id conflict — restart the employee service and try again";
        }
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, message);
        problem.setTitle("Conflict");
        return problem;
    }
}
