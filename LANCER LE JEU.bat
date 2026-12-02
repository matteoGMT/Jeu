@echo off
chcp 65001 >nul
title Soiree Sombre - laisse cette fenetre ouverte
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Node.js n'est pas installe sur cet ordi.
  echo  La page de telechargement va s'ouvrir : installe la version "LTS",
  echo  puis double-clique a nouveau sur "LANCER LE JEU".
  echo.
  start "" "https://nodejs.org/fr/download"
  pause
  exit /b
)

node lancer.js
pause
