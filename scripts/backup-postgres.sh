#!/bin/bash
# 💾 Script de backup PostgreSQL pour CulturaPulse Production

set -euo pipefail

# Configuration
BACKUP_DIR="/backups/postgresql"
RETENTION_DAYS=30
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
DATABASE_NAME="culturapulse"

# Variables d'environnement
PGHOST=${PGHOST:-localhost}
PGPORT=${PGPORT:-5432}
PGUSER=${PGUSER:-culturapulse_admin}
PGPASSWORD=${PGPASSWORD:-}
DATABASE_URL=${DATABASE_URL:-}

# Slack webhook pour notifications (optionnel)
SLACK_WEBHOOK=${SLACK_WEBHOOK:-}

# Fonctions utilitaires
log() {
    echo "[$(date +'%Y-%m-%d %H:%M:%S')] $1" | tee -a "${BACKUP_DIR}/backup.log"
}

send_slack_notification() {
    local message="$1"
    local status="$2"
    local color="good"
    
    if [[ "$status" == "error" ]]; then
        color="danger"
    elif [[ "$status" == "warning" ]]; then
        color="warning"
    fi
    
    if [[ -n "$SLACK_WEBHOOK" ]]; then
        curl -X POST -H 'Content-type: application/json' \
            --data "{
                \"attachments\": [{
                    \"color\": \"$color\",
                    \"title\": \"🗄️ CulturaPulse Database Backup\",
                    \"text\": \"$message\",
                    \"footer\": \"$(hostname)\",
                    \"ts\": $(date +%s)
                }]
            }" \
            "$SLACK_WEBHOOK" > /dev/null 2>&1 || true
    fi
}

check_dependencies() {
    if ! command -v pg_dump &> /dev/null; then
        log "❌ pg_dump n'est pas installé"
        exit 1
    fi
    
    if ! command -v gzip &> /dev/null; then
        log "❌ gzip n'est pas installé"
        exit 1
    fi
    
    if ! command -v aws &> /dev/null; then
        log "⚠️ AWS CLI non trouvé - skip upload S3"
    fi
}

create_backup_directory() {
    mkdir -p "$BACKUP_DIR"
    if [[ ! -w "$BACKUP_DIR" ]]; then
        log "❌ Impossible d'écrire dans $BACKUP_DIR"
        exit 1
    fi
}

test_database_connection() {
    log "🔍 Test de connexion à la base de données..."
    
    if [[ -n "$DATABASE_URL" ]]; then
        # Utiliser DATABASE_URL si disponible
        if ! psql "$DATABASE_URL" -c "SELECT 1;" > /dev/null 2>&1; then
            log "❌ Impossible de se connecter avec DATABASE_URL"
            exit 1
        fi
    else
        # Utiliser les variables individuelles
        if ! PGPASSWORD="$PGPASSWORD" psql -h "$PGHOST" -p "$PGPORT" -U "$PGUSER" -d "$DATABASE_NAME" -c "SELECT 1;" > /dev/null 2>&1; then
            log "❌ Impossible de se connecter à PostgreSQL"
            exit 1
        fi
    fi
    
    log "✅ Connexion base de données OK"
}

create_full_backup() {
    local backup_file="${BACKUP_DIR}/culturapulse_full_${TIMESTAMP}.sql"
    local compressed_file="${backup_file}.gz"
    
    log "📦 Création du backup complet..."
    
    if [[ -n "$DATABASE_URL" ]]; then
        pg_dump "$DATABASE_URL" \
            --verbose \
            --no-acl \
            --no-owner \
            --format=custom \
            --compress=9 \
            --file="$backup_file" 2>&1 | tee -a "${BACKUP_DIR}/backup.log"
    else
        PGPASSWORD="$PGPASSWORD" pg_dump \
            -h "$PGHOST" \
            -p "$PGPORT" \
            -U "$PGUSER" \
            -d "$DATABASE_NAME" \
            --verbose \
            --no-acl \
            --no-owner \
            --format=custom \
            --compress=9 \
            --file="$backup_file" 2>&1 | tee -a "${BACKUP_DIR}/backup.log"
    fi
    
    if [[ $? -eq 0 ]]; then
        # Compression supplémentaire pour économiser l'espace
        gzip "$backup_file"
        
        local file_size=$(du -h "$compressed_file" | cut -f1)
        log "✅ Backup créé: $compressed_file ($file_size)"
        
        # Vérification de l'intégrité
        if gzip -t "$compressed_file"; then
            log "✅ Vérification intégrité OK"
        else
            log "❌ Erreur d'intégrité du backup"
            send_slack_notification "❌ Backup corrompu: $compressed_file" "error"
            exit 1
        fi
        
        echo "$compressed_file"
    else
        log "❌ Échec de la création du backup"
        send_slack_notification "❌ Échec backup base de données" "error"
        exit 1
    fi
}

