// ============================================================
// ForgeCollab — Dashboard Module
// ============================================================
const DashboardModule = (() => {
  function render(container) {
    const role = ForgeStore.get('auth.currentRole');
    const projects = ForgeStore.get('projects') || {};
    const currentProject = ForgeStore.get(`projects.${ForgeStore.get('currentProject')}`);
    const features = ForgeStore.get('features') || {};
    const tasks = ForgeStore.get('tasks') || {};
    const notifs = ForgeStore.get('notifications') || [];

    const projectFeatures = Object.values(features).filter(f => f.projectId === currentProject?.id);
    const projectTasks = Object.values(tasks).filter(t => projectFeatures.some(f => f.id === t.featureId));
    const completedTasks = projectTasks.filter(t => t.status === 'done').length;
    const inProgressTasks = projectTasks.filter(t => t.status === 'in-progress').length;
    const unreadNotifs = notifs.filter(n => !n.read).length;

    container.innerHTML = `
      <div class="content-header">
        <div class="content-header-left">
          <h1 class="content-title">Welcome back, ${ForgeStore.get('auth.currentUser.name')?.split(' ')[0]} 👋</h1>
          <p class="content-subtitle">Here's what's happening across your projects today.</p>
        </div>
        <div class="content-actions">
          <button class="btn btn-primary" onclick="ForgeRouter.navigate('requirements')">
            ${ForgeApp.icon('plus')} New Project
          </button>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="dashboard-grid stagger-children">
        <div class="stat-card blue">
          <div class="stat-icon">${ForgeApp.icons.progress}</div>
          <div class="stat-value">${Object.keys(projects).length}</div>
          <div class="stat-label">Active Projects</div>
          <span class="stat-change up">↑ 1 this week</span>
        </div>
        <div class="stat-card green">
          <div class="stat-icon">${ForgeApp.icons.check}</div>
          <div class="stat-value">${completedTasks}</div>
          <div class="stat-label">Tasks Completed</div>
          <span class="stat-change up">↑ 4 today</span>
        </div>
        <div class="stat-card purple">
          <div class="stat-icon">${ForgeApp.icons.specs}</div>
          <div class="stat-value">${inProgressTasks}</div>
          <div class="stat-label">In Progress</div>
        </div>
        <div class="stat-card amber">
          <div class="stat-icon">${ForgeApp.icons.notification}</div>
          <div class="stat-value">${unreadNotifs}</div>
          <div class="stat-label">Unread Notifications</div>
        </div>
      </div>

      <div class="two-col">
        <!-- Current Project Overview -->
        <div class="card animate-fade-in-up">
          <div class="card-header">
            <div class="card-title">${currentProject?.name || 'No Project'} — Overview</div>
            <span class="status-pill active"><span class="dot"></span>${currentProject?.phase || 'N/A'}</span>
          </div>
          <div class="card-body">
            <p class="text-sm text-secondary mb-4">${currentProject?.description || ''}</p>
            
            <div class="mb-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm text-secondary">Overall Progress</span>
                <span class="text-sm font-semibold text-accent">${currentProject?.completionPercent || 0}%</span>
              </div>
              <div class="progress-bar">
                <div class="fill blue" style="width: ${currentProject?.completionPercent || 0}%"></div>
              </div>
            </div>

            <div class="flex gap-4 text-sm">
              <div><span class="text-muted">Features:</span> <strong>${projectFeatures.length}</strong></div>
              <div><span class="text-muted">Team:</span> <strong>${currentProject?.teamSize || 0}</strong></div>
              <div><span class="text-muted">Client:</span> <strong>${currentProject?.clientName || 'N/A'}</strong></div>
            </div>

            <!-- Phase tracker -->
            <div class="phase-tracker mt-4">
              ${['requirements', 'estimation', 'contract', 'specification', 'development', 'delivery'].map((phase, i) => {
                const phases = ['requirements', 'estimation', 'contract', 'specification', 'development', 'delivery'];
                const currentPhaseIdx = phases.indexOf(currentProject?.phase || 'requirements');
                const status = i < currentPhaseIdx ? 'completed' : i === currentPhaseIdx ? 'active' : 'upcoming';
                return `
                  ${i > 0 ? `<div class="phase-line ${i <= currentPhaseIdx ? 'completed' : ''}"></div>` : ''}
                  <div class="phase-dot ${status}" data-tooltip="${phase}" title="${phase}"></div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- Activity Feed -->
        <div class="card animate-fade-in-up" style="animation-delay: 0.1s;">
          <div class="card-header">
            <div class="card-title">Recent Activity</div>
            <button class="btn btn-ghost btn-sm" onclick="ForgeRouter.navigate('audit')">View All</button>
          </div>
          <div class="activity-feed">
            ${(ForgeStore.get('auditLog') || []).slice(0, 6).map(entry => `
              <div class="activity-item">
                <div class="activity-line">
                  <div class="activity-dot" style="background: ${entry.action === 'completed' ? 'var(--color-success)' : entry.action === 'approved' ? 'var(--accent-primary)' : 'var(--accent-secondary)'}"></div>
                </div>
                <div>
                  <div class="activity-text">
                    <strong>${entry.actorName}</strong> ${entry.action} 
                    <strong>${entry.entity}</strong>
                    ${entry.payload?.title ? `"${entry.payload.title}"` : ''}
                  </div>
                  <div class="activity-time">${ForgeApp.formatRelative(entry.timestamp)}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Projects List -->
      <div class="section mt-8">
        <div class="section-title">${ForgeApp.icon('dashboard')} All Projects</div>
        <div class="three-col stagger-children">
          ${Object.values(projects).map(p => `
            <div class="project-card" onclick="ForgeApp.selectProject('${p.id}')">
              <div class="project-card-phase">
                <span class="badge-dot ${p.status === 'active' ? 'online' : 'offline'}"></span>
                ${p.phase.charAt(0).toUpperCase() + p.phase.slice(1)}
              </div>
              <h4>${p.name}</h4>
              <p>${p.description.substring(0, 80)}...</p>
              <div class="mb-3">
                <div class="progress-bar">
                  <div class="fill blue" style="width: ${p.completionPercent}%"></div>
                </div>
              </div>
              <div class="project-card-meta">
                <span class="text-xs text-muted">${p.clientName}</span>
                <span class="text-xs text-muted">${p.completionPercent}%</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Quick Actions -->
      ${role !== 'client-stakeholder' ? `
      <div class="section">
        <div class="section-title">${ForgeApp.icon('sparkles')} Quick Actions</div>
        <div class="quick-actions">
          <button class="quick-action" onclick="ForgeRouter.navigate('requirements')">${ForgeApp.icon('upload')} Upload Requirements</button>
          <button class="quick-action" onclick="ForgeRouter.navigate('estimation')">${ForgeApp.icon('estimation')} Generate Estimation</button>
          <button class="quick-action" onclick="ForgeRouter.navigate('specs')">${ForgeApp.icon('specs')} Generate Spec</button>
          <button class="quick-action" onclick="ForgeRouter.navigate('rag')">${ForgeApp.icon('rag')} Ask Knowledge Base</button>
        </div>
      </div>
      ` : ''}
    `;
  }

  return { render };
})();
