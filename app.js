// CareerPulse — Interactive Job Board & Company Hiring Portal

const INITIAL_JOBS = [
  {
    id: 'job-1',
    title: 'Customer Support Specialist (Remote)',
    company: 'NorthStar Commerce',
    initials: 'NC',
    color: '#0d9488',
    location: 'Remote (Worldwide)',
    type: 'Full-Time',
    level: 'Entry Level',
    category: 'Customer Support',
    salary: '$38,000 – $48,000 / yr',
    salaryMin: 38000,
    posted: '2 hours ago',
    isNew: true,
    verified: true,
    description: 'Help everyday customers track orders, resolve billing questions, and feel heard via live chat and email. Full paid training provided.'
  },
  {
    id: 'job-2',
    title: 'Operations & Logistics Coordinator',
    company: 'SwiftRoute Delivery',
    initials: 'SR',
    color: '#1e293b',
    location: 'Austin, TX (Hybrid)',
    type: 'Full-Time',
    level: 'Mid Level',
    category: 'Operations',
    salary: '$52,000 – $64,000 / yr',
    salaryMin: 52000,
    posted: '5 hours ago',
    isNew: true,
    verified: true,
    description: 'Coordinate daily dispatch schedules, communicate with local drivers, and keep regional warehouse deliveries running on time.'
  },
  {
    id: 'job-3',
    title: 'Junior Frontend Web Developer',
    company: 'BrightPixel Studio',
    initials: 'BP',
    color: '#0369a1',
    location: 'Remote (US / EU)',
    type: 'Full-Time',
    level: 'Entry Level',
    category: 'Tech & IT',
    salary: '$65,000 – $82,000 / yr',
    salaryMin: 65000,
    posted: '1 day ago',
    isNew: false,
    verified: true,
    description: 'Build clean, fast landing pages and accessible web interfaces using HTML, CSS, and JavaScript alongside our senior engineering team.'
  },
  {
    id: 'job-4',
    title: 'Part-Time Virtual Executive Assistant',
    company: 'HarborHealth Clinic',
    initials: 'HH',
    color: '#0f766e',
    location: 'Remote',
    type: 'Part-Time',
    level: 'Entry Level',
    category: 'Admin & Office',
    salary: '$22 – $28 / hr',
    salaryMin: 42000,
    posted: '1 day ago',
    isNew: false,
    verified: true,
    description: 'Manage appointment calendars, organize patient intake spreadsheets, and draft polite follow-up emails from home (20 hrs/week).'
  },
  {
    id: 'job-5',
    title: 'Account Executive — Local Business Partnerships',
    company: 'CityPulse Media',
    initials: 'CP',
    color: '#b45309',
    location: 'Chicago, IL',
    type: 'Full-Time',
    level: 'Mid Level',
    category: 'Sales',
    salary: '$58,000 + Commission',
    salaryMin: 58000,
    posted: '2 days ago',
    isNew: false,
    verified: true,
    description: 'Partner with neighborhood restaurants, gyms, and retail shops to launch local advertising campaigns. Base salary plus uncapped commission.'
  },
  {
    id: 'job-6',
    title: 'Brand & Social Media Designer',
    company: 'GreenLeaf Goods',
    initials: 'GL',
    color: '#15803d',
    location: 'Remote',
    type: 'Contract',
    level: 'Mid Level',
    category: 'Design',
    salary: '$45,000 – $56,000 / yr',
    salaryMin: 45000,
    posted: '3 days ago',
    isNew: false,
    verified: true,
    description: 'Create engaging social graphics, email headers, and product packaging visuals for our eco-friendly household brand.'
  },
  {
    id: 'job-7',
    title: 'Data Entry & Quality Assurance Clerk',
    company: 'VeriLedger Financial',
    initials: 'VL',
    color: '#334155',
    location: 'Remote',
    type: 'Part-Time',
    level: 'Entry Level',
    category: 'Admin & Office',
    salary: '$20 – $24 / hr',
    salaryMin: 40000,
    posted: '4 days ago',
    isNew: false,
    verified: true,
    description: 'Review digital invoices for accuracy, update client records, and flag discrepancies. Flexible daytime or evening hours.'
  }
];

let jobs = [...INITIAL_JOBS];
const appliedJobIds = new Set();

let currentFilter = 'all';
let currentSort = 'newest';
let searchKeyword = '';
let searchLocation = '';
let activeJobForApply = null;

// DOM Elements
const jobsListEl = document.getElementById('jobs-list');
const jobCountEl = document.getElementById('job-count-label');
const searchForm = document.getElementById('hero-search-form');
const keywordInput = document.getElementById('search-keyword');
const locationInput = document.getElementById('search-location');
const sortSelect = document.getElementById('sort-select');
const filterTabs = document.querySelectorAll('.filter-tab');
const quickTags = document.querySelectorAll('.tag-pill');

