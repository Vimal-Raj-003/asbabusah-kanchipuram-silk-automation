let currentTab = 'automation';
let appState = null;
let recognition = null;
let isRecordingVoice = false;
let voiceLang = 'ta-IN';
let isSendingChat = false;
let currentProvider = 'chatgpt';
let activeDevelopingId = null;
let isLoadingMoreScroll = false;

const PROVIDER_META = {
  chatgpt: {
    label: 'ChatGPT',
    placeholder: 'Ask ChatGPT to analyze any business, city, or custom website requirement...'
  },
  claude: {
    label: 'Claude',
    placeholder: 'Ask Claude to analyze any business, city, or custom website requirement...'
  },
  antigravity: {
    label: 'Antigravity',
    placeholder: 'Ask Antigravity to analyze any business, city, or custom website requirement...'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('vims_rich_theme') || 'velvet';
  setPortalTheme(savedTheme);

  const inputEl = document.getElementById('ag-chat-input');
  if (inputEl) {
    inputEl.focus();
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendChatMessage(e);
      }
    });
  }

  document.addEventListener('click', (e) => {
    const wrap = document.querySelector('.sub-selector-wrap');
    const menu = document.getElementById('sub-dropdown-menu');
    if (wrap && menu && !wrap.contains(e.target)) {
      menu.classList.add('hidden');
    }
  });

  // Smooth Infinite Scroll Down: Only appends more businesses at the bottom when user scrolls down!
  window.addEventListener('scroll', () => {
    if (currentTab !== 'automation') return;
    if (!appState || !appState.activeAnalyzedRegion || isLoadingMoreScroll) return;

    const scrollBottom = window.innerHeight + window.scrollY;
    const docHeight = document.documentElement.offsetHeight;
    if (scrollBottom >= docHeight - 160) {
      loadMoreOnScroll(false);
    }
  });

  initVoiceRecognition();
  fetchState();

  // Only poll when on Email Outcome tab so Page 1 cards NEVER jump or re-render while user is reading/typing!
  setInterval(() => {
    if (currentTab === 'email-outcome' && !isSendingChat) {
      fetchState();
    }
  }, 5000);
});

function setPortalTheme(themeName) {
  document.body.setAttribute('data-theme', themeName);
  localStorage.setItem('vims_rich_theme', themeName);
  document.querySelectorAll('.theme-dot').forEach(btn => {
    btn.classList.toggle('active', btn.classList.contains(`dot-${themeName}`));
  });
}

function showLoading(title, subtitle, durationMs = 600) {
  const topBar = document.getElementById('top-loader-bar');
  const modal = document.getElementById('loading-modal');
  const titleEl = document.getElementById('loading-title');
  const subEl = document.getElementById('loading-sub');

  if (titleEl && title) titleEl.textContent = title;
  if (subEl && subtitle) subEl.textContent = subtitle;
  if (topBar) topBar.classList.remove('hidden');
  if (modal) modal.classList.remove('hidden');

  return new Promise(resolve => {
    setTimeout(() => {
      if (topBar) topBar.classList.add('hidden');
      if (modal) modal.classList.add('hidden');
      resolve();
    }, durationMs);
  });
}

function toggleSubDropdown(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('sub-dropdown-menu');
  if (menu) menu.classList.toggle('hidden');
}

async function selectSubscription(providerId, e) {
  if (e) e.stopPropagation();
  currentProvider = providerId;
  updateProviderUI();

  const menu = document.getElementById('sub-dropdown-menu');
  if (menu) menu.classList.add('hidden');

  try {
    await fetch('/api/select-provider', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider: providerId })
    });
  } catch (err) {
    console.error('Provider switch error:', err);
  }

  const inputEl = document.getElementById('ag-chat-input');
  if (inputEl) inputEl.focus();
}

