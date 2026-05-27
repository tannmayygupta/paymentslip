# Installs Apache Maven 3.9.9 for current user (no winget required)
$ErrorActionPreference = "Stop"

$version = "3.9.16"
$installDir = Join-Path $env:LOCALAPPDATA "apache-maven-$version"
$zipPath = Join-Path $env:TEMP "apache-maven-$version-bin.zip"
$downloadUrl = "https://dlcdn.apache.org/maven/maven-3/$version/binaries/apache-maven-$version-bin.zip"

Write-Host "Downloading Maven $version..." -ForegroundColor Cyan
Invoke-WebRequest -Uri $downloadUrl -OutFile $zipPath -UseBasicParsing

if (Test-Path $installDir) {
    Remove-Item $installDir -Recurse -Force
}

Write-Host "Extracting to $installDir..." -ForegroundColor Cyan
$extractTemp = Join-Path $env:TEMP "maven-extract-$version"
if (Test-Path $extractTemp) { Remove-Item $extractTemp -Recurse -Force }
New-Item -ItemType Directory -Force -Path $extractTemp | Out-Null
tar -xf $zipPath -C $extractTemp
Remove-Item $zipPath -Force
$inner = Get-ChildItem $extractTemp -Directory | Select-Object -First 1
Move-Item -Path $inner.FullName -Destination $installDir -Force
Remove-Item $extractTemp -Recurse -Force -ErrorAction SilentlyContinue

$mavenBin = Join-Path $installDir "bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")

if ($userPath -notlike "*$mavenBin*") {
    $newPath = if ([string]::IsNullOrEmpty($userPath)) { $mavenBin } else { "$userPath;$mavenBin" }
    [Environment]::SetEnvironmentVariable("Path", $newPath, "User")
    $env:Path = "$env:Path;$mavenBin"
    Write-Host "Added Maven to your user PATH." -ForegroundColor Green
} else {
    Write-Host "Maven bin already on PATH." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Maven installed successfully!" -ForegroundColor Green
Write-Host "Location: $installDir"
Write-Host ""
Write-Host "IMPORTANT: Close this terminal and open a NEW one, then run:" -ForegroundColor Yellow
Write-Host "  mvn -version"
Write-Host ""

& (Join-Path $mavenBin "mvn.cmd") -version
