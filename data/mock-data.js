// ============================================================
// ForgeCollab Mock Data (mock-data.js)
// Pre-populated sample project: ShopVerse E-Commerce Platform
// ============================================================

const MOCK_DATA = {
  auth: {
    isAuthenticated: true,
    currentUser: {
      id: 'user-1',
      name: 'Arjun Mehta',
      email: 'arjun@forgedigital.com',
      avatar: null
    },
    currentRole: 'product-manager',
    token: 'mock-jwt-token'
  },

  users: {
    'user-1': { id: 'user-1', tenantId: 'tenant-1', name: 'Arjun Mehta', email: 'arjun@forgedigital.com', roles: ['product-manager'], status: 'active', avatarClass: 'a1' },
    'user-2': { id: 'user-2', tenantId: 'tenant-1', name: 'Priya Sharma', email: 'priya@forgedigital.com', roles: ['super-admin'], status: 'active', avatarClass: 'a2' },
    'user-3': { id: 'user-3', tenantId: 'tenant-1', name: 'Rahul Kumar', email: 'rahul@forgedigital.com', roles: ['team-manager'], status: 'active', avatarClass: 'a3' },
    'user-4': { id: 'user-4', tenantId: 'tenant-1', name: 'Sneha Patel', email: 'sneha@forgedigital.com', roles: ['team-lead'], status: 'active', avatarClass: 'a4' },
    'user-5': { id: 'user-5', tenantId: 'tenant-1', name: 'Vikram Singh', email: 'vikram@forgedigital.com', roles: ['developer'], status: 'active', avatarClass: 'a5' },
    'user-6': { id: 'user-6', tenantId: 'tenant-1', name: 'Ananya Roy', email: 'ananya@forgedigital.com', roles: ['developer'], status: 'active', avatarClass: 'a6' },
    'user-7': { id: 'user-7', tenantId: 'tenant-1', name: 'Karan Gupta', email: 'karan@forgedigital.com', roles: ['qa-engineer'], status: 'active', avatarClass: 'a1' },
    'user-8': { id: 'user-8', tenantId: 'tenant-1', name: 'Deepak Joshi', email: 'deepak@forgedigital.com', roles: ['devops'], status: 'active', avatarClass: 'a2' },
    'user-9': { id: 'user-9', tenantId: 'tenant-1', name: 'Meera Nair', email: 'meera@forgedigital.com', roles: ['legal-manager'], status: 'active', avatarClass: 'a3' },
    'user-10': { id: 'user-10', tenantId: 'tenant-1', name: 'Suresh Reddy', email: 'suresh@forgedigital.com', roles: ['finance-approver'], status: 'active', avatarClass: 'a4' },
    'user-11': { id: 'user-11', tenantId: 'client-1', name: 'James Wilson', email: 'james@shopverse.io', roles: ['client-admin'], status: 'active', avatarClass: 'a5' },
    'user-12': { id: 'user-12', tenantId: 'client-1', name: 'Sarah Chen', email: 'sarah@shopverse.io', roles: ['client-stakeholder'], status: 'active', avatarClass: 'a6' },
    'user-13': { id: 'user-13', tenantId: 'client-1', name: 'Alex Thompson', email: 'alex@shopverse.io', roles: ['client-technical-lead'], status: 'active', avatarClass: 'a1' }
  },

  projects: {
    'project-1': {
      id: 'project-1',
      tenantId: 'tenant-1',
      clientId: 'client-1',
      name: 'ShopVerse',
      description: 'Full-featured e-commerce platform with AI-powered recommendations, multi-vendor marketplace, and real-time inventory management.',
      status: 'active',
      phase: 'specification',
      createdAt: '2025-05-15T10:00:00Z',
      updatedAt: '2025-06-05T14:30:00Z',
      clientName: 'ShopVerse Inc.',
      completionPercent: 32,
      totalFeatures: 12,
      completedFeatures: 2,
      teamSize: 8
    },
    'project-2': {
      id: 'project-2',
      tenantId: 'tenant-1',
      clientId: 'client-2',
      name: 'HealthTrack Pro',
      description: 'Patient health monitoring and telemedicine platform with real-time vitals tracking.',
      status: 'active',
      phase: 'estimation',
      createdAt: '2025-06-01T09:00:00Z',
      updatedAt: '2025-06-06T16:00:00Z',
      clientName: 'MedCore Solutions',
      completionPercent: 12,
      totalFeatures: 8,
      completedFeatures: 0,
      teamSize: 5
    },
    'project-3': {
      id: 'project-3',
      tenantId: 'tenant-1',
      clientId: 'client-3',
      name: 'EduFlow LMS',
      description: 'Learning management system with adaptive learning paths and gamification.',
      status: 'draft',
      phase: 'requirements',
      createdAt: '2025-06-04T11:00:00Z',
      updatedAt: '2025-06-04T11:00:00Z',
      clientName: 'LearnBright Academy',
      completionPercent: 0,
      totalFeatures: 0,
      completedFeatures: 0,
      teamSize: 0
    }
  },

  features: {
    'feat-1': { id: 'feat-1', projectId: 'project-1', name: 'User Authentication & Authorization', complexity: 'M', status: 'completed', assignedTeam: 'user-3', progress: 100, priority: 'high', dependencies: [] },
    'feat-2': { id: 'feat-2', projectId: 'project-1', name: 'Product Catalog & Search', complexity: 'L', status: 'in-progress', assignedTeam: 'user-3', progress: 65, priority: 'high', dependencies: ['feat-1'] },
    'feat-3': { id: 'feat-3', projectId: 'project-1', name: 'Shopping Cart & Checkout', complexity: 'L', status: 'in-progress', assignedTeam: 'user-3', progress: 40, priority: 'high', dependencies: ['feat-1', 'feat-2'] },
    'feat-4': { id: 'feat-4', projectId: 'project-1', name: 'Payment Gateway Integration', complexity: 'M', status: 'spec-review', assignedTeam: 'user-3', progress: 10, priority: 'high', dependencies: ['feat-3'] },
    'feat-5': { id: 'feat-5', projectId: 'project-1', name: 'Multi-Vendor Marketplace', complexity: 'XL', status: 'spec-review', assignedTeam: 'user-3', progress: 5, priority: 'medium', dependencies: ['feat-1', 'feat-2'] },
    'feat-6': { id: 'feat-6', projectId: 'project-1', name: 'AI Product Recommendations', complexity: 'L', status: 'pending', assignedTeam: null, progress: 0, priority: 'medium', dependencies: ['feat-2'] },
    'feat-7': { id: 'feat-7', projectId: 'project-1', name: 'Order Management System', complexity: 'M', status: 'pending', assignedTeam: null, progress: 0, priority: 'high', dependencies: ['feat-3', 'feat-4'] },
    'feat-8': { id: 'feat-8', projectId: 'project-1', name: 'Real-time Inventory Tracking', complexity: 'M', status: 'pending', assignedTeam: null, progress: 0, priority: 'medium', dependencies: ['feat-2', 'feat-5'] },
    'feat-9': { id: 'feat-9', projectId: 'project-1', name: 'Review & Rating System', complexity: 'S', status: 'completed', assignedTeam: 'user-3', progress: 100, priority: 'low', dependencies: ['feat-1', 'feat-2'] },
    'feat-10': { id: 'feat-10', projectId: 'project-1', name: 'Analytics Dashboard', complexity: 'M', status: 'pending', assignedTeam: null, progress: 0, priority: 'medium', dependencies: ['feat-7'] },
    'feat-11': { id: 'feat-11', projectId: 'project-1', name: 'Notification Engine', complexity: 'S', status: 'pending', assignedTeam: null, progress: 0, priority: 'low', dependencies: ['feat-1'] },
    'feat-12': { id: 'feat-12', projectId: 'project-1', name: 'Admin Panel & CMS', complexity: 'M', status: 'pending', assignedTeam: null, progress: 0, priority: 'medium', dependencies: ['feat-1'] }
  },

  requirements: {
    'req-1': {
      id: 'req-1',
      projectId: 'project-1',
      version: '2.0',
      title: 'ShopVerse Platform Requirements',
      status: 'approved',
      ragIndexed: true,
      uploadedBy: 'user-11',
      createdAt: '2025-05-16T10:00:00Z',
      content: `# ShopVerse E-Commerce Platform Requirements\n\n## 1. Overview\nBuild a modern, scalable e-commerce platform supporting multi-vendor marketplace with AI-powered product recommendations.\n\n## 2. Core Features\n- User registration and social login (Google, Apple, Facebook)\n- Product catalog with advanced search and filtering\n- Shopping cart with real-time price updates\n- Multiple payment gateway support (Stripe, PayPal, Razorpay)\n- Multi-vendor seller portal\n- AI-driven product recommendations\n- Real-time inventory management\n- Order tracking with push notifications\n- Review and rating system\n- Admin dashboard with analytics\n\n## 3. Technical Requirements\n- Mobile-first responsive design\n- Support 10,000+ concurrent users\n- Sub-200ms API response times\n- 99.9% uptime SLA\n- GDPR compliant data handling\n- Multi-currency and multi-language support`,
      versions: [
        { version: '1.0', date: '2025-05-16T10:00:00Z', author: 'James Wilson', summary: 'Initial requirement upload' },
        { version: '2.0', date: '2025-05-20T14:00:00Z', author: 'Claude AI', summary: 'AI-restructured into technical specification format' }
      ]
    }
  },

  estimations: {
    'est-1': {
      id: 'est-1',
      projectId: 'project-1',
      status: 'approved',
      approvedBy: 'user-10',
      createdAt: '2025-05-22T10:00:00Z',
      techStack: {
        frontend: 'Next.js 15 + TailwindCSS',
        backend: 'FastAPI (Python 3.12)',
        database: 'PostgreSQL + Redis',
        ai: 'Claude Sonnet API',
        hosting: 'AWS ECS + CloudFront',
        auth: 'Supabase Auth',
        payments: 'Stripe + Razorpay',
        search: 'Elasticsearch',
        storage: 'AWS S3'
      },
      tiers: {
        budget: {
          name: 'Budget',
          totalCost: 42500,
          monthlyCost: 350,
          timeline: '20 weeks',
          devCost: 38000,
          infraCost: 2100,
          saasCost: 1200,
          aiCost: 1200,
          contingency: 4250,
          confidence: { low: 38500, likely: 42500, high: 51000 }
        },
        medium: {
          name: 'Medium',
          totalCost: 78000,
          monthlyCost: 820,
          timeline: '16 weeks',
          devCost: 68000,
          infraCost: 4800,
          saasCost: 2600,
          aiCost: 2600,
          contingency: 7800,
          confidence: { low: 70000, likely: 78000, high: 93600 }
        },
        premium: {
          name: 'Premium',
          totalCost: 145000,
          monthlyCost: 2400,
          timeline: '14 weeks',
          devCost: 125000,
          infraCost: 9600,
          saasCost: 5200,
          aiCost: 5200,
          contingency: 14500,
          confidence: { low: 130000, likely: 145000, high: 174000 }
        }
      },
      selectedTier: 'medium'
    }
  },

  contracts: {
    'contract-1': {
      id: 'contract-1',
      projectId: 'project-1',
      version: '1.0',
      status: 'signed',
      createdAt: '2025-05-28T10:00:00Z',
      signedAt: '2025-06-01T15:30:00Z',
      selectedTier: 'medium',
      totalCost: 78000,
      timeline: '16 weeks',
      signatures: {
        serviceCompany: { userId: 'user-9', name: 'Meera Nair', role: 'Legal Manager', signedAt: '2025-06-01T15:00:00Z', verified: true },
        client: { userId: 'user-11', name: 'James Wilson', role: 'Client Admin', signedAt: '2025-06-01T15:30:00Z', verified: true }
      },
      sections: ['Scope of Work', 'Feature List', 'Timeline & Milestones', 'Payment Schedule', 'IP Ownership', 'Confidentiality', 'Change Control', 'Termination', 'Dispute Resolution'],
      disclosure: { features: true, techStack: true, estimation: 'total-only', infrastructure: false, timeline: true },
      negotiations: [
        { version: '0.1', date: '2025-05-28T10:00:00Z', action: 'Contract generated', actor: 'Meera Nair', tier: 'premium' },
        { version: '0.2', date: '2025-05-29T09:00:00Z', action: 'Client counter-proposed', actor: 'James Wilson', tier: 'medium', note: 'Requested medium tier with faster timeline' },
        { version: '1.0', date: '2025-05-30T14:00:00Z', action: 'Both parties agreed', actor: 'System', tier: 'medium' }
      ]
    }
  },

  specs: {
    'spec-1': {
      id: 'spec-1',
      featureId: 'feat-2',
      version: '1.0',
      status: 'approved',
      approvedBy: ['user-4', 'user-7'],
      createdAt: '2025-06-02T10:00:00Z',
      title: 'Product Catalog & Search',
      sections: {
        overview: 'The Product Catalog module is the core discovery engine of ShopVerse, enabling customers to browse, search, and filter products across multiple vendors with sub-200ms response times.',
        dataModel: '```\nProduct {\n  id: UUID\n  vendorId: UUID\n  name: string\n  description: text\n  sku: string (unique)\n  price: decimal\n  compareAtPrice: decimal?\n  currency: enum(USD,EUR,INR)\n  category: Category\n  tags: string[]\n  images: ProductImage[]\n  variants: ProductVariant[]\n  inventory: InventoryRecord\n  rating: float\n  reviewCount: int\n  status: enum(draft,active,archived)\n  metadata: jsonb\n  createdAt: timestamp\n  updatedAt: timestamp\n}\n```',
        apiContract: 'GET /api/v1/products - List products with pagination\nGET /api/v1/products/:id - Get product details\nGET /api/v1/products/search?q= - Full-text search\nPOST /api/v1/products - Create product (vendor)\nPUT /api/v1/products/:id - Update product\nDELETE /api/v1/products/:id - Soft delete',
        acceptanceCriteria: '- User can browse products by category\n- Search returns results in < 200ms\n- Filters: price range, rating, vendor, availability\n- Pagination with 20 items per page\n- Product images lazy-loaded\n- Mobile responsive grid view'
      }
    }
  },

  tasks: {
    'task-1': { id: 'task-1', specId: 'spec-1', featureId: 'feat-2', title: 'Design product database schema', assigneeId: 'user-5', status: 'done', effortHrs: 4, priority: 'high' },
    'task-2': { id: 'task-2', specId: 'spec-1', featureId: 'feat-2', title: 'Implement product CRUD API', assigneeId: 'user-5', status: 'done', effortHrs: 12, priority: 'high' },
    'task-3': { id: 'task-3', specId: 'spec-1', featureId: 'feat-2', title: 'Build Elasticsearch indexing pipeline', assigneeId: 'user-6', status: 'in-progress', effortHrs: 8, priority: 'high' },
    'task-4': { id: 'task-4', specId: 'spec-1', featureId: 'feat-2', title: 'Create product listing UI component', assigneeId: 'user-6', status: 'in-progress', effortHrs: 6, priority: 'medium' },
    'task-5': { id: 'task-5', specId: 'spec-1', featureId: 'feat-2', title: 'Implement search with autocomplete', assigneeId: 'user-5', status: 'in-progress', effortHrs: 8, priority: 'high' },
    'task-6': { id: 'task-6', specId: 'spec-1', featureId: 'feat-2', title: 'Add filter & sort functionality', assigneeId: null, status: 'todo', effortHrs: 6, priority: 'medium' },
    'task-7': { id: 'task-7', specId: 'spec-1', featureId: 'feat-2', title: 'Product image upload & CDN integration', assigneeId: null, status: 'todo', effortHrs: 4, priority: 'medium' },
    'task-8': { id: 'task-8', specId: 'spec-1', featureId: 'feat-2', title: 'Write unit & integration tests', assigneeId: 'user-7', status: 'todo', effortHrs: 8, priority: 'high' },
    'task-9': { id: 'task-9', specId: null, featureId: 'feat-3', title: 'Design cart data model', assigneeId: 'user-5', status: 'done', effortHrs: 3, priority: 'high' },
    'task-10': { id: 'task-10', specId: null, featureId: 'feat-3', title: 'Implement cart API endpoints', assigneeId: 'user-5', status: 'in-progress', effortHrs: 10, priority: 'high' },
    'task-11': { id: 'task-11', specId: null, featureId: 'feat-3', title: 'Build checkout flow UI', assigneeId: 'user-6', status: 'todo', effortHrs: 12, priority: 'high' },
    'task-12': { id: 'task-12', specId: null, featureId: 'feat-3', title: 'Implement address management', assigneeId: null, status: 'todo', effortHrs: 6, priority: 'medium' },
    'task-13': { id: 'task-13', specId: null, featureId: 'feat-1', title: 'Setup Supabase Auth', assigneeId: 'user-5', status: 'done', effortHrs: 4, priority: 'high' },
    'task-14': { id: 'task-14', specId: null, featureId: 'feat-1', title: 'Implement social OAuth providers', assigneeId: 'user-5', status: 'done', effortHrs: 6, priority: 'high' },
    'task-15': { id: 'task-15', specId: null, featureId: 'feat-1', title: 'Build login/signup UI', assigneeId: 'user-6', status: 'done', effortHrs: 5, priority: 'high' },
    'task-16': { id: 'task-16', specId: null, featureId: 'feat-1', title: 'Role-based access control middleware', assigneeId: 'user-5', status: 'done', effortHrs: 8, priority: 'high' }
  },

  threads: {
    'thread-1': { id: 'thread-1', projectId: 'project-1', title: 'Requirement Review — ShopVerse Platform', visibility: 'shared', createdBy: 'user-1', createdAt: '2025-05-17T10:00:00Z', lastActivity: '2025-05-19T14:00:00Z', replyCount: 4, status: 'resolved' },
    'thread-2': { id: 'thread-2', projectId: 'project-1', title: 'Payment Gateway Selection Discussion', visibility: 'internal', createdBy: 'user-1', createdAt: '2025-05-20T09:00:00Z', lastActivity: '2025-05-21T16:00:00Z', replyCount: 6, status: 'open' },
    'thread-3': { id: 'thread-3', projectId: 'project-1', title: 'Estimation Review — Medium Tier Selected', visibility: 'shared', createdBy: 'user-1', createdAt: '2025-05-25T10:00:00Z', lastActivity: '2025-05-27T11:00:00Z', replyCount: 3, status: 'resolved' },
    'thread-4': { id: 'thread-4', projectId: 'project-1', title: 'Spec Review — Product Catalog Module', visibility: 'internal', createdBy: 'user-4', createdAt: '2025-06-02T10:00:00Z', lastActivity: '2025-06-04T09:00:00Z', replyCount: 8, status: 'open' }
  },

  messages: {
    'thread-1': [
      { id: 'msg-1', threadId: 'thread-1', userId: 'user-1', content: 'Hi James, we\'ve reviewed the uploaded requirements and our AI has restructured them into a technical format. Please review the updated document.', createdAt: '2025-05-17T10:00:00Z' },
      { id: 'msg-2', threadId: 'thread-1', userId: 'user-11', content: 'Thanks Arjun! The restructured document looks great. A few clarifications: 1) We need multi-currency support for at least USD, EUR, and INR. 2) The recommendation engine should support collaborative filtering.', createdAt: '2025-05-17T14:00:00Z' },
      { id: 'msg-3', threadId: 'thread-1', userId: 'user-1', content: 'Noted. I\'ve updated the requirements document to include both points. Version 2.0 is now available.', createdAt: '2025-05-18T09:00:00Z' },
      { id: 'msg-4', threadId: 'thread-1', userId: 'user-11', content: 'Perfect, approved. Let\'s proceed to estimation.', createdAt: '2025-05-19T14:00:00Z' }
    ],
    'thread-4': [
      { id: 'msg-5', threadId: 'thread-4', userId: 'user-4', content: 'The Product Catalog spec has been generated. Reviewing the data model and API contract sections now.', createdAt: '2025-06-02T10:00:00Z' },
      { id: 'msg-6', threadId: 'thread-4', userId: 'user-7', content: 'QA perspective: We need to add test coverage for edge cases around product variants with zero inventory. Also, the search API should handle special characters gracefully.', createdAt: '2025-06-02T15:00:00Z' },
      { id: 'msg-7', threadId: 'thread-4', userId: 'user-4', content: 'Good points Karan. I\'ll add those edge cases to the spec. Vikram, can you check if the Elasticsearch config handles UTF-8 properly?', createdAt: '2025-06-03T09:00:00Z' }
    ]
  },

  chatChannels: {
    'ch-1': { id: 'ch-1', projectId: 'project-1', name: 'general', type: 'shared', description: 'General project discussions' },
    'ch-2': { id: 'ch-2', projectId: 'project-1', name: 'requirements', type: 'shared', description: 'Requirement discussions' },
    'ch-3': { id: 'ch-3', projectId: 'project-1', name: 'estimation', type: 'internal', description: 'Internal estimation discussions' },
    'ch-4': { id: 'ch-4', projectId: 'project-1', name: 'dev-team', type: 'internal', description: 'Developer discussions' },
    'ch-5': { id: 'ch-5', projectId: 'project-1', name: 'specs', type: 'internal', description: 'Spec reviews and discussions' },
    'ch-6': { id: 'ch-6', projectId: 'project-1', name: 'progress', type: 'shared', description: 'Progress updates' }
  },

  chatMessages: {
    'ch-1': [
      { id: 'cm-1', channelId: 'ch-1', userId: 'user-1', content: 'Welcome to the ShopVerse project! 🚀 We\'re excited to get started.', createdAt: '2025-05-15T10:00:00Z', reactions: [{ emoji: '🚀', count: 4 }, { emoji: '👍', count: 3 }] },
      { id: 'cm-2', channelId: 'ch-1', userId: 'user-11', content: 'Thanks Arjun! Looking forward to working together on this.', createdAt: '2025-05-15T10:05:00Z', reactions: [] },
      { id: 'cm-3', channelId: 'ch-1', userId: 'user-3', content: 'Team is assembled and ready. @sneha will lead the backend squad.', createdAt: '2025-05-15T10:30:00Z', reactions: [{ emoji: '💪', count: 2 }] }
    ],
    'ch-4': [
      { id: 'cm-4', channelId: 'ch-4', userId: 'user-4', content: 'Alright team, the Product Catalog spec is approved. Let\'s start sprint planning for this module.', createdAt: '2025-06-04T09:00:00Z', reactions: [] },
      { id: 'cm-5', channelId: 'ch-4', userId: 'user-5', content: 'I\'ll take the API endpoints and Elasticsearch integration. @ananya can you handle the frontend components?', createdAt: '2025-06-04T09:15:00Z', reactions: [{ emoji: '👍', count: 1 }] },
      { id: 'cm-6', channelId: 'ch-4', userId: 'user-6', content: 'On it! I\'ll start with the product grid and search bar components. Should have a PR up by Thursday.', createdAt: '2025-06-04T09:20:00Z', reactions: [{ emoji: '🔥', count: 2 }] }
    ]
  },

  notifications: [
    { id: 'notif-1', userId: 'user-1', projectId: 'project-1', type: 'spec-approved', title: 'Spec Approved', message: 'Product Catalog spec v1.0 approved by Sneha and Karan', read: false, createdAt: '2025-06-04T10:00:00Z' },
    { id: 'notif-2', userId: 'user-1', projectId: 'project-1', type: 'task-completed', title: 'Task Completed', message: 'Vikram completed "Implement product CRUD API"', read: false, createdAt: '2025-06-04T08:00:00Z' },
    { id: 'notif-3', userId: 'user-1', projectId: 'project-1', type: 'chat-mention', title: 'Mentioned in Chat', message: 'Rahul mentioned you in #dev-team', read: true, createdAt: '2025-06-03T16:00:00Z' },
    { id: 'notif-4', userId: 'user-1', projectId: 'project-2', type: 'requirement-uploaded', title: 'New Requirements', message: 'Client uploaded requirements for HealthTrack Pro', read: true, createdAt: '2025-06-02T09:00:00Z' },
    { id: 'notif-5', userId: 'user-1', projectId: 'project-1', type: 'change-impact', title: 'Impact Analysis', message: 'Scope change detected: New feature "Wishlist" added by client', read: false, createdAt: '2025-06-05T11:00:00Z', severity: 'medium' }
  ],

  auditLog: [
    { id: 'audit-1', tenantId: 'tenant-1', actorId: 'user-11', actorName: 'James Wilson', actorRole: 'client-admin', action: 'uploaded', entity: 'requirement', entityId: 'req-1', payload: { version: '1.0' }, timestamp: '2025-05-16T10:00:00Z' },
    { id: 'audit-2', tenantId: 'tenant-1', actorId: 'system', actorName: 'Claude AI', actorRole: 'system', action: 'rewrote', entity: 'requirement', entityId: 'req-1', payload: { version: '2.0' }, timestamp: '2025-05-16T10:05:00Z' },
    { id: 'audit-3', tenantId: 'tenant-1', actorId: 'user-1', actorName: 'Arjun Mehta', actorRole: 'product-manager', action: 'generated', entity: 'estimation', entityId: 'est-1', payload: { tiers: 3 }, timestamp: '2025-05-22T10:00:00Z' },
    { id: 'audit-4', tenantId: 'tenant-1', actorId: 'user-10', actorName: 'Suresh Reddy', actorRole: 'finance-approver', action: 'approved', entity: 'estimation', entityId: 'est-1', payload: { tier: 'medium' }, timestamp: '2025-05-24T14:00:00Z' },
    { id: 'audit-5', tenantId: 'tenant-1', actorId: 'user-9', actorName: 'Meera Nair', actorRole: 'legal-manager', action: 'generated', entity: 'contract', entityId: 'contract-1', payload: {}, timestamp: '2025-05-28T10:00:00Z' },
    { id: 'audit-6', tenantId: 'tenant-1', actorId: 'user-9', actorName: 'Meera Nair', actorRole: 'legal-manager', action: 'signed', entity: 'contract', entityId: 'contract-1', payload: { party: 'service' }, timestamp: '2025-06-01T15:00:00Z' },
    { id: 'audit-7', tenantId: 'tenant-1', actorId: 'user-11', actorName: 'James Wilson', actorRole: 'client-admin', action: 'signed', entity: 'contract', entityId: 'contract-1', payload: { party: 'client' }, timestamp: '2025-06-01T15:30:00Z' },
    { id: 'audit-8', tenantId: 'tenant-1', actorId: 'user-4', actorName: 'Sneha Patel', actorRole: 'team-lead', action: 'generated', entity: 'spec', entityId: 'spec-1', payload: { feature: 'Product Catalog' }, timestamp: '2025-06-02T10:00:00Z' },
    { id: 'audit-9', tenantId: 'tenant-1', actorId: 'user-4', actorName: 'Sneha Patel', actorRole: 'team-lead', action: 'approved', entity: 'spec', entityId: 'spec-1', payload: {}, timestamp: '2025-06-04T09:00:00Z' },
    { id: 'audit-10', tenantId: 'tenant-1', actorId: 'user-5', actorName: 'Vikram Singh', actorRole: 'developer', action: 'completed', entity: 'task', entityId: 'task-2', payload: { title: 'Implement product CRUD API' }, timestamp: '2025-06-04T08:00:00Z' }
  ],

  ragDocuments: {
    'rag-1': { id: 'rag-1', projectId: 'project-1', sourceEntity: 'requirement', title: 'ShopVerse Requirements v2.0', indexed: true, contentHash: 'abc123' },
    'rag-2': { id: 'rag-2', projectId: 'project-1', sourceEntity: 'estimation', title: 'ShopVerse Estimation (Medium Tier)', indexed: true, contentHash: 'def456' },
    'rag-3': { id: 'rag-3', projectId: 'project-1', sourceEntity: 'contract', title: 'ShopVerse Contract v1.0 (Signed)', indexed: true, contentHash: 'ghi789' },
    'rag-4': { id: 'rag-4', projectId: 'project-1', sourceEntity: 'spec', title: 'Product Catalog Spec v1.0', indexed: true, contentHash: 'jkl012' },
    'rag-5': { id: 'rag-5', projectId: 'project-1', sourceEntity: 'chat', title: 'Chat History — General', indexed: true, contentHash: 'mno345' }
  }
};
