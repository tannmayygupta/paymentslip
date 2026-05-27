package com.payflow.attendance.service;

import com.payflow.attendance.model.Attendance;
import com.payflow.attendance.repository.AttendanceRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;

    public AttendanceService(AttendanceRepository attendanceRepository) {
        this.attendanceRepository = attendanceRepository;
    }

    public List<Attendance> findByEmployeeId(Long employeeId) {
        return attendanceRepository.findByEmployeeId(employeeId);
    }

    public Attendance findByEmployeeIdAndMonthAndYear(Long employeeId, int month, int year) {
        return attendanceRepository.findByEmployeeIdAndMonthAndYear(employeeId, month, year)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                        "Attendance not found for employee " + employeeId + " in " + month + "/" + year));
    }

    public Attendance create(Attendance attendance) {
        validateAttendance(attendance);
        if (attendanceRepository.existsByEmployeeIdAndMonthAndYear(
                attendance.getEmployeeId(), attendance.getMonth(), attendance.getYear())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Attendance already exists for this employee and period");
        }
        attendance.setId(null);
        return attendanceRepository.save(attendance);
    }

    public Attendance update(Long id, Attendance attendance) {
        Attendance existing = attendanceRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Attendance not found: " + id));
        existing.setDaysPresent(attendance.getDaysPresent());
        existing.setTotalWorkingDays(attendance.getTotalWorkingDays());
        validateAttendance(existing);
        return attendanceRepository.save(existing);
    }

    private void validateAttendance(Attendance attendance) {
        if (attendance.getTotalWorkingDays() < 1) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Total working days must be at least 1");
        }
        if (attendance.getDaysPresent() < 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Days present cannot be negative");
        }
        if (attendance.getDaysPresent() > attendance.getTotalWorkingDays()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Days present cannot exceed total working days");
        }
        if (attendance.getMonth() < 1 || attendance.getMonth() > 12) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Month must be between 1 and 12");
        }
        if (attendance.getYear() < 2000 || attendance.getYear() > 2100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Year must be between 2000 and 2100");
        }
    }

    public List<Attendance> findByMonthAndYear(int month, int year) {
        return attendanceRepository.findAll().stream()
                .filter(a -> a.getMonth() == month && a.getYear() == year)
                .toList();
    }
}
