@echo off
title Conectar o GitHub (so uma vez)
set "GITX="
for /f "delims=" %%G in ('where git.exe 2^>nul') do if not defined GITX set "GITX=%%G"
if not defined GITX for /d %%D in ("%LOCALAPPDATA%\GitHubDesktop\app-*") do if exist "%%D\resources\app\git\cmd\git.exe" set "GITX=%%D\resources\app\git\cmd\git.exe"
if not defined GITX echo Nao achei o git. Instale o GitHub Desktop.& pause & exit /b 1
echo Vai abrir uma janela do GitHub para voce entrar. Este script nao ve a sua senha.
"%GITX%" -C "%~dp0..\.." push --dry-run origin HEAD:main
rem push recusado por novidade na ponte nao e falta de login: quem decide e o teste do vigia
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0vigia.ps1" -Testar
if errorlevel 1 (echo. & echo Nao conectou. Tente de novo.) else (echo. & echo CONECTADO. Agora use LIGAR-VIGIA.cmd)
pause
