#!/bin/bash
# 🎯 Script de validation staging et SLO pour CulturaPulse

set -euo pipefail

# Configuration
STAGING_URL="${STAGING_URL:-https://staging.culturapulse.com}"
DATABASE_URL="${DATABASE_URL:-}"
REDIS_URL="${REDIS_URL:-}"
SLACK_WEBHOOK="${SLACK_WEBHOOK:-}"

# SLO Targets
MAX_RESPONSE_TIME=200  # ms
MAX_P95_LATENCY=500   # ms
MIN_AVAILABILITY=99.9  # %
MAX_ERROR_RATE=2      # %

# Couleurs pour l'output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Résultats globaux
TOTAL_TESTS=0
PASSED_TESTS=0
FAILED_TESTS=0
WARNINGS=0

log() {
    echo -e "[$(date +'%Y-%m-%d %H:%M:%S')] $1"
}

success() {
    log "${GREEN}✅ $1${NC}"
    ((PASSED_TESTS++))
}

warning() {
    log "${YELLOW}⚠️ $1${NC}"
    ((WARNINGS++))
}

error() {
    log "${RED}❌ $1${NC}"
    ((FAILED_TESTS++))
}

test_start() {
    log "${BLUE}🧪 $1${NC}"
    ((TOTAL_TESTS++))
}

send_slack_notification() {
    local message="$1"
    local status="$2"
    local color="good"
    
    case "$status" in
        "error") color="danger" ;;
        "warning") color="warning" ;;
        "success") color="good" ;;
    esac
    
    if [[ -n "$SLACK_WEBHOOK" ]]; then
        curl -X POST -H 'Content-type: application/json' \
            --data "{
                \"attachments\": [{
                    \"color\": \"$color\",
                    \"title\": \"🎯 CulturaPulse Staging Validation\",
                    \"text\": \"$message\",
                    \"footer\": \"$(hostname)\",
                    \"ts\": $(date +%s)
                }]
            }" \
            "$SLACK_WEBHOOK" > /dev/null 2>&1 || true
    fi
}

# Test de connectivité de base
test_basic_connectivity() {
    test_start "Connectivité de base"
    
    if curl -f -s --max-time 10 "$STAGING_URL" > /dev/null; then
        success "Application accessible"
    else
        error "Application inaccessible"
        return 1
    fi
}

# Test des endpoints critiques
test_critical_endpoints() {
    test_start "Endpoints critiques"
    
    local endpoints=(
        "/api/health"
        "/api/social/posts"
        "/api/recommendations"
        "/api/auth/session"
    )
    
    for endpoint in "${endpoints[@]}"; do
        local url="${STAGING_URL}${endpoint}"
        local status_code=$(curl -o /dev/null -s -w "%{http_code}" --max-time 5 "$url" || echo "000")
        
        if [[ "$status_code" =~ ^[2-3][0-9][0-9]$ ]]; then
            success "Endpoint $endpoint: $status_code"
        else
            error "Endpoint $endpoint échoué: $status_code"
        fi
    done
}

