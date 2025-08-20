@echo off
echo 🔐 Configuration des secrets CulturaPulse
echo.

echo Configuration du repository par défaut...
gh repo set-default AHARRY29/culturapulse

echo.
echo Ajout des secrets repository...
echo.

REM Secrets de base pour le pipeline CI/CD
gh secret set DATABASE_URL_STAGING --body "postgresql://localhost:5432/culturapulse_staging" --repo AHARRY29/culturapulse
gh secret set REDIS_URL_STAGING --body "redis://localhost:6379" --repo AHARRY29/culturapulse
gh secret set DATABASE_URL_PRODUCTION --body "postgresql://localhost:5432/culturapulse_production" --repo AHARRY29/culturapulse  
gh secret set REDIS_URL_PRODUCTION --body "redis://localhost:6379" --repo AHARRY29/culturapulse
gh secret set STAGING_URL --body "https://staging.culturapulse.com" --repo AHARRY29/culturapulse
gh secret set PRODUCTION_URL --body "https://culturapulse.com" --repo AHARRY29/culturapulse

echo.
echo ✅ Secrets configurés!
echo.
echo Secrets ajoutés:
echo - DATABASE_URL_STAGING
echo - REDIS_URL_STAGING  
echo - DATABASE_URL_PRODUCTION
echo - REDIS_URL_PRODUCTION
echo - STAGING_URL
echo - PRODUCTION_URL
echo.

echo Pour ajouter des secrets optionnels (Slack, Kubernetes):
echo gh secret set SLACK_WEBHOOK --body "https://hooks.slack.com/services/..." --repo AHARRY29/culturapulse
echo gh secret set KUBECONFIG_STAGING --body "$(base64 -w0 path/to/kubeconfig)" --repo AHARRY29/culturapulse
echo.
pause
