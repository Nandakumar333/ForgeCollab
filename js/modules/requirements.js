// ============================================================
// ForgeCollab — Requirements Module
// ============================================================
const RequirementsModule = (() => {
  function render(container) {
    const req = ForgeStore.get('requirements.req-1');
    container.innerHTML = `
      <div class="content-header">
        <div class="content-header-left">
          <h1 class="content-title">Requirements</h1>
          <p class="content-subtitle">Upload, review, and manage client requirements with AI-powered restructuring.</p>
        </div>
        <div class="content-actions">
          <button class="btn btn-ai" onclick="RequirementsModule.triggerAIRewrite()">
            ${ForgeApp.icon('sparkles')} AI Rewrite
          </button>
          <button class="btn btn-primary" onclick="RequirementsModule.uploadDoc()">
            ${ForgeApp.icon('upload')} Upload Document
          </button>
        </div>
      </div>

      ${!req ? `
        <div class="req-upload-zone" onclick="RequirementsModule.uploadDoc()" id="upload-zone">
          ${ForgeApp.icons.upload}
          <h3>Upload Requirement Document</h3>
          <p>Drag and drop or click to upload DOCX, PDF, TXT, or MD files</p>
          <p class="file-types">Supported: .docx, .pdf, .txt, .md — Max 25MB</p>
        </div>
      ` : `
        <!-- Requirement tabs -->
        <div class="tabs mb-6">
          <button class="tab active" onclick="RequirementsModule.switchTab('document', this)">📄 Document</button>
          <button class="tab" onclick="RequirementsModule.switchTab('ai-rewrite', this)">✨ AI Rewrite</button>
          <button class="tab" onclick="RequirementsModule.switchTab('versions', this)">📋 Versions</button>
        </div>

        <div id="req-tab-document" class="tab-panel active">
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">${req.title}</div>
                <div class="card-subtitle">Version ${req.version} • ${ForgeApp.formatDate(req.createdAt)} • ${req.ragIndexed ? '✅ RAG Indexed' : '⏳ Indexing...'}</div>
              </div>
              <span class="status-pill ${req.status === 'approved' ? 'completed' : 'pending'}">
                <span class="dot"></span>${req.status}
              </span>
            </div>
            <div class="card-body">
              <div style="white-space:pre-wrap; font-size:var(--text-sm); line-height:1.8; color:var(--text-secondary);">${req.content.replace(/^#+ (.+)/gm, '<strong style="color:var(--text-primary);font-size:var(--text-md);">$1</strong>').replace(/^- (.+)/gm, '• $1')}</div>
            </div>
          </div>
        </div>

        <div id="req-tab-ai-rewrite" class="tab-panel">
          <div class="req-ai-rewrite">
            <div class="req-ai-header">
              ${ForgeApp.icon('sparkles')} <strong>AI-Restructured Document</strong>
              <span class="badge badge-purple ml-auto">Claude AI</span>
            </div>
            <div class="req-ai-content" id="ai-rewrite-output">
              <p class="text-tertiary">Click "AI Rewrite" to generate a structured technical specification from the uploaded requirements.</p>
            </div>
          </div>
        </div>

        <div id="req-tab-versions" class="tab-panel">
          <div class="req-version-timeline">
            ${(req.versions || []).map((v, i) => `
              <div class="req-version ${i === 0 ? 'current' : ''}">
                <div class="flex items-center gap-3 mb-1">
                  <strong class="text-sm">Version ${v.version}</strong>
                  <span class="badge badge-gray">${ForgeApp.formatDate(v.date)}</span>
                </div>
                <div class="text-sm text-secondary">${v.summary}</div>
                <div class="text-xs text-muted mt-1">By ${v.author}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `}
    `;
  }

  function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById(`req-tab-${tabId}`)?.classList.add('active');
    btn?.classList.add('active');
  }

  function uploadDoc() {
    ForgeApp.showModal('Upload Requirement Document', `
      <div class="file-upload" onclick="document.getElementById('file-input-hidden').click()">
        ${ForgeApp.icons.upload}
        <p><strong>Click to upload</strong> or drag and drop</p>
        <p class="file-types">DOCX, PDF, TXT, MD — Max 25MB</p>
      </div>
      <input type="file" id="file-input-hidden" style="display:none" accept=".docx,.pdf,.txt,.md">
      <div class="mt-4">
        <p class="text-sm text-secondary">Or paste your requirements as text:</p>
        <textarea class="form-textarea mt-2" rows="6" placeholder="Paste requirements here..."></textarea>
      </div>
    `, {
      footer: `
        <button class="btn btn-secondary" onclick="ForgeApp.closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="RequirementsModule.simulateUpload()">Upload & Process</button>
      `
    });
  }

  function simulateUpload() {
    ForgeApp.closeModal();
    ForgeApp.showToast('Processing', 'Document uploaded. AI is analyzing the content...', 'info');
    setTimeout(() => {
      ForgeApp.showToast('Complete', 'Requirements parsed and indexed into RAG.', 'success');
      ForgeStore.addAuditEntry('uploaded', 'requirement', 'req-1', { version: '1.0' });
    }, 2000);
  }

  async function triggerAIRewrite() {
    // Switch to AI tab
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById('req-tab-ai-rewrite')?.classList.add('active');
    document.querySelectorAll('.tab')[1]?.classList.add('active');

    const output = document.getElementById('ai-rewrite-output');
    if (!output) return;
    output.innerHTML = '<div class="typing-indicator"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div><p class="text-xs text-muted mt-2">Claude is restructuring your requirements...</p>';

    await AISimulator.simulateThinking(2000);
    output.innerHTML = '';
    output.style.whiteSpace = 'pre-wrap';
    await AISimulator.typeText(output, AISimulator.responses.requirementRewrite, 8);

    ForgeApp.showToast('AI Rewrite Complete', 'Requirements restructured into technical format', 'success');
    ForgeStore.addAuditEntry('ai-rewrote', 'requirement', 'req-1', { version: '2.0' });
  }

  return { render, switchTab, uploadDoc, simulateUpload, triggerAIRewrite };
})();

// ============================================================
// ForgeCollab — Estimation Module
// ============================================================
const EstimationModule = (() => {
  function render(container) {
    const estimation = ForgeStore.get('estimations.est-1');
    const features = ForgeStore.get('features') || {};
    const projectFeatures = Object.values(features).filter(f => f.projectId === ForgeStore.get('currentProject'));

    container.innerHTML = `
      <div class="content-header">
        <div class="content-header-left">
          <h1 class="content-title">Estimation Engine</h1>
          <p class="content-subtitle">AI-powered 3-tier cost estimation with feature breakdown and tech stack selection.</p>
        </div>
        <div class="content-actions">
          <button class="btn btn-ai" onclick="EstimationModule.generateEstimation()">
            ${ForgeApp.icon('sparkles')} Generate Estimation
          </button>
        </div>
      </div>

      <!-- Tabs -->
      <div class="tabs mb-6">
        <button class="tab active" onclick="EstimationModule.switchTab('features', this)">Features<span class="tab-count">${projectFeatures.length}</span></button>
        <button class="tab" onclick="EstimationModule.switchTab('techstack', this)">Tech Stack</button>
        <button class="tab" onclick="EstimationModule.switchTab('tiers', this)">3-Tier Estimate</button>
        <button class="tab" onclick="EstimationModule.switchTab('breakdown', this)">Cost Breakdown</button>
      </div>

      <!-- Features Tab -->
      <div id="est-tab-features" class="tab-panel active">
        <div class="card">
          <div class="card-header">
            <div class="card-title">Feature Breakdown</div>
            <button class="btn btn-ai btn-sm" onclick="EstimationModule.aiFeatureBreakdown()">
              ${ForgeApp.icon('sparkles')} AI Generate
            </button>
          </div>
          <div id="feature-list">
            ${projectFeatures.map(f => `
              <div class="feature-tree-item">
                <div class="feature-tree-header">
                  <span class="size-badge ${f.complexity.toLowerCase()}">${f.complexity}</span>
                  <span class="text-sm font-medium flex-1">${f.name}</span>
                  <span class="status-pill ${f.status === 'completed' ? 'completed' : f.status === 'in-progress' ? 'active' : 'draft'}">
                    <span class="dot"></span>${f.status}
                  </span>
                  <span class="badge ${f.priority === 'high' ? 'badge-red' : f.priority === 'medium' ? 'badge-amber' : 'badge-gray'}">${f.priority}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Tech Stack Tab -->
      <div id="est-tab-techstack" class="tab-panel">
        ${estimation ? `
          <div class="card">
            <div class="card-header">
              <div class="card-title">Selected Tech Stack</div>
              <span class="badge badge-green">AI Recommended</span>
            </div>
            <div class="grid grid-cols-2 gap-4">
              ${Object.entries(estimation.techStack).map(([key, value]) => `
                <div class="flex items-center gap-3 p-3" style="background:var(--bg-elevated); border-radius:var(--border-radius-md); border:1px solid var(--border-default);">
                  <div style="width:36px;height:36px;border-radius:var(--border-radius-md);background:var(--accent-primary-subtle);display:flex;align-items:center;justify-content:center;">
                    ${ForgeApp.icons.specs}
                  </div>
                  <div>
                    <div class="text-xs text-muted text-uppercase">${key}</div>
                    <div class="text-sm font-medium">${value}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : '<div class="empty-state"><p>Generate an estimation first to see the tech stack.</p></div>'}
      </div>

      <!-- 3-Tier Estimate Tab -->
      <div id="est-tab-tiers" class="tab-panel">
        ${estimation ? `
          <div class="estimation-tiers">
            ${['budget', 'medium', 'premium'].map(tier => {
              const t = estimation.tiers[tier];
              const isSelected = estimation.selectedTier === tier;
              return `
                <div class="tier-card ${tier === 'medium' ? 'recommended' : ''} ${isSelected ? '' : ''}">
                  <div class="tier-name">${t.name} Tier</div>
                  <div class="tier-desc">${tier === 'budget' ? 'Open-source first, minimal SaaS costs' : tier === 'medium' ? 'Balanced — best-value SaaS tools' : 'Enterprise-grade, best-in-class tooling'}</div>
                  <div class="tier-price">
                    <span class="currency">$</span>${t.totalCost.toLocaleString()}
                    <span class="period">+ $${t.monthlyCost}/mo</span>
                  </div>
                  <div class="mb-4">
                    <span class="text-xs text-muted">Timeline: </span>
                    <strong class="text-sm">${t.timeline}</strong>
                  </div>
                  <div class="mb-4">
                    <span class="text-xs text-muted">Confidence Range:</span>
                    <div class="text-sm text-secondary">${ForgeApp.formatCurrency(t.confidence.low)} — ${ForgeApp.formatCurrency(t.confidence.likely)} — ${ForgeApp.formatCurrency(t.confidence.high)}</div>
                  </div>
                  <ul class="tier-features">
                    <li>${ForgeApp.icons.check} Dev Cost: ${ForgeApp.formatCurrency(t.devCost)}</li>
                    <li>${ForgeApp.icons.check} Infrastructure: ${ForgeApp.formatCurrency(t.infraCost)}/mo</li>
                    <li>${ForgeApp.icons.check} SaaS Tools: ${ForgeApp.formatCurrency(t.saasCost)}/mo</li>
                    <li>${ForgeApp.icons.check} AI Tooling: ${ForgeApp.formatCurrency(t.aiCost)}/mo</li>
                    <li>${ForgeApp.icons.check} Contingency: ${ForgeApp.formatCurrency(t.contingency)}</li>
                  </ul>
                  <button class="btn ${isSelected ? 'btn-success' : 'btn-secondary'} w-full mt-4" ${isSelected ? 'disabled' : ''} onclick="EstimationModule.selectTier('${tier}')">
                    ${isSelected ? '✓ Selected' : 'Select This Tier'}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        ` : '<div class="empty-state"><p>Click "Generate Estimation" to produce a 3-tier cost estimate.</p></div>'}
      </div>

      <!-- Cost Breakdown Tab -->
      <div id="est-tab-breakdown" class="tab-panel">
        ${estimation ? `
          <div class="card" style="max-width:600px;">
            <div class="card-header">
              <div class="card-title">Cost Breakdown — ${estimation.tiers[estimation.selectedTier].name} Tier</div>
            </div>
            ${(() => {
              const t = estimation.tiers[estimation.selectedTier];
              return `
                <div class="cost-breakdown-row"><span class="cost-label">Development Cost</span><span class="cost-value">${ForgeApp.formatCurrency(t.devCost)}</span></div>
                <div class="cost-breakdown-row"><span class="cost-label">Infrastructure (monthly)</span><span class="cost-value">${ForgeApp.formatCurrency(t.infraCost)}/mo</span></div>
                <div class="cost-breakdown-row"><span class="cost-label">SaaS & API Costs (monthly)</span><span class="cost-value">${ForgeApp.formatCurrency(t.saasCost)}/mo</span></div>
                <div class="cost-breakdown-row"><span class="cost-label">AI Tooling (monthly)</span><span class="cost-value">${ForgeApp.formatCurrency(t.aiCost)}/mo</span></div>
                <div class="cost-breakdown-row"><span class="cost-label">Contingency (10%)</span><span class="cost-value">${ForgeApp.formatCurrency(t.contingency)}</span></div>
                <div class="cost-breakdown-row total"><span class="cost-label">Total One-Time</span><span class="cost-value">${ForgeApp.formatCurrency(t.totalCost)}</span></div>
                <div class="cost-breakdown-row"><span class="cost-label">Monthly Recurring</span><span class="cost-value text-warning">${ForgeApp.formatCurrency(t.monthlyCost)}/mo</span></div>
              `;
            })()}
          </div>
        ` : ''}
      </div>
    `;
  }

  function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById(`est-tab-${tabId}`)?.classList.add('active');
    btn?.classList.add('active');
  }

  function selectTier(tier) {
    ForgeStore.update('estimations.est-1', { selectedTier: tier });
    ForgeApp.showToast('Tier Selected', `${tier.charAt(0).toUpperCase() + tier.slice(1)} tier selected`, 'success');
    ForgeStore.addAuditEntry('selected-tier', 'estimation', 'est-1', { tier });
    render(document.getElementById('main-content'));
  }

  async function generateEstimation() {
    ForgeApp.showToast('Generating', 'AI is analyzing features and producing estimates...', 'info');
    await AISimulator.simulateThinking(3000);
    ForgeApp.showToast('Complete', '3-tier estimation generated successfully', 'success');
    switchTab('tiers', document.querySelectorAll('.tab')[2]);
  }

  async function aiFeatureBreakdown() {
    ForgeApp.showToast('Analyzing', 'AI is breaking down requirements into features...', 'info');
    await AISimulator.simulateThinking(2500);
    ForgeApp.showToast('Complete', '12 features identified with dependencies', 'success');
  }

  return { render, switchTab, selectTier, generateEstimation, aiFeatureBreakdown };
})();
