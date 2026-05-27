# PayFlow — HR Microservices Platform

A production-style HR management system built with three Spring Boot microservices and a modern React dashboard for employees, attendance, and payslip orchestration.

![Java](https://img.shields.io/badge/Java-17-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-green)
![React](https://img.shields.io/badge/React-18-blue)
![Docker](https://img.shields.io/badge/Docker-Compose-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## Architecture

```
┌─────────────┐     ┌──────────────────┐     ┌────────────────────┐
│   Browser   │────▶│ Employee :8081   │────▶│ H2 / MySQL         │
│  :3000      │     └──────────────────┘     └────────────────────┘
│  (Nginx)    │     ┌──────────────────┐     ┌────────────────────┐
│             │────▶│ Attendance :8082 │────▶│ H2 / MySQL         │
│             │     └──────────────────┘     └────────────────────┘
│             │     ┌──────────────────┐
│             │────▶│ Payslip :8083    │──Feign──▶ Employee Service
│             │     │  (orchestrator)  │──Feign──▶ Attendance Service
└─────────────┘     └──────────────────┘
```

| Service | Port | Responsibility |
|---------|------|----------------|
| employee-service | 8081 | Employee master data (CRUD) |
| attendance-service | 8082 | Monthly attendance records |
| payslip-service | 8083 | Payslip calculation via OpenFeign |
| frontend | 3000 | React + Vite dashboard (Nginx) |

## Tech Stack

- **Backend:** Java 17, Spring Boot 3.2, Spring Data JPA, OpenFeign, H2 (dev) / MySQL (prod)
- **Frontend:** React 18, Vite, TailwindCSS, Framer Motion, Recharts, Axios, React Router v6
- **DevOps:** Docker, Docker Compose, GitHub Actions

## Prerequisites

- Java 17+
- Maven 3.9+
- Node.js 18+
- Docker & Docker Compose (for containerized run)

## Quick Start

### Option A — Docker Compose (recommended)

```bash
cd hr-microservices
docker compose up --build
```

| URL | Service |
|-----|---------|
| http://localhost:3000 | PayFlow Dashboard |
| http://localhost:8081/employees | Employee API |
| http://localhost:8082/attendance/1/5/2026 | Attendance API |
| http://localhost:8083/payslip/1?month=5&year=2026 | Payslip API |

The frontend is built with API URLs pointing to `localhost` so your browser can reach the backend services from the host machine.

### Option B — Run manually (no Docker)

You need **Java 17+** and **Node 18+**. Maven is included via `mvnw.cmd` (no global `mvn` install required).

**Windows — double-click or run in 3 separate terminals:**

```powershell
cd hr-microservices\employee-service
.\run.cmd
```

```powershell
cd hr-microservices\attendance-service
.\run.cmd
```

```powershell
cd hr-microservices\payslip-service
.\run.cmd
```

First run downloads Maven automatically (~10 MB). Requires free disk space on `C:`.

**Or use mvnw from project root:**

```powershell
cd hr-microservices
.\mvnw.cmd -f employee-service/pom.xml spring-boot:run
```

**Install global Maven (optional):**

```powershell
# If winget works on your machine:
winget install --id Apache.Maven -e

# Or run the install script (needs ~150 MB free disk):
powershell -ExecutionPolicy Bypass -File scripts\install-maven.ps1
```

Then close and reopen the terminal and run `mvn -version`.

**Terminal 4 — Frontend**
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## API Documentation

### Employee Service (`:8081`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/employees` | List all employees |
| GET | `/employees/{id}` | Get employee by ID |
| POST | `/employees` | Create employee |
| PUT | `/employees/{id}` | Update employee |
| DELETE | `/employees/{id}` | Delete employee |

### Attendance Service (`:8082`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/attendance/{employeeId}` | All records for employee |
| GET | `/attendance/{employeeId}/{month}/{year}` | Record for period |
| GET | `/attendance?month=&year=` | All records for month |
| POST | `/attendance` | Create attendance |
| PUT | `/attendance/{id}` | Update attendance |

### Payslip Service (`:8083`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/payslip/{employeeId}?month=5&year=2026` | Single payslip |
| GET | `/payslip/all?month=5&year=2026` | Batch payslips |

**Payslip calculation rules:**
- `dailyRate = baseSalary / totalWorkingDays`
- `grossSalary = dailyRate × daysPresent`
- PF: 12% of base salary if `daysPresent >= 15`
- Tax: 10% of gross if `grossSalary > 15000`
- LOP (shown on slip): `(totalWorkingDays - daysPresent) × dailyRate` — informational; gross is already pro-rated by days present
- `netSalary = grossSalary - PF - Tax` (minimum 0)

## Unit Tests

Payslip service includes Mockito unit tests (no Spring context):

```bash
cd payslip-service
mvn test
```

Test class: `PayslipServiceTest` — 6 cases covering full attendance, LOP, PF, tax, zero days, and null employee.

## Project Structure

```
hr-microservices/
├── employee-service/
├── attendance-service/
├── payslip-service/
├── frontend/
├── docker-compose.yml
├── .github/workflows/ci.yml
└── README.md
```

## Screenshots

> Add screenshots of the Dashboard, Employees table, Payslip view, and Attendance grid here after running the application.

## License

MIT License — see [LICENSE](LICENSE) for details.