function updateProviderUI() {
  const meta = PROVIDER_META[currentProvider] || PROVIDER_META.chatgpt;
  const labelEl = document.getElementById('current-sub-label');
  const inputEl = document.getElementById('ag-chat-input');
  const sideSubEl = document.getElementById('sidebar-active-sub');

  if (labelEl) labelEl.textContent = meta.label;
  if (inputEl && !isRecordingVoice) inputEl.placeholder = meta.placeholder;
  if (sideSubEl) sideSubEl.textContent = `${meta.label} • Automation`;

  ['chatgpt', 'claude', 'antigravity'].forEach(id => {
    const opt = document.getElementById(`sub-opt-${id}`);
    if (opt) opt.classList.toggle('active', id === currentProvider);
  });
}

async function handleAnalyzeClick() {
  try {
    await fetch('/api/analyze-action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'OPEN_ANALYZE' })
    });
    await fetchState();
  } catch (err) {
    console.error('Analyze click error:', err);
  }
}

async function selectAnalyzeRegion(regionCode) {
  const label = regionCode === 'TN' ? 'Tamil Nadu (All Businesses)' : 'United States (All Businesses)';
  const loaderPromise = showLoading(
    `Analyzing Businesses in ${label}...`,
    'Finding long-running, high-traffic businesses with outdated websites or no website yet...',
    500
  );
  try {
    await fetch('/api/analyze-action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: regionCode })
    });
    await loaderPromise;
    await fetchState();
  } catch (err) {
    console.error('Select analyze region error:', err);
  }
}

async function filterByWebsiteStatus(statusFilter) {
  try {
    await fetch('/api/analyze-action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'FILTER_STATUS', statusFilter })
    });
    await fetchState();
  } catch (err) {
    console.error('Filter status error:', err);
  }
}

// Appends more unique businesses at the bottom when scrolling down — NEVER alters existing cards above!
async function loadMoreOnScroll(showSpinner = false) {
  if (isLoadingMoreScroll) return;
  isLoadingMoreScroll = true;

  const statusText = document.getElementById('scroll-status-text');
  if (statusText) statusText.textContent = '⏳ Loading 12 more businesses below...';

  if (showSpinner) {
    showLoading('Loading More Businesses Below...', 'Keeping your current list in place and appending new businesses below...', 350);
  }

  try {
    await fetch('/api/analyze-action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'SCROLL_MORE' })
    });
    await fetchState();
  } catch (err) {
    console.error('Scroll more error:', err);
  } finally {
    if (statusText) statusText.textContent = '↓ Scroll down to automatically load more businesses...';
    setTimeout(() => {
      isLoadingMoreScroll = false;
    }, 350);
  }
}

// Reel-Style "Modify & Generate Website" Action
async function generateWebsiteWithModify(leadId, regenerateTheme = false) {
  activeDevelopingId = leadId;
  const modifyInput = document.getElementById(`modify-input-${leadId}`) || document.getElementById('stage-modify-input');
  const customInstruction = modifyInput ? modifyInput.value.trim() : '';

  const loaderPromise = showLoading(
    regenerateTheme
      ? 'Modifying Website Logo Color & 2026 Layout...'
      : 'Step-by-Step 2026 Website Generation Running...',
    'Step 1: Analyzing business → Step 2: Matching brand logo & color → Step 3: Building 2026 UI → Step 4: Hosting preview...',
    700
  );

  try {
    await fetch('/api/develop-one', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: leadId, regenerateTheme, customInstruction })
    });
    await loaderPromise;
    await fetchState();
    switchTab('website-develop');
  } catch (err) {
    console.error('Generate website error:', err);
  }
}

// Final "OK" Button: Pushes, Hosts, Deploys & Automatically Shares Positive Pitch Email to Client!
async function confirmDeployAndAutoEmail(leadId) {
  const subEl = document.getElementById('short-subdomain-input');
  const codeEl = document.getElementById('deploy-code-input');
  const pitchEl = document.getElementById('positive-pitch-textarea');
  const shortSubdomain = subEl ? subEl.value.trim() : '';
  const deployCodeCommand = codeEl ? codeEl.value.trim() : '';
  const customEmailBody = pitchEl ? pitchEl.value.trim() : '';

  const loaderPromise = showLoading(
    `Deploying to ${shortSubdomain || 'subdomain'}.vimsenterprise.com (194.164.148.104)...`,
    'Mapping Vercel DNS A-Record to 194.164.148.104 (TTL 60), hosting on VPS & sending client email...',
    650
  );

  try {
    const res = await fetch('/api/git-push-deploy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: leadId,
        shortSubdomain,
        deployCodeCommand,
        customEmailBody
      })
    });
    const data = await res.json();
    await loaderPromise;
    if (data.ok) {
      showMailToast(data.notification);
      await fetchState();
    }
  } catch (err) {
    console.error('Deploy and email error:', err);
  }
}

