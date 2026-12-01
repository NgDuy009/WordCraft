$ErrorActionPreference='Stop'
$project=(Read-Host 'Supabase Project URL (https://YOUR_PROJECT.supabase.co)').Trim().TrimEnd('/')
$key=(Read-Host 'Supabase Publishable key (sb_publishable_...)').Trim()
if($project -notmatch '^https://[A-Za-z0-9.-]+$' -or $key -notmatch '^sb_publishable_[A-Za-z0-9_-]+$'){throw 'Invalid URL or publishable key. Never use a secret or service_role key.'}
$file=Join-Path $PSScriptRoot '.env'
$lines=@();if(Test-Path $file){$lines=@(Get-Content -LiteralPath $file | Where-Object {$_ -notmatch '^\s*EXPO_PUBLIC_SUPABASE_(URL|KEY)\s*='})}
$lines+=@("EXPO_PUBLIC_SUPABASE_URL=$project","EXPO_PUBLIC_SUPABASE_KEY=$key")
[IO.File]::WriteAllLines($file,[string[]]$lines,(New-Object Text.UTF8Encoding($false)))
Write-Host 'Configuration saved. Restart Expo with npx.cmd expo start --clear.' -ForegroundColor Green
