// ============================================================
// ForgeCollab AI Simulator (ai-simulator.js)
// Mock AI response engine with typing animation
// ============================================================

const AISimulator = (() => {
  let abortController = null;

  // ── Typing animation ──
  async function typeText(element, text, speed = 12) {
    abortController = new AbortController();
    const signal = abortController.signal;
    for (let i = 0; i < text.length; i++) {
      if (signal.aborted) break;
      element.textContent += text[i];
      if (text[i] === '\n') {
        element.scrollTop = element.scrollHeight;
      }
      // Variable speed for realism
      const delay = text[i] === '.' || text[i] === '\n' ? speed * 4 : 
                    text[i] === ',' ? speed * 2 : 
                    Math.random() * speed + speed / 2;
      await new Promise(r => setTimeout(r, delay));
    }
  }

  // ── Type HTML content section by section ──
  async function typeHTML(container, sections, onSection) {
    abortController = new AbortController();
    const signal = abortController.signal;
    for (let i = 0; i < sections.length; i++) {
      if (signal.aborted) break;
      await new Promise(r => setTimeout(r, 300 + Math.random() * 500));
      if (onSection) onSection(sections[i], i);
      const sectionEl = document.createElement('div');
      sectionEl.className = 'ai-section animate-fade-in-up';
      sectionEl.innerHTML = sections[i].html;
      container.appendChild(sectionEl);
      container.scrollTop = container.scrollHeight;
    }
  }

  function abort() {
    if (abortController) abortController.abort();
  }

  // ── Simulate AI processing delay ──
  async function simulateThinking(ms = 1500) {
    await new Promise(r => setTimeout(r, ms));
  }

  // ── Pre-written AI Responses ──

  const responses = {
    requirementRewrite: `# ShopVerse E-Commerce Platform — Technical Requirements Specification

## 1. System Overview
ShopVerse is a cloud-native, multi-vendor e-commerce platform designed to support high-traffic consumer marketplaces. The system must handle 10,000+ concurrent users with sub-200ms API response times.

## 2. Functional Requirements

### 2.1 User Management
- **FR-001**: User registration via email/password with email verification
- **FR-002**: Social OAuth integration (Google, Apple, Facebook)
- **FR-003**: Role-based access: Customer, Vendor, Admin, Super Admin
- **FR-004**: Profile management with avatar, addresses, payment methods
- **FR-005**: Session management with JWT tokens (24h expiry)

### 2.2 Product Catalog
- **FR-010**: Hierarchical category system (up to 4 levels deep)
- **FR-011**: Full-text search with Elasticsearch (autocomplete, fuzzy matching)
- **FR-012**: Advanced filtering: price range, rating, vendor, availability, attributes
- **FR-013**: Product variants (size, color, material) with SKU management
- **FR-014**: Multi-currency pricing (USD, EUR, INR) with real-time conversion

### 2.3 Shopping Cart & Checkout
- **FR-020**: Persistent cart (server-side for logged-in, localStorage for guests)
- **FR-021**: Real-time price updates on quantity change
- **FR-022**: Multi-step checkout: Cart → Shipping → Payment → Confirmation
- **FR-023**: Guest checkout with optional account creation
- **FR-024**: Coupon/promo code system with validation rules

### 2.4 Payment Processing
- **FR-030**: Stripe integration (cards, Apple Pay, Google Pay)
- **FR-031**: Razorpay integration (UPI, net banking, wallets)
- **FR-032**: PayPal as fallback payment option
- **FR-033**: Webhook-based payment confirmation
- **FR-034**: Automatic retry for failed payments (3 attempts)

### 2.5 Multi-Vendor Marketplace
- **FR-040**: Vendor registration and onboarding flow
- **FR-041**: Vendor dashboard: sales analytics, inventory, orders
- **FR-042**: Commission-based revenue model (configurable per vendor)
- **FR-043**: Vendor rating and review system
- **FR-044**: Automated payout scheduling (weekly/monthly)

## 3. Non-Functional Requirements
- **NFR-001**: API p95 latency < 200ms
- **NFR-002**: 99.9% uptime SLA
- **NFR-003**: GDPR compliant data handling
- **NFR-004**: WCAG 2.1 AA accessibility
- **NFR-005**: Mobile-first responsive design
- **NFR-006**: CDN-delivered static assets (< 2s LCP)`,

    featureBreakdown: [
      { name: 'User Authentication & Authorization', complexity: 'M', children: ['Social OAuth Setup', 'JWT Token Management', 'Role-Based Access Control', 'Session Management'] },
      { name: 'Product Catalog & Search', complexity: 'L', children: ['Product CRUD API', 'Category Management', 'Elasticsearch Integration', 'Advanced Filtering', 'Image Management'] },
      { name: 'Shopping Cart & Checkout', complexity: 'L', children: ['Cart Management API', 'Multi-step Checkout Flow', 'Guest Checkout', 'Address Management', 'Promo Code System'] },
      { name: 'Payment Gateway Integration', complexity: 'M', children: ['Stripe Integration', 'Razorpay Integration', 'Payment Webhook Handler', 'Refund Processing'] },
      { name: 'Multi-Vendor Marketplace', complexity: 'XL', children: ['Vendor Portal', 'Onboarding Flow', 'Commission Engine', 'Payout System', 'Vendor Analytics', 'Inventory Sync'] },
      { name: 'AI Product Recommendations', complexity: 'L', children: ['Collaborative Filtering Engine', 'Content-Based Filtering', 'Recommendation API', 'A/B Testing Framework'] },
      { name: 'Order Management System', complexity: 'M', children: ['Order Processing Pipeline', 'Status Tracking', 'Shipping Integration', 'Return & Refund Flow'] },
      { name: 'Real-time Inventory Tracking', complexity: 'M', children: ['Stock Management API', 'Low Stock Alerts', 'Multi-warehouse Support', 'Inventory Sync Workers'] },
      { name: 'Review & Rating System', complexity: 'S', children: ['Review CRUD', 'Rating Aggregation', 'Review Moderation', 'Helpful Votes'] },
      { name: 'Analytics Dashboard', complexity: 'M', children: ['Sales Analytics', 'User Behavior Tracking', 'Revenue Reports', 'Export Functionality'] },
      { name: 'Notification Engine', complexity: 'S', children: ['Email Notifications', 'Push Notifications', 'In-App Notification Center', 'Notification Preferences'] },
      { name: 'Admin Panel & CMS', complexity: 'M', children: ['User Management', 'Content Management', 'System Configuration', 'Audit Log Viewer'] }
    ],

    techStackRecommendation: {
      frontend: { recommended: 'Next.js 15 + TailwindCSS', reason: 'SSR for SEO, App Router for performance, excellent DX' },
      backend: { recommended: 'FastAPI (Python 3.12)', reason: 'Async support, auto-generated OpenAPI docs, AI-native ecosystem' },
      database: { recommended: 'PostgreSQL + Redis', reason: 'ACID compliance, JSON support, Redis for caching/sessions' },
      search: { recommended: 'Elasticsearch', reason: 'Full-text search, fuzzy matching, faceted filtering, sub-50ms queries' },
      ai: { recommended: 'Claude Sonnet API', reason: 'Recommendation engine, content generation, customer support AI' },
      hosting: { recommended: 'AWS ECS + CloudFront', reason: 'Auto-scaling, multi-AZ, global CDN, cost-effective at scale' },
      auth: { recommended: 'Supabase Auth', reason: 'Built-in social OAuth, JWT, RLS integration, free tier generous' },
      payments: { recommended: 'Stripe + Razorpay', reason: 'Global coverage, excellent APIs, webhook reliability' }
    },

    contractGeneration: `# SERVICE AGREEMENT

**Contract Reference**: SV-2025-001
**Date**: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

---

## 1. SCOPE OF WORK

Forge Digital ("Service Provider") agrees to design, develop, test, and deploy the ShopVerse E-Commerce Platform ("the Platform") for ShopVerse Inc. ("the Client") as described in the approved requirements document (v2.0) and feature breakdown.

The Platform shall include the following modules:
- User Authentication & Authorization
- Product Catalog with AI-powered Search
- Shopping Cart & Multi-step Checkout
- Payment Gateway Integration (Stripe, Razorpay)
- Multi-Vendor Marketplace
- AI Product Recommendation Engine
- Order Management System
- Real-time Inventory Tracking
- Review & Rating System
- Analytics Dashboard
- Notification Engine
- Admin Panel & CMS

## 2. TIMELINE & MILESTONES

| Milestone | Deliverable | Target Date |
|-----------|------------|-------------|
| M1 | Auth + Product Catalog | Week 4 |
| M2 | Cart + Checkout + Payments | Week 8 |
| M3 | Marketplace + Inventory | Week 12 |
| M4 | AI + Analytics + Final QA | Week 16 |

## 3. PAYMENT SCHEDULE

Total Project Cost: $78,000 (Medium Tier)

| Payment | Amount | Trigger |
|---------|--------|---------|
| Advance | $19,500 (25%) | Contract signing |
| M1 Completion | $19,500 (25%) | Auth + Catalog delivered |
| M2 Completion | $19,500 (25%) | Cart + Payments delivered |
| Final Delivery | $19,500 (25%) | UAT sign-off |

## 4. INTELLECTUAL PROPERTY

All source code, designs, documentation, and related materials produced under this agreement shall become the exclusive property of the Client upon full payment.

## 5. CONFIDENTIALITY

Both parties agree to maintain strict confidentiality of all proprietary information shared during the project. This obligation survives termination for a period of 3 years.

## 6. CHANGE CONTROL

Any changes to the agreed scope shall be documented via the ForgeCollab platform's change request system. Changes exceeding 10% of total effort require written approval from both parties and may result in timeline and cost adjustments.

## 7. TERMINATION

Either party may terminate this agreement with 30 days written notice. In case of termination, the Client shall pay for all work completed up to the termination date.

## 8. DISPUTE RESOLUTION

Any disputes arising from this agreement shall first be resolved through good-faith negotiation, followed by mediation, and if necessary, binding arbitration under the rules of the Arbitration Council.`,

    specGeneration: [
      { title: 'Feature Overview & Business Context', html: '<h3>📋 Feature Overview & Business Context</h3><p>The Product Catalog is the core discovery engine of ShopVerse, enabling customers to browse, search, and filter products across multiple vendors. It must support 10,000+ products with sub-200ms response times and provide a seamless shopping experience across all devices.</p><p><strong>Business Impact:</strong> Product discovery directly drives conversion rates. A 100ms improvement in search speed correlates with a 1% increase in revenue (industry benchmark).</p>' },
      { title: 'Architecture Decision Records', html: '<h3>🏗️ Architecture Decision Records</h3><div class="spec-code-block"><strong>ADR-001: Search Engine Selection</strong>\n• Decision: Elasticsearch over PostgreSQL full-text search\n• Context: Need fuzzy matching, autocomplete, faceted filtering\n• Consequences: Additional infrastructure cost (~$50/mo), but 10x faster search queries\n\n<strong>ADR-002: Image Storage Strategy</strong>\n• Decision: S3 + CloudFront with on-the-fly image transformation\n• Context: Products need multiple image sizes (thumbnail, medium, large, zoom)\n• Consequences: Reduced storage cost via lazy generation, global CDN delivery</div>' },
      { title: 'Data Model', html: '<h3>🗄️ Data Model</h3><div class="spec-code-block">Product {\n  id: UUID (PK)\n  vendor_id: UUID (FK → Vendor)\n  name: VARCHAR(255) NOT NULL\n  slug: VARCHAR(255) UNIQUE\n  description: TEXT\n  short_description: VARCHAR(500)\n  sku: VARCHAR(50) UNIQUE\n  price: DECIMAL(10,2) NOT NULL\n  compare_at_price: DECIMAL(10,2)\n  currency: ENUM(\'USD\',\'EUR\',\'INR\')\n  category_id: UUID (FK → Category)\n  tags: TEXT[] \n  status: ENUM(\'draft\',\'active\',\'archived\')\n  metadata: JSONB\n  created_at: TIMESTAMPTZ DEFAULT NOW()\n  updated_at: TIMESTAMPTZ\n}\n\nProductVariant {\n  id: UUID (PK)\n  product_id: UUID (FK → Product)\n  name: VARCHAR(100)\n  sku: VARCHAR(50) UNIQUE\n  price_modifier: DECIMAL(10,2) DEFAULT 0\n  attributes: JSONB -- {size: "L", color: "Blue"}\n  inventory_count: INT DEFAULT 0\n  status: ENUM(\'active\',\'inactive\')\n}\n\nProductImage {\n  id: UUID (PK)\n  product_id: UUID (FK → Product)\n  url: TEXT NOT NULL\n  alt_text: VARCHAR(255)\n  position: INT DEFAULT 0\n  is_primary: BOOLEAN DEFAULT FALSE\n}</div>' },
      { title: 'API Contract', html: '<h3>🔗 API Contract</h3><div class="spec-code-block"><strong>GET /api/v1/products</strong>\nQuery: page, limit, category, vendor, min_price, max_price, rating, sort_by, order\nResponse: { data: Product[], meta: { total, page, limit, pages } }\n\n<strong>GET /api/v1/products/:id</strong>\nResponse: { data: Product (with variants, images, vendor, reviews_summary) }\n\n<strong>GET /api/v1/products/search</strong>\nQuery: q, filters, sort_by, page, limit\nResponse: { data: Product[], meta: {...}, facets: { categories, price_ranges, vendors } }\n\n<strong>POST /api/v1/products</strong> [Vendor, Admin]\nBody: { name, description, sku, price, category_id, variants, images }\nResponse: { data: Product, message: "Created" }\n\n<strong>PUT /api/v1/products/:id</strong> [Owner Vendor, Admin]\n<strong>DELETE /api/v1/products/:id</strong> [Owner Vendor, Admin] (soft delete)</div>' },
      { title: 'UI/UX Flow', html: '<h3>🎨 UI/UX Flow</h3><p><strong>Product Listing Page:</strong></p><ul><li>Responsive grid (4 cols desktop, 2 cols tablet, 1 col mobile)</li><li>Lazy-loaded product cards with image, name, price, rating, vendor badge</li><li>Sticky filter sidebar (collapsible on mobile)</li><li>Sort dropdown: Relevance, Price Low→High, Price High→Low, Rating, Newest</li><li>Infinite scroll with intersection observer</li></ul><p><strong>Product Detail Page:</strong></p><ul><li>Image gallery with zoom and swipe</li><li>Variant selector (size, color) with real-time price update</li><li>Add to Cart with quantity selector</li><li>Related products carousel (AI-powered)</li><li>Review section with pagination</li></ul>' },
      { title: 'Security Considerations', html: '<h3>🔒 Security Considerations</h3><ul><li><strong>Input Validation:</strong> All product data sanitized against XSS and SQL injection</li><li><strong>Authorization:</strong> Vendors can only CRUD their own products; RLS enforced at DB layer</li><li><strong>Rate Limiting:</strong> Search API limited to 100 req/min per user; product creation limited to 50/hr per vendor</li><li><strong>Image Upload:</strong> File type validation (JPEG, PNG, WebP only), max 5MB per image, virus scanning</li><li><strong>OWASP Top 10:</strong> All endpoints protected against injection, broken auth, sensitive data exposure</li></ul>' },
      { title: 'Edge Cases & Error Scenarios', html: '<h3>⚠️ Edge Cases & Error Scenarios</h3><ul><li>Product with 0 inventory → Show "Out of Stock" badge, disable Add to Cart</li><li>Deleted vendor → Products marked as "unavailable", orders in progress fulfilled</li><li>Search with special characters → Elasticsearch query sanitization</li><li>Concurrent inventory updates → Optimistic locking with version field</li><li>Image upload timeout → Client-side retry with exponential backoff</li><li>Price update during checkout → Re-validate cart prices before payment</li></ul>' },
      { title: 'Acceptance Criteria & Definition of Done', html: '<h3>✅ Acceptance Criteria</h3><ul><li>AC-1: User can browse products by category with pagination (20/page)</li><li>AC-2: Search returns relevant results in < 200ms (p95)</li><li>AC-3: Filters update results without page reload</li><li>AC-4: Product images lazy-loaded with blur placeholder</li><li>AC-5: Mobile responsive — grid adapts to screen width</li><li>AC-6: Vendor can create/edit/delete their own products only</li><li>AC-7: Out-of-stock products visible but not purchasable</li></ul><p><strong>Definition of Done:</strong> All ACs pass, code reviewed, unit tests > 80% coverage, E2E smoke tests pass, performance benchmarks met, documentation updated.</p>' },
      { title: 'Task Breakdown', html: '<h3>📝 Task Breakdown</h3><div class="spec-code-block">1. Design product database schema [4h] — Backend\n2. Implement product CRUD API [12h] — Backend\n3. Build Elasticsearch indexing pipeline [8h] — Backend\n4. Create product listing UI component [6h] — Frontend\n5. Implement search with autocomplete [8h] — Frontend + Backend\n6. Add filter & sort functionality [6h] — Frontend\n7. Product image upload & CDN integration [4h] — Full-stack\n8. Write unit & integration tests [8h] — QA\n\nTotal estimated effort: 56 hours (7 developer-days)</div>' },
      { title: 'Test Cases', html: '<h3>🧪 Test Cases</h3><div class="spec-code-block"><strong>Unit Tests:</strong>\n• Product model validation (required fields, price > 0, valid SKU format)\n• Search query builder (fuzzy matching, filter composition)\n• Price calculation with variants and currency conversion\n\n<strong>Integration Tests:</strong>\n• CRUD lifecycle: create → read → update → soft delete\n• Search indexing: create product → verify searchable within 5s\n• Image upload → S3 storage → CDN delivery\n\n<strong>E2E Tests:</strong>\n• Browse category → click product → add to cart (happy path)\n• Search "running shoes" → filter by price → sort by rating\n• Vendor creates product → customer finds via search</div>' },
      { title: 'Deployment & Infra Notes', html: '<h3>🚀 Deployment & Infrastructure</h3><ul><li><strong>Elasticsearch:</strong> Single-node t3.medium for dev, 3-node cluster for production</li><li><strong>S3 Bucket:</strong> shopverse-product-images with CloudFront distribution</li><li><strong>Database Migration:</strong> Alembic migration script for product tables</li><li><strong>Environment Variables:</strong> ELASTICSEARCH_URL, S3_BUCKET, CDN_BASE_URL</li><li><strong>Monitoring:</strong> Search latency dashboard in Datadog, alert on p95 > 300ms</li></ul>' },
      { title: 'Checklist', html: '<h3>📋 Checklists</h3><p><strong>Pre-Development:</strong></p><ul><li>☐ Database migration script reviewed</li><li>☐ Elasticsearch cluster provisioned</li><li>☐ S3 bucket and CloudFront created</li><li>☐ API contract agreed with frontend team</li></ul><p><strong>Pre-PR:</strong></p><ul><li>☐ All unit tests passing</li><li>☐ No linting errors</li><li>☐ API documentation updated</li><li>☐ Performance benchmarks met</li></ul><p><strong>Pre-Deploy:</strong></p><ul><li>☐ Integration tests passing in staging</li><li>☐ Load test completed (1000 concurrent searches)</li><li>☐ Rollback plan documented</li></ul>' }
    ],

    impactAnalysis: {
      title: 'Change Impact Analysis Report',
      severity: 'Medium',
      summary: 'Adding "Wishlist" feature impacts 3 existing modules and extends the timeline by approximately 1.5 weeks.',
      affectedFeatures: [
        { name: 'User Authentication', impact: 'Low', reason: 'Needs user-wishlist relation in auth context' },
        { name: 'Product Catalog', impact: 'Medium', reason: 'Add "Add to Wishlist" button and heart icon overlay on product cards' },
        { name: 'Notification Engine', impact: 'Low', reason: 'Wishlist price-drop alerts need notification integration' }
      ],
      timelineShift: '+1.5 weeks (from 16 weeks to 17.5 weeks)',
      costRevision: '+$4,800 (additional 40 developer-hours at medium tier rates)',
      risks: ['May delay M4 milestone if started after M3', 'Requires additional Elasticsearch index for wishlist-based recommendations']
    },

    ragResponses: {
      'what tech stack are we using': 'Based on the approved estimation (Medium Tier), the ShopVerse project uses:\n\n• **Frontend:** Next.js 15 + TailwindCSS\n• **Backend:** FastAPI (Python 3.12)\n• **Database:** PostgreSQL + Redis\n• **Search:** Elasticsearch\n• **AI:** Claude Sonnet API\n• **Hosting:** AWS ECS + CloudFront\n• **Auth:** Supabase Auth\n• **Payments:** Stripe + Razorpay\n\n📄 Source: Estimation Document (Medium Tier)',
      'what is the project timeline': 'The ShopVerse project has a **16-week timeline** with 4 milestones:\n\n• **M1 (Week 4):** Auth + Product Catalog\n• **M2 (Week 8):** Cart + Checkout + Payments\n• **M3 (Week 12):** Marketplace + Inventory\n• **M4 (Week 16):** AI + Analytics + Final QA\n\n📄 Source: Contract v1.0 (Signed)',
      'default': 'Based on the project documentation, here\'s what I found:\n\nThe ShopVerse platform is a multi-vendor e-commerce solution with 12 core features. The project is currently in the **Specification** phase with 32% overall completion.\n\nKey details:\n• **Budget:** $78,000 (Medium Tier)\n• **Timeline:** 16 weeks\n• **Team Size:** 8 members\n• **Current Focus:** Product Catalog & Shopping Cart modules\n\n📄 Sources: Requirements v2.0, Estimation, Contract v1.0'
    }
  };

  return {
    typeText,
    typeHTML,
    abort,
    simulateThinking,
    responses
  };
})();
