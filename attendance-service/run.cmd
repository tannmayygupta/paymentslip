@echo off
cd /d %~dp0
if not defined JAVA_HOME (
  for /f "usebackq delims=" %%H in (`powershell -NoProfile -Command "$o = java -XshowSettings:properties -version 2>&1 | Out-String; if ($o -match 'java.home = (.+)') { $matches[1].Trim() }"`) do set "JAVA_HOME=%%H"
)
call ..\mvnw.cmd -f pom.xml spring-boot:run
