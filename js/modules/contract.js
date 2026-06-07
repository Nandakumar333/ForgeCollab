// ============================================================
// ForgeCollab — Contract Module
// ============================================================
const ContractModule = (() => {
  function render(container) {
    const contract = ForgeStore.get('contracts.contract-1');
    container.innerHTML = `
      <div class="content-header">
        <div class="content-header-left">
          <h1 class="content-title">Contract Builder</h1>
          <p class="content-subtitle">AI-generated contracts with controlled disclosure and OTP signing.</p>
        </div>
        <div class="content-actions">
          <button class="btn btn-ai" onclick="ContractModule.generateContract()">
            ${ForgeApp.icon('sparkles')} Generate Contract
          </button>
        </div>
      </div>

      <div class="tabs mb-6">
        <button class="tab active" onclick="ContractModule.switchTab('document', this)">📄 Contract</button>
        <button class="tab" onclick="ContractModule.switchTab('disclosure', this)">🔒 Disclosure</button>
        <button class="tab" onclick="ContractModule.switchTab('negotiation', this)">🤝 Negotiation</button>
        <button class="tab" onclick="ContractModule.switchTab('signing', this)">✍️ Signing</button>
      </div>

      <!-- Contract Document -->
      <div id="contract-tab-document" class="tab-panel active">
        <div class="contract-doc" id="contract-content">
          ${contract ? `
            <div class="flex items-center justify-between mb-6">
              <div>
                <h2 style="font-size:var(--text-xl);">Service Agreement</h2>
                <p class="text-sm text-tertiary">Version ${contract.version} • ${contract.status === 'signed' ? '✅ Signed' : '⏳ Pending'}</p>
              </div>
              <span class="status-pill ${contract.status === 'signed' ? 'completed' : 'pending'}">
                <span class="dot"></span>${contract.status}
              </span>
            </div>
            ${renderContractSections()}
          ` : `
            <div class="empty-state">
              ${ForgeApp.icons.contract}
              <h3>No Contract Generated</h3>
              <p class="text-sm">Click "Generate Contract" to create an AI-powered legal agreement.</p>
            </div>
          `}
        </div>
      </div>

      <!-- Controlled Disclosure -->
      <div id="contract-tab-disclosure" class="tab-panel">
        <div class="card" style="max-width:600px;">
          <div class="card-header">
            <div class="card-title">Controlled Disclosure</div>
            <p class="card-subtitle">Select what to share with the client before sending.</p>
          </div>
          <div class="disclosure-checklist">
            ${[
              { key: 'features', label: 'Feature Breakdown Document', checked: true },
              { key: 'techStack', label: 'Tech Stack & Implementation Details', checked: true },
              { key: 'estimation', label: 'Estimation (Total Only)', checked: true },
              { key: 'infrastructure', label: 'Infrastructure Cost Breakdown', checked: false },
              { key: 'timeline', label: 'Timeline & Milestone Schedule', checked: true }
            ].map(item => `
              <label class="disclosure-item">
                <input type="checkbox" ${item.checked ? 'checked' : ''} style="appearance:auto; width:18px; height:18px; accent-color:var(--accent-primary);">
                <span class="flex-1">${item.label}</span>
                ${item.checked ? '<span class="badge badge-green">Shared</span>' : '<span class="badge badge-gray">Hidden</span>'}
              </label>
            `).join('')}
          </div>
          <div class="card-footer">
            <button class="btn btn-primary" onclick="ForgeApp.showToast('Sent', 'Contract sent to client with selected disclosures', 'success')">
              ${ForgeApp.icon('send')} Send to Client
            </button>
          </div>
        </div>
      </div>

      <!-- Negotiation -->
      <div id="contract-tab-negotiation" class="tab-panel">
        <div class="card" style="max-width:700px;">
          <div class="card-header">
            <div class="card-title">Negotiation History</div>
          </div>
          <div class="negotiation-timeline">
            ${(contract?.negotiations || []).map(n => `
              <div class="negotiation-entry">
                <div style="width:40px;height:40px;border-radius:50%;background:${n.action.includes('agreed') ? 'var(--color-success-subtle)' : n.action.includes('counter') ? 'var(--color-warning-subtle)' : 'var(--accent-primary-subtle)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                  ${n.action.includes('agreed') ? ForgeApp.icons.check : n.action.includes('counter') ? ForgeApp.icons.refresh : ForgeApp.icons.contract}
                </div>
                <div class="flex-1">
                  <div class="text-sm font-semibold">${n.action}</div>
                  <div class="text-xs text-tertiary">${n.actor} • ${ForgeApp.formatDate(n.date)}</div>
                  ${n.note ? `<div class="text-sm text-secondary mt-1">${n.note}</div>` : ''}
                  <span class="badge badge-blue mt-2">${n.tier} tier</span>
                </div>
                <span class="text-xs text-muted">v${n.version}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Signing -->
      <div id="contract-tab-signing" class="tab-panel">
        <div class="card" style="max-width:600px; margin:0 auto;">
          <div class="card-header" style="justify-content:center;">
            <div class="card-title text-center">E-Signature (OTP Verification)</div>
          </div>
          ${contract?.status === 'signed' ? `
            <div class="contract-signature-box">
              <div class="signature-party">
                <div class="signature-signed">✅ Signed</div>
                <div class="signature-line"></div>
                <div class="signature-name">${contract.signatures.serviceCompany.name}</div>
                <div class="signature-role">${contract.signatures.serviceCompany.role}</div>
                <div class="text-xs text-muted mt-1">${ForgeApp.formatDate(contract.signatures.serviceCompany.signedAt)}</div>
              </div>
              <div class="signature-party">
                <div class="signature-signed">✅ Signed</div>
                <div class="signature-line"></div>
                <div class="signature-name">${contract.signatures.client.name}</div>
                <div class="signature-role">${contract.signatures.client.role}</div>
                <div class="text-xs text-muted mt-1">${ForgeApp.formatDate(contract.signatures.client.signedAt)}</div>
              </div>
            </div>
            <div class="text-center mt-4">
              <span class="badge badge-green">Contract Signed & Locked 🔒</span>
            </div>
          ` : `
            <p class="text-sm text-secondary text-center mb-4">Enter the 6-digit OTP sent to your registered email.</p>
            <div class="otp-input-group">
              ${[1,2,3,4,5,6].map(i => `<input type="text" class="otp-digit" maxlength="1" id="otp-${i}" oninput="ContractModule.otpInput(${i})">`).join('')}
            </div>
            <div class="text-center">
              <button class="btn btn-success btn-lg" onclick="ContractModule.verifyOTP()">Verify & Sign</button>
              <p class="text-xs text-muted mt-3">OTP expires in 10 minutes. <a href="#" onclick="ForgeApp.showToast('OTP Resent', 'New OTP sent to your email', 'success')">Resend OTP</a></p>
            </div>
          `}
        </div>
      </div>
    `;
  }

  function renderContractSections() {
    const sections = [
      { num: '1', title: 'Scope of Work', content: 'Forge Digital ("Service Provider") agrees to design, develop, test, and deploy the ShopVerse E-Commerce Platform as described in the approved requirements.' },
      { num: '2', title: 'Feature List', content: 'The platform includes: User Auth, Product Catalog, Shopping Cart, Payment Gateway, Multi-Vendor Marketplace, AI Recommendations, Order Management, Inventory Tracking, Reviews, Analytics, Notifications, Admin Panel.' },
      { num: '3', title: 'Timeline & Milestones', content: 'M1 (Week 4): Auth + Catalog • M2 (Week 8): Cart + Payments • M3 (Week 12): Marketplace + Inventory • M4 (Week 16): AI + Analytics + QA' },
      { num: '4', title: 'Payment Schedule', content: 'Total: $78,000 — 25% advance on signing, 25% at M1, 25% at M2, 25% at final delivery and UAT sign-off.' },
      { num: '5', title: 'IP Ownership', content: 'All source code, designs, and documentation become exclusive property of the Client upon full payment.' },
      { num: '6', title: 'Confidentiality', content: 'Both parties agree to maintain strict confidentiality. This obligation survives termination for 3 years.' },
      { num: '7', title: 'Change Control', content: 'Changes exceeding 10% effort require written approval from both parties with cost/timeline adjustments.' },
      { num: '8', title: 'Termination', content: 'Either party may terminate with 30 days written notice. Client pays for all completed work.' },
      { num: '9', title: 'Dispute Resolution', content: 'Disputes resolved through negotiation → mediation → binding arbitration.' }
    ];
    return sections.map(s => `
      <div class="contract-section">
        <h3><span class="section-num">§${s.num}</span> ${s.title}</h3>
        <p>${s.content}</p>
      </div>
    `).join('');
  }

  function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById(`contract-tab-${tabId}`)?.classList.add('active');
    btn?.classList.add('active');
  }

  async function generateContract() {
    ForgeApp.showToast('Generating', 'Claude AI is drafting the contract...', 'info');
    const content = document.getElementById('contract-content');
    if (content) {
      content.innerHTML = '<div class="typing-indicator" style="padding:40px;"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>';
      await AISimulator.simulateThinking(2500);
      content.innerHTML = '';
      content.style.whiteSpace = 'pre-wrap';
      await AISimulator.typeText(content, AISimulator.responses.contractGeneration, 6);
      ForgeApp.showToast('Complete', 'Contract generated successfully', 'success');
    }
  }

  function otpInput(index) {
    const current = document.getElementById(`otp-${index}`);
    if (current?.value && index < 6) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  }

  function verifyOTP() {
    ForgeApp.showToast('Verified', 'OTP verified. Contract signed successfully! 🎉', 'success');
    ForgeStore.addAuditEntry('signed', 'contract', 'contract-1', {});
  }

  return { render, switchTab, generateContract, otpInput, verifyOTP };
})();

// ============================================================
// ForgeCollab — Specs Module
// ============================================================
const SpecsModule = (() => {
  function render(container) {
    const features = ForgeStore.get('features') || {};
    const specs = ForgeStore.get('specs') || {};
    const projectFeatures = Object.values(features).filter(f => f.projectId === ForgeStore.get('currentProject'));

    container.innerHTML = `
      <div class="content-header">
        <div class="content-header-left">
          <h1 class="content-title">Specifications</h1>
          <p class="content-subtitle">AI-generated specs with approval workflows and repo sync.</p>
        </div>
        <div class="content-actions">
          <button class="btn btn-secondary">${ForgeApp.icon('git')} Sync to Repo</button>
          <button class="btn btn-ai" onclick="SpecsModule.generateSpec()">
            ${ForgeApp.icon('sparkles')} Generate Spec
          </button>
        </div>
      </div>

      <div class="tabs mb-6">
        <button class="tab active" onclick="SpecsModule.switchTab('list', this)">Feature List</button>
        <button class="tab" onclick="SpecsModule.switchTab('viewer', this)">Spec Viewer</button>
        <button class="tab" onclick="SpecsModule.switchTab('approval', this)">Approval Status</button>
      </div>

      <div id="spec-tab-list" class="tab-panel active">
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Size</th>
                <th>Status</th>
                <th>Spec</th>
                <th>Progress</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${projectFeatures.map(f => {
                const spec = Object.values(specs).find(s => s.featureId === f.id);
                return `
                  <tr>
                    <td><strong class="text-primary">${f.name}</strong></td>
                    <td><span class="size-badge ${f.complexity.toLowerCase()}">${f.complexity}</span></td>
                    <td><span class="status-pill ${f.status === 'completed' ? 'completed' : f.status === 'in-progress' ? 'active' : f.status === 'spec-review' ? 'pending' : 'draft'}"><span class="dot"></span>${f.status}</span></td>
                    <td>${spec ? '<span class="badge badge-green">v' + spec.version + '</span>' : '<span class="badge badge-gray">None</span>'}</td>
                    <td>
                      <div class="flex items-center gap-2">
                        <div class="progress-bar" style="width:80px;">
                          <div class="fill ${f.progress > 80 ? 'green' : f.progress > 40 ? 'blue' : 'amber'}" style="width:${f.progress}%"></div>
                        </div>
                        <span class="text-xs text-muted">${f.progress}%</span>
                      </div>
                    </td>
                    <td>
                      <button class="btn btn-ghost btn-sm" onclick="SpecsModule.viewSpec('${f.id}')">
                        ${ForgeApp.icon('eye')} View
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div id="spec-tab-viewer" class="tab-panel">
        <div id="spec-viewer-content">
          <div class="empty-state">
            ${ForgeApp.icons.specs}
            <h3>Select a feature to view its spec</h3>
            <p class="text-sm">Or click "Generate Spec" to create a new one.</p>
          </div>
        </div>
      </div>

      <div id="spec-tab-approval" class="tab-panel">
        <div class="card" style="max-width:700px;">
          <div class="card-header"><div class="card-title">Spec Approval Status</div></div>
          ${Object.values(specs).map(s => `
            <div class="flex items-center justify-between p-4" style="border-bottom:1px solid var(--border-subtle);">
              <div>
                <div class="text-sm font-semibold">${s.title}</div>
                <div class="text-xs text-muted">v${s.version}</div>
              </div>
              <div class="flex gap-2">
                ${(s.approvedBy || []).map(uid => {
                  const user = ForgeApp.getUser(uid);
                  return `<span class="approver-chip approved">${ForgeApp.getUserAvatar(uid, 'avatar-sm')} ${user.name} ✓</span>`;
                }).join('')}
              </div>
              <span class="status-pill ${s.status === 'approved' ? 'completed' : 'pending'}"><span class="dot"></span>${s.status}</span>
            </div>
          `).join('') || '<p class="text-sm text-tertiary p-4">No specs generated yet.</p>'}
        </div>
      </div>
    `;
  }

  function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById(`spec-tab-${tabId}`)?.classList.add('active');
    btn?.classList.add('active');
  }

  function viewSpec(featureId) {
    switchTab('viewer', document.querySelectorAll('.tab')[1]);
    const viewer = document.getElementById('spec-viewer-content');
    const spec = Object.values(ForgeStore.get('specs') || {}).find(s => s.featureId === featureId);
    if (!spec) {
      viewer.innerHTML = '<div class="empty-state"><p>No spec generated for this feature yet.</p><button class="btn btn-ai mt-4" onclick="SpecsModule.generateSpec()">Generate Spec</button></div>';
      return;
    }
    viewer.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">${spec.title} — Specification</div>
            <div class="card-subtitle">v${spec.version} • ${spec.status} • ${ForgeApp.formatDate(spec.createdAt)}</div>
          </div>
          <span class="status-pill ${spec.status === 'approved' ? 'completed' : 'pending'}"><span class="dot"></span>${spec.status}</span>
        </div>
        ${spec.sections ? `
          <div class="spec-section"><h3>Overview</h3><p>${spec.sections.overview}</p></div>
          <div class="spec-section"><h3>Data Model</h3><div class="spec-code-block" style="white-space:pre;">${spec.sections.dataModel?.replace(/```/g, '') || ''}</div></div>
          <div class="spec-section"><h3>API Contract</h3><div class="spec-code-block" style="white-space:pre;">${spec.sections.apiContract || ''}</div></div>
          <div class="spec-section"><h3>Acceptance Criteria</h3><div style="white-space:pre-wrap;">${spec.sections.acceptanceCriteria || ''}</div></div>
        ` : ''}
      </div>
    `;
  }

  async function generateSpec() {
    switchTab('viewer', document.querySelectorAll('.tab')[1]);
    const viewer = document.getElementById('spec-viewer-content');
    viewer.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div class="card-title">Generating Specification...</div>
          <span class="badge badge-purple animate-pulse">Claude AI Working</span>
        </div>
        <div id="spec-gen-output" style="padding:var(--space-4);">
          <div class="typing-indicator"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>
        </div>
      </div>
    `;

    const output = document.getElementById('spec-gen-output');
    await AISimulator.simulateThinking(1500);
    output.innerHTML = '';

    await AISimulator.typeHTML(output, AISimulator.responses.specGeneration);
    ForgeApp.showToast('Spec Generated', 'Complete specification with 12 sections', 'success');
    ForgeStore.addAuditEntry('generated', 'spec', 'spec-new', { feature: 'Product Catalog' });
  }

  return { render, switchTab, viewSpec, generateSpec };
})();
