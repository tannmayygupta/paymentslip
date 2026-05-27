@echo off
set MAVEN_USER_HOME=D:\payflow-run\.m2
set TEMP=D:\payflow-run\tmp
set TMP=D:\payflow-run\tmp
set JAVA_OPTS=-Xmx384m -Xms128m -XX:MaxMetaspaceSize=128m
set ROOT=%~dp0

if not exist "%ROOT%employee-service\target\employee-service-1.0.0.jar" (
  echo Build first: scripts\build-all.cmd
  pause
  exit /b 1
)

start "Employee :8081" cmd /k "java %JAVA_OPTS% -jar %ROOT%employee-service\target\employee-service-1.0.0.jar"
timeout /t 15 /nobreak >nul
start "Attendance :8082" cmd /k "java %JAVA_OPTS% -jar %ROOT%attendance-service\target\attendance-service-1.0.0.jar"
timeout /t 15 /nobreak >nul
start "Payslip :8083" cmd /k "java %JAVA_OPTS% -jar %ROOT%payslip-service\target\payslip-service-1.0.0.jar"
timeout /t 10 /nobreak >nul
start "UI :5173" cmd /k "cd /d %ROOT%frontend && npm run dev"

echo Open http://localhost:5173
pause
