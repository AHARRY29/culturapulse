@echo off
echo Connexion CulturaPulse vers GitHub...

REM Configuration Git avec vos informations
git config --global user.name "AHARRY29"
git config --global user.email "aharry29@users.noreply.github.com"

REM Initialisation et connexion
git init
git add .
git commit -m "🎉 CulturaPulse - Production Ready Platform"

REM Connexion au repository GitHub
git remote add origin https://github.com/AHARRY29/culturapulse.git
git branch -M main
git push -u origin main

echo.
echo ✅ CulturaPulse connecté à GitHub!
echo Repository: https://github.com/AHARRY29/culturapulse
echo.
echo Le pipeline CI/CD va se déclencher automatiquement...
pause
