// ============================================================
// ForgeCollab — Progress Module
// ============================================================
const ProgressModule = (() => {
  function render(container) {
    const features = ForgeStore.get('features') || {};
    const tasks = ForgeStore.get('tasks') || {};
    const projectId = ForgeStore.get('currentProject');
    const projectFeatures = Object.values(features).filter(f => f.projectId === projectId);
    const allTasks = Object.values(tasks);
    const todoTasks = allTasks.filter(t => t.status === 'todo');
    const inProgressTasks = allTasks.filter(t => t.status === 'in-progress');
    const reviewTasks = allTasks.filter(t => t.status === 'in-review');
    const doneTasks = allTasks.filter(t => t.status === 'done');

    container.innerHTML = `
      <div class="content-header">
        <div class="content-header-left">
          <h1 class="content-title">Progress Tracking</h1>
          <p class="content-subtitle">Real-time task and feature progress with multiple views.</p>
        </div>
        <div class="content-actions">
          <button class="btn btn-secondary" onclick="ProgressModule.shareProgress()">
            ${ForgeApp.icon('eye')} Share with Client
          </button>
        </div>
      </div>

      <!-- Progress Summary -->
      <div class="dashboard-grid mb-6 stagger-children">
        <div class="stat-card blue">
          <div class="stat-icon">${ForgeApp.icons.progress}</div>
          <div class="stat-value">${ForgeStore.get(`projects.${projectId}.completionPercent`) || 0}%</div>
          <div class="stat-label">Overall Progress</div>
        </div>
        <div class="stat-card green">
          <div class="stat-icon">${ForgeApp.icons.check}</div>
          <div class="stat-value">${doneTasks.length}/${allTasks.length}</div>
          <div class="stat-label">Tasks Done</div>
        </div>
        <div class="stat-card purple">
          <div class="stat-icon">${ForgeApp.icons.specs}</div>
          <div class="stat-value">${projectFeatures.filter(f => f.status === 'completed').length}/${projectFeatures.length}</div>
          <div class="stat-label">Features Complete</div>
        </div>
        <div class="stat-card amber">
          <div class="stat-icon">${ForgeApp.icons.clock}</div>
          <div class="stat-value">${allTasks.reduce((a, t) => a + (t.effortHrs || 0), 0)}h</div>
          <div class="stat-label">Total Effort</div>
        </div>
      </div>

      <div class="tabs mb-6">
        <button class="tab active" onclick="ProgressModule.switchTab('kanban', this)">📋 Kanban Board</button>
        <button class="tab" onclick="ProgressModule.switchTab('gantt', this)">📊 Gantt Chart</button>
        <button class="tab" onclick="ProgressModule.switchTab('features', this)">📈 Feature Progress</button>
      </div>

      <!-- Kanban -->
      <div id="progress-tab-kanban" class="tab-panel active">
        <div class="kanban-board">
          ${[
            { title: 'Todo', tasks: todoTasks, color: 'var(--text-muted)' },
            { title: 'In Progress', tasks: inProgressTasks, color: 'var(--accent-primary)' },
            { title: 'In Review', tasks: reviewTasks, color: 'var(--color-warning)' },
            { title: 'Done', tasks: doneTasks, color: 'var(--color-success)' }
          ].map(col => `
            <div class="kanban-column">
              <div class="kanban-column-header">
                <div class="flex items-center gap-2">
                  <span style="width:8px;height:8px;border-radius:50%;background:${col.color};"></span>
                  <span class="kanban-column-title">${col.title}</span>
                </div>
                <span class="kanban-column-count">${col.tasks.length}</span>
              </div>
              <div class="kanban-cards">
                ${col.tasks.map(t => {
                  const feature = features[t.featureId];
                  const assignee = t.assigneeId ? ForgeApp.getUser(t.assigneeId) : null;
                  return `
                    <div class="kanban-card">
                      <div class="kanban-card-title">${t.title}</div>
                      <div class="kanban-card-meta">
                        <span class="badge badge-gray" style="font-size:10px;">${feature?.name?.substring(0, 20) || 'General'}...</span>
                        <div class="flex items-center gap-2">
                          <span class="text-xs text-muted">${t.effortHrs || 0}h</span>
                          ${assignee ? ForgeApp.getUserAvatar(t.assigneeId, 'avatar-sm') : '<span class="text-xs text-muted">Unassigned</span>'}
                        </div>
                      </div>
                    </div>
                  `;
                }).join('') || '<p class="text-xs text-muted text-center p-3">No tasks</p>'}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Gantt -->
      <div id="progress-tab-gantt" class="tab-panel">
        <div class="card">
          <div class="card-header"><div class="card-title">Project Timeline</div></div>
          <div class="gantt-container">
            ${projectFeatures.map((f, i) => {
              const colors = ['blue', 'green', 'purple', 'amber'];
              const width = f.progress + '%';
              const left = (i * 5) + '%';
              return `
                <div class="gantt-row">
                  <div class="gantt-label">${f.name.substring(0, 25)}${f.name.length > 25 ? '...' : ''}</div>
                  <div class="gantt-bar-area" style="background:var(--bg-elevated);border-radius:4px;">
                    <div class="gantt-bar ${colors[i % 4]}" style="width:${Math.max(f.progress, 10)}%; left:0;">
                      ${f.progress}%
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      <!-- Feature Progress -->
      <div id="progress-tab-features" class="tab-panel">
        <div class="grid grid-cols-2 gap-4">
          ${projectFeatures.map(f => `
            <div class="card">
              <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-2">
                  <span class="size-badge ${f.complexity.toLowerCase()}">${f.complexity}</span>
                  <strong class="text-sm">${f.name}</strong>
                </div>
                <span class="text-sm font-bold ${f.progress === 100 ? 'text-success' : 'text-accent'}">${f.progress}%</span>
              </div>
              <div class="progress-bar progress-bar-lg">
                <div class="fill ${f.progress === 100 ? 'green' : f.progress > 50 ? 'blue' : 'amber'}" style="width:${f.progress}%"></div>
              </div>
              <div class="flex items-center justify-between mt-2">
                <span class="status-pill ${f.status === 'completed' ? 'completed' : f.status === 'in-progress' ? 'active' : 'draft'}"><span class="dot"></span>${f.status}</span>
                <span class="badge ${f.priority === 'high' ? 'badge-red' : 'badge-gray'}">${f.priority}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById(`progress-tab-${tabId}`)?.classList.add('active');
    btn?.classList.add('active');
  }

  function shareProgress() {
    ForgeApp.showModal('Share Progress with Client', `
      <p class="text-sm text-secondary mb-4">Select the level of detail to share with the client:</p>
      <div class="flex flex-col gap-3">
        <label class="form-radio"><input type="radio" name="share-level" value="project" checked> Project Level (overall % only)</label>
        <label class="form-radio"><input type="radio" name="share-level" value="feature"> Feature Level (per-feature progress)</label>
        <label class="form-radio"><input type="radio" name="share-level" value="task"> Task Level (full task breakdown)</label>
      </div>
      <p class="text-xs text-muted mt-4">⚠️ This requires Team Manager approval before the client can view.</p>
    `, {
      footer: `
        <button class="btn btn-secondary" onclick="ForgeApp.closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="ForgeApp.closeModal(); ForgeApp.showToast('Approval Requested', 'Progress share request sent to Team Manager', 'success')">Request Approval</button>
      `
    });
  }

  return { render, switchTab, shareProgress };
})();

// ============================================================
// ForgeCollab — Teams Module
// ============================================================
const TeamsModule = (() => {
  function render(container) {
    const users = ForgeStore.get('users') || {};
    const serviceUsers = Object.values(users).filter(u => u.tenantId === 'tenant-1');
    const clientUsers = Object.values(users).filter(u => u.tenantId !== 'tenant-1');
    const features = ForgeStore.get('features') || {};
    const projectFeatures = Object.values(features).filter(f => f.projectId === ForgeStore.get('currentProject'));

    container.innerHTML = `
      <div class="content-header">
        <div class="content-header-left">
          <h1 class="content-title">Team Management</h1>
          <p class="content-subtitle">Manage team members, assign features, and control access.</p>
        </div>
        <div class="content-actions">
          <button class="btn btn-primary" onclick="ForgeApp.showToast('Invite', 'Invite link copied to clipboard', 'success')">
            ${ForgeApp.icon('plus')} Invite Member
          </button>
        </div>
      </div>

      <div class="tabs mb-6">
        <button class="tab active" onclick="TeamsModule.switchTab('members', this)">👥 Members<span class="tab-count">${serviceUsers.length}</span></button>
        <button class="tab" onclick="TeamsModule.switchTab('clients', this)">🏢 Clients<span class="tab-count">${clientUsers.length}</span></button>
        <button class="tab" onclick="TeamsModule.switchTab('assignments', this)">📋 Feature Assignments</button>
      </div>

      <div id="team-tab-members" class="tab-panel active">
        <div class="table-container">
          <table class="data-table">
            <thead><tr><th>Member</th><th>Role</th><th>Email</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${serviceUsers.map(u => `
                <tr>
                  <td>
                    <div class="flex items-center gap-3">
                      ${ForgeApp.getUserAvatar(u.id)}
                      <strong class="text-primary">${u.name}</strong>
                    </div>
                  </td>
                  <td><span class="role-badge ${u.roles[0]}">${ForgeApp.roleNames[u.roles[0]] || u.roles[0]}</span></td>
                  <td class="text-muted">${u.email}</td>
                  <td><span class="badge-dot online"></span> <span class="text-xs text-success">Active</span></td>
                  <td><button class="btn btn-ghost btn-sm">${ForgeApp.icon('settings')}</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div id="team-tab-clients" class="tab-panel">
        <div class="table-container">
          <table class="data-table">
            <thead><tr><th>Client Member</th><th>Role</th><th>Email</th><th>Status</th></tr></thead>
            <tbody>
              ${clientUsers.map(u => `
                <tr>
                  <td><div class="flex items-center gap-3">${ForgeApp.getUserAvatar(u.id)}<strong class="text-primary">${u.name}</strong></div></td>
                  <td><span class="role-badge ${u.roles[0]}">${ForgeApp.roleNames[u.roles[0]] || u.roles[0]}</span></td>
                  <td class="text-muted">${u.email}</td>
                  <td><span class="badge-dot online"></span> <span class="text-xs text-success">Active</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div id="team-tab-assignments" class="tab-panel">
        <div class="table-container">
          <table class="data-table">
            <thead><tr><th>Feature</th><th>Size</th><th>Assigned Team Manager</th><th>Status</th><th>Progress</th></tr></thead>
            <tbody>
              ${projectFeatures.map(f => {
                const assignee = f.assignedTeam ? ForgeApp.getUser(f.assignedTeam) : null;
                return `
                  <tr>
                    <td><strong class="text-primary">${f.name}</strong></td>
                    <td><span class="size-badge ${f.complexity.toLowerCase()}">${f.complexity}</span></td>
                    <td>${assignee ? `<div class="flex items-center gap-2">${ForgeApp.getUserAvatar(f.assignedTeam, 'avatar-sm')} ${assignee.name}</div>` : '<span class="text-muted">Unassigned</span>'}</td>
                    <td><span class="status-pill ${f.status === 'completed' ? 'completed' : f.status === 'in-progress' ? 'active' : 'draft'}"><span class="dot"></span>${f.status}</span></td>
                    <td>
                      <div class="flex items-center gap-2">
                        <div class="progress-bar" style="width:60px;"><div class="fill blue" style="width:${f.progress}%"></div></div>
                        <span class="text-xs">${f.progress}%</span>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById(`team-tab-${tabId}`)?.classList.add('active');
    btn?.classList.add('active');
  }

  return { render, switchTab };
})();
