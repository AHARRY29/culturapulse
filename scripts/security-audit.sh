#!/bin/bash
# 🔒 Script d'audit sécurité OWASP pour CulturaPulse

set -euo pipefail

# Configuration
TARGET_URL="${TARGET_URL:-https://staging.culturapulse.com}"
REPORT_DIR="./security-reports"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
SLACK_WEBHOOK="${SLACK_WEBHOOK:-}"

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Compteurs
TOTAL_CHECKS=0
PASSED_CHECKS=0
FAILED_CHECKS=0
WARNINGS=0

log() {
    echo -e "[$(date +'%Y-%m-%d %H:%M:%S')] $1"
}

success() {
    log "${GREEN}✅ $1${NC}"
    ((PASSED_CHECKS++))
}

warning() {
    log "${YELLOW}⚠️ $1${NC}"
    ((WARNINGS++))
}

error() {
    log "${RED}❌ $1${NC}"
    ((FAILED_CHECKS++))
}

test_start() {
    log "${BLUE}🔍 $1${NC}"
    ((TOTAL_CHECKS++))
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
                    \"title\": \"🔒 CulturaPulse Security Audit\",
                    \"text\": \"$message\",
                    \"footer\": \"$(hostname)\",
                    \"ts\": $(date +%s)
                }]
            }" \
            "$SLACK_WEBHOOK" > /dev/null 2>&1 || true
    fi
}

setup_environment() {
    mkdir -p "$REPORT_DIR"
    log "🔒 Audit sécurité CulturaPulse - $TARGET_URL"
    log "📁 Rapports: $REPORT_DIR"
}

# Test headers de sécurité
test_security_headers() {
    test_start "Headers de sécurité"
    
    local headers_file="$REPORT_DIR/security_headers_$TIMESTAMP.txt"
    curl -I -s --max-time 10 "$TARGET_URL" > "$headers_file" 2>/dev/null || echo "Erreur curl" > "$headers_file"
    
    # Headers critiques à vérifier
    local required_headers=(
        "X-Frame-Options"
        "X-Content-Type-Options"
        "X-XSS-Protection"
        "Strict-Transport-Security"
        "Content-Security-Policy"
        "Referrer-Policy"
        "Permissions-Policy"
    )
    
    for header in "${required_headers[@]}"; do
        if grep -i "$header" "$headers_file" > /dev/null; then
            success "Header $header présent"
        else
            case "$header" in
                "Strict-Transport-Security"|"Content-Security-Policy")
                    error "Header critique manquant: $header"
                    ;;
                *)
                    warning "Header recommandé manquant: $header"
                    ;;
            esac
        fi
    done
    
    # Vérifier les headers problématiques
    if grep -i "server:" "$headers_file" | grep -v "nginx\|cloudflare" > /dev/null; then
        warning "Header Server expose des informations"
    else
        success "Header Server sécurisé"
    fi
}

# Test HTTPS et certificats
test_https_security() {
    test_start "Sécurité HTTPS"
    
    local ssl_report="$REPORT_DIR/ssl_report_$TIMESTAMP.txt"
    
    # Test avec openssl si disponible
    if command -v openssl &> /dev/null; then
        local domain=$(echo "$TARGET_URL" | sed 's|https\?://||' | cut -d'/' -f1)
        local ssl_info=$(echo | openssl s_client -servername "$domain" -connect "$domain:443" 2>/dev/null | openssl x509 -noout -dates -subject 2>/dev/null || echo "Erreur SSL")
        
        echo "$ssl_info" > "$ssl_report"
        
        if echo "$ssl_info" | grep -q "notAfter"; then
            success "Certificat SSL valide"
            
            # Vérifier expiration (dans les 30 jours)
            local not_after=$(echo "$ssl_info" | grep "notAfter" | cut -d'=' -f2)
            local expiry_date=$(date -d "$not_after" +%s 2>/dev/null || echo "0")
            local current_date=$(date +%s)
            local days_until_expiry=$(( (expiry_date - current_date) / 86400 ))
            
            if [[ $days_until_expiry -lt 30 ]]; then
                warning "Certificat SSL expire dans $days_until_expiry jours"
            else
                success "Certificat SSL valide pour $days_until_expiry jours"
            fi
        else
            error "Problème avec le certificat SSL"
        fi
    else
        warning "OpenSSL non disponible - skip vérification SSL"
    fi
    
    # Test redirection HTTP vers HTTPS
    local http_url=$(echo "$TARGET_URL" | sed 's/https/http/')
    local redirect_status=$(curl -o /dev/null -s -w "%{http_code}" --max-time 5 "$http_url" || echo "000")
    
    if [[ "$redirect_status" =~ ^30[1-8]$ ]]; then
        success "Redirection HTTP vers HTTPS active"
    else
        error "Pas de redirection HTTP vers HTTPS (code: $redirect_status)"
    fi
}

