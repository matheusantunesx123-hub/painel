@echo off
title Instalador Snake Workstation v3.0
echo ============================================================
echo   Projeto Snake - Snake Workstation v3.0
echo   Instalador para outros computadores Windows (64-bit)
echo ============================================================
echo.
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "install.ps1"
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [AVISO] Se o script PowerShell foi bloqueado, voce pode:
    echo 1. Descompactar Snake_Workstation_Portable.zip nesta pasta
    echo 2. Clicar duas vezes em 'Snake_Workstation.exe'
    echo.
    pause
)
