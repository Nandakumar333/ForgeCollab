// ============================================================
// ForgeCollab — Authentication & Onboarding Module (auth.js)
// ============================================================
const AuthModule = (() => {
  let loginEmail = '';

  // Render login screen
  function renderLogin(container) {
    container.innerHTML = `
      <div class="auth-page">
        <div class="auth-container">
          <div class="auth-card">
            <div class="auth-logo">
              <div class="sidebar-logo-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
              </div>
              <span class="auth-logo-text">ForgeCollab</span>
            </div>
            
            <div id="auth-box">
              <h3 class="auth-title">Welcome Back</h3>
              <p class="auth-subtitle">Sign in to access your projects</p>
              
              <form id="login-form" onsubmit="AuthModule.handleLogin(event)">
                <div class="form-group mb-4">
                  <label class="form-label">Email Address</label>
                  <input type="email" id="login-email" class="form-input" placeholder="you@company.com" required value="arjun@forgedigital.com">
                </div>
                <div class="form-group mb-6">
                  <label class="form-label">Password</label>
                  <input type="password" id="login-password" class="form-input" placeholder="••••••••" required value="password">
                </div>
                <button type="submit" class="btn btn-primary w-full">Sign In</button>
              </form>
              
              <div class="auth-footer">
                Don't have an organization? <a href="#onboarding" class="text-link">Create Org</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Render onboarding/organization signup screen
  function renderOnboarding(container) {
    container.innerHTML = `
      <div class="auth-page">
        <div class="auth-container" style="max-width: 500px;">
          <div class="auth-card">
            <div class="auth-logo">
              <div class="sidebar-logo-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
              </div>
              <span class="auth-logo-text">ForgeCollab</span>
            </div>
            
            <h3 class="auth-title" id="onboarding-title">Setup Organization</h3>
            <p class="auth-subtitle" id="onboarding-subtitle">Get started with ForgeCollab for your team</p>
            
            <div class="stepper mb-6">
              <div class="step active" id="step-indicator-1">1. Account</div>
              <div class="step" id="step-indicator-2">2. Org Details</div>
              <div class="step" id="step-indicator-3">3. Billing</div>
            </div>
            
            <form id="onboarding-form" onsubmit="AuthModule.handleOnboardingNext(event)">
              <!-- Step 1: Account info -->
              <div id="onboarding-step-1">
                <div class="form-group mb-4">
                  <label class="form-label">Full Name</label>
                  <input type="text" id="setup-name" class="form-input" placeholder="Arjun Mehta" required value="Arjun Mehta">
                </div>
                <div class="form-group mb-4">
                  <label class="form-label">Work Email</label>
                  <input type="email" id="setup-email" class="form-input" placeholder="pm@forgedigital.com" required value="pm@forgedigital.com">
                </div>
                <div class="form-group mb-6">
                  <label class="form-label">Create Password</label>
                  <input type="password" id="setup-password" class="form-input" placeholder="••••••••" required value="password">
                </div>
                <button type="button" class="btn btn-primary w-full" onclick="AuthModule.goToStep(2)">Next Step</button>
              </div>
              
              <!-- Step 2: Org details -->
              <div id="onboarding-step-2" style="display: none;">
                <div class="form-group mb-4">
                  <label class="form-label">Organization Name</label>
                  <input type="text" id="setup-org" class="form-input" placeholder="Forge Digital" required value="Forge Digital">
                </div>
                <div class="form-group mb-4">
                  <label class="form-label">Timezone</label>
                  <select id="setup-timezone" class="form-select">
                    <option value="UTC+5:30" selected>India (UTC+5:30)</option>
                    <option value="UTC-5:00">Eastern Time (UTC-5:00)</option>
                    <option value="UTC+0:00">UTC / GMT</option>
                  </select>
                </div>
                <div class="form-group mb-6">
                  <label class="form-label">Repository Provider</label>
                  <select id="setup-repo" class="form-select">
                    <option value="github" selected>GitHub</option>
                    <option value="gitlab">GitLab</option>
                    <option value="bitbucket">Bitbucket</option>
                  </select>
                </div>
                <div class="flex gap-4">
                  <button type="button" class="btn btn-secondary w-full" onclick="AuthModule.goToStep(1)">Back</button>
                  <button type="button" class="btn btn-primary w-full" onclick="AuthModule.goToStep(3)">Next Step</button>
                </div>
              </div>
              
              <!-- Step 3: Billing plan selection -->
              <div id="onboarding-step-3" style="display: none;">
                <div class="form-group mb-6">
                  <label class="form-label">Select Plan</label>
                  <div class="grid grid-cols-2 gap-4 mt-2">
                    <label class="card card-interactive p-4 border flex flex-col justify-between cursor-pointer" style="border-color: var(--accent-primary);">
                      <input type="radio" name="setup-plan" value="professional" checked style="position: absolute; right: 12px; top: 12px;">
                      <div>
                        <div class="font-bold text-sm">Professional</div>
                        <div class="text-xs text-muted mt-1">Up to 50 users</div>
                      </div>
                      <div class="font-bold text-md mt-4">$49<span class="text-xs text-muted">/mo</span></div>
                    </label>
                    <label class="card card-interactive p-4 border flex flex-col justify-between cursor-pointer">
                      <input type="radio" name="setup-plan" value="enterprise" style="position: absolute; right: 12px; top: 12px;">
                      <div>
                        <div class="font-bold text-sm">Enterprise</div>
                        <div class="text-xs text-muted mt-1">Unlimited users</div>
                      </div>
                      <div class="font-bold text-md mt-4">$199<span class="text-xs text-muted">/mo</span></div>
                    </label>
                  </div>
                </div>
                
                <div class="flex gap-4">
                  <button type="button" class="btn btn-secondary w-full" onclick="AuthModule.goToStep(2)">Back</button>
                  <button type="submit" class="btn btn-primary w-full">Complete Setup</button>
                </div>
              </div>
            </form>
            
            <div class="auth-footer">
              Already have an account? <a href="#login" class="text-link">Sign In</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Go to step in onboarding wizard
  function goToStep(stepNum) {
    document.getElementById('onboarding-step-1').style.display = stepNum === 1 ? 'block' : 'none';
    document.getElementById('onboarding-step-2').style.display = stepNum === 2 ? 'block' : 'none';
    document.getElementById('onboarding-step-3').style.display = stepNum === 3 ? 'block' : 'none';

    document.getElementById('step-indicator-1').classList.toggle('active', stepNum === 1);
    document.getElementById('step-indicator-2').classList.toggle('active', stepNum === 2);
    document.getElementById('step-indicator-3').classList.toggle('active', stepNum === 3);
  }

  // Handle Login form submit
  function handleLogin(event) {
    event.preventDefault();
    loginEmail = document.getElementById('login-email').value;
    
    // Step 2: Show OTP form
    const authBox = document.getElementById('auth-box');
    authBox.innerHTML = `
      <h3 class="auth-title">Verify OTP</h3>
      <p class="auth-subtitle">A 6-digit code has been sent to your email</p>
      
      <form id="otp-form" onsubmit="AuthModule.handleOtpVerify(event)">
        <div class="form-group mb-6">
          <label class="form-label">6-Digit Verification Code</label>
          <input type="text" id="otp-code" class="form-input text-center text-lg letter-spacing-lg" placeholder="123456" maxlength="6" pattern="[0-9]{6}" required autofocus>
        </div>
        <button type="submit" class="btn btn-primary w-full">Verify & Sign In</button>
      </form>
      
      <div class="auth-footer">
        Didn't receive it? <a href="#" class="text-link" onclick="ForgeApp.showToast('OTP Sent', 'A new OTP has been sent to your email.', 'info')">Resend Code</a>
      </div>
    `;
  }

  // Handle OTP verification
  function handleOtpVerify(event) {
    event.preventDefault();
    const code = document.getElementById('otp-code').value.trim();
    
    // Accept any 6 digit OTP for simulation
    if (code.length === 6) {
      let user = null;
      const users = ForgeStore.get('users') || {};
      for (const u of Object.values(users)) {
        if (u.email.toLowerCase() === loginEmail.toLowerCase()) {
          user = u;
          break;
        }
      }
      
      if (!user) {
        user = Object.values(users).find(u => u.name === 'Arjun Mehta') || { id: 'user-1', name: 'Arjun Mehta', email: loginEmail };
      }

      // Find role map
      const roleUserMap = {
        'user-1': 'product-manager', 'user-2': 'super-admin', 'user-3': 'team-manager',
        'user-4': 'team-lead', 'user-5': 'developer', 'user-7': 'qa-engineer',
        'user-8': 'devops', 'user-9': 'legal-manager', 'user-10': 'finance-approver',
        'user-11': 'client-admin', 'user-12': 'client-stakeholder', 'user-13': 'client-technical-lead'
      };
      
      const role = roleUserMap[user.id] || 'product-manager';

      // Set auth state
      ForgeStore.set('auth', {
        isAuthenticated: true,
        currentUser: { id: user.id, name: user.name, email: user.email },
        currentRole: role,
        token: 'mock-jwt-token'
      });

      // Update UI components
      ForgeApp.buildSidebar();
      ForgeApp.buildRoleSwitcher();
      ForgeApp.updateUserDisplay();
      ForgeApp.updateProjectSelector();
      ForgeApp.updateNotificationCount();

      // Log audit entry
      ForgeStore.addAuditEntry('login', 'User', user.id, { email });

      ForgeApp.showToast('Access Granted', `Welcome back, ${user.name}!`, 'success');
      
      ForgeRouter.navigate('dashboard');
    } else {
      ForgeApp.showToast('Invalid Code', 'Please enter a valid 6-digit code.', 'error');
    }
  }

  // Handle Onboarding form submit (complete setup)
  function handleOnboardingNext(event) {
    event.preventDefault();
    const name = document.getElementById('setup-name').value;
    const email = document.getElementById('setup-email').value;
    const orgName = document.getElementById('setup-org').value;
    const timezone = document.getElementById('setup-timezone').value;
    const repoProvider = document.getElementById('setup-repo').value;
    const plan = document.querySelector('input[name="setup-plan"]:checked').value;

    const tenantId = ForgeStore.generateId('tenant');
    const userId = ForgeStore.generateId('user');

    const newTenant = {
      id: tenantId,
      name: orgName,
      logo: null,
      timezone: timezone,
      repoProvider: repoProvider,
      plan: plan
    };

    const newUser = {
      id: userId,
      tenantId: tenantId,
      name: name,
      email: email,
      roles: ['super-admin'],
      avatarClass: 'a2'
    };

    ForgeStore.set('tenant', newTenant);
    ForgeStore.set(`users.${userId}`, newUser);

    ForgeStore.set('auth', {
      isAuthenticated: true,
      currentUser: { id: userId, name: name, email: email },
      currentRole: 'super-admin',
      token: 'mock-jwt-token'
    });

    ForgeApp.buildSidebar();
    ForgeApp.buildRoleSwitcher();
    ForgeApp.updateUserDisplay();
    ForgeApp.updateProjectSelector();
    ForgeApp.updateNotificationCount();

    ForgeStore.addAuditEntry('onboard_organization', 'Tenant', tenantId, { orgName, ownerName: name });

    ForgeApp.showToast('Setup Complete', `Organization ${orgName} has been created!`, 'success');
    ForgeRouter.navigate('dashboard');
  }

  // Handle Logout
  function logout() {
    ForgeStore.set('auth', {
      isAuthenticated: false,
      currentUser: null,
      currentRole: 'product-manager',
      token: null
    });
    
    // Toggle auth layout mode on shell
    const shell = document.getElementById('app-shell');
    if (shell) shell.classList.add('auth-mode');

    ForgeApp.showToast('Logged Out', 'You have been successfully logged out.', 'info');
    ForgeRouter.navigate('login');
  }

  return {
    renderLogin,
    renderOnboarding,
    goToStep,
    handleLogin,
    handleOtpVerify,
    handleOnboardingNext,
    logout
  };
})();