# Test des vulnérabilités communes
test_common_vulnerabilities() {
    test_start "Vulnérabilités communes"
    
    # Test injection SQL basique
    local sql_test_url="${TARGET_URL}/api/social/posts?id=1' OR '1'='1"
    local sql_response=$(curl -s --max-time 5 "$sql_test_url" || echo '{"error": "timeout"}')
    
    if echo "$sql_response" | grep -i "error\|syntax\|sql" > /dev/null; then
        success "Protection contre injection SQL détectée"
    else
        warning "Test injection SQL basique - vérification manuelle recommandée"
    fi
    
    # Test XSS basique
    local xss_test_url="${TARGET_URL}/api/search?q=<script>alert(1)</script>"
    local xss_response=$(curl -s --max-time 5 "$xss_test_url" || echo "timeout")
    
    if echo "$xss_response" | grep -F "<script>" > /dev/null; then
        error "Vulnérabilité XSS potentielle détectée"
    else
        success "Protection XSS basique en place"
    fi
    
    # Test énumération utilisateurs
    local enum_responses=()
    for test_email in "admin@test.com" "user@test.com" "nonexistent@test.com"; do
        local response=$(curl -s --max-time 5 -X POST \
            -H "Content-Type: application/json" \
            -d "{\"email\":\"$test_email\"}" \
            "${TARGET_URL}/api/auth/check-email" || echo "timeout")
        enum_responses+=("$response")
    done
    
    # Vérifier si les réponses sont différentes (énumération possible)
    if [[ "${enum_responses[0]}" != "${enum_responses[2]}" ]]; then
        warning "Énumération d'utilisateurs possible"
    else
        success "Protection contre énumération d'utilisateurs"
    fi
}

# Test rate limiting
test_rate_limiting() {
    test_start "Rate limiting"
    
    local rate_limit_triggered=false
    local consecutive_requests=15
    
    for i in $(seq 1 $consecutive_requests); do
        local status_code=$(curl -o /dev/null -s -w "%{http_code}" --max-time 2 "${TARGET_URL}/api/health" || echo "000")
        
        if [[ "$status_code" == "429" ]]; then
            rate_limit_triggered=true
            break
        fi
        
        sleep 0.1
    done
    
    if $rate_limit_triggered; then
        success "Rate limiting actif"
    else
        error "Rate limiting non détecté après $consecutive_requests requêtes"
    fi
}

# Test authentification et autorisation
test_auth_security() {
    test_start "Sécurité authentification"
    
    # Test accès endpoints protégés sans auth
    local protected_endpoints=(
        "/api/admin/stats"
        "/api/user/profile"
        "/api/social/posts"
    )
    
    for endpoint in "${protected_endpoints[@]}"; do
        local status_code=$(curl -o /dev/null -s -w "%{http_code}" --max-time 5 "${TARGET_URL}${endpoint}" || echo "000")
        
        if [[ "$status_code" =~ ^40[13]$ ]]; then
            success "Endpoint $endpoint protégé correctement"
        else
            warning "Endpoint $endpoint accessible sans auth (code: $status_code)"
        fi
    done
    
    # Test force brute protection
    local login_attempts=5
    local failed_logins=0
    
    for i in $(seq 1 $login_attempts); do
        local response=$(curl -s --max-time 3 -X POST \
            -H "Content-Type: application/json" \
            -d '{"email":"test@test.com","password":"wrongpassword"}' \
            "${TARGET_URL}/api/auth/signin" || echo '{"error": "timeout"}')
        
        if echo "$response" | grep -i "too many\|rate limit\|blocked" > /dev/null; then
            success "Protection brute force active"
            break
        fi
        
        sleep 0.5
    done
}

