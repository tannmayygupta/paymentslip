@echo off
echo Building all services (close other Java apps first to save RAM)...
cd /d %~dp0\..
call mvnw.cmd -f employee-service/pom.xml package -DskipTests -q
if errorlevel 1 exit /b 1
call mvnw.cmd -f attendance-service/pom.xml package -DskipTests -q
if errorlevel 1 exit /b 1
call mvnw.cmd -f payslip-service/pom.xml package -DskipTests -q
if errorlevel 1 exit /b 1
echo Build complete. Run start-jars.cmd to launch.
