INSERT INTO employees (id, name, department, designation, base_salary, email, joining_date) VALUES
(1, 'Priya Sharma', 'Engineering', 'Senior Developer', 85000.00, 'priya.sharma@payflow.io', '2022-03-15'),
(2, 'Arjun Mehta', 'Engineering', 'Tech Lead', 120000.00, 'arjun.mehta@payflow.io', '2021-01-10'),
(3, 'Sneha Reddy', 'Human Resources', 'HR Manager', 65000.00, 'sneha.reddy@payflow.io', '2020-06-01'),
(4, 'Rahul Kapoor', 'Finance', 'Financial Analyst', 72000.00, 'rahul.kapoor@payflow.io', '2023-02-20'),
(5, 'Ananya Iyer', 'Marketing', 'Marketing Lead', 68000.00, 'ananya.iyer@payflow.io', '2022-11-05'),
(6, 'Vikram Singh', 'Operations', 'Operations Manager', 75000.00, 'vikram.singh@payflow.io', '2019-08-12');

-- Seed rows use explicit IDs; advance H2 identity so POST /employees gets id 7+
ALTER TABLE employees ALTER COLUMN id RESTART WITH 7;
