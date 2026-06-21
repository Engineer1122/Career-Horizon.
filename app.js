// Career Horizon - State Management & UI Core
// Default Mock Data for rich first-impression experience
const DEFAULT_STATE = {
    goals: [
        {
            id: "goal_1",
            title: "Master React Hooks & State Management",
            category: "Technical Skill",
            priority: "high",
            date: "2026-07-15",
            column: "inprogress",
            milestone: true,
            desc: "Deep dive into advanced React patterns, custom hooks, and state tools like Redux/Zustand.",
            subtasks: [
                { id: "sub_1_1", text: "Learn custom hooks lifecycle", checked: true },
                { id: "sub_1_2", text: "Implement Zustand in a side project", checked: false },
                { id: "sub_1_3", text: "Study React server components & transitions", checked: false }
            ]
        },
        {
            id: "goal_2",
            title: "Build & Deploy Career Horizon App",
            category: "Project",
            priority: "medium",
            date: "2026-06-20",
            column: "done",
            milestone: true,
            desc: "Create a modern, clean, glassmorphic portfolio-worthy career tool to showcase skills.",
            subtasks: [
                { id: "sub_2_1", text: "Design UI layout and theme structure", checked: true },
                { id: "sub_2_2", text: "Write core dashboard logic and drag-drop", checked: true },
                { id: "sub_2_3", text: "Implement LocalStorage and import/export features", checked: true }
            ]
        },
        {
            id: "goal_3",
            title: "Optimize Resume & LinkedIn Profile",
            category: "Job Hunting",
            priority: "high",
            date: "2026-06-30",
            column: "todo",
            milestone: false,
            desc: "Align resume bullets with modern lead frontend job postings. Update LinkedIn headline.",
            subtasks: [
                { id: "sub_3_1", text: "Write strong STAR-method bullet points", checked: false },
                { id: "sub_3_2", text: "Get feedback from senior engineers", checked: false },
                { id: "sub_3_3", text: "Open LinkedIn to recruiters", checked: false }
            ]
        },
        {
            id: "goal_4",
            title: "Obtain AWS Certified Cloud Practitioner",
            category: "Certification",
            priority: "medium",
            date: "2026-08-30",
            column: "todo",
            milestone: true,
            desc: "Understand cloud architecture concepts, core services, security, pricing, and support models.",
            subtasks: [
                { id: "sub_4_1", text: "Watch Stephane Maarek's AWS Udemy Course", checked: false },
                { id: "sub_4_2", text: "Take 6 practice exams (aim for >85%)", checked: false }
            ]
        },
        {
            id: "goal_5",
            title: "Practice System Design Fundamentals",
            category: "Technical Skill",
            priority: "low",
            date: "2026-09-15",
            column: "backlog",
            milestone: false,
            desc: "Study horizontal scaling, load balancers, caching, database indexing, and system design mock reviews.",
            subtasks: []
        }
    ],
    jobs: [
        {
            id: "job_1",
            role: "Senior Frontend Engineer",
            company: "Innovate Ltd",
            date: "2026-06-10",
            salary: "$130,000/yr",
            status: "interviewing",
            nextaction: "Technical Round prep - Coding & System Design",
            notes: "Met recruiter Sarah on LinkedIn. High interest in my React & performance optimization portfolio project."
        },
        {
            id: "job_2",
            role: "Frontend Developer",
            company: "TechCorp",
            date: "2026-06-15",
            salary: "$115,000/yr",
            status: "applied",
            nextaction: "Follow up if no reply by next Monday",
            notes: "Submitted application via company website. Fits perfectly with my React/TypeScript background."
        },
        {
            id: "job_3",
            role: "Fullstack Web Developer",
            company: "Apex Startups",
            date: "2026-06-01",
            salary: "$90,000/yr (remote)",
            status: "wishlist",
            nextaction: "Customize resume and apply",
            notes: "Interesting series A startup. They build dev-tools using Node and Vue."
        }
    ],
    settings: {
        theme: "violet"
    }
};
// Global App State
let state = {
    goals: [],
    jobs: [],
    settings: { theme: "violet" }
};
// App Initialization
document.addEventListener("DOMContentLoaded", () => {
    loadState();
    setTheme(state.settings.theme || "violet");

    // Set up date defaults for modals
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('goal-date').value = today;
    document.getElementById('job-date').value = today;

    renderAll();
});
// Load state from LocalStorage or fallback to Mock Data
function loadState() {
    const saved = localStorage.getItem("career_horizon_state");
    if (saved) {
        try {
            state = JSON.parse(saved);
            // Ensure all fields exist
            if (!state.goals) state.goals = [];
            if (!state.jobs) state.jobs = [];
            if (!state.settings) state.settings = { theme: "violet" };
        } catch (e) {
            console.error("Error parsing saved state, resetting...", e);
            state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        }
    } else {
        // Fresh start gets mock data
        state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        saveState();
    }
}
// Save state to LocalStorage
function saveState() {
    localStorage.setItem("career_horizon_state", JSON.stringify(state));
}
// Render everything on screen
function renderAll() {
    renderMetrics();
    renderKanban();
    renderOverviewTab();
    renderTimelineTab();
    renderJobsTab();

    // Initialize Lucide icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
}
// --- Navigation Handling ---
function switchTab(tabId) {
    // Hide all tab panels
    document.querySelectorAll(".tab-panel").forEach(panel => {
        panel.classList.remove("active");
    });

    // Remove active from nav links
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    // Show target panel
    document.getElementById(`tab-${tabId}`).classList.add("active");

    // Activate target sidebar link
    document.getElementById(`nav-btn-${tabId}`).classList.add("active");

    // Update header text based on active tab
    const titleEl = document.getElementById("page-title");
    const subtitleEl = document.getElementById("page-subtitle");

    switch (tabId) {
        case 'overview':
            titleEl.textContent = "Dashboard Overview";
            subtitleEl.textContent = "Welcome back. Here is your career progress today.";
            break;
        case 'kanban':
            titleEl.textContent = "Goal Board";
            subtitleEl.textContent = "Drag and drop goals to organize your work steps.";
            break;
        case 'timeline':
            titleEl.textContent = "Milestones Roadmap";
            subtitleEl.textContent = "Major milestones ordered chronologically by target date.";
            break;
        case 'jobs':
            titleEl.textContent = "Job Tracker";
            subtitleEl.textContent = "Keep track of active applications and recruiter check-ins.";
            break;
        case 'settings':
            titleEl.textContent = "Dashboard Settings";
            subtitleEl.textContent = "Personalize colors, export details, or wipe your workspace.";
            break;
    }
}
// --- Stats and Metrics rendering ---
function renderMetrics() {
    const totalGoals = state.goals.length;
    const inProgressGoals = state.goals.filter(g => g.column === "inprogress").length;
    const completedGoals = state.goals.filter(g => g.column === "done").length;
    const totalJobs = state.jobs.length;

    // Update stats cards
    document.getElementById("metric-total-goals").textContent = totalGoals;
    document.getElementById("metric-active-goals").textContent = inProgressGoals;
    document.getElementById("metric-applications").textContent = totalJobs;

    // Calculate Progress Ring (Circumference is 201)
    const pct = totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 0;
    document.getElementById("overall-progress-pct").textContent = `${pct}%`;

    const circle = document.getElementById("overall-progress-circle");
    if (circle) {
        const circumference = 201; // 2 * pi * 32
        const offset = circumference - (pct / 100) * circumference;
        circle.style.strokeDashoffset = offset;
    }
}
// --- Drag & Drop Kanban Logic ---
function allowDrop(ev) {
    ev.preventDefault();
    const col = ev.currentTarget;
    col.classList.add("drag-over");
}
// Standard Drag Events
function dragCard(ev, goalId) {
    ev.dataTransfer.setData("text/plain", goalId);
    // Add class for visual feedback
    const card = document.getElementById(`card-${goalId}`);
    if (card) {
        setTimeout(() => card.classList.add("dragging"), 0);
    }
}
function endDrag(goalId) {
    const card = document.getElementById(`card-${goalId}`);
    if (card) {
        card.classList.remove("dragging");
    }
    document.querySelectorAll(".kanban-column").forEach(col => {
        col.classList.remove("drag-over");
    });
}
function dropCard(ev, colName) {
    ev.preventDefault();
    document.querySelectorAll(".kanban-column").forEach(col => {
        col.classList.remove("drag-over");
    });

    const goalId = ev.dataTransfer.getData("text/plain");
    const goalIndex = state.goals.findIndex(g => g.id === goalId);

    if (goalIndex > -1) {
        state.goals[goalIndex].column = colName;
        saveState();
        renderAll();
    }
}
// --- Kanban Column rendering ---
function renderKanban() {
    const columns = {
        backlog: document.getElementById("list-backlog"),
        todo: document.getElementById("list-todo"),
        inprogress: document.getElementById("list-inprogress"),
        done: document.getElementById("list-done")
    };

    // Clear all lists
    Object.values(columns).forEach(el => el.innerHTML = "");

    // Reset counts
    const counts = { backlog: 0, todo: 0, inprogress: 0, done: 0 };

    state.goals.forEach(goal => {
        counts[goal.column]++;

        // Create card element
        const card = document.createElement("div");
        card.id = `card-${goal.id}`;
        card.className = "kanban-card";
        card.draggable = true;
        card.setAttribute("ondragstart", `dragCard(event, '${goal.id}')`);
        card.setAttribute("ondragend", `endDrag('${goal.id}')`);

        // Subtask count
        const totalSub = goal.subtasks ? goal.subtasks.length : 0;
        const completedSub = goal.subtasks ? goal.subtasks.filter(s => s.checked).length : 0;

        let subtasksHTML = "";
        if (totalSub > 0) {
            subtasksHTML = `
        <div class="card-subtasks-summary" onclick="event.stopPropagation();">
          <i data-lucide="check-square"></i>
          <span>${completedSub}/${totalSub} Tasks</span>
        </div>
        <div class="card-checklist" onclick="event.stopPropagation();">
          ${goal.subtasks.map(sub => `
            <div class="checklist-item ${sub.checked ? 'checked' : ''}">
              <input type="checkbox" id="chk-${sub.id}" ${sub.checked ? 'checked' : ''} onchange="toggleSubtask('${goal.id}', '${sub.id}', this.checked)">
              <label for="chk-${sub.id}">${sub.text}</label>
            </div>
          `).join('')}
        </div>
      `;
        }

        // Format Date nicely
        const dateFormatted = goal.date ? new Date(goal.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : "No Date";

        card.innerHTML = `
      <div class="card-tags">
        <span class="card-category">${goal.category}</span>
        <span class="card-priority ${goal.priority}" title="Priority: ${goal.priority}"></span>
      </div>
      <h4>${escapeHTML(goal.title)}</h4>
      ${goal.desc ? `<p class="card-description">${escapeHTML(goal.desc)}</p>` : ""}
      
      ${subtasksHTML}
      
      <div class="card-footer">
        <div class="card-date ${isPastDue(goal.date, goal.column) ? 'text-danger' : ''}">
          <i data-lucide="calendar"></i>
          <span>${dateFormatted}</span>
        </div>
        <div class="card-actions" onclick="event.stopPropagation();">
          ${goal.milestone ? `<i data-lucide="award" class="text-accent" style="width:16px; height:16px; margin-right:4px;" title="Major Milestone"></i>` : ""}
          <button class="card-action-btn" onclick="openEditGoalModal('${goal.id}')" title="Edit Goal">
            <i data-lucide="edit-2" style="width:14px; height:14px;"></i>
          </button>
          <button class="card-action-btn btn-delete" onclick="deleteGoal('${goal.id}')" title="Delete Goal">
            <i data-lucide="trash-2" style="width:14px; height:14px;"></i>
          </button>
        </div>
      </div>
    `;

        columns[goal.column].appendChild(card);
    });

    // Set count indicators
    Object.keys(counts).forEach(col => {
        document.getElementById(`count-${col}`).textContent = counts[col];
    });
}
// Check if task is past target date and not completed
function isPastDue(dateStr, column) {
    if (!dateStr || column === 'done') return false;
    const target = new Date(dateStr);
    target.setHours(23, 59, 59, 999);
    return target < new Date();
}
// Toggle subtasks directly from card checkbox click
function toggleSubtask(goalId, subId, isChecked) {
    const goal = state.goals.find(g => g.id === goalId);
    if (goal) {
        const sub = goal.subtasks.find(s => s.id === subId);
        if (sub) {
            sub.checked = isChecked;
            saveState();
            renderMetrics();

            // Update checkbox visual styling on UI without complete redraw
            const label = document.querySelector(`label[for="chk-${sub.id}"]`);
            if (label) {
                const item = label.parentElement;
                if (isChecked) {
                    item.classList.add("checked");
                } else {
                    item.classList.remove("checked");
                }
            }
        }
    }
}
// --- Overview Panel rendering ---
function renderOverviewTab() {
    const listEl = document.getElementById("recent-goals-list");
    listEl.innerHTML = "";

    // Display top 4 active goals (incomplete or recently worked)
    const activeGoals = state.goals
        .filter(g => g.column !== 'done')
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 4);

    if (activeGoals.length === 0) {
        listEl.innerHTML = `
      <div class="empty-state">
        <i data-lucide="inbox"></i>
        <p>No active goals. Add one using "Quick Goal"!</p>
      </div>
    `;
        return;
    }

    activeGoals.forEach(goal => {
        const item = document.createElement("div");
        item.className = "goal-list-item";

        const formattedDate = goal.date ? new Date(goal.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : "";

        item.innerHTML = `
      <div class="goal-list-left">
        <button class="checkbox-round" onclick="completeGoalQuickly('${goal.id}')" title="Quick Complete">
          <i data-lucide="check"></i>
        </button>
        <div class="goal-list-info">
          <span class="goal-list-title">${escapeHTML(goal.title)}</span>
          <div class="goal-list-meta">
            <span class="goal-badge">${goal.category}</span>
            <span>Target: ${formattedDate}</span>
            <span style="text-transform: capitalize;">• Column: ${goal.column}</span>
          </div>
        </div>
      </div>
      <div>
        <span class="card-priority ${goal.priority}" title="Priority: ${goal.priority}" style="display:inline-block; width:8px; height:8px; border-radius:50%;"></span>
      </div>
    `;
        listEl.appendChild(item);
    });

    // Render pipeline visual bar
    const totalJobs = state.jobs.length;
    const stages = { wishlist: 0, applied: 0, interviewing: 0, offer: 0 };

    state.jobs.forEach(job => {
        if (stages[job.status] !== undefined) {
            stages[job.status]++;
        }
    });

    Object.keys(stages).forEach(stage => {
        const count = stages[stage];
        const pct = totalJobs > 0 ? (count / totalJobs) * 100 : 0;

        document.getElementById(`pipeline-${stage}`).style.width = `${pct}%`;
        document.getElementById(`pipeline-${stage}-count`).textContent = count;
    });
}
// Quick complete button from overview list
function completeGoalQuickly(goalId) {
    const goal = state.goals.find(g => g.id === goalId);
    if (goal) {
        goal.column = "done";
        // Check off all subtasks automatically
        if (goal.subtasks) {
            goal.subtasks.forEach(s => s.checked = true);
        }
        saveState();
        renderAll();
    }
}
// --- Milestones / Timeline rendering ---
function renderTimelineTab() {
    const listEl = document.getElementById("timeline-list");
    listEl.innerHTML = "";

    // Milestones are goals flagged as 'milestone = true' sorted chronologically
    const milestones = state.goals
        .filter(g => g.milestone)
        .sort((a, b) => new Date(a.date) - new Date(b.date));

    if (milestones.length === 0) {
        listEl.innerHTML = `
      <div class="empty-state">
        <i data-lucide="award"></i>
        <p>No milestone checkpoints set. Edit a goal and mark it as a milestone to see it here!</p>
      </div>
    `;
        return;
    }

    milestones.forEach(m => {
        const event = document.createElement("div");
        event.className = `timeline-event ${m.column === 'done' ? 'completed' : m.column === 'inprogress' ? 'inprogress' : ''}`;

        const formattedDate = m.date ? new Date(m.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }) : "No Date set";

        let statusLabel = "Planning";
        if (m.column === "done") statusLabel = "Completed";
        if (m.column === "inprogress") statusLabel = "In Progress";
        if (m.column === "todo") statusLabel = "To Do";

        event.innerHTML = `
      <div class="timeline-node"></div>
      <div class="timeline-content-card">
        <div class="timeline-event-header">
          <span class="timeline-event-title">${escapeHTML(m.title)}</span>
          <span class="timeline-event-date">
            <i data-lucide="calendar" style="width:12px; height:12px;"></i>
            <span>${formattedDate}</span>
          </span>
        </div>
        ${m.desc ? `<p class="timeline-event-desc">${escapeHTML(m.desc)}</p>` : ""}
        <div class="timeline-event-footer">
          <span class="timeline-status-badge">${statusLabel}</span>
          <button class="btn btn-text" style="font-size:0.75rem;" onclick="openEditGoalModal('${m.id}')">Edit</button>
        </div>
      </div>
    `;

        listEl.appendChild(event);
    });
}
// --- Jobs applications rendering ---
function renderJobsTab() {
    const tbody = document.getElementById("jobs-table-body");
    tbody.innerHTML = "";

    if (state.jobs.length === 0) {
        tbody.innerHTML = `
      <tr class="empty-row">
        <td colspan="6">
          <div class="empty-state">
            <i data-lucide="briefcase"></i>
            <p>No job application entries log. Click "Log Application" to start.</p>
          </div>
        </td>
      </tr>
    `;
        return;
    }

    state.jobs.forEach(job => {
        const tr = document.createElement("tr");

        const dateFormatted = job.date ? new Date(job.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : "-";

        tr.innerHTML = `
      <td>
        <div class="job-role-info">
          <span class="job-role-title">${escapeHTML(job.role)}</span>
          <span class="job-company-title">${escapeHTML(job.company)}</span>
        </div>
      </td>
      <td>${dateFormatted}</td>
      <td class="job-salary-val">${escapeHTML(job.salary || '-')}</td>
      <td>
        <span class="job-status-pill ${job.status}">${job.status}</span>
      </td>
      <td class="job-next-action">${escapeHTML(job.nextaction || 'None')}</td>
      <td>
        <div class="card-actions">
          <button class="card-action-btn" onclick="openEditJobModal('${job.id}')" title="Edit Log">
            <i data-lucide="edit-2" style="width:14px; height:14px;"></i>
          </button>
          <button class="card-action-btn btn-delete" onclick="deleteJob('${job.id}')" title="Delete Log">
            <i data-lucide="trash-2" style="width:14px; height:14px;"></i>
          </button>
        </div>
      </td>
    `;

        tbody.appendChild(tr);
    });
}
// --- Goal Modal Logic ---
function openAddGoalModal(columnName = 'todo', isMilestone = false) {
    const modal = document.getElementById("goal-modal");
    document.getElementById("goal-modal-title").textContent = "Create New Goal";
    document.getElementById("goal-form").reset();

    document.getElementById("goal-id").value = "";
    document.getElementById("goal-column").value = columnName || 'todo';
    document.getElementById("goal-milestone").checked = isMilestone;

    // Set date default to today
    document.getElementById("goal-date").value = new Date().toISOString().split('T')[0];

    // Clear subtasks
    document.getElementById("modal-subtask-list").innerHTML = "";

    modal.classList.add("open");
    if (window.lucide) window.lucide.createIcons();
}
function openEditGoalModal(goalId) {
    const goal = state.goals.find(g => g.id === goalId);
    if (!goal) return;

    const modal = document.getElementById("goal-modal");
    document.getElementById("goal-modal-title").textContent = "Edit Goal Details";

    document.getElementById("goal-id").value = goal.id;
    document.getElementById("goal-column").value = goal.column;
    document.getElementById("goal-title").value = goal.title;
    document.getElementById("goal-category").value = goal.category;
    document.getElementById("goal-priority").value = goal.priority;
    document.getElementById("goal-date").value = goal.date;
    document.getElementById("goal-milestone").checked = !!goal.milestone;
    document.getElementById("goal-desc").value = goal.desc || "";

    // Load subtasks
    const subList = document.getElementById("modal-subtask-list");
    subList.innerHTML = "";
    if (goal.subtasks) {
        goal.subtasks.forEach(s => {
            addModalSubtaskField(s.text, s.checked, s.id);
        });
    }

    modal.classList.add("open");
    if (window.lucide) window.lucide.createIcons();
}
function closeGoalModal() {
    document.getElementById("goal-modal").classList.remove("open");
}
function addModalSubtaskField(text = "", checked = false, id = "") {
    const list = document.getElementById("modal-subtask-list");
    const rowId = id || `sub_temp_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;

    const div = document.createElement("div");
    div.className = "modal-subtask-item";
    div.id = `modal-sub-row-${rowId}`;

    div.innerHTML = `
    <input type="checkbox" id="modal-chk-${rowId}" ${checked ? 'checked' : ''}>
    <input type="text" class="subtask-input-text" value="${escapeHTML(text)}" placeholder="Enter subtask step..." style="padding: 0.4rem 0.6rem;">
    <button type="button" class="card-action-btn btn-delete" onclick="removeModalSubtaskRow('${rowId}')">
      <i data-lucide="trash-2" style="width:14px; height:14px;"></i>
    </button>
  `;
    list.appendChild(div);
    if (window.lucide) window.lucide.createIcons();
}
function removeModalSubtaskRow(rowId) {
    const row = document.getElementById(`modal-sub-row-${rowId}`);
    if (row) row.remove();
}
function saveGoal(ev) {
    ev.preventDefault();

    const id = document.getElementById("goal-id").value;
    const column = document.getElementById("goal-column").value || 'todo';
    const title = document.getElementById("goal-title").value;
    const category = document.getElementById("goal-category").value;
    const priority = document.getElementById("goal-priority").value;
    const date = document.getElementById("goal-date").value;
    const milestone = document.getElementById("goal-milestone").checked;
    const desc = document.getElementById("goal-desc").value;

    // Build subtasks from DOM fields
    const subtasks = [];
    document.querySelectorAll(".modal-subtask-item").forEach(row => {
        const rowId = row.id.replace("modal-sub-row-", "");
        const text = row.querySelector(".subtask-input-text").value.trim();
        const checked = row.querySelector(`input[type="checkbox"]`).checked;

        if (text) {
            subtasks.push({
                id: rowId.startsWith("sub_temp_") ? `sub_${Date.now()}_${Math.random().toString(36).substr(2, 5)}` : rowId,
                text: text,
                checked: checked
            });
        }
    });

    if (id) {
        // Edit existing goal
        const goalIndex = state.goals.findIndex(g => g.id === id);
        if (goalIndex > -1) {
            state.goals[goalIndex] = {
                id, column, title, category, priority, date, milestone, desc, subtasks
            };
        }
    } else {
        // Create new goal
        const newId = `goal_${Date.now()}`;
        state.goals.push({
            id: newId,
            column, title, category, priority, date, milestone, desc, subtasks
        });
    }

    saveState();
    closeGoalModal();
    renderAll();
}
function deleteGoal(goalId) {
    if (confirm("Are you sure you want to delete this career goal?")) {
        state.goals = state.goals.filter(g => g.id !== goalId);
        saveState();
        renderAll();
    }
}
// --- Job Tracker Modal Logic ---
function openAddJobModal() {
    const modal = document.getElementById("job-modal");
    document.getElementById("job-modal-title").textContent = "Log Job Application";
    document.getElementById("job-form").reset();
    document.getElementById("job-id").value = "";

    document.getElementById("job-date").value = new Date().toISOString().split('T')[0];

    modal.classList.add("open");
    if (window.lucide) window.lucide.createIcons();
}
function openEditJobModal(jobId) {
    const job = state.jobs.find(j => j.id === jobId);
    if (!job) return;

    const modal = document.getElementById("job-modal");
    document.getElementById("job-modal-title").textContent = "Edit Application Log";

    document.getElementById("job-id").value = job.id;
    document.getElementById("job-role").value = job.role;
    document.getElementById("job-company").value = job.company;
    document.getElementById("job-date").value = job.date;
    document.getElementById("job-salary").value = job.salary || "";
    document.getElementById("job-status").value = job.status;
    document.getElementById("job-nextaction").value = job.nextaction || "";
    document.getElementById("job-notes").value = job.notes || "";

    modal.classList.add("open");
    if (window.lucide) window.lucide.createIcons();
}
function closeJobModal() {
    document.getElementById("job-modal").classList.remove("open");
}
function saveJob(ev) {
    ev.preventDefault();

    const id = document.getElementById("job-id").value;
    const role = document.getElementById("job-role").value;
    const company = document.getElementById("job-company").value;
    const date = document.getElementById("job-date").value;
    const salary = document.getElementById("job-salary").value;
    const status = document.getElementById("job-status").value;
    const nextaction = document.getElementById("job-nextaction").value;
    const notes = document.getElementById("job-notes").value;

    if (id) {
        const jobIndex = state.jobs.findIndex(j => j.id === id);
        if (jobIndex > -1) {
            state.jobs[jobIndex] = { id, role, company, date, salary, status, nextaction, notes };
        }
    } else {
        const newId = `job_${Date.now()}`;
        state.jobs.push({ id: newId, role, company, date, salary, status, nextaction, notes });
    }

    saveState();
    closeJobModal();
    renderAll();
}
function deleteJob(jobId) {
    if (confirm("Are you sure you want to delete this job application entry?")) {
        state.jobs = state.jobs.filter(j => j.id !== jobId);
        saveState();
        renderAll();
    }
}
// Adjust defaults based on selected application status
function adjustJobStatusFields() {
    const status = document.getElementById("job-status").value;
    const nextActionEl = document.getElementById("job-nextaction");

    if (status === 'wishlist') {
        nextActionEl.placeholder = "e.g. Customize resume and write cover letter";
    } else if (status === 'applied') {
        nextActionEl.placeholder = "e.g. Wait for response, follow up in a week";
    } else if (status === 'interviewing') {
        nextActionEl.placeholder = "e.g. Prep behavioral questions, revise system design";
    } else if (status === 'offer') {
        nextActionEl.placeholder = "e.g. Review package contract, negotiate salary";
    } else {
        nextActionEl.placeholder = "e.g. Review feedback, practice missed topics";
    }
}
// --- Settings Accent Themes ---
function setTheme(themeName) {
    document.body.className = ""; // Wipe classes
    document.body.classList.add(`theme-${themeName}`);

    // Update state settings
    state.settings.theme = themeName;
    saveState();

    // Highlight active selector in Settings tab UI
    document.querySelectorAll(".theme-select").forEach(btn => {
        btn.classList.remove("active");
    });
    const activeBtn = document.querySelector(`.theme-select-${themeName}`);
    if (activeBtn) {
        activeBtn.classList.add("active");
    }
}
// --- Data Portability Operations ---
function exportData() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `career_horizon_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
}
function triggerImport() {
    document.getElementById("import-file-input").click();
}
function importData(ev) {
    const file = ev.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const imported = JSON.parse(e.target.result);
            if (imported.goals || imported.jobs || imported.settings) {
                state = {
                    goals: imported.goals || [],
                    jobs: imported.jobs || [],
                    settings: imported.settings || { theme: "violet" }
                };
                saveState();
                setTheme(state.settings.theme || "violet");
                renderAll();
                alert("Career dashboard data imported successfully!");
            } else {
                alert("Invalid file format. Ensure it's a Career Horizon JSON export.");
            }
        } catch (err) {
            alert("Error parsing file. Please verify it is valid JSON.");
            console.error(err);
        }
    };
    reader.readAsText(file);
    // Reset input value
    ev.target.value = "";
}
function confirmResetAll() {
    if (confirm("WARNING: This will permanently delete all your local goals, subtasks, application tracking, and custom themes. Do you want to proceed?")) {
        state = {
            goals: [],
            jobs: [],
            settings: { theme: "violet" }
        };
        saveState();
        setTheme("violet");
        renderAll();
        alert("Dashboard data has been completely cleared.");
    }
}
// --- Helper Functions ---
function escapeHTML(str) {
    if (!str) return "";
    return str.replace(/[&<>'"]/g,
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}
