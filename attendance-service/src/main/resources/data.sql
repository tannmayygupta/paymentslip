INSERT INTO attendance_records (id, employee_id, record_month, record_year, days_present, total_working_days) VALUES
(1, 1, 5, 2026, 22, 22),
(2, 2, 5, 2026, 20, 22),
(3, 3, 5, 2026, 18, 22),
(4, 4, 5, 2026, 22, 22),
(5, 5, 5, 2026, 15, 22),
(6, 6, 5, 2026, 0, 22);

ALTER TABLE attendance_records ALTER COLUMN id RESTART WITH 7;
