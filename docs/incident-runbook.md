# 🚨 CulturaPulse - Runbook d'Incident Production

## 📋 Table des Matières
1. [Processus d'Escalade](#processus-descalade)
2. [Classification des Incidents](#classification-des-incidents)
3. [Procédures de Mitigation](#procédures-de-mitigation)
4. [Playbooks par Type d'Incident](#playbooks-par-type-dincident)
5. [Contacts et Communication](#contacts-et-communication)
6. [Post-Mortem](#post-mortem)

---

## 🔺 Processus d'Escalade

### ⏰ Timeline de Réponse

| Sévérité | Temps de Réponse | Temps de Résolution | Escalade |
|----------|------------------|---------------------|----------|
| **P0 - Critique** | 5 minutes | 30 minutes | Immédiate |
| **P1 - Majeur** | 15 minutes | 2 heures | 30 minutes |
| **P2 - Mineur** | 1 heure | 8 heures | 2 heures |
| **P3 - Cosmétique** | 4 heures | 72 heures | Sur demande |

### 📞 Contacts d'Astreinte

```
🚨 NUMÉROS D'URGENCE
├── Platform Team Lead: +33 X XX XX XX XX
├── DevOps Engineer: +33 X XX XX XX XX
├── Database Admin: +33 X XX XX XX XX
└── Security Team: +33 X XX XX XX XX

📧 EMAILS CRITIQUES
├── platform-team@culturapulse.com
├── incidents@culturapulse.com
└── security@culturapulse.com

💬 SLACK CHANNELS
├── #incidents-prod (alertes automatiques)
├── #platform-team (équipe technique)
└── #leadership (direction)
```

---

## 🎯 Classification des Incidents

### P0 - Critique (🔴 Rouge)
- **Application indisponible** (erreurs 5xx > 50%)
- **Perte de données** utilisateur
- **Faille de sécurité** active
- **Revenus impactés** directement

### P1 - Majeur (🟠 Orange)
- **Performance dégradée** (latence > 2s)
- **Fonctionnalité critique** non disponible
- **Taux d'erreur élevé** (> 5%)

### P2 - Mineur (🟡 Jaune)
- **Fonctionnalité secondaire** impactée
- **Performance** légèrement dégradée
- **Erreurs intermittentes**

### P3 - Cosmétique (🟢 Vert)
- **Interface utilisateur** mineure
- **Optimisations** de performance
- **Monitoring** et logs

---

## ⚡ Procédures de Mitigation Rapide

### 🛡️ Actions Immédiates (< 5 minutes)

#### 1. Activation du Mode Lecture Seule
```bash
# Basculer vers read-only pour protéger les données
kubectl patch configmap app-config --patch '{"data":{"READ_ONLY_MODE":"true"}}'
kubectl rollout restart deployment/culturapulse-production
```

#### 2. Rollback Immédiat
```bash
# Rollback vers la version précédente
kubectl rollout undo deployment/culturapulse-production
kubectl rollout status deployment/culturapulse-production
```

#### 3. Isolation Traffic
```bash
# Rediriger le trafic vers la page de maintenance
kubectl apply -f k8s/maintenance-mode.yaml
```

#### 4. Scale Up d'Urgence
```bash
# Augmenter rapidement les ressources
kubectl scale deployment/culturapulse-production --replicas=10
kubectl top pods -l app=culturapulse
```

### 🔄 Actions Intermédiaires (5-30 minutes)

#### 1. Diagnostic Rapide
```bash
# Vérifier les métriques clés
curl -s "http://prometheus:9090/api/v1/query?query=up" | jq
kubectl get pods -l app=culturapulse --no-headers | wc -l
kubectl logs -l app=culturapulse --tail=100 | grep ERROR
```

#### 2. Base de Données
```bash
# Vérifier l'état PostgreSQL
kubectl exec -it postgresql-primary -- psql -U culturapulse_admin -d culturapulse -c "SELECT version();"
kubectl exec -it postgresql-primary -- psql -U culturapulse_admin -d culturapulse -c "SELECT COUNT(*) FROM pg_stat_activity;"
```

#### 3. Redis Cache
```bash
# Vérifier Redis et vider si nécessaire
kubectl exec -it redis-primary -- redis-cli ping
kubectl exec -it redis-primary -- redis-cli flushall  # ATTENTION: Vide tout le cache
```

---

## 📚 Playbooks par Type d'Incident

### 🌐 Application Indisponible

#### Symptômes
- Erreurs 5xx en masse
- Health check échoue
- Utilisateurs rapportent "site down"

#### Investigation
```bash
# 1. Vérifier les pods
kubectl get pods -l app=culturapulse
kubectl describe pods -l app=culturapulse

# 2. Vérifier les logs
kubectl logs -l app=culturapulse --tail=500 | grep -E "(ERROR|FATAL|Exception)"

# 3. Vérifier les ressources
kubectl top nodes
kubectl top pods -l app=culturapulse

# 4. Vérifier le load balancer
curl -I https://culturapulse.com/api/health
```

#### Actions Correctives
1. **Rollback immédiat** si déploiement récent
2. **Scale up** si problème de charge
3. **Redémarrage** des pods défaillants
4. **Mode maintenance** si problème persistant

### 🐌 Performance Dégradée

#### Symptômes
- Latence > 2 secondes
- Timeouts utilisateurs
- Cache miss élevé

#### Investigation
```bash
# 1. Métriques de performance
curl "http://prometheus:9090/api/v1/query?query=histogram_quantile(0.95, http_request_duration_seconds_bucket)"

# 2. Base de données
kubectl exec -it postgresql-primary -- psql -U culturapulse_admin -d culturapulse -c "
SELECT query, calls, total_time, mean_time 
FROM pg_stat_statements 
ORDER BY total_time DESC 
LIMIT 10;"

# 3. Redis performance
kubectl exec -it redis-primary -- redis-cli --latency-history -i 1
kubectl exec -it redis-primary -- redis-cli info stats | grep keyspace
```

#### Actions Correctives
1. **Optimiser les requêtes** lentes identifiées
2. **Augmenter le cache** TTL temporairement
3. **Scale horizontal** si nécessaire
4. **Activer CDN** pour les assets statiques

### 🔐 Incident de Sécurité

#### Symptômes
- Activité suspecte dans les logs
- Tentatives d'intrusion
- Données sensibles exposées

#### Actions Immédiates
```bash
# 1. Isolation immédiate
kubectl apply -f k8s/security-lockdown.yaml

# 2. Capture des logs
kubectl logs -l app=culturapulse --since=1h > incident-logs-$(date +%Y%m%d-%H%M%S).txt

# 3. Blocage IP suspect
# Ajouter l'IP à la blacklist du WAF/Load Balancer
```

#### Investigation
1. **Analyser les logs** d'accès et d'erreur
2. **Vérifier l'intégrité** des données
3. **Scanner les vulnérabilités** avec OWASP ZAP
4. **Changer les credentials** compromis

### 💾 Problème Base de Données

#### Symptômes
- Connexions refusées
- Requêtes très lentes
- Espace disque plein

#### Investigation
```bash
# 1. Statut général
kubectl exec -it postgresql-primary -- psql -U culturapulse_admin -d culturapulse -c "
SELECT 
    setting as max_connections,
    current_setting('max_connections') as current_max
FROM pg_settings WHERE name = 'max_connections';"

# 2. Connexions actives
kubectl exec -it postgresql-primary -- psql -U culturapulse_admin -d culturapulse -c "
SELECT state, COUNT(*) 
FROM pg_stat_activity 
GROUP BY state;"

# 3. Espace disque
kubectl exec -it postgresql-primary -- df -h /var/lib/postgresql/data
```

#### Actions Correctives
1. **Tuer les connexions** inactives
2. **Augmenter la taille** du volume si nécessaire
3. **Activer le read-only mode** pour protéger les données
4. **Failover** vers le replica si disponible

---

## 📊 Monitoring et Alertes

### 🚨 Alertes Critiques

#### Prometheus Alert Rules
```yaml
groups:
- name: culturapulse.critical
  rules:
  - alert: HighErrorRate
    expr: increase(http_requests_total{status=~"5.."}[5m]) / increase(http_requests_total[5m]) > 0.02
    for: 2m
    labels:
      severity: critical
    annotations:
      summary: "Taux d'erreurs élevé: {{ $value }}%"
      description: "Plus de 2% d'erreurs 5xx détectées"

  - alert: HighLatency
    expr: histogram_quantile(0.95, http_request_duration_seconds_bucket) > 2
    for: 5m
    labels:
      severity: warning
    annotations:
      summary: "Latence élevée: {{ $value }}s"

  - alert: DatabaseDown
    expr: up{job="postgresql"} == 0
    for: 1m
    labels:
      severity: critical
    annotations:
      summary: "Base de données indisponible"

  - alert: RedisDown
    expr: up{job="redis"} == 0
    for: 1m
    labels:
      severity: critical
    annotations:
      summary: "Redis indisponible"
```

### 📈 Dashboards Grafana

#### Dashboard Principal
- **Trafic**: Requêtes/sec, erreurs, latence
- **Infrastructure**: CPU, RAM, disque, réseau
- **Application**: Active users, cache hit rate
- **Base de données**: Connexions, requêtes lentes

---

## 📝 Communication d'Incident

### 🔄 Statut Page Updates

#### Template de Communication
```markdown
🚨 **INCIDENT EN COURS** - {{ TIMESTAMP }}

**Statut**: {{ INVESTIGATING | IDENTIFIED | MONITORING | RESOLVED }}
**Impact**: {{ DESCRIPTION_IMPACT }}
**Services affectés**: {{ LISTE_SERVICES }}

**Actions en cours**:
- {{ ACTION_1 }}
- {{ ACTION_2 }}

**Prochaine mise à jour**: Dans 30 minutes

---
Équipe CulturaPulse
```

### 📢 Notifications Slack

#### Template de Message
```
🚨 **INCIDENT P{{ SEVERITY }}** 

**Titre**: {{ INCIDENT_TITLE }}
**Impact**: {{ USER_IMPACT }}
**Detected**: {{ DETECTION_TIME }}
**Lead**: @{{ INCIDENT_COMMANDER }}

**War Room**: {{ SLACK_CHANNEL }}
**Status Page**: {{ STATUS_URL }}

🔍 **Investigation en cours...**
```

---

## 🔍 Post-Mortem Process

### 📋 Template Post-Mortem

```markdown
# Post-Mortem: {{ INCIDENT_TITLE }}

## 📊 Résumé
- **Date**: {{ DATE }}
- **Durée**: {{ DURATION }}
- **Sévérité**: P{{ SEVERITY }}
- **Impact**: {{ USER_IMPACT }}

## 🕐 Timeline
| Heure | Événement | Action |
|-------|-----------|--------|
| {{ TIME }} | {{ EVENT }} | {{ ACTION }} |

## 🔍 Cause Racine
{{ ROOT_CAUSE_ANALYSIS }}

## ✅ Actions Correctives
| Action | Responsable | Échéance | Statut |
|--------|-------------|----------|--------|
| {{ ACTION }} | {{ OWNER }} | {{ DUE_DATE }} | {{ STATUS }} |

## 📚 Leçons Apprises
- {{ LESSON_1 }}
- {{ LESSON_2 }}

## 🛡️ Prévention Future
- {{ PREVENTION_1 }}
- {{ PREVENTION_2 }}
```

---

## 🔧 Outils et Commandes Utiles

### 🐳 Kubernetes
```bash
# Status général
kubectl get all -n culturapulse

# Logs en temps réel
kubectl logs -f deployment/culturapulse-production

# Performance pods
kubectl top pods --sort-by=cpu
kubectl top pods --sort-by=memory

# Describe problème
kubectl describe pod {{ POD_NAME }}

# Exec dans un pod
kubectl exec -it {{ POD_NAME }} -- /bin/bash
```

### 📊 Monitoring
```bash
# Prometheus queries
curl "http://prometheus:9090/api/v1/query?query=up"
curl "http://prometheus:9090/api/v1/query?query=rate(http_requests_total[5m])"

# Vérification santé générale
curl -s https://culturapulse.com/api/health | jq
curl -s https://culturapulse.com/api/metrics | grep http_requests_total
```

### 🗄️ Base de Données
```sql
-- Connexions actives
SELECT pid, usename, application_name, state, query_start 
FROM pg_stat_activity 
WHERE state = 'active';

-- Requêtes lentes
SELECT query, calls, total_time, mean_time 
FROM pg_stat_statements 
ORDER BY total_time DESC 
LIMIT 10;

-- Taille tables
SELECT schemaname, tablename, 
       pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables 
WHERE schemaname = 'public' 
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

---

## ⚠️ Contacts d'Urgence

### 🏢 Équipe Interne
- **Platform Lead**: platform-lead@culturapulse.com
- **DevOps**: devops@culturapulse.com  
- **Security**: security@culturapulse.com
- **Database**: dba@culturapulse.com

### 🤝 Fournisseurs Externes
- **AWS Support**: Support Enterprise
- **Datadog**: support@datadoghq.com
- **PagerDuty**: Emergency contacts
- **CDN Provider**: 24/7 support line

---

**📱 Ce runbook doit être accessible 24/7 et régulièrement mis à jour.**

*Dernière mise à jour: {{ date_actuelle }}*
*Version: 1.0*
*Propriétaire: Platform Team*