// Modals
const applyModal = document.getElementById('apply-modal');
const applyForm = document.getElementById('apply-form');
const applyJobTitleEl = document.getElementById('apply-job-title');
const applyCompanyEl = document.getElementById('apply-company-name');

const postJobModal = document.getElementById('post-job-modal');
const postJobForm = document.getElementById('post-job-form');

const toastEl = document.getElementById('toast');

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3400);
}

function getFilteredJobs() {
  let result = jobs.filter((job) => {
    const matchesKeyword =
      !searchKeyword ||
      job.title.toLowerCase().includes(searchKeyword) ||
      job.company.toLowerCase().includes(searchKeyword) ||
      job.category.toLowerCase().includes(searchKeyword) ||
      job.description.toLowerCase().includes(searchKeyword);

    const matchesLocation =
      !searchLocation ||
      job.location.toLowerCase().includes(searchLocation);

    let matchesTab = true;
    if (currentFilter === 'remote') {
      matchesTab = job.location.toLowerCase().includes('remote');
    } else if (currentFilter === 'full-time') {
      matchesTab = job.type === 'Full-Time';
    } else if (currentFilter === 'part-time') {
      matchesTab = job.type === 'Part-Time';
    } else if (currentFilter === 'entry') {
      matchesTab = job.level === 'Entry Level';
    }

    return matchesKeyword && matchesLocation && matchesTab;
  });

  if (currentSort === 'salary') {
    result.sort((a, b) => b.salaryMin - a.salaryMin);
  }

  return result;
}

function createJobCardHTML(job) {
  const isApplied = appliedJobIds.has(job.id);
  return `
    <article class="job-card" data-job-id="${job.id}">
      <div class="job-card-top">
        <div class="job-company-row">
          <div class="company-avatar" style="background-color: ${job.color};">${job.initials}</div>
          <div>
            <h3 class="job-title">${escapeHTML(job.title)}</h3>
            <div class="company-meta">
              <span>${escapeHTML(job.company)}</span>
              ${job.verified ? '<span class="verified-dot">✓ Verified Employer</span>' : ''}
              <span>• ${escapeHTML(job.location)}</span>
            </div>
          </div>
        </div>
        <div class="job-salary">${escapeHTML(job.salary)}</div>
      </div>

      <p class="job-desc">${escapeHTML(job.description)}</p>

      <div class="job-card-bottom">
        <div class="job-badges">
          ${job.isNew ? '<span class="job-badge new">New</span>' : ''}
          <span class="job-badge">${escapeHTML(job.type)}</span>
          <span class="job-badge">${escapeHTML(job.level)}</span>
          <span class="job-badge">${escapeHTML(job.category)}</span>
          <span class="job-badge">${escapeHTML(job.posted)}</span>
        </div>
        <button
          type="button"
          class="btn btn-sm ${isApplied ? 'btn-applied' : 'btn-primary'}"
          data-apply-id="${job.id}"
          ${isApplied ? 'disabled' : ''}
        >
          ${isApplied ? '✓ Applied' : 'Apply Now'}
        </button>
      </div>
    </article>
  `;
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function renderJobs() {
  const filtered = getFilteredJobs();
  jobCountEl.textContent = `${filtered.length} open ${filtered.length === 1 ? 'position' : 'positions'}`;

  if (filtered.length === 0) {
    jobsListEl.innerHTML = `
      <div class="empty-state">
        <h3>No matching jobs found</h3>
        <p style="margin: 8px 0 16px;">Try clearing your search filters or browse all open positions.</p>
        <button type="button" class="btn btn-secondary btn-sm" id="reset-filters-btn">Reset Filters</button>
      </div>
    `;
    const resetBtn = document.getElementById('reset-filters-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        searchKeyword = '';
        searchLocation = '';
        currentFilter = 'all';
        keywordInput.value = '';
        locationInput.value = '';
        filterTabs.forEach((t) => t.classList.toggle('active', t.dataset.filter === 'all'));
        quickTags.forEach((t) => t.classList.remove('active'));
        renderJobs();
      });
    }
    return;
  }

  // Insert Native Banner Ad slot after the 2nd job, and Smartlink Card after the 4th job
  let html = '';
  filtered.forEach((job, index) => {
    html += createJobCardHTML(job);

    if (index === 1) {
      html += `
        <!-- ADSTERRA: NATIVE BANNER START -->
        <div class="ad-native-card" aria-label="Sponsored Native Ad">
          <div class="ad-native-header">
            <span class="sponsored-badge">Sponsored • Native Banner</span>
            <span class="ad-slot-sub">Adsterra Native Banner Container</span>
          </div>
          <div id="adsterra-native-banner" class="ad-slot" style="min-height: 120px; width: 100%; padding: 16px;">
            <span class="ad-slot-title">Adsterra Native Banner Slot</span>
            <span class="ad-slot-sub">Paste your Adsterra Native Banner &lt;script&gt; &amp; &lt;div id="container-..."&gt; here</span>
          </div>
        </div>
        <!-- ADSTERRA: NATIVE BANNER END -->
      `;
    }

    if (index === 3) {
      html += `
        <!-- ADSTERRA: SMARTLINK START -->
        <div class="smartlink-card">
          <div>
            <span class="sponsored-badge" style="margin-bottom: 8px; display: inline-block;">Featured Partner</span>
            <h3>Looking for Instant Remote &amp; Flexible Gigs?</h3>
            <p>Explore verified partner openings with fast-track onboarding and weekly payouts.</p>
          </div>
          <a
            href="#smartlink-url"
            id="adsterra-smartlink-btn"
            class="btn btn-primary"
            rel="nofollow noopener noreferrer"
            target="_blank"
          >
            View Partner Offers →
          </a>
        </div>
        <!-- ADSTERRA: SMARTLINK END -->
      `;
    }
  });

  jobsListEl.innerHTML = html;

  // Bind Apply buttons
  document.querySelectorAll('[data-apply-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const job = jobs.find((j) => j.id === btn.dataset.applyId);
      if (job) openApplyModal(job);
    });
  });
}