function focusSearchInput(e) {
  if (e && (e.target.tagName === 'BUTTON' || e.target.closest('button'))) return;
  const inputEl = document.getElementById('ag-chat-input');
  if (inputEl) inputEl.focus();
}

function switchTab(tabName) {
  currentTab = tabName;

  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
  const navBtn = document.getElementById(`nav-${tabName}`);
  if (navBtn) navBtn.classList.add('active');

  document.getElementById('page-automation').classList.toggle('hidden', tabName !== 'automation');
  document.getElementById('page-website-develop').classList.toggle('hidden', tabName !== 'website-develop');
  document.getElementById('page-email-outcome').classList.toggle('hidden', tabName !== 'email-outcome');

  fetchState();
  if (tabName === 'automation') {
    const inputEl = document.getElementById('ag-chat-input');
    if (inputEl) inputEl.focus();
  }
}

async function fetchState() {
  try {
    const res = await fetch(`/api/state?_t=${Date.now()}`);
    appState = await res.json();
    if (appState && appState.selectedProvider) {
      currentProvider = appState.selectedProvider;
      updateProviderUI();
    }
    renderAll();
  } catch (err) {
    console.error('Failed to fetch state:', err);
  }
}

function renderAll() {
  if (!appState) return;
  renderAnalyzeControls();
  renderChatStream();
  renderDiscoveredLeads();
  renderWebsiteDevelopPage();
  renderEmailOutcomePage();
}

function renderAnalyzeControls() {
  const choicesEl = document.getElementById('analyze-region-choices');
  const promptBoxEl = document.getElementById('analyze-prompt-box');
  const statusTabsEl = document.getElementById('website-status-tabs');
  const scrollFooterEl = document.getElementById('infinite-scroll-footer');
  const tnBtn = document.getElementById('filter-TN');
  const usBtn = document.getElementById('filter-US');

  const menuOpen = !!appState.analyzeMenuOpen;
  const activeRegion = appState.activeAnalyzedRegion;
  const activeFilter = appState.activeWebsiteFilter || 'ALL';
  const c = appState.counts || {};

  if (choicesEl) choicesEl.classList.toggle('hidden', !menuOpen);
  if (promptBoxEl) promptBoxEl.classList.toggle('hidden', !(menuOpen && !activeRegion));
  if (scrollFooterEl) scrollFooterEl.classList.toggle('hidden', !activeRegion);

  if (statusTabsEl) {
    statusTabsEl.classList.toggle('hidden', !activeRegion);
    const allCountEl = document.getElementById('count-status-all');
    const oldCountEl = document.getElementById('count-status-old');
    const noneCountEl = document.getElementById('count-status-none');
    if (allCountEl) allCountEl.textContent = c.regionTotal || 0;
    if (oldCountEl) oldCountEl.textContent = c.regionOldWebsiteCount || 0;
    if (noneCountEl) noneCountEl.textContent = c.regionNoWebsiteCount || 0;

    statusTabsEl.querySelectorAll('.cat-chip').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.status === activeFilter);
    });
  }

  if (tnBtn) tnBtn.classList.toggle('active', activeRegion === 'TN');
  if (usBtn) usBtn.classList.toggle('active', activeRegion === 'US');
}

function renderChatStream() {
  const streamEl = document.getElementById('chat-stream');
  if (!streamEl) return;

  const history = appState.chatHistory || [];
  streamEl.innerHTML = history
    .map(item => `<div class="chat-bubble ${item.role === 'user' ? 'user' : 'ai'}">${escapeHtml(String(item.text || '').trim())}</div>`)
    .join('');
}

