param([string]$Target = (Join-Path $env:USERPROFILE 'Downloads\WordCraft_5.0_Cloud_Expo58\WordCraft_5.0'))
$ErrorActionPreference = 'Stop'
$Source = $PSScriptRoot
if (!(Test-Path -LiteralPath (Join-Path $Target 'package.json')) -or !(Test-Path -LiteralPath (Join-Path $Target 'src\sync-db.js'))) { throw "WordCraft 5.0 project not found: $Target. Use -Target with the project folder." }
$pkg = Get-Content -LiteralPath (Join-Path $Target 'package.json') -Raw | ConvertFrom-Json
if ($pkg.name -ne 'wordcraft') { throw 'Target is not WordCraft.' }
$files = @('App.js','src\StudyScreen.js','src\exercises.cjs','src\word-icons.cjs','tests\fixes-51.test.cjs')
foreach($f in $files) { if (!(Test-Path -LiteralPath (Join-Path $Source $f))) { throw "Missing patch file: $f" } }
$backup = Join-Path $Target ('.wordcraft-backup-v51-' + (Get-Date -Format 'yyyyMMdd-HHmmss-fff'))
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
Write-Host 'WordCraft 5.1 patch applied.' -ForegroundColor Green
Write-Host "Backup: $backup"
Write-Host 'Cloud configuration, database, vocabulary and dependencies have not been changed.'
