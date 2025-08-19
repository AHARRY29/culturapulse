@echo off
echo Configuration GitHub pour CulturaPulse...

REM Configuration Git
git config --global user.name "ahehe"
git config --global user.email "ahehe@users.noreply.github.com"
git config --global credential.helper manager-core

REM Initialisation du repository
git init
git add .
git commit -m "🎉 CulturaPulse - Production Ready Platform"

REM Connexion GitHub avec token
git remote add origin https://github.com/ahehe/culturapulse.git
echo Configuration terminée!

echo.
echo Prochaines étapes:
echo 1. Créez un repository 'culturapulse' sur GitHub
echo 2. Exécutez: git push -u origin main
echo.
pause