# Test de performance et latence
test_performance_slo() {
    test_start "Performance SLO"
    
    log "📊 Exécution des tests de performance..."
    
    # Test avec curl pour mesurer les temps de réponse
    local response_times=()
    local error_count=0
    local total_requests=20
    
    for i in $(seq 1 $total_requests); do
        local start_time=$(date +%s%3N)
        local status_code=$(curl -o /dev/null -s -w "%{http_code}" --max-time 10 "${STAGING_URL}/api/health" || echo "000")
        local end_time=$(date +%s%3N)
        local response_time=$((end_time - start_time))
        
        if [[ "$status_code" =~ ^[2-3][0-9][0-9]$ ]]; then
            response_times+=($response_time)
        else
            ((error_count++))
        fi
        
        # Petit délai entre les requêtes
        sleep 0.1
    done
    
    # Calcul des métriques
    local avg_time=0
    local max_time=0
    
    if [[ ${#response_times[@]} -gt 0 ]]; then
        local sum=0
        for time in "${response_times[@]}"; do
            sum=$((sum + time))
            if [[ $time -gt $max_time ]]; then
                max_time=$time
            fi
        done
        avg_time=$((sum / ${#response_times[@]}))
    fi
    
    local error_rate=$((error_count * 100 / total_requests))
    local availability=$((100 - error_rate))
    
    # Validation des SLO
    if [[ $avg_time -le $MAX_RESPONSE_TIME ]]; then
        success "Temps de réponse moyen: ${avg_time}ms (< ${MAX_RESPONSE_TIME}ms)"
    else
        error "Temps de réponse trop élevé: ${avg_time}ms (> ${MAX_RESPONSE_TIME}ms)"
    fi
    
    if [[ $max_time -le $MAX_P95_LATENCY ]]; then
        success "Latence maximale: ${max_time}ms (< ${MAX_P95_LATENCY}ms)"
    else
        warning "Latence élevée détectée: ${max_time}ms (> ${MAX_P95_LATENCY}ms)"
    fi
    
    if [[ $error_rate -le $MAX_ERROR_RATE ]]; then
        success "Taux d'erreur: ${error_rate}% (< ${MAX_ERROR_RATE}%)"
    else
        error "Taux d'erreur trop élevé: ${error_rate}% (> ${MAX_ERROR_RATE}%)"
    fi
    
    if [[ $(echo "$availability >= $MIN_AVAILABILITY" | bc -l 2>/dev/null || echo "0") -eq 1 ]]; then
        success "Disponibilité: ${availability}% (>= ${MIN_AVAILABILITY}%)"
    else
        error "Disponibilité insuffisante: ${availability}% (< ${MIN_AVAILABILITY}%)"
    fi
}

# Test de la base de données
test_database_health() {
    test_start "Santé base de données"
    
    if [[ -z "$DATABASE_URL" ]]; then
        warning "DATABASE_URL non définie - skip test DB"
        return 0
    fi
    
    # Test de connexion
    if psql "$DATABASE_URL" -c "SELECT 1;" > /dev/null 2>&1; then
        success "Connexion PostgreSQL OK"
    else
        error "Connexion PostgreSQL échouée"
        return 1
    fi
    
    # Test des performances
    local slow_queries=$(psql "$DATABASE_URL" -t -c "
        SELECT COUNT(*) 
        FROM pg_stat_statements 
        WHERE mean_time > 1000;" 2>/dev/null || echo "0")
    
    if [[ $slow_queries -lt 5 ]]; then
        success "Requêtes lentes: $slow_queries (< 5)"
    else
        warning "Trop de requêtes lentes: $slow_queries (>= 5)"
    fi
    
    # Test des connexions
    local active_connections=$(psql "$DATABASE_URL" -t -c "
        SELECT COUNT(*) 
        FROM pg_stat_activity 
        WHERE state = 'active';" 2>/dev/null || echo "0")
    
    if [[ $active_connections -lt 50 ]]; then
        success "Connexions actives: $active_connections (< 50)"
    else
        warning "Connexions élevées: $active_connections (>= 50)"
    fi
}

# Test Redis
test_redis_health() {
    test_start "Santé Redis"
    
    if [[ -z "$REDIS_URL" ]]; then
        warning "REDIS_URL non définie - skip test Redis"
        return 0
    fi
    
    # Test de connexion Redis
    if redis-cli -u "$REDIS_URL" ping | grep -q "PONG"; then
        success "Connexion Redis OK"
    else
        error "Connexion Redis échouée"
        return 1
    fi
    
    # Test des métriques Redis
    local used_memory=$(redis-cli -u "$REDIS_URL" info memory | grep "used_memory:" | cut -d: -f2 | tr -d '\r' || echo "0")
    local max_memory=$(redis-cli -u "$REDIS_URL" info memory | grep "maxmemory:" | cut -d: -f2 | tr -d '\r' || echo "0")
    
    if [[ $max_memory -gt 0 ]]; then
        local memory_usage=$((used_memory * 100 / max_memory))
        if [[ $memory_usage -lt 80 ]]; then
            success "Utilisation mémoire Redis: ${memory_usage}% (< 80%)"
        else
            warning "Mémoire Redis élevée: ${memory_usage}% (>= 80%)"
        fi
    else
        success "Redis sans limite mémoire configurée"
    fi
}

# Test des fonctionnalités business
test_business_features() {
    test_start "Fonctionnalités business"
    
    # Test API posts
    local posts_response=$(curl -s --max-time 10 "${STAGING_URL}/api/social/posts?limit=5" || echo '{"error": true}')
    if echo "$posts_response" | jq -e '.error // false' > /dev/null 2>&1; then
        error "API posts échouée"
    else
        success "API posts fonctionnelle"
    fi
    
    # Test recommandations
    local reco_response=$(curl -s --max-time 10 "${STAGING_URL}/api/recommendations?limit=3" || echo '{"error": true}')
    if echo "$reco_response" | jq -e '.error // false' > /dev/null 2>&1; then
        warning "Recommandations non disponibles (peut être normal)"
    else
        success "Recommandations fonctionnelles"
    fi
}

# Test de sécurité basique
test_security_basics() {
    test_start "Sécurité de base"
    
    # Test headers sécurisés
    local security_headers=$(curl -I -s --max-time 5 "$STAGING_URL" || echo "")
    
    if echo "$security_headers" | grep -i "x-frame-options" > /dev/null; then
        success "Header X-Frame-Options présent"
    else
        warning "Header X-Frame-Options manquant"
    fi
    
    if echo "$security_headers" | grep -i "x-content-type-options" > /dev/null; then
        success "Header X-Content-Type-Options présent"
    else
        warning "Header X-Content-Type-Options manquant"
    fi
    
    # Test rate limiting
    local rate_limit_status=""
    for i in {1..10}; do
        rate_limit_status=$(curl -o /dev/null -s -w "%{http_code}" --max-time 2 "${STAGING_URL}/api/health" || echo "000")
        if [[ "$rate_limit_status" == "429" ]]; then
            success "Rate limiting actif"
            break
        fi
        sleep 0.1
    done
    
    if [[ "$rate_limit_status" != "429" ]]; then
        warning "Rate limiting peut-être non configuré"
    fi
}

# Test avec k6 si disponible
test_with_k6() {
    test_start "Tests de charge k6"
    
    if ! command -v k6 &> /dev/null; then
        warning "k6 non disponible - skip tests de charge"
        return 0
    fi
    
    # Test léger avec k6
    local k6_script="/tmp/k6_staging_test.js"
    cat > "$k6_script" << EOF
import http from 'k6/http';
import { check } from 'k6';

export let options = {
  stages: [
    { duration: '30s', target: 10 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    'http_req_duration': ['p(95)<500'],
    'http_req_failed': ['rate<0.02'],
  },
};

export default function () {
  let response = http.get('${STAGING_URL}/api/health');
  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 200ms': (r) => r.timings.duration < 200,
  });
}
EOF
    
    if k6 run --quiet "$k6_script" 2>/dev/null; then
        success "Tests k6 réussis"
    else
        error "Tests k6 échoués"
    fi
    
    rm -f "$k6_script"
}

# Génération du rapport final
generate_report() {
    log ""
    log "📊 RAPPORT DE VALIDATION STAGING"
    log "================================"
    log "🎯 URL testée: $STAGING_URL"
    log "⏰ Timestamp: $(date -Iseconds)"
    log ""
    log "📈 Résultats:"
    log "  ✅ Tests réussis: $PASSED_TESTS"
    log "  ❌ Tests échoués: $FAILED_TESTS"
    log "  ⚠️ Avertissements: $WARNINGS"
    log "  📊 Total tests: $TOTAL_TESTS"
    log ""
    
    local success_rate=$((PASSED_TESTS * 100 / TOTAL_TESTS))
    
    if [[ $FAILED_TESTS -eq 0 ]]; then
        log "${GREEN}🎉 VALIDATION RÉUSSIE${NC}"
        log "Staging prêt pour la production!"
        send_slack_notification "✅ Validation staging réussie ($success_rate% tests OK)" "success"
        return 0
    elif [[ $FAILED_TESTS -le 2 ]]; then
        log "${YELLOW}⚠️ VALIDATION AVEC AVERTISSEMENTS${NC}"
        log "Quelques problèmes mineurs détectés"
        send_slack_notification "⚠️ Validation staging avec avertissements ($FAILED_TESTS échecs)" "warning"
        return 1
    else
        log "${RED}❌ VALIDATION ÉCHOUÉE${NC}"
        log "Trop d'erreurs - staging non prêt"
        send_slack_notification "❌ Validation staging échouée ($FAILED_TESTS échecs)" "error"
        return 2
    fi
}

# Script principal
main() {
    log "🚀 Démarrage validation staging CulturaPulse"
    log "🎯 URL: $STAGING_URL"
    log ""
    
    # Tests séquentiels
    test_basic_connectivity || true
    test_critical_endpoints || true
    test_performance_slo || true
    test_database_health || true
    test_redis_health || true
    test_business_features || true
    test_security_basics || true
    test_with_k6 || true
    
    # Rapport final
    generate_report
}

# Point d'entrée
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi
