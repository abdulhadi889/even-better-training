# Deploy Even Better Training to Railway once CLI is logged in.
# Usage: .\scripts\deploy-railway.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot\..

railway whoami
if ($LASTEXITCODE -ne 0) { throw "Run: railway login" }

$envFile = "D:\Temp\.env.production.local"
if (-not (Test-Path $envFile)) {
  vercel env pull $envFile --environment=production --yes
}

if (-not (Test-Path ".railway")) {
  railway init --name even-better-training
}

Get-Content $envFile | ForEach-Object {
  if ($_ -match '^\s*#' -or $_ -match '^\s*$') { return }
  $pair = $_.Split("=", 2)
  if ($pair.Length -ne 2) { return }
  $key = $pair[0].Trim()
  $val = $pair[1].Trim().Trim('"')
  if ($key -match '^(VERCEL|TURBO|NX_)') { return }
  if ($val -eq "[SENSITIVE]" -or $val -eq "") { return }
  railway variables --set "$key=$val" 2>$null
}

railway variables --set "NEXT_PUBLIC_APP_URL=https://evenbettertraining.co.uk"
railway up --detach
railway domain
