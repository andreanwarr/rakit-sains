@echo off
rem Jalankan antrean sekarang (tidak perlu nunggu jadwal 15 menit). Tambah --dry-run untuk uji tanpa publish.
cd /d "%~dp0"
".venv\Scripts\python.exe" rs_upload.py run %*
pause
