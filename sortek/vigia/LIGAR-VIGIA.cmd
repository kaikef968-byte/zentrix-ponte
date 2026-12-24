@echo off
title Ligar o vigia da ponte
echo Conferindo o login do GitHub...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0vigia.ps1" -Testar
if errorlevel 3 goto semlogin
if errorlevel 1 goto falhou
start "" powershell -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "%~dp0vigia.ps1"
echo.
echo VIGIA LIGADO. Pode fechar esta janela.
echo Para desligar: dois cliques em DESLIGAR-VIGIA.cmd
timeout /t 6 >nul
exit /b 0
:semlogin
echo.
echo O vigia NAO foi ligado: falta o login do GitHub neste PC, ou esta sem internet.
echo Dois cliques em CONECTAR-GITHUB.cmd (so uma vez) e ligue de novo.
pause
exit /b 3
:falhou
echo O vigia NAO foi ligado. Veja a mensagem acima.
pause
exit /b 1
