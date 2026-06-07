// ============================================================
// ForgeCollab Router (router.js)
// Hash-based SPA routing with role-based guards
// ============================================================

const ForgeRouter = (() => {
  const routes = {};
  let currentRoute = null;
  let beforeGuards = [];

  // ── Route definitions with role access ──
  const routeConfig = {
    'login': {
      title: 'Login',
      icon: 'users',
      breadcrumb: ['Auth', 'Login'],
      roles: ['*']
    },
    'onboarding': {
      title: 'Onboarding',
      icon: 'settings',
      breadcrumb: ['Auth', 'Onboarding'],
      roles: ['*']
    },
    'dashboard': {
      title: 'Dashboard',
      icon: 'dashboard',
      breadcrumb: ['Dashboard'],
      roles: ['*']
    },
    'forum': {
      title: 'Forum',
      icon: 'forum',
      breadcrumb: ['Communication', 'Forum'],
      roles: ['*']
    },
    'chat': {
      title: 'Chat',
      icon: 'chat',
      breadcrumb: ['Communication', 'Chat'],
      roles: ['*']
    },
    'requirements': {
      title: 'Requirements',
      icon: 'requirements',
      breadcrumb: ['Project', 'Requirements'],
      roles: ['super-admin', 'product-manager', 'client-admin', 'client-stakeholder', 'client-technical-lead', 'team-manager', 'team-lead']
    },
    'estimation': {
      title: 'Estimation',
      icon: 'estimation',
      breadcrumb: ['Project', 'Estimation'],
      roles: ['super-admin', 'product-manager', 'finance-approver', 'client-admin']
    },
    'contract': {
      title: 'Contract',
      icon: 'contract',
      breadcrumb: ['Legal', 'Contract'],
      roles: ['super-admin', 'product-manager', 'legal-manager', 'client-admin']
    },
    'specs': {
      title: 'Specifications',
      icon: 'specs',
      breadcrumb: ['Development', 'Specifications'],
      roles: ['super-admin', 'product-manager', 'team-manager', 'team-lead', 'developer', 'qa-engineer']
    },
    'progress': {
      title: 'Progress',
      icon: 'progress',
      breadcrumb: ['Development', 'Progress'],
      roles: ['*']
    },
    'teams': {
      title: 'Team',
      icon: 'teams',
      breadcrumb: ['Management', 'Team'],
      roles: ['super-admin', 'product-manager', 'team-manager', 'team-lead']
    },
    'rag': {
      title: 'Knowledge Base',
      icon: 'rag',
      breadcrumb: ['AI', 'Knowledge Base'],
      roles: ['*']
    },
    'settings': {
      title: 'Settings',
      icon: 'settings',
      breadcrumb: ['Settings'],
      roles: ['super-admin', 'product-manager']
    },
    'audit': {
      title: 'Audit Log',
      icon: 'audit',
      breadcrumb: ['Settings', 'Audit Log'],
      roles: ['super-admin']
    }
  };

  // ── Register route handler ──
  function register(path, handler) {
    routes[path] = handler;
  }

  // ── Navigate ──
  function navigate(path, params = {}) {
    const config = routeConfig[path];
    if (!config) {
      console.warn(`Route not found: ${path}`);
      return;
    }

    // Role guard
    const currentRole = ForgeStore.get('auth.currentRole');
    if (config.roles[0] !== '*' && !config.roles.includes(currentRole)) {
      ForgeApp.showToast('Access Denied', `You don't have permission to view ${config.title}`, 'error');
      return;
    }

    // Before guards
    for (const guard of beforeGuards) {
      if (!guard(path, currentRoute)) return;
    }

    currentRoute = path;
    window.location.hash = path;

    // Update breadcrumb
    updateBreadcrumb(config.breadcrumb);

    // Update active nav item
    updateNavActive(path);

    // Render route
    const handler = routes[path];
    if (handler) {
      const mainContent = document.getElementById('main-content');
      if (mainContent) {
        mainContent.innerHTML = '';
        mainContent.scrollTop = 0;
        handler(mainContent, params);
      }
    }

    // Update page title
    document.title = `${config.title} — ForgeCollab`;
  }

  // ── Update Breadcrumb ──
  function updateBreadcrumb(crumbs) {
    const el = document.getElementById('topbar-breadcrumb');
    if (!el) return;
    el.innerHTML = crumbs.map((crumb, i) => {
      const isLast = i === crumbs.length - 1;
      return `${i > 0 ? '<span class="separator">›</span>' : ''}
              <span class="${isLast ? 'current' : ''}">${crumb}</span>`;
    }).join('');
  }

  // ── Update Active Nav ──
  function updateNavActive(path) {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.route === path);
    });
  }

  // ── Hash change listener ──
  function init() {
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.slice(1) || 'dashboard';
      if (hash !== currentRoute) {
        navigate(hash);
      }
    });

    // Initial route
    const initial = window.location.hash.slice(1) || 'dashboard';
    navigate(initial);
  }

  // ── Check route access for current role ──
  function canAccess(path) {
    const config = routeConfig[path];
    if (!config) return false;
    if (config.roles[0] === '*') return true;
    const currentRole = ForgeStore.get('auth.currentRole');
    return config.roles.includes(currentRole);
  }

  // ── Get route config ──
  function getConfig(path) {
    return routeConfig[path];
  }

  // ── Get all accessible routes ──
  function getAccessibleRoutes() {
    const currentRole = ForgeStore.get('auth.currentRole');
    return Object.entries(routeConfig)
      .filter(([, config]) => config.roles[0] === '*' || config.roles.includes(currentRole))
      .map(([path, config]) => ({ path, ...config }));
  }

  // ── Add before guard ──
  function beforeEach(guard) {
    beforeGuards.push(guard);
  }

  // ── Get current route ──
  function getCurrent() {
    return currentRoute;
  }

  return {
    register,
    navigate,
    init,
    canAccess,
    getConfig,
    getAccessibleRoutes,
    beforeEach,
    getCurrent,
    routeConfig
  };
})();
