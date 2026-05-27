CREATE TABLE IF NOT EXISTS attendance_records (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    employee_id BIGINT NOT NULL,
    record_month INT NOT NULL,
    record_year INT NOT NULL,
    days_present INT NOT NULL,
    total_working_days INT NOT NULL,
    CONSTRAINT uk_attendance_employee_period UNIQUE (employee_id, record_month, record_year)
);
