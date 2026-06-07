// ============================================================
// ForgeCollab — Forum Module
// ============================================================
const ForumModule = (() => {
  let activeThread = null;

  function render(container) {
    const threads = ForgeStore.get('threads') || {};
    const projectId = ForgeStore.get('currentProject');
    const projectThreads = Object.values(threads).filter(t => t.projectId === projectId);

    container.className = 'main-content';
    container.style.padding = '0';
    container.innerHTML = `
      <div class="forum-layout">
        <div class="forum-sidebar">
          <div class="forum-sidebar-header">
            <div class="flex items-center justify-between mb-3">
              <h3 style="font-size:var(--text-md);">Threads</h3>
              <button class="btn btn-primary btn-sm" onclick="ForumModule.createThread()">
                ${ForgeApp.icon('plus')} New
              </button>
            </div>
            <div class="search-input">
              ${ForgeApp.icons.search}
              <input type="text" placeholder="Search threads...">
            </div>
          </div>
          <div class="forum-list" id="forum-thread-list">
            ${projectThreads.map(t => `
              <div class="forum-thread-item ${activeThread === t.id ? 'active' : ''}" onclick="ForumModule.openThread('${t.id}')">
                <div class="flex items-center gap-2 mb-1">
                  <span class="badge ${t.visibility === 'shared' ? 'badge-amber' : 'badge-gray'}" style="font-size:9px; padding:1px 6px;">${t.visibility === 'shared' ? '🌐 Shared' : '🔒 Internal'}</span>
                  <span class="badge ${t.status === 'open' ? 'badge-green' : 'badge-gray'}" style="font-size:9px; padding:1px 6px;">${t.status}</span>
                </div>
                <div class="forum-thread-title">${t.title}</div>
                <div class="forum-thread-meta">
                  <span>${t.replyCount} replies</span>
                  <span>${ForgeApp.formatRelative(t.lastActivity)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="forum-main" id="forum-main">
          ${activeThread ? renderThread(activeThread) : `
            <div class="empty-state" style="height:100%;">
              ${ForgeApp.icons.forum}
              <h3>Select a thread</h3>
              <p class="text-sm text-tertiary">Choose a discussion from the left panel or create a new one.</p>
            </div>
          `}
        </div>
      </div>
    `;
    if (projectThreads.length > 0 && !activeThread) {
      openThread(projectThreads[0].id);
    }
  }

  function renderThread(threadId) {
    const thread = ForgeStore.get(`threads.${threadId}`);
    const messages = ForgeStore.get(`messages.${threadId}`) || [];
    if (!thread) return '';

    return `
      <div class="forum-main-header">
        <div>
          <h3 style="font-size:var(--text-md); margin-bottom:2px;">${thread.title}</h3>
          <div class="flex items-center gap-3">
            <span class="badge ${thread.visibility === 'shared' ? 'badge-amber' : 'badge-gray'}">${thread.visibility === 'shared' ? '🌐 Shared with client' : '🔒 Internal only'}</span>
            <span class="text-xs text-muted">Started ${ForgeApp.formatDate(thread.createdAt)}</span>
          </div>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-ghost btn-sm" onclick="ForgeApp.showToast('AI Rewrite', 'Select a message to rewrite with AI', 'info')">
            ${ForgeApp.icon('sparkles')} AI Rewrite
          </button>
        </div>
      </div>
      <div class="forum-messages" id="forum-messages">
        ${messages.map(msg => {
          const user = ForgeApp.getUser(msg.userId);
          return `
            <div class="forum-message animate-fade-in">
              ${ForgeApp.getUserAvatar(msg.userId)}
              <div class="forum-message-body">
                <div class="forum-message-header">
                  <span class="forum-message-author">${user.name}</span>
                  <span class="role-badge ${user.roles?.[0] || 'developer'}">${ForgeApp.roleNames[user.roles?.[0]] || 'User'}</span>
                  <span class="forum-message-time">${ForgeApp.formatDate(msg.createdAt)} at ${ForgeApp.formatTime(msg.createdAt)}</span>
                </div>
                <div class="forum-message-content">${msg.content}</div>
                <div class="forum-message-actions">
                  <button class="btn btn-ghost btn-sm">${ForgeApp.icon('chat')} Reply</button>
                  <button class="btn btn-ghost btn-sm">${ForgeApp.icon('sparkles')} AI Rewrite</button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="forum-compose">
        <div class="forum-compose-input">
          <textarea placeholder="Write a reply..." rows="1" id="forum-reply-input"></textarea>
          <div class="forum-compose-actions">
            <button class="btn btn-icon btn-ghost btn-sm">${ForgeApp.icons.paperclip}</button>
            <button class="btn btn-icon btn-primary btn-sm" onclick="ForumModule.sendReply('${threadId}')">${ForgeApp.icons.send}</button>
          </div>
        </div>
      </div>
    `;
  }

  function openThread(threadId) {
    activeThread = threadId;
    const main = document.getElementById('forum-main');
    if (main) main.innerHTML = renderThread(threadId);
    document.querySelectorAll('.forum-thread-item').forEach(el => el.classList.remove('active'));
    document.querySelector(`.forum-thread-item[onclick*="${threadId}"]`)?.classList.add('active');
  }

  function sendReply(threadId) {
    const input = document.getElementById('forum-reply-input');
    if (!input || !input.value.trim()) return;
    const user = ForgeStore.get('auth.currentUser');
    const messages = ForgeStore.get(`messages.${threadId}`) || [];
    messages.push({
      id: 'msg-' + Date.now(),
      threadId,
      userId: user.id,
      content: input.value.trim(),
      createdAt: new Date().toISOString()
    });
    ForgeStore.set(`messages.${threadId}`, messages);
    ForgeStore.addAuditEntry('replied', 'thread', threadId, { content: input.value.trim().substring(0, 50) });
    openThread(threadId);
    ForgeApp.showToast('Reply Sent', 'Your message has been posted', 'success');
  }

  function createThread() {
    ForgeApp.showModal('New Thread', `
      <div class="form-group">
        <label class="form-label">Title</label>
        <input type="text" class="form-input" id="new-thread-title" placeholder="Thread title...">
      </div>
      <div class="form-group">
        <label class="form-label">Visibility</label>
        <select class="form-select" id="new-thread-visibility">
          <option value="internal">🔒 Internal Only</option>
          <option value="shared">🌐 Shared with Client</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Initial Message</label>
        <textarea class="form-textarea" id="new-thread-content" placeholder="Start the discussion..."></textarea>
      </div>
    `, {
      footer: `
        <button class="btn btn-secondary" onclick="ForgeApp.closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="ForumModule.submitThread()">Create Thread</button>
      `
    });
  }

  function submitThread() {
    const title = document.getElementById('new-thread-title')?.value;
    const visibility = document.getElementById('new-thread-visibility')?.value;
    const content = document.getElementById('new-thread-content')?.value;
    if (!title || !content) return ForgeApp.showToast('Error', 'Please fill all fields', 'error');

    const threadId = ForgeStore.generateId('thread');
    const user = ForgeStore.get('auth.currentUser');
    ForgeStore.set(`threads.${threadId}`, {
      id: threadId, projectId: ForgeStore.get('currentProject'), title, visibility,
      createdBy: user.id, createdAt: new Date().toISOString(),
      lastActivity: new Date().toISOString(), replyCount: 1, status: 'open'
    });
    ForgeStore.set(`messages.${threadId}`, [{
      id: 'msg-' + Date.now(), threadId, userId: user.id, content, createdAt: new Date().toISOString()
    }]);
    ForgeStore.addAuditEntry('created', 'thread', threadId, { title });
    ForgeApp.closeModal();
    ForgeApp.showToast('Thread Created', title, 'success');
    activeThread = threadId;
    render(document.getElementById('main-content'));
  }

  return { render, openThread, sendReply, createThread, submitThread };
})();

// ============================================================
// ForgeCollab — Chat Module
// ============================================================
const ChatModule = (() => {
  let activeChannel = 'ch-1';

  function render(container) {
    const channels = ForgeStore.get('chatChannels') || {};
    const projectId = ForgeStore.get('currentProject');
    const projectChannels = Object.values(channels).filter(c => c.projectId === projectId);
    const internalChannels = projectChannels.filter(c => c.type === 'internal');
    const sharedChannels = projectChannels.filter(c => c.type === 'shared');

    container.style.padding = '0';
    container.innerHTML = `
      <div class="chat-layout">
        <div class="chat-channels">
          <div class="chat-channel-header">
            <h3 style="font-size:var(--text-md);">Channels</h3>
          </div>
          <div class="chat-channel-list">
            <div class="chat-channel-group-title">🌐 Shared</div>
            ${sharedChannels.map(c => `
              <div class="chat-channel-item ${activeChannel === c.id ? 'active' : ''}" onclick="ChatModule.openChannel('${c.id}')">
                <span class="hash">#</span> ${c.name}
              </div>
            `).join('')}
            <div class="chat-channel-group-title">🔒 Internal</div>
            ${internalChannels.map(c => `
              <div class="chat-channel-item ${activeChannel === c.id ? 'active' : ''}" onclick="ChatModule.openChannel('${c.id}')">
                <span class="hash">#</span> ${c.name}
              </div>
            `).join('')}
          </div>
        </div>
        <div class="chat-main">
          <div class="chat-header">
            <div class="chat-header-info">
              <span style="font-weight:700; color:var(--text-muted); margin-right:2px;">#</span>
              <span class="chat-header-name" id="chat-channel-name">${channels[activeChannel]?.name || 'general'}</span>
              <span class="badge ${channels[activeChannel]?.type === 'shared' ? 'badge-amber' : 'badge-gray'}" id="chat-channel-type">${channels[activeChannel]?.type || 'shared'}</span>
            </div>
          </div>
          <div class="chat-messages" id="chat-messages">
            ${renderMessages(activeChannel)}
          </div>
          <div class="chat-input-area">
            <div class="chat-input-box">
              <button class="btn btn-icon btn-ghost btn-sm">${ForgeApp.icons.paperclip}</button>
              <textarea placeholder="Type a message..." rows="1" id="chat-input"></textarea>
              <button class="btn btn-icon btn-primary btn-sm" onclick="ChatModule.sendMessage()">${ForgeApp.icons.send}</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderMessages(channelId) {
    const messages = ForgeStore.get(`chatMessages.${channelId}`) || [];
    return messages.map(msg => {
      const user = ForgeApp.getUser(msg.userId);
      return `
        <div class="chat-msg">
          ${ForgeApp.getUserAvatar(msg.userId)}
          <div class="chat-msg-content">
            <div class="chat-msg-name">${user.name} <span>${ForgeApp.formatRelative(msg.createdAt)}</span></div>
            <div class="chat-msg-text">${msg.content}</div>
            ${msg.reactions?.length ? `
              <div class="chat-msg-reactions">
                ${msg.reactions.map(r => `<span class="chat-reaction">${r.emoji} ${r.count}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }).join('') || '<div class="empty-state" style="height:100%;"><p class="text-tertiary">No messages yet. Start the conversation!</p></div>';
  }

  function openChannel(channelId) {
    activeChannel = channelId;
    const channel = ForgeStore.get(`chatChannels.${channelId}`);
    document.getElementById('chat-channel-name').textContent = channel?.name || '';
    const typeEl = document.getElementById('chat-channel-type');
    typeEl.textContent = channel?.type || '';
    typeEl.className = `badge ${channel?.type === 'shared' ? 'badge-amber' : 'badge-gray'}`;
    document.getElementById('chat-messages').innerHTML = renderMessages(channelId);
    document.querySelectorAll('.chat-channel-item').forEach(el => el.classList.remove('active'));
    document.querySelector(`.chat-channel-item[onclick*="${channelId}"]`)?.classList.add('active');
  }

  function sendMessage() {
    const input = document.getElementById('chat-input');
    if (!input || !input.value.trim()) return;
    const user = ForgeStore.get('auth.currentUser');
    const messages = ForgeStore.get(`chatMessages.${activeChannel}`) || [];
    messages.push({
      id: 'cm-' + Date.now(), channelId: activeChannel, userId: user.id,
      content: input.value.trim(), createdAt: new Date().toISOString(), reactions: []
    });
    ForgeStore.set(`chatMessages.${activeChannel}`, messages);
    input.value = '';
    document.getElementById('chat-messages').innerHTML = renderMessages(activeChannel);
    const msgContainer = document.getElementById('chat-messages');
    msgContainer.scrollTop = msgContainer.scrollHeight;
  }

  return { render, openChannel, sendMessage };
})();
