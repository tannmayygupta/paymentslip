@echo off
setlocal EnableExtensions

set "MAVEN_PROJECTBASEDIR=%~dp0"
if "%MAVEN_PROJECTBASEDIR:~-1%"=="\" set "MAVEN_PROJECTBASEDIR=%MAVEN_PROJECTBASEDIR:~0,-1%"

set "WRAPPER_JAR=%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar"

if not exist "%WRAPPER_JAR%" (
  echo Downloading Maven Wrapper...
  powershell -NoProfile -ExecutionPolicy Bypass -File "%MAVEN_PROJECTBASEDIR%\scripts\download-wrapper.ps1" -ProjectDir "%MAVEN_PROJECTBASEDIR%\"
  if errorlevel 1 exit /b 1
)

if not defined JAVA_HOME (
  for /f "usebackq delims=" %%H in (`powershell -NoProfile -Command "$o = java -XshowSettings:properties -version 2>&1 | Out-String; if ($o -match 'java.home = (.+)') { $matches[1].Trim() }"`) do set "JAVA_HOME=%%H"
)

if defined JAVA_HOME (
  set "JAVA_EXE=%JAVA_HOME%\bin\java.exe"
) else (
  set "JAVA_EXE=java.exe"
)

if not exist "%JAVA_EXE%" (
  echo ERROR: Java not found. Install JDK 17+ and set JAVA_HOME.
  exit /b 1
)

"%JAVA_EXE%" ^
  %MAVEN_OPTS% ^
  -classpath "%WRAPPER_JAR%" ^
  "-Dmaven.multiModuleProjectDirectory=%MAVEN_PROJECTBASEDIR%" ^
  org.apache.maven.wrapper.MavenWrapperMain %*

exit /b %ERRORLEVEL%
