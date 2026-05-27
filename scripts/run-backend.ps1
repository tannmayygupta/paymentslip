# Starts all 3 Spring Boot services in separate windows (no Docker)
$root = Split-Path $PSScriptRoot -Parent

function Start-ServiceWindow($name, $dir) {
    $path = Join-Path $root $dir
    $mvnw = Join-Path $root "mvnw.cmd"
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$path'; & '$mvnw' -f pom.xml spring-boot:run" -WindowStyle Normal
    Write-Host "Started $name in new window..."
    Start-Sleep -Seconds 3
}

Write-Host "Starting PayFlow backend services..." -ForegroundColor Cyan
Write-Host "Make sure Maven wrapper exists (run install-maven.ps1 OR first mvnw will auto-download wrapper jar)" -ForegroundColor Yellow

Start-ServiceWindow "Employee Service (8081)" "employee-service"
Start-ServiceWindow "Attendance Service (8082)" "attendance-service"
Start-ServiceWindow "Payslip Service (8083)" "payslip-service"

Write-Host ""
Write-Host "Backend starting. Wait ~30-60 seconds, then in another terminal:" -ForegroundColor Green
Write-Host "  cd frontend"
Write-Host "  npm run dev"
Write-Host ""
Write-Host "Open http://localhost:5173" -ForegroundColor Green
