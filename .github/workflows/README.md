# 🔐 GitHub Actions Secrets Configuration

## Required Repository Secrets

Pour que le pipeline CI/CD fonctionne correctement, configurez ces secrets dans :
**Settings > Secrets and variables > Actions**

### 🧪 Staging Environment
```
DATABASE_URL_STAGING=postgresql://user:pass@staging-db:5432/culturapulse
REDIS_URL_STAGING=redis://staging-redis:6379
KUBECONFIG_STAGING=<base64-encoded-kubeconfig>
STAGING_URL=https://staging.culturapulse.com
```

### 🌟 Production Environment
```
DATABASE_URL_PRODUCTION=postgresql://user:pass@prod-db:5432/culturapulse
REDIS_URL_PRODUCTION=redis://prod-redis:6379
KUBECONFIG_PRODUCTION=<base64-encoded-kubeconfig>
PRODUCTION_URL=https://culturapulse.com
```

### 📢 Notifications
```
SLACK_WEBHOOK=https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK
```

### 🔑 Additional Secrets
```
GITHUB_TOKEN=<automatically-provided>
NEXTAUTH_SECRET=<random-32-char-string>
OPENAI_API_KEY=sk-...
SENTRY_DSN=https://...
```

## 🚀 Setup Instructions

1. **Generate kubeconfig**: Encode your cluster config to base64
   ```bash
   cat ~/.kube/config | base64 -w 0
   ```

2. **Add secrets**: Go to repository Settings > Secrets and variables > Actions

3. **Test pipeline**: Push to `develop` branch to trigger staging deployment

## 🔍 Validation
- All secrets must be set before running the workflow
- Use staging environment first to validate configuration
- Monitor deployment logs for any missing variables
