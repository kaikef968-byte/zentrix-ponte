@echo off
title Desligar o vigia da ponte
if not exist "%~dp0estado" mkdir "%~dp0estado"
>"%~dp0estado\chave.txt" echo desligar
echo VIGIA DESLIGANDO. Ele para em poucos segundos, mesmo no meio de um render.
timeout /t 5 >nul
