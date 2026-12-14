@echo off
cd /d "%~dp0"
".venv\Scripts\python.exe" rs_upload.py status
pause
