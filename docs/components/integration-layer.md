# Integration Layer

## Overview
The middleware system that connects law firm websites to the content platform, enabling seamless content publishing and synchronization. This layer handles various CMS integrations, API connections, and automated content distribution.

## Primary Functions
- Website and CMS integration management
- Automated content publishing workflows
- Social media distribution
- SEO optimization and monitoring
- Real-time synchronization and status tracking

## Core Features

### CMS Integration
- [ ] WordPress plugin development and management
- [ ] Drupal module for enterprise clients
- [ ] Custom API integration for proprietary systems
- [ ] Webflow integration for modern websites
- [ ] Squarespace and Wix connector development

### Content Publishing
- [ ] Automated blog post publishing
- [ ] Content scheduling and calendar management
- [ ] Media file upload and optimization
- [ ] SEO metadata injection
- [ ] Category and tag management

### Social Media Integration
- [ ] LinkedIn company page publishing
- [ ] Twitter/X automated posting
- [ ] Facebook business page integration
- [ ] Instagram business account connection
- [ ] Cross-platform content adaptation

### Analytics Integration
- [ ] Google Analytics 4 data collection
- [ ] Search Console integration
- [ ] Social media analytics aggregation
- [ ] Website performance monitoring
- [ ] SEO ranking tracking

## Technical Architecture

### Core Technology Stack
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js with middleware architecture
- **Queue System**: AWS SQS for job processing
- **Database**: PostgreSQL for integration configs
- **Cache**: Redis for API response caching
- **Monitoring**: AWS CloudWatch + DataDog
- **Security**: OAuth 2.0 and API key management

### Integration Patterns
```typescript
// Universal Content Publishing Interface
interface ContentPublisher {
  publish(content: ContentPayload, config: IntegrationConfig): Promise<PublishResult>;
  schedule(content: ContentPayload, publishDate: Date): Promise<ScheduleResult>;
  update(contentId: string, updates: ContentUpdate): Promise<UpdateResult>;
  delete(contentId: string): Promise<DeleteResult>;
}

// CMS-Specific Implementations
class WordPressPublisher implements ContentPublisher {
  // WordPress-specific implementation
}

class DrupalPublisher implements ContentPublisher {
  // Drupal-specific implementation
}
```

### AWS Services Architecture
```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   API Gateway   │───▶│   Lambda Functions│───▶│   SQS Queues    │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   ECS Services  │    │   EventBridge    │    │   Secrets Mgr   │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   RDS Database  │    │   S3 Storage     │    │   CloudWatch    │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

## Integration Workflows

### 1. Initial Website Setup
```mermaid
graph TD
    A[Client Provides Website Details] --> B[Integration Type Detection]
    B --> C[Authentication Setup]
    C --> D[Permissions Verification]
    D --> E[Test Connection]
    E --> F[Configuration Storage]
    F --> G[Integration Active]
```

### 2. Content Publishing Flow
```mermaid
graph TD
    A[Content Approved in Customer Portal] --> B[Integration Queue]
    B --> C[Format Content for Target CMS]
    C --> D[Upload Media Assets]
    D --> E[Publish Content]
    E --> F[Verify Publication]
    F --> G[Update Status]
    G --> H[Notify Client]
```

### 3. Error Handling and Retry Logic
```mermaid
graph TD
    A[Publishing Attempt] --> B{Success?}
    B -->|Yes| C[Mark Complete]
    B -->|No| D[Log Error]
    D --> E{Retry Eligible?}
    E -->|Yes| F[Schedule Retry]
    E -->|No| G[Mark Failed]
    F --> H[Wait Retry Interval]
    H --> A
    G --> I[Notify Admin]
```

## CMS-Specific Integrations

### WordPress Integration
```php
<?php
// WordPress Plugin Structure
class LawFirmContentPlugin {
    private $api_client;
    private $content_manager;
    
    public function __construct() {
        add_action('init', array($this, 'init_plugin'));
        add_action('wp_ajax_sync_content', array($this, 'sync_content'));
    }
    
