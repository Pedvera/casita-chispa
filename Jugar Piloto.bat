@echo off
setlocal
title Violeta's World - Piloto de arte
set "HTML=%~dp0piloto\index.html"
set "RUTA=%HTML:\=/%"
set "NAV="
if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" set "NAV=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not defined NAV if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" set "NAV=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if not defined NAV if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set "NAV=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not defined NAV if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set "NAV=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if defined NAV (
  start "" "%NAV%" --app="file:///%RUTA%" --window-size=1320,900 --autoplay-policy=no-user-gesture-required
) else (
  start "" "%HTML%"
)
endlocal
