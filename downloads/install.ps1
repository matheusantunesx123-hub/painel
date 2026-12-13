# ====================================================================
#   Snake Workstation v3.0 — Instalador Automático para Windows
#   Projeto Snake · Always Free & Auto-Hospedado
# ====================================================================

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$ErrorActionPreference = "Stop"

Write-Host "============================================================" -ForegroundColor Green
Write-Host "     SNAKE WORKSTATION v3.0 — INSTALADOR AUTOMATICO        " -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Green
Write-Host ""

$installDir = [System.IO.Path]::Combine($env:LOCALAPPDATA, "Programs", "Snake_Workstation")
$zipTemp = [System.IO.Path]::Combine($env:TEMP, "Snake_Workstation_Portable.zip")

# Fontes de download (tenta Servidor Debian Local / Tailscale primeiro, depois GitHub / Nuvem)
$downloadUrls = @(
    "http://100.112.218.88:8088/downloads/Snake_Workstation_Portable.zip",
    "http://192.168.1.5:8088/downloads/Snake_Workstation_Portable.zip"
)

# Se já houver um zip na mesma pasta do script
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path -ErrorAction SilentlyContinue
if ($scriptDir -and (Test-Path (Join-Path $scriptDir "Snake_Workstation_Portable.zip"))) {
    $zipTemp = Join-Path $scriptDir "Snake_Workstation_Portable.zip"
    Write-Host "[OK] Pacote zip encontrado localmente em: $zipTemp" -ForegroundColor Green
} else {
    $downloadSuccess = $false
    foreach ($url in $downloadUrls) {
        try {
            Write-Host "Tentando baixar Snake Workstation de: $url ..." -ForegroundColor Yellow
            Invoke-WebRequest -Uri $url -OutFile $zipTemp -TimeoutSec 60 -UseBasicParsing
            if ((Get-Item $zipTemp).Length -gt 1000000) {
                Write-Host "[OK] Download concluido com sucesso!" -ForegroundColor Green
                $downloadSuccess = $true
                break
            }
        } catch {
            Write-Host "  Nao foi possivel conectar a $url" -ForegroundColor DarkGray
        }
    }

    if (-not $downloadSuccess) {
        Write-Host ""
        Write-Host "[ATENCAO] Nao foi possivel baixar via rede automaticamente." -ForegroundColor Red
        Write-Host "Baixe manualmente o arquivo 'Snake_Workstation_Portable.zip' do Painel Web," -ForegroundColor Yellow
        Write-Host "extraia a pasta e execute 'Instalar_Atalhos.bat'." -ForegroundColor Yellow
        Write-Host ""
        Exit 1
    }
}

Write-Host "Instalando Snake Workstation em: $installDir ..." -ForegroundColor Cyan
if (Test-Path $installDir) {
    Remove-Item -Path $installDir -Recurse -Force -ErrorAction SilentlyContinue
}
New-Item -ItemType Directory -Path $installDir -Force | Out-Null

Write-Host "Extraindo arquivos (aguarde alguns instantes)..." -ForegroundColor Yellow
Expand-Archive -Path $zipTemp -DestinationPath $installDir -Force

$exePath = Join-Path $installDir "Snake_Workstation\Snake_Workstation.exe"
if (-not (Test-Path $exePath)) {
    $exePath = Join-Path $installDir "Snake_Workstation.exe"
}

if (-not (Test-Path $exePath)) {
    Write-Host "[ERRO] Executavel nao encontrado apos descompactar." -ForegroundColor Red
    Exit 1
}

$workDir = Split-Path -Parent $exePath
$iconPath = Join-Path $workDir "assets\snake_workstation.ico"
if (-not (Test-Path $iconPath)) { $iconPath = $exePath }

# Criar atalhos
$WshShell = New-Object -ComObject WScript.Shell

$desktopLnk = [System.IO.Path]::Combine([Environment]::GetFolderPath('Desktop'), 'Snake Workstation.lnk')
$shortcut = $WshShell.CreateShortcut($desktopLnk)
$shortcut.TargetPath = $exePath
$shortcut.WorkingDirectory = $workDir
$shortcut.IconLocation = "$iconPath,0"
$shortcut.Description = "Snake Workstation v3.0 — Central Desktop do Projeto Snake"
$shortcut.Save()
Write-Host "[OK] Atalho criado na Area de Trabalho: $desktopLnk" -ForegroundColor Green

$startMenuDir = [System.IO.Path]::Combine([Environment]::GetFolderPath('StartMenu'), 'Programs')
$startMenuLnk = [System.IO.Path]::Combine($startMenuDir, 'Snake Workstation.lnk')
$shortcut2 = $WshShell.CreateShortcut($startMenuLnk)
$shortcut2.TargetPath = $exePath
$shortcut2.WorkingDirectory = $workDir
$shortcut2.IconLocation = "$iconPath,0"
$shortcut2.Description = "Snake Workstation v3.0"
$shortcut2.Save()
Write-Host "[OK] Atalho criado no Menu Iniciar: $startMenuLnk" -ForegroundColor Green

Write-Host ""
Write-Host "============================================================" -ForegroundColor Green
Write-Host "   INSTALACAO CONCLUIDA COM SUCESSO!                       " -ForegroundColor Green
Write-Host "   Iniciando o Snake Workstation...                        " -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Green

Start-Process -FilePath $exePath -WorkingDirectory $workDir