    public function sync_content() {
        // Handle content synchronization from platform
    }
}
```

### Drupal Module
```php
<?php
// Drupal 9/10 Module Integration
function lawfirm_content_entity_insert(EntityInterface $entity) {
    if ($entity->getEntityTypeId() == 'node' && $entity->bundle() == 'article') {
        // Notify platform of content changes
        \Drupal::service('lawfirm_content.api_client')->notifyContentChange($entity);
    }
}
```

### Custom API Integration
```typescript
// Generic REST API Integration
class CustomCMSIntegration implements ContentPublisher {
    async publish(content: ContentPayload, config: IntegrationConfig): Promise<PublishResult> {
        const client = new APIClient(config.baseUrl, config.credentials);
        
        try {
            const response = await client.post('/content', {
                title: content.title,
                body: content.content,
                meta: content.metadata,
                categories: content.categories
            });
            
            return {
                success: true,
                publishedUrl: response.data.url,
                externalId: response.data.id
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }
}
```

## API Specifications

### Integration Management APIs
```typescript
// Create new integration
POST /api/integrations
{
  firmId: string;
  type: 'wordpress' | 'drupal' | 'custom' | 'webflow';
  config: {
    url: string;
    credentials: EncryptedCredentials;
    settings: IntegrationSettings;
  };
}

// Test integration connection
POST /api/integrations/{id}/test
{
  testType: 'connection' | 'publish' | 'full';
}

// Get integration status
GET /api/integrations/{id}/status
```

### Content Publishing APIs
```typescript
// Publish content to integrated sites
POST /api/publish
{
  contentId: string;
  integrationIds: string[];
  schedule?: Date;
  publishOptions: {
    categories?: string[];
    tags?: string[];
    featured?: boolean;
  };
}

// Get publishing status
GET /api/publish/{jobId}/status

// Bulk publish operation
POST /api/publish/bulk
{
  contentIds: string[];
  integrationId: string;
  batchOptions: PublishOptions;
}
```

## Data Models

### Integration Configuration Schema
```sql
CREATE TABLE integrations (
    id UUID PRIMARY KEY,
    firm_id UUID REFERENCES firms(id),
    type integration_type_enum NOT NULL,
    name VARCHAR(255) NOT NULL,
    config JSONB NOT NULL,
    credentials_encrypted TEXT NOT NULL,
    status integration_status_enum DEFAULT 'active',
    last_sync_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE publish_jobs (
    id UUID PRIMARY KEY,
    content_id UUID REFERENCES content_pieces(id),
    integration_id UUID REFERENCES integrations(id),
    status job_status_enum DEFAULT 'pending',
    scheduled_for TIMESTAMP,
    attempts INTEGER DEFAULT 0,
    error_message TEXT,
    external_url VARCHAR(500),
    external_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    completed_at TIMESTAMP
);
```

## Development Phases

### Phase 1: Core Framework (Weeks 1-6)
- Base integration architecture
- WordPress plugin development
- Basic publishing workflows
- Error handling and retry logic

### Phase 2: Multi-Platform Support (Weeks 7-10)
- Drupal module development
- Custom API integration framework
- Social media publishing
- Advanced scheduling features

### Phase 3: Advanced Features (Weeks 11-14)
- Webflow and modern CMS support
- Bulk operations and batch processing
- Advanced analytics integration
- Real-time synchronization

### Phase 4: Enterprise Features (Weeks 15-18)
- Multi-site management
- Advanced security features
- Custom integration development tools
- Performance optimization

## Security Considerations

### Credential Management
- **Encryption**: AES-256 encryption for stored credentials
- **Key Rotation**: Regular API key rotation policies
- **Access Control**: Least privilege principle for integrations
- **Audit Logging**: Complete audit trail for all integration activities

### Data Protection
- **Transit Security**: TLS 1.3 for all API communications
- **Rate Limiting**: Protection against API abuse
- **Input Validation**: Comprehensive input sanitization
- **Error Handling**: Secure error messages without credential exposure

## Performance Requirements
- **Publishing Speed**: < 30 seconds for standard blog post
- **Bulk Operations**: 100+ posts per batch
- **Concurrent Integrations**: 50+ simultaneous publishing jobs
- **API Response Time**: < 2 seconds for status checks
- **Uptime**: 99.9% availability for critical publishing operations

## Monitoring and Alerting

### Key Metrics
- Integration health status (uptime/connectivity)
- Publishing success rates by platform
- Average publishing time per content type
- Error rates and failure patterns
- API usage and rate limiting

### Alert Conditions
- Integration connection failures
- Publishing failure rates > 5%
- API rate limit approaching
- Credential expiration warnings
- Unusual error patterns

## Third-Party Service Requirements

### CMS Platforms
- **WordPress**: REST API v2, JWT authentication
- **Drupal**: JSON:API, OAuth 2.0
- **Webflow**: CMS API, site-specific tokens
- **Squarespace**: Developer platform access

### Social Media APIs
- **LinkedIn**: Marketing Developer Platform
- **Twitter/X**: API v2 with OAuth 2.0
- **Facebook**: Graph API for Pages
- **Instagram**: Basic Display API

### Analytics Services
- **Google Analytics**: Measurement Protocol v4
- **Search Console**: Search Console API
- **SEMrush**: API for ranking data
- **Ahrefs**: API for backlink analysis