function renderDiscoveredLeads() {
  const summaryEl = document.getElementById('analyzed-summary-bar');
  const gridEl = document.getElementById('discovered-leads-grid');
  if (!gridEl || !summaryEl) return;

  const leads = appState.leads || [];
  const activeRegion = appState.activeAnalyzedRegion;

  if (!activeRegion) {
    summaryEl.classList.add('hidden');
    gridEl.innerHTML = '';
    return;
  }

  const regionTitle = activeRegion === 'TN' ? 'Tamil Nadu' : 'United States (US)';
  summaryEl.classList.remove('hidden');
  summaryEl.innerHTML = `
    <span>🔍 Analyzed Region: <strong>${regionTitle}</strong> — Showing <strong>${leads.length}</strong> Businesses (Cards stay fixed while reading • Scroll down for more)</span>
    <button type="button" class="scan-more-btn" onclick="loadMoreOnScroll(true)">+ Load 12 More Below</button>
  `;

  gridEl.innerHTML = leads.map((l, idx) => `
    <div class="lead-mini-card">
      <div class="lead-card-top">
        <div>
          <div class="lead-mini-region">#${idx + 1} • ${escapeHtml(l.city)}</div>
          <div class="lead-mini-title">${escapeHtml(l.businessName)}</div>
          <div class="lead-mini-category">${escapeHtml(l.category)} • <strong>${escapeHtml(l.businessStrength)}</strong></div>
        </div>
        <span class="lead-years-badge">${escapeHtml(l.yearsRunning)}</span>
      </div>

      <div style="background:#f3e8ff;border:1px solid #d8b4fe;color:#4c1d95;padding:4px 8px;border-radius:6px;font-size:0.68rem;font-weight:800;">
        💰 ${escapeHtml(l.dealValue || 'High-Ticket Buyer • Strong Brand Presence')}
      </div>

      <div class="lead-analysis-box">
        <span class="lead-analysis-label">${l.hasWebsite ? 'Outdated Website Flaw (' + escapeHtml(l.oldWebsiteUrl) + '):' : 'No Active Website Yet:'}</span>
        ${escapeHtml(l.websiteAgeAndFlaws)}
      </div>

      <div class="lead-contact-row">
        <span class="lead-contact-pill"><strong>MD/Director Email:</strong> ${escapeHtml(l.email)}</span>
        <span class="lead-contact-pill"><strong>Phone:</strong> ${escapeHtml(l.phone)}</span>
      </div>

      <div class="card-modify-row">
        <input
          type="text"
          id="modify-input-${l.id}"
          class="card-modify-input"
          placeholder="Optional: Modify style / note..."
          value="${escapeHtml(l.customInstruction || '')}"
        />
        ${
          l.websiteDeveloped
            ? `<button type="button" class="develop-lead-btn" style="background:#b87a44;" onclick="activeDevelopingId='${l.id}';switchTab('website-develop')">✓ Generated (View Steps →)</button>`
            : `<button type="button" class="develop-lead-btn" onclick="generateWebsiteWithModify('${l.id}')">⚡ Generate Website</button>`
        }
      </div>
    </div>
  `).join('');
}