create_schema_backup() {
    local schema_file="${BACKUP_DIR}/culturapulse_schema_${TIMESTAMP}.sql"
    
    log "📋 Création du backup schema..."
    
    if [[ -n "$DATABASE_URL" ]]; then
        pg_dump "$DATABASE_URL" \
            --schema-only \
            --no-acl \
            --no-owner \
            --file="$schema_file" 2>&1 | tee -a "${BACKUP_DIR}/backup.log"
    else
        PGPASSWORD="$PGPASSWORD" pg_dump \
            -h "$PGHOST" \
            -p "$PGPORT" \
            -U "$PGUSER" \
            -d "$DATABASE_NAME" \
            --schema-only \
            --no-acl \
            --no-owner \
            --file="$schema_file" 2>&1 | tee -a "${BACKUP_DIR}/backup.log"
    fi
    
    if [[ $? -eq 0 ]]; then
        gzip "$schema_file"
        log "✅ Schema backup créé: ${schema_file}.gz"
        echo "${schema_file}.gz"
    else
        log "❌ Échec backup schema"
    fi
}

upload_to_s3() {
    local file="$1"
    local s3_bucket="${S3_BACKUP_BUCKET:-}"
    
    if [[ -z "$s3_bucket" ]]; then
        log "⚠️ S3_BACKUP_BUCKET non défini - skip upload"
        return 0
    fi
    
    if ! command -v aws &> /dev/null; then
        log "⚠️ AWS CLI non disponible - skip upload"
        return 0
    fi
    
    log "☁️ Upload vers S3..."
    
    local s3_path="s3://${s3_bucket}/postgresql/$(basename "$file")"
    
    if aws s3 cp "$file" "$s3_path" --storage-class STANDARD_IA; then
        log "✅ Upload S3 réussi: $s3_path"
        
        # Ajouter des tags
        aws s3api put-object-tagging \
            --bucket "$s3_bucket" \
            --key "postgresql/$(basename "$file")" \
            --tagging 'TagSet=[{Key=Type,Value=DatabaseBackup},{Key=Environment,Value=Production},{Key=Application,Value=CulturaPulse}]' > /dev/null 2>&1 || true
    else
        log "❌ Échec upload S3"
        send_slack_notification "❌ Échec upload S3: $file" "error"
    fi
}

cleanup_old_backups() {
    log "🧹 Nettoyage des anciens backups..."
    
    # Nettoyage local
    find "$BACKUP_DIR" -name "culturapulse_*.sql.gz" -mtime +$RETENTION_DAYS -delete 2>/dev/null || true
    find "$BACKUP_DIR" -name "culturapulse_*.sql" -mtime +$RETENTION_DAYS -delete 2>/dev/null || true
    
    local deleted_count=$(find "$BACKUP_DIR" -name "culturapulse_*" -mtime +$RETENTION_DAYS 2>/dev/null | wc -l)
    if [[ $deleted_count -gt 0 ]]; then
        log "🗑️ $deleted_count anciens backups supprimés"
    fi
    
    # Nettoyage S3 si configuré
    local s3_bucket="${S3_BACKUP_BUCKET:-}"
    if [[ -n "$s3_bucket" ]] && command -v aws &> /dev/null; then
        aws s3 ls "s3://${s3_bucket}/postgresql/" | \
        while read -r line; do
            createDate=$(echo "$line" | awk '{print $1" "$2}')
            createDate=$(date -d "$createDate" +%s 2>/dev/null || echo "0")
            olderThan=$(date -d "$RETENTION_DAYS days ago" +%s)
            
            if [[ $createDate -lt $olderThan ]]; then
                fileName=$(echo "$line" | awk '{print $4}')
                if [[ -n "$fileName" ]]; then
                    aws s3 rm "s3://${s3_bucket}/postgresql/$fileName"
                    log "🗑️ S3: Supprimé $fileName"
                fi
            fi
        done 2>/dev/null || true
    fi
}

generate_backup_report() {
    local backup_file="$1"
    local file_size=$(du -h "$backup_file" | cut -f1)
    local file_count=$(ls -1 "${BACKUP_DIR}"/culturapulse_*.gz 2>/dev/null | wc -l)
    
    cat > "${BACKUP_DIR}/last_backup_report.txt" << EOF
📊 CulturaPulse Database Backup Report
=====================================

🕐 Timestamp: $(date -Iseconds)
📂 File: $(basename "$backup_file")
📏 Size: $file_size
🗂️ Total backups: $file_count
💾 Retention: $RETENTION_DAYS days
🏠 Location: $backup_file

✅ Backup completed successfully
EOF

    log "📊 Rapport de backup généré"
}

# Script principal
main() {
    log "🚀 Démarrage backup PostgreSQL CulturaPulse"
    
    # Vérifications préliminaires
    check_dependencies
    create_backup_directory
    test_database_connection
    
    # Création des backups
    local full_backup_file=$(create_full_backup)
    local schema_backup_file=$(create_schema_backup)
    
    # Upload S3 si configuré
    if [[ -n "$full_backup_file" ]]; then
        upload_to_s3 "$full_backup_file"
    fi
    
    # Nettoyage
    cleanup_old_backups
    
    # Rapport final
    if [[ -n "$full_backup_file" ]]; then
        generate_backup_report "$full_backup_file"
        
        local file_size=$(du -h "$full_backup_file" | cut -f1)
        send_slack_notification "✅ Backup réussi: $(basename "$full_backup_file") ($file_size)" "good"
        
        log "✅ Backup terminé avec succès"
        exit 0
    else
        send_slack_notification "❌ Échec backup base de données" "error"
        log "❌ Échec du backup"
        exit 1
    fi
}

# Point d'entrée
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi
