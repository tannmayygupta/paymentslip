package com.payflow.attendance.repository;

import com.payflow.attendance.model.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findByEmployeeId(Long employeeId);

    Optional<Attendance> findByEmployeeIdAndMonthAndYear(Long employeeId, int month, int year);

    boolean existsByEmployeeIdAndMonthAndYear(Long employeeId, int month, int year);
}
