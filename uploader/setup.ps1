# Rakit Sains uploader - setup sekali di Windows.
# Klik kanan file ini > "Run with PowerShell" (atau: powershell -ExecutionPolicy Bypass -File setup.ps1)
$ErrorActionPreference = "Stop"
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $here
Write-Host "== Rakit Sains uploader setup ==" -ForegroundColor Cyan

# 1. Python
$py = (Get-Command py -ErrorAction SilentlyContinue) ; if (-not $py) { $py = Get-Command python -ErrorAction SilentlyContinue }
if (-not $py) {
  Write-Host "Python belum ada, install lewat winget..." -ForegroundColor Yellow
  winget install -e --id Python.Python.3.12 --accept-source-agreements --accept-package-agreements
  $env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")
  $py = Get-Command py -ErrorAction SilentlyContinue ; if (-not $py) { $py = Get-Command python }
}

# 2. venv + Playwright
if (-not (Test-Path "$here\.venv")) { & $py.Source -m venv "$here\.venv" }
& "$here\.venv\Scripts\python.exe" -m pip install --upgrade pip -q
& "$here\.venv\Scripts\python.exe" -m pip install -r "$here\requirements.txt" -q
# pakai Google Chrome yang sudah terpasang; kalau tidak ada, unduh Chromium Playwright
$chrome = Test-Path "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
if (-not $chrome) {
  & "$here\.venv\Scripts\python.exe" -m playwright install chromium
  if (-not (Test-Path "$here\config.json")) { '{ "browser_channel": "" }' | Out-File -Encoding utf8 "$here\config.json" }
}

# 3. Task Scheduler: cek antrean tiap 15 menit selama user login
$task = "Rakit Sains Uploader"
$action = New-ScheduledTaskAction -Execute "$here\.venv\Scripts\pythonw.exe" -Argument "`"$here\rs_upload.py`" run" -WorkingDirectory $here
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 15)
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -DontStopIfGoingOnBatteries -AllowStartIfOnBatteries -ExecutionTimeLimit (New-TimeSpan -Hours 2) -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName $task -Action $action -Trigger $trigger -Settings $settings -Description "Upload otomatis video Rakit Sains" -Force | Out-Null
Write-Host "Task '$task' terpasang (cek antrean tiap 15 menit)." -ForegroundColor Green

# 4. Login sekali
Write-Host "`nSekarang browser uploader akan terbuka. Login ke YouTube, TikTok, Meta Business Suite, dan Instagram," -ForegroundColor Cyan
Write-Host "lalu tutup jendelanya." -ForegroundColor Cyan
& "$here\.venv\Scripts\python.exe" "$here\rs_upload.py" login
Write-Host "`nSelesai. Cek status kapan saja dengan status.bat" -ForegroundColor Green
Read-Host "Tekan Enter untuk menutup"
