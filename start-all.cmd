@echo off
title PayFlow - Local (D: drive caches)
cd /d %~dp0

set MAVEN_USER_HOME=D:\payflow-run\.m2
set TEMP=D:\payflow-run\tmp
set TMP=D:\payflow-run\tmp
if not exist "%MAVEN_USER_HOME%" mkdir "%MAVEN_USER_HOME%"
if not exist "%TEMP%" mkdir "%TEMP%"

echo PayFlow - Maven/npm use D:\payflow-run
echo.

start "PayFlow Employee :8081" cmd /k "set MAVEN_USER_HOME=D:\payflow-run\.m2&& set TEMP=D:\payflow-run\tmp&& set TMP=D:\payflow-run\tmp&& cd /d %~dp0employee-service && run.cmd"
echo Waiting 35s...
timeout /t 35 /nobreak >nul

start "PayFlow Attendance :8082" cmd /k "set MAVEN_USER_HOME=D:\payflow-run\.m2&& set TEMP=D:\payflow-run\tmp&& set TMP=D:\payflow-run\tmp&& cd /d %~dp0attendance-service && run.cmd"
echo Waiting 35s...
timeout /t 35 /nobreak >nul

start "PayFlow Payslip :8083" cmd /k "set MAVEN_USER_HOME=D:\payflow-run\.m2&& set TEMP=D:\payflow-run\tmp&& set TMP=D:\payflow-run\tmp&& cd /d %~dp0payslip-service && run.cmd"
echo Waiting 30s...
timeout /t 30 /nobreak >nul

start "PayFlow UI :5173" cmd /k "cd /d %~dp0frontend && if not exist node_modules npm install --cache D:\payflow-run\npm-cache && npm run dev"

echo.
echo Open http://localhost:5173 when all windows show Started
echo Demo data: May 2026
pause
