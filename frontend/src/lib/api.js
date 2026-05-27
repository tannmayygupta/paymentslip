import axios from 'axios';

const employeeApi = axios.create({
  baseURL: import.meta.env.VITE_EMPLOYEE_API || 'http://localhost:8081',
  headers: { 'Content-Type': 'application/json' },
});

const attendanceApi = axios.create({
  baseURL: import.meta.env.VITE_ATTENDANCE_API || 'http://localhost:8082',
  headers: { 'Content-Type': 'application/json' },
});

const payslipApi = axios.create({
  baseURL: import.meta.env.VITE_PAYSLIP_API || 'http://localhost:8083',
  headers: { 'Content-Type': 'application/json' },
});

export const getEmployees = () => employeeApi.get('/employees');
export const getEmployee = (id) => employeeApi.get(`/employees/${id}`);
export const createEmployee = (data) => employeeApi.post('/employees', data);
export const updateEmployee = (id, data) => employeeApi.put(`/employees/${id}`, data);
export const deleteEmployee = (id) => employeeApi.delete(`/employees/${id}`);

export const getAttendanceByEmployee = (employeeId) =>
  attendanceApi.get(`/attendance/${employeeId}`);
export const getAttendance = (employeeId, month, year) =>
  attendanceApi.get(`/attendance/${employeeId}/${month}/${year}`);
export const getAttendanceByMonth = (month, year) =>
  attendanceApi.get('/attendance', { params: { month, year } });
export const createAttendance = (data) => attendanceApi.post('/attendance', data);
export const updateAttendance = (id, data) => attendanceApi.put(`/attendance/${id}`, data);

export const getPayslip = (employeeId, month, year) =>
  payslipApi.get(`/payslip/${employeeId}`, { params: { month, year } });
export const getAllPayslips = (month, year) =>
  payslipApi.get('/payslip/all', { params: { month, year } });

export { employeeApi, attendanceApi, payslipApi };