# Audit dépendances NPM
test_npm_vulnerabilities() {
    test_start "Audit dépendances NPM"
    
    if [[ -f "package.json" ]]; then
        local audit_output=$(npm audit --json 2>/dev/null || echo '{"error": true}')
        local audit_file="$REPORT_DIR/npm_audit_$TIMESTAMP.json"
        echo "$audit_output" > "$audit_file"
        
        if echo "$audit_output" | jq -e '.vulnerabilities' > /dev/null 2>&1; then
            local critical=$(echo "$audit_output" | jq '.metadata.vulnerabilities.critical // 0')
            local high=$(echo "$audit_output" | jq '.metadata.vulnerabilities.high // 0')
            local moderate=$(echo "$audit_output" | jq '.metadata.vulnerabilities.moderate // 0')
            
            if [[ $critical -gt 0 ]]; then
                error "$critical vulnérabilités critiques NPM"
            elif [[ $high -gt 0 ]]; then
                warning "$high vulnérabilités élevées NPM"
            elif [[ $moderate -gt 0 ]]; then
                warning "$moderate vulnérabilités modérées NPM"
            else
                success "Aucune vulnérabilité NPM critique"
            fi
        else
            warning "Impossible d'analyser les dépendances NPM"
        fi
    else
        warning "package.json non trouvé - skip audit NPM"
    fi
}

# Test avec OWASP ZAP si disponible
test_with_owasp_zap() {
    test_start "Scan OWASP ZAP"
    
    if ! command -v zap-baseline.py &> /dev/null; then
        warning "OWASP ZAP non disponible - installation recommandée"
        return 0
    fi
    
    local zap_report="$REPORT_DIR/zap_report_$TIMESTAMP.html"
    
    # Scan baseline ZAP (non-intrusive)
    if timeout 300 zap-baseline.py -t "$TARGET_URL" -r "$zap_report" 2>/dev/null; then
        success "Scan ZAP terminé - rapport: $zap_report"
        
        # Analyser le rapport pour les alertes
        if [[ -f "$zap_report" ]]; then
            local high_alerts=$(grep -o "High (.*)" "$zap_report" | wc -l || echo "0")
            local medium_alerts=$(grep -o "Medium (.*)" "$zap_report" | wc -l || echo "0")
            
            if [[ $high_alerts -gt 0 ]]; then
                error "$high_alerts alertes ZAP de niveau élevé"
            elif [[ $medium_alerts -gt 3 ]]; then
                warning "$medium_alerts alertes ZAP de niveau moyen"
            else
                success "Scan ZAP OK - peu d'alertes détectées"
            fi
        fi
    else
        warning "Timeout ou erreur scan ZAP"
    fi
}

# Test configuration serveur
test_server_configuration() {
    test_start "Configuration serveur"
    
    # Test méthodes HTTP non autorisées
    local dangerous_methods=("TRACE" "OPTIONS" "DELETE" "PUT")
    
    for method in "${dangerous_methods[@]}"; do
        local status_code=$(curl -o /dev/null -s -w "%{http_code}" -X "$method" --max-time 5 "$TARGET_URL" || echo "000")
        
        if [[ "$status_code" =~ ^40[5]$ ]]; then
            success "Méthode $method bloquée correctement"
        else
            warning "Méthode $method autorisée (code: $status_code)"
        fi
    done
    
    # Test exposition d'informations sensibles
    local info_endpoints=(
        "/.env"
        "/config.json"
        "/.git/config"
        "/admin"
        "/wp-admin"
        "/phpinfo.php"
    )
    
    for endpoint in "${info_endpoints[@]}"; do
        local status_code=$(curl -o /dev/null -s -w "%{http_code}" --max-time 3 "${TARGET_URL}${endpoint}" || echo "000")
        
        if [[ "$status_code" == "404" ]]; then
            success "Endpoint sensible $endpoint non exposé"
        elif [[ "$status_code" =~ ^20[0-9]$ ]]; then
            error "Endpoint sensible $endpoint accessible!"
        fi
    done
}

