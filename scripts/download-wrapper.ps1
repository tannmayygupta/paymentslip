param([string]$ProjectDir)
$ErrorActionPreference = "Stop"
$propsFile = Join-Path $ProjectDir ".mvn\wrapper\maven-wrapper.properties"
$jarDest = Join-Path $ProjectDir ".mvn\wrapper\maven-wrapper.jar"

$props = Get-Content $propsFile | Where-Object { $_ -match '^wrapperUrl=' }
$wrapperUrl = ($props -split '=', 2)[1].Trim()
New-Item -ItemType Directory -Force -Path (Split-Path $jarDest) | Out-Null
Invoke-WebRequest -Uri $wrapperUrl -OutFile $jarDest -UseBasicParsing
Write-Host "Downloaded maven-wrapper.jar"
