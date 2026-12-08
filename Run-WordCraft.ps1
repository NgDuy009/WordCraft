$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
if (!(Test-Path '.env')) {
  Write-Host 'Copy the .env from the working WordCraft project or run Configure-Cloud.ps1 first.' -ForegroundColor Yellow
  exit 1
}
if (!(Test-Path 'node_modules/expo/package.json')) {
  npm.cmd ci
  if ($LASTEXITCODE -ne 0) { throw 'npm ci failed.' }
}
npx.cmd expo start --tunnel --clear
