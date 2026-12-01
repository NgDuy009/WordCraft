param([string]$Target = (Join-Path $env:USERPROFILE 'Downloads\WordCraft_5.1_Full_Expo58\WordCraft_5.1'))
$ErrorActionPreference = 'Stop'
$Source = $PSScriptRoot
if (!(Test-Path -LiteralPath (Join-Path $Target 'package.json')) -or !(Test-Path -LiteralPath (Join-Path $Target 'src\sync-db.js'))) { throw "WordCraft project not found: $Target. Use -Target with the project folder." }
$pkg = Get-Content -LiteralPath (Join-Path $Target 'package.json') -Raw | ConvertFrom-Json
if ($pkg.name -ne 'wordcraft') { throw 'Target is not WordCraft.' }
if ([IO.Path]::GetFullPath($Source).TrimEnd('\') -eq [IO.Path]::GetFullPath($Target).TrimEnd('\')) { throw 'This is the source folder. Run npm.cmd install and Expo directly here.' }
$files = @('App.js','app.json','src\cloud.js','src\store.js','supabase\confirm-signup.html','tests\auth-52.test.cjs','README_5.3.md')
foreach($f in $files) { if (!(Test-Path -LiteralPath (Join-Path $Source $f))) { throw "Missing patch file: $f" } }
$backup = Join-Path $Target ('.wordcraft-backup-v53-' + (Get-Date -Format 'yyyyMMdd-HHmmss-fff'))
foreach($f in $files) {
  $dest = Join-Path $Target $f
  if(Test-Path -LiteralPath $dest) {
    $b = Join-Path $backup $f
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $b) | Out-Null
    Copy-Item -LiteralPath $dest -Destination $b -Force
  }
}
foreach($f in $files) {
  $dest = Join-Path $Target $f
  New-Item -ItemType Directory -Force -Path (Split-Path -Parent $dest) | Out-Null
  Copy-Item -LiteralPath (Join-Path $Source $f) -Destination $dest -Force
}
Write-Host 'WordCraft 5.3 patch applied.' -ForegroundColor Green
Write-Host "Backup: $backup"
Write-Host 'Existing .env, database, vocabulary and dependencies preserved.'
