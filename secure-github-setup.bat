@echo off
echo 🔐 Configuration sécurisée GitHub pour CulturaPulse
echo.

echo Étape 1: Authentification GitHub CLI...
gh auth login --web
if errorlevel 1 (
    echo ❌ Échec authentification GitHub CLI
    pause
    exit /b 1
)

echo.
echo Étape 2: Configuration du repository par défaut...
gh repo set-default AHARRY29/culturapulse

echo.
echo Étape 3: Vérification de la connexion...
gh repo view AHARRY29/culturapulse

echo.
echo Étape 4: Status Git local...
git remote -v
git status

echo.
echo ✅ Configuration sécurisée terminée!
echo.
echo Prochaines étapes:
echo - Configurer les secrets du repository
echo - Lancer le workflow CI/CD
echo.
pause