// Search & Filter Events
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  searchKeyword = keywordInput.value.trim().toLowerCase();
  searchLocation = locationInput.value.trim().toLowerCase();
  renderJobs();
  document.getElementById('jobs-board').scrollIntoView({ behavior: 'smooth' });
});

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.dataset.filter;
    renderJobs();
  });
});

quickTags.forEach((tag) => {
  tag.addEventListener('click', () => {
    const isActive = tag.classList.contains('active');
    quickTags.forEach((t) => t.classList.remove('active'));
    if (!isActive) {
      tag.classList.add('active');
      keywordInput.value = tag.dataset.tag;
      searchKeyword = tag.dataset.tag.toLowerCase();
    } else {
      keywordInput.value = '';
      searchKeyword = '';
    }
    renderJobs();
    document.getElementById('jobs-board').scrollIntoView({ behavior: 'smooth' });
  });
});

sortSelect.addEventListener('change', (e) => {
  currentSort = e.target.value;
  renderJobs();
});

// Apply Modal Logic
function openApplyModal(job) {
  activeJobForApply = job;
  applyJobTitleEl.textContent = job.title;
  applyCompanyEl.textContent = `${job.company} • ${job.location}`;
  applyModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModals() {
  applyModal.classList.remove('open');
  postJobModal.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', closeModals);
});

[applyModal, postJobModal].forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModals();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModals();
});

applyForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!activeJobForApply) return;
  appliedJobIds.add(activeJobForApply.id);
  const name = document.getElementById('applicant-name').value.trim();
  showToast(`Application sent to ${activeJobForApply.company}! Good luck, ${name}.`);
  applyForm.reset();
  closeModals();
  renderJobs();
});

// Post a Job Modal Logic (For Companies)
document.querySelectorAll('[data-open-post-job]').forEach((btn) => {
  btn.addEventListener('click', () => {
    postJobModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

postJobForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const company = document.getElementById('post-company').value.trim();
  const title = document.getElementById('post-title').value.trim();
  const location = document.getElementById('post-location').value.trim();
  const type = document.getElementById('post-type').value;
  const level = document.getElementById('post-level').value;
  const category = document.getElementById('post-category').value;
  const salary = document.getElementById('post-salary').value.trim();
  const description = document.getElementById('post-description').value.trim();

  const words = company.split(/\s+/).filter(Boolean);
  const initials = words.length >= 2
    ? (words[0][0] + words[1][0]).toUpperCase()
    : company.slice(0, 2).toUpperCase();

  const newJob = {
    id: `job-${Date.now()}`,
    title,
    company,
    initials,
    color: '#0d9488',
    location,
    type,
    level,
    category,
    salary: salary || 'Competitive',
    salaryMin: 50000,
    posted: 'Just now',
    isNew: true,
    verified: true,
    description
  };

  jobs.unshift(newJob);
  postJobForm.reset();
  closeModals();
  renderJobs();
  showToast(`"${title}" is now live on CareerPulse!`);
  document.getElementById('jobs-board').scrollIntoView({ behavior: 'smooth' });
});

// Job Alert Form
const alertForm = document.getElementById('job-alert-form');
if (alertForm) {
  alertForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('alert-email').value.trim();
    showToast(`Job alerts enabled for ${email}!`);
    alertForm.reset();
  });
}

// Smartlink placeholder notice (remove once real Adsterra Smartlink URL is added)
document.addEventListener('click', (e) => {
  const smartlink = e.target.closest('#adsterra-smartlink-btn');
  if (smartlink && smartlink.getAttribute('href') === '#smartlink-url') {
    e.preventDefault();
    showToast('Replace #smartlink-url in app.js with your Adsterra Smartlink URL.');
  }
});

// Initial render
renderJobs();
