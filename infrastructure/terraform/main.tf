# 🏗️ Infrastructure Terraform pour CulturaPulse Production
# Provider AWS et configuration

terraform {
  required_version = ">= 1.5"
  
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.4"
    }
  }

  # Backend S3 pour state management
  backend "s3" {
    bucket         = "culturapulse-terraform-state"
    key            = "production/terraform.tfstate"
    region         = "eu-west-1"
    encrypt        = true
    dynamodb_table = "culturapulse-terraform-locks"
  }
}

provider "aws" {
  region = var.aws_region
  
  default_tags {
    tags = {
      Project     = "CulturaPulse"
      Environment = var.environment
      ManagedBy   = "Terraform"
      Owner       = "Platform-Team"
    }
  }
}

# 🔐 Variables d'environnement
variable "aws_region" {
  description = "Région AWS"
  type        = string
  default     = "eu-west-1"
}

variable "environment" {
  description = "Environnement (staging/production)"
  type        = string
  validation {
    condition     = contains(["staging", "production"], var.environment)
    error_message = "Environment must be either staging or production."
  }
}

variable "db_instance_class" {
  description = "Classe d'instance RDS"
  type        = string
  default     = "db.t3.micro"
}

variable "redis_node_type" {
  description = "Type de nœud Redis"
  type        = string
  default     = "cache.t3.micro"
}

variable "domain_name" {
  description = "Nom de domaine"
  type        = string
  default     = "culturapulse.com"
}

# 🌐 VPC et réseaux
module "vpc" {
  source = "terraform-aws-modules/vpc/aws"
  version = "~> 5.0"

  name = "culturapulse-${var.environment}"
  cidr = "10.0.0.0/16"

  azs             = ["${var.aws_region}a", "${var.aws_region}b", "${var.aws_region}c"]
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24", "10.0.3.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24", "10.0.103.0/24"]
  database_subnets = ["10.0.201.0/24", "10.0.202.0/24", "10.0.203.0/24"]

  enable_nat_gateway = true
  enable_vpn_gateway = false
  enable_dns_hostnames = true
  enable_dns_support = true

  create_database_subnet_group = true
  create_elasticache_subnet_group = true

  tags = {
    Name = "culturapulse-${var.environment}-vpc"
  }
}

# 🔒 Security Groups
resource "aws_security_group" "rds" {
  name_prefix = "culturapulse-${var.environment}-rds-"
  vpc_id      = module.vpc.vpc_id

  ingress {
    from_port   = 5432
    to_port     = 5432
    protocol    = "tcp"
    cidr_blocks = [module.vpc.vpc_cidr_block]
    description = "PostgreSQL access from VPC"
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "culturapulse-${var.environment}-rds-sg"
  }
}

resource "aws_security_group" "redis" {
  name_prefix = "culturapulse-${var.environment}-redis-"
  vpc_id      = module.vpc.vpc_id

  ingress {
    from_port   = 6379
    to_port     = 6379
    protocol    = "tcp"
    cidr_blocks = [module.vpc.vpc_cidr_block]
    description = "Redis access from VPC"
  }

  tags = {
    Name = "culturapulse-${var.environment}-redis-sg"
  }
}

# 🗄️ PostgreSQL RDS
resource "random_password" "db_password" {
  length  = 32
  special = true
}

resource "aws_db_instance" "postgresql" {
  identifier = "culturapulse-${var.environment}"
  
  # Configuration base
  allocated_storage       = var.environment == "production" ? 100 : 20
  max_allocated_storage   = var.environment == "production" ? 1000 : 100
  storage_type           = "gp3"
  storage_encrypted      = true
  
  # Version et instance
  engine         = "postgres"
  engine_version = "15.4"
  instance_class = var.environment == "production" ? "db.t3.medium" : var.db_instance_class
  
  # Base de données
  db_name  = "culturapulse"
  username = "culturapulse_admin"
  password = random_password.db_password.result
  
  # Réseau et sécurité
  db_subnet_group_name   = module.vpc.database_subnet_group_name
  vpc_security_group_ids = [aws_security_group.rds.id]
  publicly_accessible    = false
  
  # Backup et maintenance
  backup_retention_period = var.environment == "production" ? 30 : 7
  backup_window          = "03:00-04:00"
  maintenance_window     = "Sun:04:00-Sun:05:00"
  delete_automated_backups = false
  deletion_protection    = var.environment == "production" ? true : false
  
  # Performance et monitoring
  performance_insights_enabled = true
  monitoring_interval         = 60
  enabled_cloudwatch_logs_exports = ["postgresql", "upgrade"]
  
  # Options avancées
  auto_minor_version_upgrade = false
  skip_final_snapshot       = var.environment != "production"
  final_snapshot_identifier = var.environment == "production" ? "culturapulse-final-snapshot-${formatdate("YYYY-MM-DD-hhmm", timestamp())}" : null

  tags = {
    Name = "culturapulse-${var.environment}-postgresql"
    Backup = "required"
  }
}

# ⚡ Redis ElastiCache
resource "aws_elasticache_subnet_group" "redis" {
  name       = "culturapulse-${var.environment}-redis"
  subnet_ids = module.vpc.elasticache_subnets
}

resource "aws_elasticache_replication_group" "redis" {
  replication_group_id       = "culturapulse-${var.environment}"
  description                = "Redis cluster for CulturaPulse ${var.environment}"
  
  # Configuration
  node_type                  = var.environment == "production" ? "cache.t3.medium" : var.redis_node_type
  port                       = 6379
  parameter_group_name       = "default.redis7"
  
  # Réplication et HA
  num_cache_clusters         = var.environment == "production" ? 3 : 1
  automatic_failover_enabled = var.environment == "production" ? true : false
  multi_az_enabled          = var.environment == "production" ? true : false
  
  # Réseau et sécurité
  subnet_group_name          = aws_elasticache_subnet_group.redis.name
  security_group_ids         = [aws_security_group.redis.id]
  
  # Backup et maintenance
  snapshot_retention_limit   = var.environment == "production" ? 5 : 1
  snapshot_window           = "03:00-05:00"
  maintenance_window        = "Sun:05:00-Sun:07:00"
  
  # Chiffrement
  at_rest_encryption_enabled = true
  transit_encryption_enabled = true
  auth_token                = random_password.redis_token.result
  
  # Logs
  log_delivery_configuration {
    destination      = aws_cloudwatch_log_group.redis.name
    destination_type = "cloudwatch-logs"
    log_format      = "text"
    log_type        = "slow-log"
  }

  tags = {
    Name = "culturapulse-${var.environment}-redis"
  }
}

resource "random_password" "redis_token" {
  length  = 32
  special = false
}

resource "aws_cloudwatch_log_group" "redis" {
  name              = "/aws/elasticache/culturapulse-${var.environment}"
  retention_in_days = 30
}

# 🔑 Secrets Manager
resource "aws_secretsmanager_secret" "database_credentials" {
  name        = "culturapulse/${var.environment}/database"
  description = "Database credentials for CulturaPulse ${var.environment}"
  
  tags = {
    Name = "culturapulse-${var.environment}-db-secret"
  }
}

resource "aws_secretsmanager_secret_version" "database_credentials" {
  secret_id = aws_secretsmanager_secret.database_credentials.id
  secret_string = jsonencode({
    username = aws_db_instance.postgresql.username
    password = random_password.db_password.result
    engine   = "postgres"
    host     = aws_db_instance.postgresql.endpoint
    port     = aws_db_instance.postgresql.port
    dbname   = aws_db_instance.postgresql.db_name
    url      = "postgresql://${aws_db_instance.postgresql.username}:${random_password.db_password.result}@${aws_db_instance.postgresql.endpoint}:${aws_db_instance.postgresql.port}/${aws_db_instance.postgresql.db_name}"
  })
}

resource "aws_secretsmanager_secret" "redis_credentials" {
  name        = "culturapulse/${var.environment}/redis"
  description = "Redis credentials for CulturaPulse ${var.environment}"
}

resource "aws_secretsmanager_secret_version" "redis_credentials" {
  secret_id = aws_secretsmanager_secret.redis_credentials.id
  secret_string = jsonencode({
    host     = aws_elasticache_replication_group.redis.primary_endpoint_address
    port     = aws_elasticache_replication_group.redis.port
    password = random_password.redis_token.result
    url      = "redis://:${random_password.redis_token.result}@${aws_elasticache_replication_group.redis.primary_endpoint_address}:${aws_elasticache_replication_group.redis.port}"
  })
}

# 📦 S3 pour fichiers statiques
resource "aws_s3_bucket" "static_assets" {
  bucket        = "culturapulse-${var.environment}-static-assets"
  force_destroy = var.environment != "production"
}

resource "aws_s3_bucket_versioning" "static_assets" {
  bucket = aws_s3_bucket.static_assets.id
  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_encryption" "static_assets" {
  bucket = aws_s3_bucket.static_assets.id
  server_side_encryption_configuration {
    rule {
      apply_server_side_encryption_by_default {
        sse_algorithm = "AES256"
      }
    }
  }
}

resource "aws_s3_bucket_public_access_block" "static_assets" {
  bucket = aws_s3_bucket.static_assets.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# 🌐 CloudFront CDN
resource "aws_cloudfront_distribution" "cdn" {
  count = var.environment == "production" ? 1 : 0
  
  origin {
    domain_name = aws_s3_bucket.static_assets.bucket_regional_domain_name
    origin_id   = "S3-${aws_s3_bucket.static_assets.bucket}"

    s3_origin_config {
      origin_access_identity = aws_cloudfront_origin_access_identity.cdn[0].cloudfront_access_identity_path
    }
  }

  enabled             = true
  is_ipv6_enabled     = true
  default_root_object = "index.html"

  default_cache_behavior {
    allowed_methods        = ["DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT"]
    cached_methods         = ["GET", "HEAD"]
    target_origin_id       = "S3-${aws_s3_bucket.static_assets.bucket}"
    compress               = true
    viewer_protocol_policy = "redirect-to-https"

    forwarded_values {
      query_string = false
      cookies {
        forward = "none"
      }
    }

    min_ttl     = 0
    default_ttl = 3600
    max_ttl     = 86400
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = true
  }

  tags = {
    Name = "culturapulse-${var.environment}-cdn"
  }
}

resource "aws_cloudfront_origin_access_identity" "cdn" {
  count   = var.environment == "production" ? 1 : 0
  comment = "OAI for CulturaPulse ${var.environment}"
}

# 📊 Monitoring et logs
resource "aws_cloudwatch_log_group" "application" {
  name              = "/aws/ecs/culturapulse-${var.environment}"
  retention_in_days = var.environment == "production" ? 30 : 7
}

# 📤 Outputs pour l'application
output "database_secret_arn" {
  description = "ARN du secret contenant les credentials de la base de données"
  value       = aws_secretsmanager_secret.database_credentials.arn
  sensitive   = true
}

output "redis_secret_arn" {
  description = "ARN du secret contenant les credentials Redis"
  value       = aws_secretsmanager_secret.redis_credentials.arn
  sensitive   = true
}

output "database_endpoint" {
  description = "Endpoint de la base de données PostgreSQL"
  value       = aws_db_instance.postgresql.endpoint
}

output "redis_endpoint" {
  description = "Endpoint Redis primary"
  value       = aws_elasticache_replication_group.redis.primary_endpoint_address
}

output "s3_bucket_name" {
  description = "Nom du bucket S3 pour les assets statiques"
  value       = aws_s3_bucket.static_assets.bucket
}

output "cloudfront_domain" {
  description = "Domaine CloudFront CDN"
  value       = var.environment == "production" ? aws_cloudfront_distribution.cdn[0].domain_name : null
}

output "vpc_id" {
  description = "ID du VPC"
  value       = module.vpc.vpc_id
}

output "private_subnet_ids" {
  description = "IDs des subnets privés"
  value       = module.vpc.private_subnets
}