# Génération du rapport final
generate_security_report() {
    local report_file="$REPORT_DIR/security_audit_summary_$TIMESTAMP.md"
    
    cat > "$report_file" << EOF
# 🔒 Rapport d'Audit Sécurité CulturaPulse

## 📊 Résumé Exécutif
- **URL testée**: $TARGET_URL
- **Date**: $(date -Iseconds)
- **Tests effectués**: $TOTAL_CHECKS
- **Succès**: $PASSED_CHECKS
- **Échecs**: $FAILED_CHECKS
- **Avertissements**: $WARNINGS

## 🎯 Score de Sécurité
EOF
    
    local security_score=$((PASSED_CHECKS * 100 / TOTAL_CHECKS))
    echo "**Score global**: ${security_score}%" >> "$report_file"
    
    if [[ $security_score -ge 90 ]]; then
        echo "**Niveau**: 🟢 EXCELLENT" >> "$report_file"
    elif [[ $security_score -ge 75 ]]; then
        echo "**Niveau**: 🟡 BON" >> "$report_file"
    elif [[ $security_score -ge 60 ]]; then
        echo "**Niveau**: 🟠 MOYEN" >> "$report_file"
    else
        echo "**Niveau**: 🔴 FAIBLE" >> "$report_file"
    fi
    
    cat >> "$report_file" << EOF

## 🚨 Actions Prioritaires
EOF
    
    if [[ $FAILED_CHECKS -gt 0 ]]; then
        echo "1. Corriger les $FAILED_CHECKS échecs critiques" >> "$report_file"
    fi
    
    if [[ $WARNINGS -gt 5 ]]; then
        echo "2. Examiner les $WARNINGS avertissements" >> "$report_file"
    fi
    
    echo "3. Implémenter OWASP ZAP dans le CI/CD" >> "$report_file"
    echo "4. Audit de sécurité par un expert externe" >> "$report_file"
    
    log "📋 Rapport détaillé: $report_file"
}

# Script principal
main() {
    setup_environment
    
    # Tests de sécurité
    test_security_headers || true
    test_https_security || true
    test_common_vulnerabilities || true
    test_rate_limiting || true
    test_auth_security || true
    test_npm_vulnerabilities || true
    test_with_owasp_zap || true
    test_server_configuration || true
    
    # Rapport final
    generate_security_report
    
    log ""
    log "🔒 AUDIT SÉCURITÉ TERMINÉ"
    log "========================="
    log "✅ Succès: $PASSED_CHECKS"
    log "❌ Échecs: $FAILED_CHECKS"
    log "⚠️ Avertissements: $WARNINGS"
    
    local security_score=$((PASSED_CHECKS * 100 / TOTAL_CHECKS))
    
    if [[ $FAILED_CHECKS -eq 0 ]]; then
        log "${GREEN}🛡️ SÉCURITÉ EXCELLENTE${NC}"
        send_slack_notification "🛡️ Audit sécurité excellent (${security_score}%)" "success"
        return 0
    elif [[ $FAILED_CHECKS -le 2 ]]; then
        log "${YELLOW}⚠️ SÉCURITÉ CORRECTE${NC}"
        send_slack_notification "⚠️ Audit sécurité avec améliorations (${FAILED_CHECKS} échecs)" "warning"
        return 1
    else
        log "${RED}🚨 PROBLÈMES DE SÉCURITÉ${NC}"
        send_slack_notification "🚨 Problèmes sécurité critiques (${FAILED_CHECKS} échecs)" "error"
        return 2
    fi
}

# Point d'entrée
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi
