// ============================================================
// ForgeCollab — RAG Knowledge Module
// ============================================================
const RAGModule = (() => {
  const chatHistory = [];

  function render(container) {
    const role = ForgeStore.get('auth.currentRole');
    const ragDocs = ForgeStore.get('ragDocuments') || {};

    container.innerHTML = `
      <div class="content-header">
        <div class="content-header-left">
          <h1 class="content-title">Knowledge Base</h1>
          <p class="content-subtitle">AI-powered project knowledge query system with role-aware access.</p>
        </div>
      </div>

      <div class="two-col" style="height: calc(100vh - 200px);">
        <!-- Chat Panel -->
        <div class="card" style="display:flex; flex-direction:column; height:100%; padding:0;">
          <div style="padding:var(--space-4) var(--space-5); border-bottom:1px solid var(--border-default);">
            <div class="flex items-center gap-2">
              ${ForgeApp.icon('sparkles')} <strong>Ask the Knowledge Base</strong>
              <span class="badge badge-purple">RAG + Claude AI</span>
            </div>
            <div class="rag-role-filter mt-2">
              ${ForgeApp.icon('filter')} Querying as: <span class="role-badge ${role}">${ForgeApp.roleNames[role]}</span>
            </div>
          </div>
          <div class="rag-messages" id="rag-messages" style="flex:1; overflow-y:auto; padding:var(--space-4);">
            ${chatHistory.length === 0 ? `
              <div class="text-center" style="padding:var(--space-10);">
                <div style="width:64px;height:64px;border-radius:50%;background:var(--accent-primary-subtle);display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-4);">
                  ${ForgeApp.icons.rag}
                </div>
                <h3 class="text-lg mb-2">Ask anything about this project</h3>
                <p class="text-sm text-tertiary mb-6">The RAG system has indexed all project documents and will answer based on your role permissions.</p>
                <div class="flex flex-wrap gap-2 justify-center">
                  ${['What tech stack are we using?', 'What is the project timeline?', 'Show me the feature breakdown', 'What is the budget?'].map(q => `
                    <button class="btn btn-secondary btn-sm" onclick="RAGModule.askQuestion('${q}')">${q}</button>
                  `).join('')}
                </div>
              </div>
            ` : chatHistory.map(msg => `
              <div class="rag-message ${msg.role}">
                <div class="rag-bubble">
                  ${msg.role === 'ai' ? `<div style="display:flex;align-items:center;gap:var(--space-2);margin-bottom:var(--space-2);"><span class="badge badge-purple">Claude AI</span></div>` : ''}
                  <div style="white-space:pre-wrap;">${msg.content}</div>
                  ${msg.sources ? `
                    <div class="rag-sources">
                      <div class="text-xs text-muted mb-1">Sources:</div>
                      ${msg.sources.map(s => `<div class="rag-source-item">${ForgeApp.icon('requirements')} ${s}</div>`).join('')}
                    </div>
                  ` : ''}
                </div>
              </div>
            `).join('')}
          </div>
          <div class="rag-input-area">
            <div class="rag-input-box">
              <input type="text" placeholder="Ask a question about the project..." id="rag-input" onkeydown="if(event.key==='Enter')RAGModule.sendQuery()">
              <button class="btn btn-icon btn-primary btn-sm" onclick="RAGModule.sendQuery()">${ForgeApp.icons.send}</button>
            </div>
          </div>
        </div>

        <!-- Indexed Documents -->
        <div class="card" style="height:100%; overflow-y:auto;">
          <div class="card-header">
            <div class="card-title">Indexed Documents</div>
            <span class="badge badge-green">${Object.keys(ragDocs).length} indexed</span>
          </div>
          ${Object.values(ragDocs).map(doc => `
            <div class="flex items-center gap-3 p-3 mb-2" style="background:var(--bg-elevated);border-radius:var(--border-radius-md);border:1px solid var(--border-default);">
              <div style="width:36px;height:36px;border-radius:var(--border-radius-md);background:${doc.sourceEntity === 'requirement' ? 'var(--accent-primary-subtle)' : doc.sourceEntity === 'spec' ? 'rgba(139,92,246,0.12)' : 'var(--color-success-subtle)'};display:flex;align-items:center;justify-content:center;">
                ${doc.sourceEntity === 'requirement' ? ForgeApp.icons.requirements : doc.sourceEntity === 'spec' ? ForgeApp.icons.specs : ForgeApp.icons.contract}
              </div>
              <div class="flex-1">
                <div class="text-sm font-medium">${doc.title}</div>
                <div class="text-xs text-muted">${doc.sourceEntity} • ${doc.indexed ? '✅ Indexed' : '⏳ Pending'}</div>
              </div>
            </div>
          `).join('')}

          <div class="divider"></div>
          <div class="card-header"><div class="card-title">Role Access Matrix</div></div>
          <div class="text-sm text-secondary">
            <p class="mb-2">Your role (<strong>${ForgeApp.roleNames[role]}</strong>) can query:</p>
            <ul style="padding-left:var(--space-5); list-style:disc;">
              ${getRoleAccess(role).allowed.map(a => `<li class="text-success mb-1">✅ ${a}</li>`).join('')}
            </ul>
            <p class="mt-3 mb-2">Restricted from:</p>
            <ul style="padding-left:var(--space-5); list-style:disc;">
              ${getRoleAccess(role).restricted.map(r => `<li class="text-danger mb-1">🚫 ${r}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  function getRoleAccess(role) {
    const accessMap = {
      'developer': { allowed: ['Feature spec', 'Data model', 'API contract', 'Tech guidelines'], restricted: ['Estimation', 'Contract', 'Other teams'] },
      'team-lead': { allowed: ['All assigned feature specs', 'QA docs'], restricted: ['Estimation', 'Contract', 'Client data'] },
      'team-manager': { allowed: ['All team features', 'Progress', 'Specs', 'Dependencies'], restricted: ['Contract', 'Estimation', 'Other teams'] },
      'product-manager': { allowed: ['Full project: Requirements', 'Estimation', 'Specs', 'Progress'], restricted: ['Other tenants'] },
      'client-admin': { allowed: ['Requirements', 'Shared estimation', 'Progress reports'], restricted: ['Internal specs', 'Team data', 'Internal contracts'] },
      'qa-engineer': { allowed: ['Spec', 'Acceptance criteria', 'Test cases', 'Edge cases'], restricted: ['Estimation', 'Contract'] }
    };
    return accessMap[role] || { allowed: ['All project documents'], restricted: ['Other tenants'] };
  }

  async function askQuestion(question) {
    const input = document.getElementById('rag-input');
    if (input) input.value = '';

    chatHistory.push({ role: 'user', content: question });
    renderMessages();

    // Show typing
    const container = document.getElementById('rag-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'rag-message ai';
    typingDiv.innerHTML = '<div class="rag-bubble"><div class="typing-indicator"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div></div>';
    container.appendChild(typingDiv);
    container.scrollTop = container.scrollHeight;

    await AISimulator.simulateThinking(1500);

    const responseKey = Object.keys(AISimulator.responses.ragResponses).find(k => question.toLowerCase().includes(k)) || 'default';
    const response = AISimulator.responses.ragResponses[responseKey];
    
    typingDiv.remove();
    chatHistory.push({
      role: 'ai',
      content: response,
      sources: ['Requirements v2.0', 'Estimation Document', 'Contract v1.0']
    });
    renderMessages();
  }

  function sendQuery() {
    const input = document.getElementById('rag-input');
    if (!input || !input.value.trim()) return;
    askQuestion(input.value.trim());
  }

  function renderMessages() {
    const container = document.getElementById('rag-messages');
    if (!container) return;
    container.innerHTML = chatHistory.map(msg => `
      <div class="rag-message ${msg.role}" style="margin-bottom:var(--space-4);">
        <div class="rag-bubble">
          ${msg.role === 'ai' ? '<div style="display:flex;align-items:center;gap:var(--space-2);margin-bottom:var(--space-2);"><span class="badge badge-purple">Claude AI</span></div>' : ''}
          <div style="white-space:pre-wrap;">${msg.content.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>')}</div>
          ${msg.sources ? `<div class="rag-sources"><div class="text-xs text-muted mb-1">Sources:</div>${msg.sources.map(s => `<div class="rag-source-item">${ForgeApp.icon('requirements')} ${s}</div>`).join('')}</div>` : ''}
        </div>
      </div>
    `).join('');
    container.scrollTop = container.scrollHeight;
  }

  return { render, askQuestion, sendQuery };
})();

// ============================================================
// ForgeCollab — Settings Module
// ============================================================
const SettingsModule = (() => {
  function render(container) {
    const tenant = ForgeStore.get('tenant') || {};

    container.innerHTML = `
      <div class="content-header">
        <div class="content-header-left">
          <h1 class="content-title">Settings</h1>
          <p class="content-subtitle">Organization, user management, roles, and integrations.</p>
        </div>
      </div>

      <div class="tabs mb-6">
        <button class="tab active" onclick="SettingsModule.switchTab('org', this)">🏢 Organization</button>
        <button class="tab" onclick="SettingsModule.switchTab('roles', this)">🔑 Custom Roles</button>
        <button class="tab" onclick="SettingsModule.switchTab('integrations', this)">🔗 Integrations</button>
        <button class="tab" onclick="SettingsModule.switchTab('notifications', this)">🔔 Notifications</button>
      </div>

      <div id="settings-tab-org" class="tab-panel active">
        <div class="card" style="max-width:600px;">
          <div class="settings-section">
            <h3>Organization Profile</h3>
            <p>Configure your company details.</p>
            <div class="form-group"><label class="form-label">Organization Name</label><input type="text" class="form-input" value="${tenant.name}"></div>
            <div class="form-group"><label class="form-label">Timezone</label><select class="form-select"><option>${tenant.timezone}</option></select></div>
            <div class="form-group"><label class="form-label">Repository Provider</label><select class="form-select"><option>GitHub</option><option>GitLab</option><option>Bitbucket</option></select></div>
            <div class="form-group"><label class="form-label">Billing Plan</label>
              <div class="flex gap-3">
                ${['Starter', 'Professional', 'Enterprise'].map(p => `
                  <div class="card-interactive" style="padding:var(--space-3) var(--space-4); flex:1; text-align:center; ${tenant.plan === p.toLowerCase() ? 'border-color:var(--accent-primary); background:var(--accent-primary-subtle);' : ''}">
                    <div class="text-sm font-semibold">${p}</div>
                  </div>
                `).join('')}
              </div>
            </div>
            <button class="btn btn-primary" onclick="ForgeApp.showToast('Saved', 'Organization settings updated', 'success')">Save Changes</button>
          </div>
        </div>
      </div>

      <div id="settings-tab-roles" class="tab-panel">
        <div class="card" style="max-width:700px;">
          <div class="card-header">
            <div class="card-title">Custom Role Builder</div>
            <button class="btn btn-primary btn-sm">${ForgeApp.icon('plus')} Create Role</button>
          </div>
          <p class="text-sm text-secondary mb-4">Compose granular permissions to create custom roles. Permissions are merged using a union model.</p>
          <div class="table-container">
            <table class="data-table">
              <thead><tr><th>Permission Group</th><th>Read</th><th>Write</th><th>Approve</th><th>Delete</th></tr></thead>
              <tbody>
                ${['Project', 'Estimation', 'Specification', 'Contract', 'Team', 'RAG', 'Notification'].map(p => `
                  <tr>
                    <td><strong>${p}</strong></td>
                    ${['read', 'write', 'approve', 'delete'].map(() => `
                      <td><input type="checkbox" style="appearance:auto; accent-color:var(--accent-primary);"></td>
                    `).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div id="settings-tab-integrations" class="tab-panel">
        <div class="grid grid-cols-2 gap-4" style="max-width:800px;">
          ${[
            { name: 'GitHub', desc: 'Repo sync & spec push', connected: true },
            { name: 'Jira', desc: 'Task tracking sync', connected: false },
            { name: 'Linear', desc: 'Issue tracking', connected: false },
            { name: 'Slack', desc: 'Notification delivery', connected: false },
            { name: 'SendGrid', desc: 'Email notifications', connected: true },
            { name: 'Datadog', desc: 'Monitoring & APM', connected: false }
          ].map(i => `
            <div class="card">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-sm font-semibold">${i.name}</div>
                  <div class="text-xs text-muted">${i.desc}</div>
                </div>
                <label class="toggle">
                  <input type="checkbox" ${i.connected ? 'checked' : ''}>
                </label>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div id="settings-tab-notifications" class="tab-panel">
        <div class="card" style="max-width:600px;">
          <div class="settings-section">
            <h3>Notification Preferences</h3>
            <p>Configure how you receive notifications.</p>
            <div class="form-group"><label class="form-label">Email Digest Frequency</label>
              <select class="form-select"><option>Immediate</option><option>Hourly</option><option selected>Daily</option></select>
            </div>
            <div class="form-group">
              <label class="toggle"><input type="checkbox" checked><span class="toggle-label">In-app real-time notifications</span></label>
            </div>
            <div class="form-group">
              <label class="toggle"><input type="checkbox" checked><span class="toggle-label">Email on contract events</span></label>
            </div>
            <div class="form-group">
              <label class="toggle"><input type="checkbox"><span class="toggle-label">Email on every task update</span></label>
            </div>
            <button class="btn btn-primary" onclick="ForgeApp.showToast('Saved', 'Notification preferences updated', 'success')">Save Preferences</button>
          </div>
        </div>
      </div>
    `;
  }

  function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById(`settings-tab-${tabId}`)?.classList.add('active');
    btn?.classList.add('active');
  }

  return { render, switchTab };
})();

// ============================================================
// ForgeCollab — Audit Module
// ============================================================
const AuditModule = (() => {
  function render(container) {
    const auditLog = ForgeStore.get('auditLog') || [];

    container.innerHTML = `
      <div class="content-header">
        <div class="content-header-left">
          <h1 class="content-title">Audit Log</h1>
          <p class="content-subtitle">Tamper-proof, append-only activity log with 7-year retention.</p>
        </div>
        <div class="content-actions">
          <button class="btn btn-secondary">${ForgeApp.icon('download')} Export</button>
          <button class="btn btn-secondary">${ForgeApp.icon('filter')} Filter</button>
        </div>
      </div>

      <div class="audit-filters mb-4">
        <select class="form-select" style="width:auto;"><option>All Actions</option><option>Created</option><option>Updated</option><option>Deleted</option><option>Approved</option><option>Signed</option></select>
        <select class="form-select" style="width:auto;"><option>All Entities</option><option>Requirement</option><option>Estimation</option><option>Contract</option><option>Spec</option><option>Task</option></select>
        <select class="form-select" style="width:auto;"><option>All Actors</option>${[...new Set(auditLog.map(e => e.actorName))].map(n => `<option>${n}</option>`).join('')}</select>
      </div>

      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Actor</th>
              <th>Role</th>
              <th>Action</th>
              <th>Entity</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            ${auditLog.map(entry => `
              <tr>
                <td><span class="text-mono text-xs text-muted">${new Date(entry.timestamp).toLocaleString()}</span></td>
                <td>
                  <div class="flex items-center gap-2">
                    ${entry.actorId !== 'system' ? ForgeApp.getUserAvatar(entry.actorId, 'avatar-sm') : '<span class="avatar avatar-sm a2">AI</span>'}
                    <span class="text-sm font-medium">${entry.actorName}</span>
                  </div>
                </td>
                <td><span class="role-badge ${entry.actorRole}">${ForgeApp.roleNames[entry.actorRole] || entry.actorRole}</span></td>
                <td><span class="badge ${entry.action === 'approved' || entry.action === 'signed' ? 'badge-green' : entry.action === 'completed' ? 'badge-blue' : 'badge-gray'}">${entry.action}</span></td>
                <td><span class="text-sm">${entry.entity}</span></td>
                <td><span class="text-xs text-muted">${JSON.stringify(entry.payload || {}).substring(0, 50)}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  return { render };
})();
