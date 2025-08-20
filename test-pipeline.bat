@echo off
echo 🚀 Test du pipeline CI/CD CulturaPulse
echo.

echo Vérification de la connexion GitHub...
gh auth status
if errorlevel 1 (
    echo ❌ Authentification GitHub requise
    echo Lancez: gh auth login --web
    pause
    exit /b 1
)

echo.
echo Repository par défaut...
gh repo set-default AHARRY29/culturapulse

echo.
echo Lancement du workflow CI/CD...
gh workflow run ci-cd.yml --repo AHARRY29/culturapulse --ref main

echo.
echo Attente du démarrage du run...
timeout /t 5 /nobreak > nul

echo.
echo Affichage des runs récents...
gh run list --repo AHARRY29/culturapulse --limit 3

echo.
echo ✅ Pipeline lancé!
echo.
echo Commandes utiles:
echo - Voir les runs: gh run list --repo AHARRY29/culturapulse
echo - Suivre un run: gh run watch RUN_ID --repo AHARRY29/culturapulse  
echo - Voir les logs: gh run view RUN_ID --log --repo AHARRY29/culturapulse
echo.
echo Interface web: https://github.com/AHARRY29/culturapulse/actions
echo.
pause