function renderWebsiteDevelopPage() {
  const c = appState.counts;
  document.getElementById('dev-stat-websites').textContent = c.websitesDevelopedToday;
  document.getElementById('dev-stat-businesses').textContent = c.businessesCoveredToday;
  document.getElementById('dev-stat-emailed').textContent = c.approvedAndEmailed;

  const area = document.getElementById('develop-review-area');
  const developed = (appState.allLeads || []).filter(l => l.websiteDeveloped);

  if (developed.length === 0) {
    area.innerHTML = `<p class="empty-msg">No websites generated yet. Click "⚡ Generate Website" on any business in AI Automation to see the live step-by-step generation and preview.</p>`;
    return;
  }

  const activeLead = developed.find(l => l.id === activeDevelopingId) || developed.find(l => !l.approvedOk) || developed[developed.length - 1];
  const steps = activeLead.pipelineSteps || [];
  const pitchBody = activeLead.emailPitch ? activeLead.emailPitch.body : '';

  area.innerHTML = `
    <div class="reel-split-layout">
      <!-- LEFT SIDE: Live Step-by-Step Generation Tracker (Reel-Style) -->
      <aside class="reel-steps-sidebar">
        <div class="reel-steps-header">⚡ Generation Pipeline Steps</div>
        ${steps.map(st => `
          <div class="reel-step-item ${escapeHtml(st.status)}">
            <div class="step-badge-circle">${st.status === 'done' ? '✓' : st.step}</div>
            <div>
              <div class="step-text-title">Step ${st.step}: ${escapeHtml(st.title)}</div>
              <div class="step-text-desc">${escapeHtml(st.detail)}</div>
            </div>
          </div>
        `).join('')}
      </aside>

      <!-- RIGHT MAIN STAGE: Generated Website Preview + Modify + Host/Deploy Code + Positive Email + OK Share -->
      <div class="reel-main-stage">
        <!-- Top Bar: Business Info + Modify/Regenerate + Hosted Subdomain URL -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;background:#fdfaf7;border:1px solid #eadfd5;padding:10px 13px;border-radius:9px;">
          <div>
            <strong style="font-size:0.88rem;color:#181124;">${escapeHtml(activeLead.businessName)} (${escapeHtml(activeLead.city)})</strong>
            <div style="font-size:0.72rem;color:#5b4d6d;">
              🌐 Target Subdomain: <strong style="color:#5b21b6;">${escapeHtml(activeLead.deployedLiveUrl)}</strong>
              &nbsp;|&nbsp; <a href="${escapeHtml(activeLead.localPreviewUrl || activeLead.previewUrl)}" target="_blank" style="color:#a36336;font-weight:800;">Open Full Tab Preview ↗</a>
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <input
              type="text"
              id="stage-modify-input"
              class="card-modify-input"
              style="width:185px;"
              placeholder="Modify design / colors..."
              value="${escapeHtml(activeLead.customInstruction || '')}"
            />
            <button type="button" class="develop-lead-btn" onclick="generateWebsiteWithModify('${activeLead.id}', true)">
              🔄 Modify &amp; Regenerate
            </button>
          </div>
        </div>

        <!-- Live Generated 2026 Website Preview -->
        <iframe
          src="${activeLead.previewUrl}?v=${activeLead.themeVariant || 0}_${Date.now()}"
          style="width:100%;height:370px;border:1.5px solid #eadfd5;border-radius:10px;background:#ffffff;"
          title="Generated 2026 Website Preview"
        ></iframe>

        <!-- Step 4: Vercel Subdomain DNS (vimsenterprise.com -> 194.164.148.104) + Step 5: Positive Client Email -->
        <div class="deploy-and-email-card">
          <div style="background:#160f26;color:#faf7f4;border:1px solid #c88a55;border-radius:8px;padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <span style="font-size:0.74rem;font-weight:800;color:#f6e3ce;">
                🌐 Step 4 — Vercel Subdomain DNS (<code style="color:#d4a373;">vimsenterprise.com</code> ONLY) &amp; Hostinger VPS (<code style="color:#d4a373;">194.164.148.104</code>)
              </span>
              <a href="https://vercel.com/vimss-projects/~/domains/vimsenterprise.com" target="_blank" style="font-size:0.69rem;color:#e9d5ff;font-weight:700;text-decoration:underline;">
                Open Vercel DNS Page (vimsenterprise.com) ↗
              </a>
            </div>

            <div style="display:grid;grid-template-columns:1.2fr 0.5fr 1fr 0.4fr;gap:8px;align-items:center;">
              <div>
                <div style="font-size:0.64rem;color:#cbbdd8;margin-bottom:2px;">Name (Short Subdomain)</div>
                <div style="display:flex;align-items:center;gap:4px;">
                  <input
                    type="text"
                    id="short-subdomain-input"
                    value="${escapeHtml(activeLead.shortSubdomain || '')}"
                    style="width:100%;background:#ffffff;color:#181124;border:1px solid #d4a373;border-radius:5px;padding:4px 7px;font-weight:800;font-size:0.73rem;"
                  />
                  <span style="font-size:0.68rem;color:#d4a373;font-weight:700;">.vimsenterprise.com</span>
                </div>
              </div>
              <div>
                <div style="font-size:0.64rem;color:#cbbdd8;margin-bottom:2px;">Type</div>
                <div style="background:rgba(255,255,255,0.1);padding:4px 8px;border-radius:5px;font-weight:800;font-size:0.73rem;">A</div>
              </div>
              <div>
                <div style="font-size:0.64rem;color:#cbbdd8;margin-bottom:2px;">Value (Hostinger VPS IP)</div>
                <div style="background:rgba(255,255,255,0.1);padding:4px 8px;border-radius:5px;font-family:monospace;font-weight:800;font-size:0.73rem;color:#f6e3ce;">194.164.148.104</div>
              </div>
              <div>
                <div style="font-size:0.64rem;color:#cbbdd8;margin-bottom:2px;">TTL</div>
                <div style="background:rgba(255,255,255,0.1);padding:4px 8px;border-radius:5px;font-weight:800;font-size:0.73rem;">60</div>
              </div>
            </div>

            <input
              type="text"
              id="deploy-code-input"
              class="code-command-input"
              value="${escapeHtml(activeLead.deployCodeCommand || '')}"
            />
          </div>

          <div>
            <label class="code-input-label">
              ✉️ Step 5 — Positive Email Message to Client (${escapeHtml(activeLead.email)} • ${activeLead.hasWebsite ? 'Tailored for Outdated Website Upgrade' : 'Tailored for Business Without Website'}):
            </label>
            <textarea id="positive-pitch-textarea" class="pitch-textarea">${escapeHtml(pitchBody)}</textarea>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <span style="font-size:0.73rem;color:#5b4d6d;font-weight:600;">
              Clicking <strong>OK</strong> will push &amp; deploy the hosted website and automatically send this positive email to <strong>${escapeHtml(activeLead.email)}</strong>.
            </span>
            ${
              activeLead.approvedOk
                ? `<span style="background:#f3e8ff;border:1px solid #d8b4fe;color:#2e1065;padding:8px 14px;border-radius:7px;font-weight:800;font-size:0.76rem;">✓ OK Approved — Hosted &amp; Shared to Client Email</span>`
                : `<button type="button" class="btn-git-push" onclick="confirmDeployAndAutoEmail('${activeLead.id}')">
                    ✅ OK — Push, Host, Deploy &amp; Share to Client Email
                  </button>`
            }
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderEmailOutcomePage() {
  const c = appState.counts;
  document.getElementById('out-stat-sent').textContent = c.emailsSent;
  document.getElementById('out-stat-viewed').textContent = c.clientsViewed;
  document.getElementById('out-stat-replied').textContent = c.clientsReplied;

  const tbody = document.getElementById('outcome-table-body');
  const emailed = (appState.allLeads || []).filter(l => l.emailStatus !== 'not_sent');

  if (emailed.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">No emails sent yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = emailed.map(l => `
    <tr>
      <td>
        <strong>${escapeHtml(l.businessName)}</strong><br/>
        <a href="${escapeHtml(l.deployedLiveUrl)}" target="_blank" style="font-size:0.7rem;color:#5b21b6;font-weight:700;">🌐 ${escapeHtml(l.deployedLiveUrl)} ↗</a>
      </td>
      <td>${escapeHtml(l.email)}<br/><span style="font-size:0.68rem;color:#6b5b7b;">${escapeHtml(l.phone)}</span></td>
      <td>✓ Sent (${escapeHtml(l.emailSentAt || '')})</td>
      <td>${l.emailStatus === 'viewed' || l.emailStatus === 'replied' ? `👁️ Viewed (${escapeHtml(l.emailViewedAt || '')})` : 'Pending'}</td>
      <td>${l.emailStatus === 'replied' ? `💬 Replied: "${escapeHtml(l.clientReplyText || '')}"` : 'Pending'}</td>
    </tr>
  `).join('');
}

async function sendChatMessage(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  if (isSendingChat) return;

  if (isRecordingVoice && recognition) {
    try { recognition.stop(); } catch (err) {}
  }

  const inputEl = document.getElementById('ag-chat-input');
  const sendBtn = document.getElementById('ag-send-btn');
  const message = inputEl ? inputEl.value.trim() : '';
  if (!message) {
    if (inputEl) inputEl.focus();
    return;
  }

  if (inputEl) inputEl.value = '';
  isSendingChat = true;
  if (sendBtn) sendBtn.disabled = true;

  const loaderPromise = showLoading(
    'Analyzing & Appending Matching Businesses...',
    `Processing "${message}"...`,
    450
  );

  try {
    await fetch('/api/chat-command', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        provider: currentProvider
      })
    });
    await loaderPromise;
  } catch (err) {
    console.error('Chat error:', err);
  } finally {
    isSendingChat = false;
    if (sendBtn) sendBtn.disabled = false;
    await fetchState();
    if (inputEl) inputEl.focus();
  }
}

function toggleVoiceLanguage(e) {
  if (e) e.stopPropagation();
  voiceLang = voiceLang === 'ta-IN' ? 'en-US' : 'ta-IN';
  const langBtn = document.getElementById('voice-lang-btn');
  if (langBtn) {
    langBtn.textContent = voiceLang === 'ta-IN' ? 'தமிழ்' : 'EN';
  }
  if (recognition) {
    recognition.lang = voiceLang;
  }
}

function initVoiceRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return;

  recognition = new SpeechRecognition();
  recognition.lang = voiceLang;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  let baseTextBeforeSpeech = '';

  recognition.onstart = () => {
    isRecordingVoice = true;
    const micBtn = document.getElementById('voice-mic-btn');
    const inputEl = document.getElementById('ag-chat-input');
    baseTextBeforeSpeech = inputEl && inputEl.value.trim() ? inputEl.value.trim() + ' ' : '';
    if (micBtn) micBtn.classList.add('recording');
    if (inputEl) {
      inputEl.placeholder = voiceLang === 'ta-IN'
        ? 'தமிழில் பேசுங்கள் (Types here — press Enter to send)...'
        : 'Speak now (Types here — press Enter to send)...';
      inputEl.focus();
    }
  };

  recognition.onresult = (event) => {
    let spoken = '';
    for (let i = 0; i < event.results.length; ++i) {
      spoken += event.results[i][0].transcript;
    }

    const inputEl = document.getElementById('ag-chat-input');
    if (inputEl) {
      inputEl.value = (baseTextBeforeSpeech + spoken).trimStart();
      inputEl.focus();
      inputEl.setSelectionRange(inputEl.value.length, inputEl.value.length);
    }
  };

  recognition.onerror = () => stopVoiceUI();
  recognition.onend = () => stopVoiceUI();
}

function toggleVoiceInput(e) {
  if (e) e.stopPropagation();
  const inputEl = document.getElementById('ag-chat-input');
  if (!recognition) {
    if (inputEl) inputEl.focus();
    return;
  }
  if (isRecordingVoice) {
    recognition.stop();
  } else {
    recognition.lang = voiceLang;
    try {
      recognition.start();
    } catch (err) {
      console.error('Voice start error:', err);
    }
  }
}

function stopVoiceUI() {
  isRecordingVoice = false;
  const micBtn = document.getElementById('voice-mic-btn');
  const inputEl = document.getElementById('ag-chat-input');
  const meta = PROVIDER_META[currentProvider] || PROVIDER_META.chatgpt;
  if (micBtn) micBtn.classList.remove('recording');
  if (inputEl) {
    inputEl.placeholder = meta.placeholder;
    inputEl.focus();
  }
}

let toastTimer = null;
function showMailToast(text) {
  const toastEl = document.getElementById('mail-toast');
  const textEl = document.getElementById('mail-toast-text');
  if (!toastEl || !textEl) return;

  textEl.textContent = text;
  toastEl.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 5000);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
