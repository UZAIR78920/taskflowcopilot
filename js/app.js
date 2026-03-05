/**
 * TaskFlow Main Application
 * Initializes and manages the application
 */

const App = {
    // App configuration
    config: {
        appName: 'TaskFlow',
        version: '1.0.0',
        environment: 'development',
        themes: ['light-theme', 'dark-theme', 'professional-theme'],
    },

    /**
     * Initialize the application
     */
    init() {
        console.log(`Initializing ${this.config.appName} v${this.config.version}`);
        
        this.initializeState();
        this.setupEventListeners();
        this.initializeRouter();
        this.setupUI();
        this.checkOnboarding();
        
        console.log('Application initialized successfully');
    },

    /**
     * Initialize global state
     */
    initializeState() {
        AppState.init();
        this.applyTheme();
        this.applyMode();
        console.log('State initialized');
    },

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Sidebar toggle
        const sidebarToggle = document.getElementById('sidebar-toggle');
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => this.toggleSidebar());
        }

        // Mode toggle
        const modeToggle = document.getElementById('mode-toggle');
        if (modeToggle) {
            modeToggle.addEventListener('click', () => AppState.toggleMode());
        }

        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => AppState.toggleTheme());
        }

        // Search input
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch(e.target.value);
                }
            });
        }

        // Notification dropdown
        const notificationButton = document.getElementById('notification-button');
        if (notificationButton) {
            notificationButton.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleDropdown('notification-dropdown');
            });
        }

        // User dropdown
        const userButton = document.getElementById('user-button');
        if (userButton) {
            userButton.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleDropdown('user-dropdown');
            });
        }

        // Modal close buttons
        const modalCloseButtons = document.querySelectorAll('.modal-close');
        modalCloseButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                if (modal) {
                    this.closeModal(modal.id);
                }
            });
        });

        // Overlay close buttons
        const overlayCloseButtons = document.querySelectorAll('.overlays-container .close-button');
        overlayCloseButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const overlay = e.target.closest('[class*="-overlay"], [class*="-panel"]');
                if (overlay) {
                    this.closeOverlay(overlay.id);
                }
            });
        });

        // Close dropdowns on outside click
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.dropdown-container')) {
                this.closeAllDropdowns();
            }
            if (e.target.classList.contains('modal')) {
                this.closeModal(e.target.id);
            }
            if (e.target.classList.contains('onboarding-overlay')) {
                this.closeOverlay(e.target.id);
            }
        });

        console.log('Event listeners setup complete');
    },

    /**
     * Initialize router
     */
    initializeRouter() {
        Router.init();
        console.log('Router initialized');
    },

    /**
     * Setup UI
     */
    setupUI() {
        this.applySidebarState();
        this.updateUserAvatar();
        AppState.updateNotificationBadge();
    },

    /**
     * Apply theme
     */
    applyTheme() {
        AppState.applyTheme();
    },

    /**
     * Apply mode
     */
    applyMode() {
        AppState.applyMode();
    },

    /**
     * Apply sidebar state
     */
    applySidebarState() {
        const sidebar = document.getElementById('sidebar-container');
        if (sidebar) {
            if (AppState.sidebarCollapsed) {
                sidebar.classList.add('collapsed');
            } else {
                sidebar.classList.remove('collapsed');
            }
        }
    },

    /**
     * Toggle sidebar
     */
    toggleSidebar() {
        AppState.toggleSidebar();
        this.applySidebarState();
    },

    /**
     * Update user avatar
     */
    updateUserAvatar() {
        const avatar = document.querySelector('.user-avatar');
        if (avatar) {
            avatar.textContent = AppState.user.avatar;
        }
    },

    /**
     * Handle user menu
     */
    handleUserMenu() {
        console.log('User menu clicked');
        // This can be extended with user menu functionality
    },

    /**
     * Open modal
     * @param {string} modalId - Modal element ID
     */
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            console.log('Modal opened:', modalId);
        }
    },

    /**
     * Close modal
     * @param {string} modalId - Modal element ID
     */
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
            console.log('Modal closed:', modalId);
        }
    },

    /**
     * Open overlay
     * @param {string} overlayId - Overlay element ID
     */
    openOverlay(overlayId) {
        const overlay = document.getElementById(overlayId);
        if (overlay) {
            overlay.classList.remove('hidden');
            console.log('Overlay opened:', overlayId);
        }
    },

    /**
     * Close overlay
     * @param {string} overlayId - Overlay element ID
     */
    closeOverlay(overlayId) {
        const overlay = document.getElementById(overlayId);
        if (overlay) {
            overlay.classList.add('hidden');
            console.log('Overlay closed:', overlayId);
        }
    },

    /**
     * Check if onboarding should be shown
     */
    checkOnboarding() {
        if (!AppState.onboardingShown && AppState.projects.length === 0) {
            this.openOverlay('onboarding-overlay');
            AppState.onboardingShown = true;
            AppState.save();
        }
    },

    /**
     * Add a notification to the app
     * @param {Object} options - Notification options
     * @param {string} options.title - Notification title
     * @param {string} options.message - Notification message
     * @param {string} options.type - Notification type (success, warning, danger, info)
     * @param {number} options.duration - Auto-hide duration in ms (0 for no auto-hide)
     */
    notify(options) {
        const {
            title = 'Notification',
            message = '',
            type = 'info',
            duration = 5000,
        } = options;

        const notificationId = AppState.addNotification({
            title,
            message,
            type,
        });

        if (duration > 0) {
            setTimeout(() => {
                AppState.removeNotification(notificationId);
            }, duration);
        }

        return notificationId;
    },

    /**
     * Handle search input
     * @param {string} query - Search query
     */
    handleSearch(query) {
        // Debounce search for better performance
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
            this.performSearch(query);
        }, 300);
    },

    /**
     * Perform search
     * @param {string} query - Search query
     */
    performSearch(query) {
        if (!query.trim()) {
            this.clearSearchResults();
            return;
        }

        console.log('Searching for:', query);
        // TODO: Implement actual search logic
        this.showSearchResults(query);
    },

    /**
     * Show search results
     * @param {string} query - Search query
     */
    showSearchResults(query) {
        // TODO: Implement search results display
        console.log('Showing results for:', query);
    },

    /**
     * Clear search results
     */
    clearSearchResults() {
        // TODO: Clear search results display
        console.log('Clearing search results');
    },

    /**
     * Toggle dropdown
     * @param {string} dropdownId - ID of dropdown to toggle
     */
    toggleDropdown(dropdownId) {
        const dropdown = document.getElementById(dropdownId);
        if (!dropdown) return;

        // Close all other dropdowns first
        this.closeAllDropdowns();

        // Toggle the target dropdown
        dropdown.classList.toggle('hidden');
    },

    /**
     * Close all dropdowns
     */
    closeAllDropdowns() {
        const dropdowns = document.querySelectorAll('.dropdown-menu');
        dropdowns.forEach(dropdown => {
            dropdown.classList.add('hidden');
        });
    },

    /**
     * Get app info
     */
    getInfo() {
        return {
            ...this.config,
            currentView: AppState.currentView,
            currentTheme: AppState.currentTheme,
        };
    },

    /**
     * Log app state
     */
    logState() {
        console.log('App State:', this.getInfo());
        AppState.logState();
        Router.logState();
    },

    /**
     * Render dashboard with sample data
     */
    renderDashboard() {
        this.renderProjectsOverview();
        this.renderTaskSummary();
        this.renderSprintOverview();
        this.renderNotificationsPreview();
        this.renderRecentActivity();
    },

    /**
     * Render projects overview section
     */
    renderProjectsOverview() {
        const projectsGrid = document.querySelector('.projects-grid');
        if (!projectsGrid || !AppState.projects.length) return;

        const projectsHtml = AppState.projects.map(project => {
            const statusClass = project.status === 'active' ? 'status-active' : 'status-planning';
            const teamAvatars = project.team.slice(0, 3).map(member => 
                `<div class="avatar-small">${member.charAt(0)}</div>`
            ).join('');
            const extraCount = project.team.length > 3 ? `+${project.team.length - 3}` : '';

            return `
                <div class="project-card">
                    <div class="project-header">
                        <h4 class="project-name">${project.name}</h4>
                        <span class="project-status ${statusClass}">${project.status}</span>
                    </div>
                    <div class="project-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${project.progress}%"></div>
                        </div>
                        <span class="progress-text">${project.progress}% Complete</span>
                    </div>
                    <div class="project-stats">
                        <div class="stat-item">
                            <span class="stat-number">${project.totalTasks}</span>
                            <span class="stat-label">Tasks</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number">${project.completedTasks}</span>
                            <span class="stat-label">Done</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number">${project.overdueTasks}</span>
                            <span class="stat-label">Overdue</span>
                        </div>
                    </div>
                    <div class="project-team">
                        <div class="team-avatars">
                            ${teamAvatars}
                            ${extraCount ? `<div class="avatar-small">${extraCount}</div>` : ''}
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        projectsGrid.innerHTML = projectsHtml;
    },

    /**
     * Render task summary section
     */
    renderTaskSummary() {
        const tasksDueToday = AppState.tasks.filter(task => {
            const today = new Date().toDateString();
            const dueDate = new Date(task.dueDate).toDateString();
            return dueDate === today && task.status !== 'completed';
        }).length;

        const overdueTasks = AppState.tasks.filter(task => {
            const today = new Date();
            const dueDate = new Date(task.dueDate);
            return dueDate < today && task.status !== 'completed';
        }).length;

        const completedTasks = AppState.tasks.filter(task => task.status === 'completed').length;

        const taskSummaryHtml = `
            <div class="task-summary-item">
                <div class="task-summary-icon">📅</div>
                <div class="task-summary-content">
                    <span class="task-summary-number">${tasksDueToday}</span>
                    <span class="task-summary-label">Due Today</span>
                </div>
            </div>
            <div class="task-summary-item overdue">
                <div class="task-summary-icon">⚠️</div>
                <div class="task-summary-content">
                    <span class="task-summary-number">${overdueTasks}</span>
                    <span class="task-summary-label">Overdue</span>
                </div>
            </div>
            <div class="task-summary-item completed">
                <div class="task-summary-icon">✅</div>
                <div class="task-summary-content">
                    <span class="task-summary-number">${completedTasks}</span>
                    <span class="task-summary-label">Completed</span>
                </div>
            </div>
        `;

        const taskSummary = document.querySelector('.task-summary');
        if (taskSummary) {
            taskSummary.innerHTML = taskSummaryHtml;
        }
    },

    /**
     * Render sprint overview section
     */
    renderSprintOverview() {
        // Sample sprint data
        const currentSprint = {
            name: 'Sprint 24',
            startDate: '2026-03-01',
            endDate: '2026-03-14',
            totalTasks: 15,
            completedTasks: 10,
            progress: 68
        };

        const sprintHtml = `
            <div class="sprint-header">
                <h4 class="sprint-name">${currentSprint.name}</h4>
                <span class="sprint-dates">Mar 1 - Mar 14</span>
            </div>
            <div class="sprint-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${currentSprint.progress}%"></div>
                </div>
                <span class="progress-text">${currentSprint.progress}% Complete</span>
            </div>
            <div class="sprint-stats">
                <div class="sprint-stat">
                    <span class="stat-number">${currentSprint.totalTasks}</span>
                    <span class="stat-label">Tasks</span>
                </div>
                <div class="sprint-stat">
                    <span class="stat-number">${currentSprint.completedTasks}</span>
                    <span class="stat-label">Done</span>
                </div>
                <div class="sprint-stat">
                    <span class="stat-number">${currentSprint.totalTasks - currentSprint.completedTasks}</span>
                    <span class="stat-label">Remaining</span>
                </div>
            </div>
        `;

        const sprintCard = document.querySelector('.sprint-card');
        if (sprintCard) {
            sprintCard.innerHTML = sprintHtml;
        }
    },

    /**
     * Render notifications preview section
     */
    renderNotificationsPreview() {
        const notificationsPreview = document.querySelector('.notifications-preview');
        if (!notificationsPreview || !AppState.notifications.length) return;

        const recentNotifications = AppState.notifications.slice(0, 3);
        const notificationsHtml = recentNotifications.map(notification => {
            const icon = notification.type === 'success' ? '✅' : 
                        notification.type === 'warning' ? '⚠️' : '📋';
            const timeAgo = this.getTimeAgo(notification.timestamp);

            return `
                <div class="notification-item">
                    <div class="notification-icon">${icon}</div>
                    <div class="notification-content">
                        <p class="notification-text">${notification.message || notification.title}</p>
                        <span class="notification-time">${timeAgo}</span>
                    </div>
                </div>
            `;
        }).join('');

        notificationsPreview.innerHTML = notificationsHtml;
    },

    /**
     * Render recent activity section
     */
    renderRecentActivity() {
        const activityFeed = document.querySelector('.activity-feed');
        if (!activityFeed) return;

        // Sample activity data
        const activities = [
            {
                icon: '✅',
                text: '<strong>Sarah</strong> completed task "Design homepage mockup"',
                time: '2 hours ago'
            },
            {
                icon: '📝',
                text: '<strong>Mike</strong> created new task "Implement user authentication"',
                time: '3 hours ago'
            },
            {
                icon: '📊',
                text: '<strong>E-Commerce Platform</strong> progress updated to 75%',
                time: '4 hours ago'
            },
            {
                icon: '👥',
                text: '<strong>Anna</strong> joined the team',
                time: '1 day ago'
            }
        ];

        const activityHtml = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">${activity.icon}</div>
                <div class="activity-content">
                    <p class="activity-text">${activity.text}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
            </div>
        `).join('');

        activityFeed.innerHTML = activityHtml;
    },

    /**
     * Get time ago string
     * @param {Date} date - Date to calculate from
     */
    getTimeAgo(date) {
        const now = new Date();
        const diffMs = now - new Date(date);
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffDays = Math.floor(diffHours / 24);

        if (diffHours < 1) return 'Just now';
        if (diffHours < 24) return `${diffHours} hours ago`;
        return `${diffDays} days ago`;
    },

    /**
     * Render project dashboard
     */
    renderProjectDashboard() {
        this.renderProjectHeader();
        this.renderKanbanBoard();
        this.renderSprintPanel();
        this.renderTeamPanel();
        this.renderFilesPanel();
        this.renderProjectChat();
        this.renderProjectActivity();
        this.renderProjectAnalytics();
    },

    /**
     * Render project header
     */
    renderProjectHeader() {
        const project = AppState.getCurrentProject();
        const headerContent = document.querySelector('.project-header-content');

        if (!headerContent || !project) return;

        headerContent.innerHTML = `
            <div class="project-info">
                <h2>${project.name}</h2>
                <p class="project-description">${project.description}</p>
                <div class="project-meta">
                    <span class="project-due-date">Due: ${new Date(project.dueDate).toLocaleDateString()}</span>
                </div>
            </div>
            <div class="project-actions">
                <button class="btn btn-primary">Edit Project</button>
                <button class="btn btn-secondary">Share</button>
                <button class="btn btn-outline">Settings</button>
            </div>
        `;

        // Render progress overview
        const progressOverview = document.querySelector('.project-progress-overview');
        if (progressOverview) {
            const completedTasks = project.tasks.filter(task => task.status === 'done').length;
            const totalTasks = project.tasks.length;
            const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

            progressOverview.innerHTML = `
                <div class="progress-overview-item">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progressPercent}%"></div>
                    </div>
                    <div class="progress-stats">
                        <span>Progress: ${progressPercent}%</span>
                        <span>${completedTasks}/${totalTasks} tasks completed</span>
                        <span>Due: ${new Date(project.dueDate).toLocaleDateString()}</span>
                    </div>
                </div>
            `;
        }
    },

    /**
     * Render Kanban board
     */
    renderKanbanBoard() {
        const project = AppState.getCurrentProject();
        const kanbanBoard = document.querySelector('.kanban-board');

        if (!kanbanBoard || !project) return;

        const columns = ['todo', 'in-progress', 'review', 'done'];
        const columnTitles = {
            'todo': 'To Do',
            'in-progress': 'In Progress',
            'review': 'Review',
            'done': 'Done'
        };

        kanbanBoard.innerHTML = columns.map(column => {
            const tasks = project.tasks.filter(task => task.status === column);
            return `
                <div class="kanban-column">
                    <div class="kanban-column-header">
                        <h4>${columnTitles[column]}</h4>
                        <span class="column-count">${tasks.length}</span>
                    </div>
                    <div class="kanban-cards">
                        ${tasks.map(task => `
                            <div class="kanban-card ${task.status === 'done' ? 'completed' : ''}">
                                <div class="kanban-card-header">
                                    <h5>${task.title}</h5>
                                    <span class="priority-badge priority-${task.priority}">${task.priority}</span>
                                </div>
                                <p class="kanban-card-description">${task.description}</p>
                                <div class="kanban-card-footer">
                                    <div class="card-assignee">
                                        <div class="avatar-small">${task.assignee.charAt(0).toUpperCase()}</div>
                                        <span>${task.assignee}</span>
                                    </div>
                                    <span class="due-date">${new Date(task.dueDate).toLocaleDateString()}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');
    },

    /**
     * Render sprint panel
     */
    renderSprintPanel() {
        const sprintPanel = document.querySelector('.sprint-panel .sidebar-section');
        if (!sprintPanel) return;

        const sprint = AppState.getCurrentSprint();
        if (!sprint) return;

        const completedTasks = sprint.tasks.filter(task => task.status === 'done').length;
        const totalTasks = sprint.tasks.length;
        const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

        sprintPanel.innerHTML = `
            <div class="section-header">
                <h4>Current Sprint</h4>
            </div>
            <div class="sprint-info">
                <h5>${sprint.name}</h5>
                <p class="sprint-dates">${new Date(sprint.startDate).toLocaleDateString()} - ${new Date(sprint.endDate).toLocaleDateString()}</p>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progressPercent}%"></div>
                </div>
            </div>
            <div class="sprint-stats-grid">
                <div class="stat-item">
                    <span class="stat-value">${completedTasks}</span>
                    <span class="stat-label">Completed</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">${totalTasks - completedTasks}</span>
                    <span class="stat-label">Remaining</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">${progressPercent}%</span>
                    <span class="stat-label">Progress</span>
                </div>
            </div>
        `;
    },

    /**
     * Render team panel
     */
    renderTeamPanel() {
        const teamPanel = document.querySelector('.team-panel .sidebar-section');
        if (!teamPanel) return;

        const teamMembers = AppState.getCurrentProject()?.team || [];

        teamPanel.innerHTML = `
            <div class="section-header">
                <h4>Team Members</h4>
            </div>
            <div class="team-members">
                ${teamMembers.map(member => `
                    <div class="team-member">
                        <div class="avatar-small member-avatar">${member.name.charAt(0).toUpperCase()}</div>
                        <div class="member-info">
                            <span class="member-name">${member.name}</span>
                            <span class="member-role">${member.role}</span>
                        </div>
                        <div class="member-status status-${member.status}"></div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    /**
     * Render files panel
     */
    renderFilesPanel() {
        const filesPanel = document.querySelector('.files-panel .sidebar-section');
        if (!filesPanel) return;

        const files = AppState.getCurrentProject()?.files || [];

        filesPanel.innerHTML = `
            <div class="section-header">
                <h4>Recent Files</h4>
            </div>
            <div class="files-list">
                ${files.map(file => `
                    <div class="file-item">
                        <span class="file-icon">${this.getFileIcon(file.type)}</span>
                        <div class="file-info">
                            <span class="file-name">${file.name}</span>
                            <span class="file-meta">${file.size} • ${file.uploadedBy} • ${file.uploadedAt}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    /**
     * Render project chat
     */
    renderProjectChat() {
        const chatSection = document.querySelector('.chat-section .project-section');
        if (!chatSection) return;

        const messages = AppState.getCurrentProject()?.chat || [];

        chatSection.innerHTML = `
            <div class="section-header">
                <h4>Project Chat</h4>
            </div>
            <div class="chat-messages">
                ${messages.map(message => `
                    <div class="chat-message">
                        <div class="avatar-small message-avatar">${message.author.charAt(0).toUpperCase()}</div>
                        <div class="message-content">
                            <div class="message-header">
                                <span class="message-author">${message.author}</span>
                                <span class="message-time">${message.time}</span>
                            </div>
                            <p class="message-text">${message.text}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="chat-input">
                <input type="text" class="chat-input-field" placeholder="Type a message..." />
                <button class="btn btn-primary">Send</button>
            </div>
        `;
    },

    /**
     * Render project activity
     */
    renderProjectActivity() {
        const activitySection = document.querySelector('.activity-section .project-section');
        if (!activitySection) return;

        const activities = AppState.getCurrentProject()?.activity || [];

        activitySection.innerHTML = `
            <div class="section-header">
                <h4>Recent Activity</h4>
            </div>
            <div class="activity-timeline">
                ${activities.map(activity => `
                    <div class="timeline-item">
                        <span class="timeline-icon">${activity.icon}</span>
                        <div class="timeline-content">
                            <p class="timeline-text">${activity.text}</p>
                            <span class="timeline-time">${activity.time}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    /**
     * Render project analytics
     */
    renderProjectAnalytics() {
        // Render charts after a short delay to ensure DOM is ready
        setTimeout(() => {
            this.renderTaskStatusChart();
            this.renderSprintBurndownChart();
            this.renderTeamProductivityChart();
        }, 100);
    },

    /**
     * Render task status pie chart
     */
    renderTaskStatusChart() {
        const canvas = document.getElementById('taskStatusChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const project = AppState.getCurrentProject();
        if (!project) return;

        const statusCounts = {
            todo: project.tasks.filter(task => task.status === 'todo').length,
            'in-progress': project.tasks.filter(task => task.status === 'in-progress').length,
            review: project.tasks.filter(task => task.status === 'review').length,
            done: project.tasks.filter(task => task.status === 'done').length
        };

        const data = [statusCounts.todo, statusCounts['in-progress'], statusCounts.review, statusCounts.done];
        const colors = ['#e3f2fd', '#fff3e0', '#f3e5f5', '#e8f5e8'];
        const borderColors = ['#2196f3', '#ff9800', '#9c27b0', '#4caf50'];

        this.drawPieChart(ctx, data, colors, borderColors);
    },

    /**
     * Render sprint burndown bar chart
     */
    renderSprintBurndownChart() {
        const canvas = document.getElementById('sprintBurndownChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const sprint = AppState.getCurrentSprint();
        if (!sprint) return;

        // Sample burndown data (remaining tasks over time)
        const data = [20, 18, 15, 12, 10, 8, 6, 4, 2, 0];
        const labels = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7', 'Day 8', 'Day 9', 'Day 10'];

        this.drawBarChart(ctx, data, labels, '#2196f3');
    },

    /**
     * Render team productivity line chart
     */
    renderTeamProductivityChart() {
        const canvas = document.getElementById('teamProductivityChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        // Sample productivity data
        const data = [5, 7, 6, 8, 9, 7, 10, 8, 9, 11];
        const labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8', 'Week 9', 'Week 10'];

        this.drawLineChart(ctx, data, labels, '#4caf50');
    },

    /**
     * Draw pie chart
     */
    drawPieChart(ctx, data, colors, borderColors) {
        const centerX = ctx.canvas.width / 2;
        const centerY = ctx.canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 20;

        let total = data.reduce((sum, value) => sum + value, 0);
        let startAngle = -Math.PI / 2;

        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

        data.forEach((value, index) => {
            if (value === 0) return;

            const sliceAngle = (value / total) * 2 * Math.PI;
            const endAngle = startAngle + sliceAngle;

            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, startAngle, endAngle);
            ctx.closePath();
            ctx.fillStyle = colors[index];
            ctx.fill();
            ctx.strokeStyle = borderColors[index];
            ctx.lineWidth = 2;
            ctx.stroke();

            startAngle = endAngle;
        });
    },

    /**
     * Draw bar chart
     */
    drawBarChart(ctx, data, labels, color) {
        const width = ctx.canvas.width;
        const height = ctx.canvas.height;
        const barWidth = (width - 40) / data.length;
        const maxValue = Math.max(...data);

        ctx.clearRect(0, 0, width, height);

        // Draw bars
        data.forEach((value, index) => {
            const barHeight = (value / maxValue) * (height - 60);
            const x = 20 + index * barWidth;
            const y = height - 40 - barHeight;

            ctx.fillStyle = color;
            ctx.fillRect(x, y, barWidth - 5, barHeight);

            ctx.strokeStyle = color;
            ctx.lineWidth = 1;
            ctx.strokeRect(x, y, barWidth - 5, barHeight);
        });

        // Draw labels
        ctx.fillStyle = '#666';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        data.forEach((value, index) => {
            const x = 20 + index * barWidth + (barWidth - 5) / 2;
            const y = height - 20;
            ctx.fillText(labels[index], x, y);
        });
    },

    /**
     * Draw line chart
     */
    drawLineChart(ctx, data, labels, color) {
        const width = ctx.canvas.width;
        const height = ctx.canvas.height;
        const maxValue = Math.max(...data);
        const pointSpacing = (width - 40) / (data.length - 1);

        ctx.clearRect(0, 0, width, height);

        // Draw line
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();

        data.forEach((value, index) => {
            const x = 20 + index * pointSpacing;
            const y = height - 40 - (value / maxValue) * (height - 60);

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }

            // Draw point
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, 2 * Math.PI);
            ctx.fill();
            ctx.stroke();
        });

        ctx.stroke();

        // Draw labels
        ctx.fillStyle = '#666';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        data.forEach((value, index) => {
            const x = 20 + index * pointSpacing;
            const y = height - 20;
            ctx.fillText(labels[index], x, y);
        });
    },

    /**
     * Get file icon based on type
     */
    getFileIcon(type) {
        const icons = {
            'pdf': '📄',
            'doc': '📝',
            'xls': '📊',
            'ppt': '📽️',
            'img': '🖼️',
            'zip': '📦',
            'code': '💻'
        };
        return icons[type] || '📄';
    },

    // ============================================
    // ENHANCED KANBAN BOARD FUNCTIONALITY
    // ============================================

    /**
     * Initialize Kanban board functionality
     */
    initKanbanBoard() {
        this.initDragAndDrop();
        this.initKanbanFilters();
        this.initTaskModals();
        this.initSprintFeatures();
        this.initTeamWorkload();
        this.initChatSystem();
        this.initActivityTimeline();
        this.initAnalytics();
        this.initFreeLimitBanner();
        console.log('Kanban board functionality initialized');
    },

    /**
     * Initialize drag and drop functionality
     */
    initDragAndDrop() {
        const kanbanBoard = document.getElementById('kanban-board');
        if (!kanbanBoard) return;

        let draggedElement = null;
        let placeholder = null;

        // Create placeholder element
        placeholder = document.createElement('div');
        placeholder.className = 'kanban-card placeholder';
        placeholder.innerHTML = '<div style="height: 60px; background: var(--theme-border); border-radius: var(--radius-md);"></div>';

        kanbanBoard.addEventListener('dragstart', (e) => {
            if (e.target.classList.contains('kanban-card') && !e.target.classList.contains('completed')) {
                draggedElement = e.target;
                e.target.classList.add('dragging');
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/html', e.target.outerHTML);
            } else {
                e.preventDefault();
            }
        });

        kanbanBoard.addEventListener('dragend', (e) => {
            if (draggedElement) {
                draggedElement.classList.remove('dragging');
                draggedElement = null;
            }
            // Remove placeholder
            const existingPlaceholder = kanbanBoard.querySelector('.placeholder');
            if (existingPlaceholder) {
                existingPlaceholder.remove();
            }
        });

        kanbanBoard.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';

            const column = e.target.closest('.kanban-column');
            if (column && draggedElement) {
                column.classList.add('drag-over');

                const cardsContainer = column.querySelector('.kanban-cards');
                if (cardsContainer) {
                    const afterElement = this.getDragAfterElement(cardsContainer, e.clientY);
                    const existingPlaceholder = cardsContainer.querySelector('.placeholder');

                    if (afterElement) {
                        if (existingPlaceholder) {
                            cardsContainer.insertBefore(existingPlaceholder, afterElement);
                        } else {
                            cardsContainer.insertBefore(placeholder, afterElement);
                        }
                    } else {
                        if (existingPlaceholder) {
                            cardsContainer.appendChild(existingPlaceholder);
                        } else {
                            cardsContainer.appendChild(placeholder);
                        }
                    }
                }
            }
        });

        kanbanBoard.addEventListener('dragleave', (e) => {
            const column = e.target.closest('.kanban-column');
            if (column && !column.contains(e.relatedTarget)) {
                column.classList.remove('drag-over');
            }
        });

        kanbanBoard.addEventListener('drop', (e) => {
            e.preventDefault();

            const column = e.target.closest('.kanban-column');
            if (column && draggedElement) {
                column.classList.remove('drag-over');

                const cardsContainer = column.querySelector('.kanban-cards');
                const placeholder = cardsContainer.querySelector('.placeholder');

                if (placeholder) {
                    cardsContainer.replaceChild(draggedElement, placeholder);
                } else {
                    cardsContainer.appendChild(draggedElement);
                }

                // Update task status
                const newStatus = column.dataset.status;
                const taskId = draggedElement.dataset.taskId;
                this.updateTaskStatus(taskId, newStatus);

                // Update column counts
                this.updateColumnCounts();

                // Show success feedback
                this.showToast('Task moved successfully', 'success');
            }
        });
    },

    /**
     * Get the element to insert dragged item after
     */
    getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('.kanban-card:not(.dragging):not(.placeholder)')];

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;

            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    },

    /**
     * Update task status
     */
    updateTaskStatus(taskId, newStatus) {
        // In a real app, this would make an API call
        console.log(`Updating task ${taskId} to status ${newStatus}`);

        // Update local state
        const task = AppState.tasks.find(t => t.id == taskId);
        if (task) {
            task.status = newStatus;
            task.updatedAt = new Date().toISOString();
        }

        // Update activity timeline
        this.addActivityItem('task_moved', {
            taskId: taskId,
            taskTitle: task ? task.title : 'Unknown Task',
            oldStatus: task ? task.status : 'unknown',
            newStatus: newStatus
        });
    },

    /**
     * Update column counts
     */
    updateColumnCounts() {
        const columns = document.querySelectorAll('.kanban-column');
        columns.forEach(column => {
            const status = column.dataset.status;
            const cards = column.querySelectorAll('.kanban-card:not(.placeholder)');
            const countElement = column.querySelector('.column-count');
            if (countElement) {
                countElement.textContent = cards.length;
            }
        });
    },

    /**
     * Initialize Kanban filters
     */
    initKanbanFilters() {
        // Filter toggle
        const filterBtn = document.querySelector('.kanban-controls .btn:nth-child(1)');
        if (filterBtn) {
            filterBtn.addEventListener('click', () => this.toggleKanbanFilters());
        }

        // Sort toggle
        const sortBtn = document.querySelector('.kanban-controls .btn:nth-child(2)');
        if (sortBtn) {
            sortBtn.addEventListener('click', () => this.toggleKanbanSort());
        }

        // Bulk actions
        const bulkBtn = document.querySelector('.kanban-controls .btn:nth-child(3)');
        if (bulkBtn) {
            bulkBtn.addEventListener('click', () => this.openBulkActionsModal());
        }

        // Add task button
        const addTaskBtn = document.querySelector('.kanban-controls .btn-primary');
        if (addTaskBtn) {
            addTaskBtn.addEventListener('click', () => this.openTaskModal());
        }
    },

    /**
     * Toggle Kanban filters
     */
    toggleKanbanFilters() {
        const filters = document.getElementById('kanban-filters');
        if (filters) {
            filters.classList.toggle('hidden');
        }
    },

    /**
     * Toggle Kanban sort
     */
    toggleKanbanSort() {
        // Implement sort functionality
        this.showToast('Sort functionality coming soon', 'info');
    },

    /**
     * Open bulk actions modal
     */
    openBulkActionsModal() {
        // Implement bulk actions modal
        this.showToast('Bulk actions functionality coming soon', 'info');
    },

    /**
     * Initialize task modals
     */
    initTaskModals() {
        // Task modal buttons
        document.addEventListener('click', (e) => {
            if (e.target.matches('[onclick*="openTaskModal"]')) {
                e.preventDefault();
                this.openTaskModal();
            }
            if (e.target.matches('[onclick*="openInviteModal"]')) {
                e.preventDefault();
                this.openInviteModal();
            }
            if (e.target.matches('[onclick*="openProjectSettings"]')) {
                e.preventDefault();
                this.openProjectSettings();
            }
            if (e.target.matches('[onclick*="openUpgradeModal"]')) {
                e.preventDefault();
                this.openUpgradeModal();
            }
        });
    },

    /**
     * Open task modal
     */
    openTaskModal(taskId = null) {
        const modal = document.getElementById('task-modal') || this.createTaskModal();
        const form = modal.querySelector('#task-form');

        if (taskId) {
            // Edit existing task
            const task = AppState.tasks.find(t => t.id == taskId);
            if (task) {
                form.title.value = task.title;
                form.description.value = task.description;
                form.priority.value = task.priority;
                form.assignee.value = task.assignee;
                form.dueDate.value = task.dueDate ? task.dueDate.split('T')[0] : '';
                form.labels.value = task.labels ? task.labels.join(', ') : '';
            }
            modal.querySelector('.modal-title').textContent = 'Edit Task';
        } else {
            // New task
            form.reset();
            modal.querySelector('.modal-title').textContent = 'Create New Task';
        }

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    },

    /**
     * Create task modal
     */
    createTaskModal() {
        const modal = document.createElement('div');
        modal.id = 'task-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title">Create New Task</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <form id="task-form">
                    <div class="form-group">
                        <label for="task-title">Title *</label>
                        <input type="text" id="task-title" name="title" required>
                    </div>
                    <div class="form-group">
                        <label for="task-description">Description</label>
                        <textarea id="task-description" name="description" rows="3"></textarea>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="task-priority">Priority</label>
                            <select id="task-priority" name="priority">
                                <option value="low">Low</option>
                                <option value="medium" selected>Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="task-assignee">Assignee</label>
                            <select id="task-assignee" name="assignee">
                                <option value="">Unassigned</option>
                                <option value="alice">Alice Johnson</option>
                                <option value="bob">Bob Smith</option>
                                <option value="charlie">Charlie Brown</option>
                                <option value="diana">Diana Wilson</option>
                                <option value="eva">Eva Davis</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="task-due-date">Due Date</label>
                            <input type="date" id="task-due-date" name="dueDate">
                        </div>
                        <div class="form-group">
                            <label for="task-labels">Labels</label>
                            <input type="text" id="task-labels" name="labels" placeholder="frontend, backend, design">
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn btn-secondary" onclick="App.closeModal('task-modal')">Cancel</button>
                        <button type="submit" class="btn btn-primary">Save Task</button>
                    </div>
                </form>
            </div>
        `;

        document.body.appendChild(modal);

        // Form submission
        const form = modal.querySelector('#task-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveTask(new FormData(form));
            this.closeModal('task-modal');
        });

        return modal;
    },

    /**
     * Save task
     */
    saveTask(formData) {
        const taskData = {
            title: formData.get('title'),
            description: formData.get('description'),
            priority: formData.get('priority'),
            assignee: formData.get('assignee'),
            dueDate: formData.get('dueDate'),
            labels: formData.get('labels') ? formData.get('labels').split(',').map(l => l.trim()) : [],
            status: 'backlog',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        // In a real app, this would make an API call
        const newTask = {
            id: Date.now(),
            ...taskData
        };

        AppState.tasks.push(newTask);

        // Add to Kanban board
        this.addTaskToKanban(newTask);

        // Update activity
        this.addActivityItem('task_created', { taskTitle: newTask.title });

        this.showToast('Task created successfully', 'success');
    },

    /**
     * Add task to Kanban board
     */
    addTaskToKanban(task) {
        const column = document.querySelector(`.kanban-column[data-status="${task.status}"]`);
        if (column) {
            const cardsContainer = column.querySelector('.kanban-cards');
            const taskCard = this.createTaskCard(task);
            cardsContainer.appendChild(taskCard);
            this.updateColumnCounts();
        }
    },

    /**
     * Create task card element
     */
    createTaskCard(task) {
        const card = document.createElement('div');
        card.className = 'kanban-card';
        card.dataset.taskId = task.id;
        card.draggable = true;

        const assignee = AppState.teamMembers.find(m => m.id === task.assignee);
        const assigneeInitial = assignee ? assignee.name.split(' ').map(n => n[0]).join('') : '?';

        card.innerHTML = `
            <div class="kanban-card-header">
                <h5>${task.title}</h5>
                <div class="card-badges">
                    <span class="priority-badge priority-${task.priority}">High</span>
                    ${task.labels.map(label => `<span class="task-label label-${label}">${label}</span>`).join('')}
                </div>
            </div>
            <p class="kanban-card-description">${task.description || 'No description'}</p>
            <div class="task-metadata">
                <div class="subtasks">
                    <span class="subtask-count">0/0</span>
                </div>
                <div class="due-date ${this.isOverdue(task.dueDate) ? 'overdue' : ''}">${this.formatDate(task.dueDate)}</div>
            </div>
            <div class="kanban-card-footer">
                <div class="card-assignees">
                    ${task.assignee ? `<div class="avatar-small">${assigneeInitial}</div>` : ''}
                </div>
                <div class="card-actions">
                    <button class="card-action-btn" onclick="App.showTaskContextMenu(event, ${task.id})">⋯</button>
                </div>
            </div>
        `;

        return card;
    },

    /**
     * Show task context menu
     */
    showTaskContextMenu(event, taskId) {
        event.stopPropagation();

        // Remove existing context menus
        document.querySelectorAll('.context-menu').forEach(menu => menu.remove());

        const menu = document.createElement('div');
        menu.className = 'context-menu';
        menu.innerHTML = `
            <div class="context-menu-item" onclick="App.editTask(${taskId})">✏️ Edit</div>
            <div class="context-menu-item" onclick="App.duplicateTask(${taskId})">📋 Duplicate</div>
            <div class="context-menu-item" onclick="App.moveTask(${taskId})">➡️ Move</div>
            <div class="context-menu-item danger" onclick="App.deleteTask(${taskId})">🗑️ Delete</div>
        `;

        document.body.appendChild(menu);

        // Position menu
        const rect = event.target.getBoundingClientRect();
        menu.style.left = `${rect.left}px`;
        menu.style.top = `${rect.bottom + 5}px`;

        // Close on outside click
        document.addEventListener('click', () => menu.remove(), { once: true });
    },

    /**
     * Edit task
     */
    editTask(taskId) {
        this.openTaskModal(taskId);
    },

    /**
     * Duplicate task
     */
    duplicateTask(taskId) {
        const originalTask = AppState.tasks.find(t => t.id == taskId);
        if (originalTask) {
            const duplicatedTask = {
                ...originalTask,
                id: Date.now(),
                title: `${originalTask.title} (Copy)`,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };

            AppState.tasks.push(duplicatedTask);
            this.addTaskToKanban(duplicatedTask);
            this.showToast('Task duplicated successfully', 'success');
        }
    },

    /**
     * Move task
     */
    moveTask(taskId) {
        // Implement move task functionality
        this.showToast('Move task functionality coming soon', 'info');
    },

    /**
     * Delete task
     */
    deleteTask(taskId) {
        if (confirm('Are you sure you want to delete this task?')) {
            // Remove from state
            AppState.tasks = AppState.tasks.filter(t => t.id != taskId);

            // Remove from DOM
            const taskCard = document.querySelector(`[data-task-id="${taskId}"]`);
            if (taskCard) {
                taskCard.remove();
                this.updateColumnCounts();
            }

            this.showToast('Task deleted successfully', 'success');
        }
    },

    /**
     * Add task to specific column
     */
    addTaskToColumn(status) {
        const task = {
            id: Date.now(),
            title: `New Task ${Date.now()}`,
            description: '',
            priority: 'medium',
            assignee: '',
            dueDate: '',
            labels: [],
            status: status,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        AppState.tasks.push(task);
        this.addTaskToKanban(task);
        this.showToast('Task added successfully', 'success');
    },

    /**
     * Initialize sprint features
     */
    initSprintFeatures() {
        // Sprint comparison
        const compareBtn = document.querySelector('.comparison-controls .btn');
        if (compareBtn) {
            compareBtn.addEventListener('click', () => this.compareSprints());
        }
    },

    /**
     * Compare sprints
     */
    compareSprints() {
        const select = document.getElementById('sprint-compare-select');
        if (select) {
            const selectedSprint = select.value;
            this.showToast(`Comparing with Sprint ${selectedSprint}`, 'info');
            // Implement sprint comparison logic
        }
    },

    /**
     * Initialize team workload
     */
    initTeamWorkload() {
        const chartBtn = document.querySelector('.workload-controls .btn');
        if (chartBtn) {
            chartBtn.addEventListener('click', () => this.toggleWorkloadView());
        }
    },

    /**
     * Toggle workload view
     */
    toggleWorkloadView() {
        this.showToast('Chart view functionality coming soon', 'info');
    },

    /**
     * Initialize chat system
     */
    initChatSystem() {
        // Chat input
        const chatInput = document.getElementById('chat-input-field');
        if (chatInput) {
            chatInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendChatMessage();
                }
            });
        }

        // Send button
        const sendBtn = document.querySelector('.chat-input .btn-primary');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.sendChatMessage());
        }

        // Attachment button
        const attachBtn = document.querySelector('.chat-input .btn-secondary');
        if (attachBtn) {
            attachBtn.addEventListener('click', () => this.openAttachmentModal());
        }

        // Chat controls
        document.addEventListener('click', (e) => {
            if (e.target.matches('[onclick*="openFullChat"]')) {
                this.showToast('Full chat view coming soon', 'info');
            }
            if (e.target.matches('[onclick*="toggleChatNotifications"]')) {
                this.toggleChatNotifications();
            }
        });
    },

    /**
     * Send chat message
     */
    sendChatMessage() {
        const input = document.getElementById('chat-input-field');
        if (!input || !input.value.trim()) return;

        const message = {
            id: Date.now(),
            author: 'You',
            avatar: 'U',
            text: input.value.trim(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            type: 'user'
        };

        this.addChatMessage(message);
        input.value = '';

        // Simulate typing indicator
        this.showTypingIndicator();
        setTimeout(() => {
            this.hideTypingIndicator();
            // Simulate response
            setTimeout(() => {
                const response = {
                    id: Date.now() + 1,
                    author: 'Alice Johnson',
                    avatar: 'A',
                    text: 'Thanks for the update! I\'ll review it shortly.',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    type: 'response'
                };
                this.addChatMessage(response);
            }, 1000);
        }, 2000);
    },

    /**
     * Add chat message
     */
    addChatMessage(message) {
        const chatMessages = document.getElementById('chat-messages');
        if (!chatMessages) return;

        const messageElement = document.createElement('div');
        messageElement.className = 'chat-message';
        messageElement.innerHTML = `
            <div class="message-avatar">
                <div class="avatar-small">${message.avatar}</div>
            </div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-author">${message.author}</span>
                    <span class="message-time">${message.time}</span>
                </div>
                <p class="message-text">${message.text}</p>
                ${message.attachments ? message.attachments.map(att => `
                    <div class="message-attachments">
                        <div class="attachment">
                            <span class="attachment-icon">${this.getFileIcon(att.type)}</span>
                            <span class="attachment-name">${att.name}</span>
                            <span class="attachment-size">${att.size}</span>
                        </div>
                    </div>
                `).join('') : ''}
            </div>
        `;

        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    },

    /**
     * Show typing indicator
     */
    showTypingIndicator() {
        const typingIndicator = document.getElementById('chat-typing');
        if (typingIndicator) {
            typingIndicator.style.display = 'block';
        }
    },

    /**
     * Hide typing indicator
     */
    hideTypingIndicator() {
        const typingIndicator = document.getElementById('chat-typing');
        if (typingIndicator) {
            typingIndicator.style.display = 'none';
        }
    },

    /**
     * Toggle chat notifications
     */
    toggleChatNotifications() {
        AppState.chatNotifications = !AppState.chatNotifications;
        this.showToast(`Chat notifications ${AppState.chatNotifications ? 'enabled' : 'disabled'}`, 'info');
    },

    /**
     * Open attachment modal
     */
    openAttachmentModal() {
        this.showToast('Attachment functionality coming soon', 'info');
    },

    /**
     * Initialize activity timeline
     */
    initActivityTimeline() {
        // Activity filters
        document.addEventListener('click', (e) => {
            if (e.target.matches('[onclick*="filterActivity"]')) {
                const filter = e.target.getAttribute('onclick').match(/'([^']+)'/)[1];
                this.filterActivity(filter);
            }
        });
    },

    /**
     * Filter activity
     */
    filterActivity(filter) {
        const timeline = document.getElementById('activity-timeline');
        if (!timeline) return;

        const items = timeline.querySelectorAll('.timeline-item');
        items.forEach(item => {
            if (filter === 'all') {
                item.style.display = 'flex';
            } else {
                // Implement filtering logic based on activity type
                item.style.display = 'flex'; // For now, show all
            }
        });

        this.showToast(`Filtered by ${filter}`, 'info');
    },

    /**
     * Add activity item
     */
    addActivityItem(type, data) {
        const timeline = document.getElementById('activity-timeline');
        if (!timeline) return;

        const activityText = this.getActivityText(type, data);
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.innerHTML = `
            <div class="timeline-icon">${this.getActivityIcon(type)}</div>
            <div class="timeline-content">
                <p class="timeline-text">${activityText}</p>
                <span class="timeline-time">Just now</span>
            </div>
        `;

        timeline.insertBefore(item, timeline.firstChild);
    },

    /**
     * Get activity text
     */
    getActivityText(type, data) {
        const templates = {
            task_created: `<strong>${data.taskTitle}</strong> was created`,
            task_completed: `<strong>${data.taskTitle}</strong> was completed`,
            task_moved: `<strong>${data.taskTitle}</strong> moved from ${data.oldStatus} to ${data.newStatus}`,
            member_joined: `<strong>${data.memberName}</strong> joined the project`,
            file_uploaded: `<strong>${data.fileName}</strong> was uploaded`
        };
        return templates[type] || 'Activity occurred';
    },

    /**
     * Get activity icon
     */
    getActivityIcon(type) {
        const icons = {
            task_created: '📝',
            task_completed: '✅',
            task_moved: '➡️',
            member_joined: '👥',
            file_uploaded: '📎'
        };
        return icons[type] || '📌';
    },

    /**
     * Initialize analytics
     */
    initAnalytics() {
        // Initialize charts when page loads
        setTimeout(() => {
            this.renderCharts();
        }, 100);

        // Export button
        document.addEventListener('click', (e) => {
            if (e.target.matches('[onclick*="exportAnalytics"]')) {
                this.exportAnalytics();
            }
            if (e.target.matches('[onclick*="openFullAnalytics"]')) {
                this.showToast('Full analytics view coming soon', 'info');
            }
        });
    },

    /**
     * Render charts
     */
    renderCharts() {
        this.renderTaskStatusChart();
        this.renderSprintBurndownChart();
        this.renderProductivityChart();
        this.renderTaskDistributionChart();
    },

    /**
     * Render task status chart
     */
    renderTaskStatusChart() {
        const canvas = document.getElementById('taskStatusChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const data = [8, 5, 3, 2, 14]; // Backlog, To Do, In Progress, Testing, Completed
        const labels = ['Backlog', 'To Do', 'In Progress', 'Testing', 'Completed'];
        const colors = ['#e3f2fd', '#fff3e0', '#f3e5f5', '#e8f5e8', '#2dce89'];

        this.drawPieChart(ctx, data, labels, colors);
    },

    /**
     * Render sprint burndown chart
     */
    renderSprintBurndownChart() {
        const canvas = document.getElementById('sprintBurndownChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const planned = [68, 60, 52, 44, 36, 28, 20, 12, 4, 0];
        const actual = [68, 65, 58, 50, 45, 35, 25, 18, 8, 0];
        const labels = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7', 'Day 8', 'Day 9', 'Day 10'];

        this.drawLineChart(ctx, planned, labels, '#5e72e4');
        this.drawLineChart(ctx, actual, labels, '#2dce89');
    },

    /**
     * Render productivity chart
     */
    renderProductivityChart() {
        const canvas = document.getElementById('productivityChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const tasks = [2, 3, 4, 3, 5, 4, 6];
        const points = [8, 12, 16, 12, 20, 16, 24];
        const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

        this.drawBarChart(ctx, tasks, labels, '#5e72e4');
        this.drawBarChart(ctx, points, labels, '#f5a623');
    },

    /**
     * Render task distribution chart
     */
    renderTaskDistributionChart() {
        const canvas = document.getElementById('taskDistributionChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const data = [3, 4, 3, 2, 2];
        const labels = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eva'];
        const colors = ['#5e72e4', '#2dce89', '#f5a623', '#fb6340', '#8965e0'];

        this.drawBarChart(ctx, data, labels, colors[0]);
    },

    /**
     * Export analytics
     */
    exportAnalytics() {
        this.showToast('Analytics export functionality coming soon', 'info');
    },

    /**
     * Initialize free limit banner
     */
    initFreeLimitBanner() {
        // Check if user is on free plan and show banner
        if (AppState.user.plan === 'free' && AppState.tasks.length >= 10) {
            this.showFreeLimitBanner();
        }
    },

    /**
     * Show free limit banner
     */
    showFreeLimitBanner() {
        const banner = document.getElementById('free-limit-banner');
        if (banner) {
            banner.classList.remove('hidden');
        }
    },

    /**
     * Close free limit banner
     */
    closeFreeLimitBanner() {
        const banner = document.getElementById('free-limit-banner');
        if (banner) {
            banner.classList.add('hidden');
        }
    },

    /**
     * Open invite modal
     */
    openInviteModal() {
        const modal = document.getElementById('invite-modal') || this.createInviteModal();
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    },

    /**
     * Create invite modal
     */
    createInviteModal() {
        const modal = document.createElement('div');
        modal.id = 'invite-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Invite Team Member</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label for="invite-email">Email Address</label>
                        <input type="email" id="invite-email" placeholder="user@example.com">
                    </div>
                    <div class="form-group">
                        <label for="invite-role">Role</label>
                        <select id="invite-role">
                            <option value="member">Member</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="invite-message">Personal Message (Optional)</label>
                        <textarea id="invite-message" rows="3" placeholder="Welcome to our team!"></textarea>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="App.closeModal('invite-modal')">Cancel</button>
                    <button class="btn btn-primary" onclick="App.sendInvite()">Send Invite</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        return modal;
    },

    /**
     * Send invite
     */
    sendInvite() {
        const email = document.getElementById('invite-email').value;
        const role = document.getElementById('invite-role').value;

        if (!email) {
            this.showToast('Please enter an email address', 'error');
            return;
        }

        // In a real app, this would send an API request
        this.showToast(`Invite sent to ${email}`, 'success');
        this.closeModal('invite-modal');
    },

    /**
     * Open project settings
     */
    openProjectSettings() {
        this.showToast('Project settings functionality coming soon', 'info');
    },

    /**
     * Open upgrade modal
     */
    openUpgradeModal() {
        const modal = document.getElementById('upgrade-modal') || this.createUpgradeModal();
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    },

    /**
     * Create upgrade modal
     */
    createUpgradeModal() {
        const modal = document.createElement('div');
        modal.id = 'upgrade-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content large">
                <div class="modal-header">
                    <h3>Upgrade Your Plan</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="pricing-grid">
                        <div class="pricing-card">
                            <div class="pricing-header">
                                <h4>Free</h4>
                                <div class="price">$0<span>/month</span></div>
                            </div>
                            <ul class="features">
                                <li>Up to 10 tasks</li>
                                <li>3 team members</li>
                                <li>Basic features</li>
                                <li>Email support</li>
                            </ul>
                            <button class="btn btn-outline" disabled>Current Plan</button>
                        </div>
                        <div class="pricing-card popular">
                            <div class="pricing-badge">Most Popular</div>
                            <div class="pricing-header">
                                <h4>Pro</h4>
                                <div class="price">$9<span>/month</span></div>
                            </div>
                            <ul class="features">
                                <li>Unlimited tasks</li>
                                <li>Unlimited team members</li>
                                <li>All features</li>
                                <li>Priority support</li>
                                <li>Advanced analytics</li>
                            </ul>
                            <button class="btn btn-primary" onclick="App.upgradeToPro()">Upgrade to Pro</button>
                        </div>
                        <div class="pricing-card">
                            <div class="pricing-header">
                                <h4>Enterprise</h4>
                                <div class="price">$29<span>/month</span></div>
                            </div>
                            <ul class="features">
                                <li>Everything in Pro</li>
                                <li>Custom integrations</li>
                                <li>Dedicated support</li>
                                <li>SLA guarantee</li>
                                <li>Custom branding</li>
                            </ul>
                            <button class="btn btn-outline" onclick="App.upgradeToEnterprise()">Contact Sales</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        return modal;
    },

    /**
     * Upgrade to Pro
     */
    upgradeToPro() {
        this.showToast('Redirecting to payment...', 'info');
        // In a real app, this would redirect to payment processor
        setTimeout(() => {
            this.closeModal('upgrade-modal');
            this.showToast('Welcome to TaskFlow Pro!', 'success');
        }, 2000);
    },

    /**
     * Upgrade to Enterprise
     */
    upgradeToEnterprise() {
        this.showToast('Opening contact form...', 'info');
        // In a real app, this would open a contact form
    },

    /**
     * Render team dashboard
     */
    renderTeamDashboard() {
        this.renderTeamOverview();
        this.renderTeamMembers();
        this.renderWorkloadCharts();
        this.renderTeamActivity();
        this.renderTeamProjects();
    },

    /**
     * Render team overview section
     */
    renderTeamOverview() {
        const overview = document.querySelector('.team-overview');
        if (!overview) return;

        const totalMembers = AppState.teamMembers.length;
        const activeMembers = AppState.teamMembers.filter(m => m.status === 'active').length;
        const totalProjects = AppState.projects.length;
        const avgWorkload = Math.round(AppState.teamMembers.reduce((sum, m) => sum + m.workload, 0) / totalMembers);

        overview.innerHTML = `
            <div class="overview-card">
                <div class="overview-icon">👥</div>
                <div class="overview-content">
                    <span class="overview-number">${totalMembers}</span>
                    <span class="overview-label">Total Members</span>
                </div>
            </div>
            <div class="overview-card">
                <div class="overview-icon">🟢</div>
                <div class="overview-content">
                    <span class="overview-number">${activeMembers}</span>
                    <span class="overview-label">Active Now</span>
                </div>
            </div>
            <div class="overview-card">
                <div class="overview-icon">📊</div>
                <div class="overview-content">
                    <span class="overview-number">${avgWorkload}%</span>
                    <span class="overview-label">Avg Workload</span>
                </div>
            </div>
            <div class="overview-card">
                <div class="overview-icon">📁</div>
                <div class="overview-content">
                    <span class="overview-number">${totalProjects}</span>
                    <span class="overview-label">Projects</span>
                </div>
            </div>
        `;
    },

    /**
     * Render team members section
     */
    renderTeamMembers() {
        const membersGrid = document.querySelector('.team-members-grid');
        if (!membersGrid) return;

        const membersHtml = AppState.teamMembers.map(member => {
            const workloadClass = member.workload > 80 ? 'high' : member.workload > 60 ? 'medium' : 'low';
            const statusClass = member.status === 'active' ? 'online' : 'offline';

            return `
                <div class="member-card">
                    <div class="member-header">
                        <div class="member-avatar">
                            <img src="${member.avatar}" alt="${member.name}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiM2MzY2RjEiLz4KPHBhdGggZD0iTTIwIDIwQzIyLjc2MTQgMjAgMjUgMTcuNzYxNCAyNSAxNUMyNSAxMi4yMzg2IDIyLjc2MTQgMTAgMjAgMTBDMTcuMjM4NiAxMCAxNSAxMi4yMzg2IDE1IDE1QzE1IDE3Ljc2MTQgMTcgMjAgMjAiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+Cg=='">
                            <div class="member-status ${statusClass}"></div>
                        </div>
                        <div class="member-info">
                            <h4 class="member-name">${member.name}</h4>
                            <p class="member-role">${member.role}</p>
                        </div>
                        <div class="member-actions">
                            <button class="btn-icon" onclick="App.showMemberMenu(event, ${member.id})">⋯</button>
                        </div>
                    </div>
                    <div class="member-workload">
                        <div class="workload-bar">
                            <div class="workload-fill ${workloadClass}" style="width: ${member.workload}%"></div>
                        </div>
                        <span class="workload-text">${member.workload}%</span>
                    </div>
                    <div class="member-skills">
                        ${member.skills.slice(0, 3).map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                        ${member.skills.length > 3 ? `<span class="skill-tag">+${member.skills.length - 3}</span>` : ''}
                    </div>
                    <div class="member-stats">
                        <div class="stat">
                            <span class="stat-number">${member.tasksCompleted}</span>
                            <span class="stat-label">Tasks Done</span>
                        </div>
                        <div class="stat">
                            <span class="stat-number">${member.projects}</span>
                            <span class="stat-label">Projects</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        membersGrid.innerHTML = membersHtml;
    },

    /**
     * Render workload charts
     */
    renderWorkloadCharts() {
        setTimeout(() => {
            this.renderTeamWorkloadChart();
            this.renderCapacityChart();
            this.renderProductivityChart();
        }, 100);
    },

    /**
     * Render team workload chart
     */
    renderTeamWorkloadChart() {
        const canvas = document.getElementById('teamWorkloadChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const members = AppState.teamMembers.slice(0, 5);
        const workloads = members.map(m => m.workload);
        const labels = members.map(m => m.name.split(' ')[0]);

        this.drawBarChart(ctx, workloads, labels, '#5e72e4');
    },

    /**
     * Render capacity chart
     */
    renderCapacityChart() {
        const canvas = document.getElementById('capacityChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const data = [65, 80, 45, 90, 70]; // Capacity percentages
        const labels = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eva'];

        this.drawLineChart(ctx, data, labels, '#2dce89');
    },

    /**
     * Render team activity
     */
    renderTeamActivity() {
        const activityFeed = document.querySelector('.team-activity-feed');
        if (!activityFeed) return;

        const activities = [
            {
                icon: '✅',
                text: '<strong>Alice Johnson</strong> completed "Design homepage mockup"',
                time: '2 hours ago',
                type: 'task'
            },
            {
                icon: '👥',
                text: '<strong>Bob Smith</strong> joined the "E-Commerce Platform" project',
                time: '3 hours ago',
                type: 'project'
            },
            {
                icon: '📝',
                text: '<strong>Charlie Brown</strong> created new task "Implement user authentication"',
                time: '4 hours ago',
                type: 'task'
            },
            {
                icon: '📊',
                text: '<strong>Diana Wilson</strong> updated sprint progress to 75%',
                time: '5 hours ago',
                type: 'sprint'
            },
            {
                icon: '💬',
                text: '<strong>Eva Davis</strong> commented on "API Integration"',
                time: '6 hours ago',
                type: 'comment'
            }
        ];

        const activityHtml = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">${activity.icon}</div>
                <div class="activity-content">
                    <p class="activity-text">${activity.text}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
            </div>
        `).join('');

        activityFeed.innerHTML = activityHtml;
    },

    /**
     * Render team projects
     */
    renderTeamProjects() {
        const projectsList = document.querySelector('.team-projects-list');
        if (!projectsList) return;

        const projects = AppState.projects.slice(0, 3);
        const projectsHtml = projects.map(project => `
            <div class="project-item">
                <div class="project-icon">📁</div>
                <div class="project-info">
                    <h5 class="project-name">${project.name}</h5>
                    <p class="project-description">${project.description}</p>
                    <div class="project-meta">
                        <span class="project-members">${project.team.length} members</span>
                        <span class="project-tasks">${project.totalTasks} tasks</span>
                    </div>
                </div>
                <div class="project-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${project.progress}%"></div>
                    </div>
                    <span class="progress-text">${project.progress}%</span>
                </div>
            </div>
        `).join('');

        projectsList.innerHTML = projectsHtml;
    },

    /**
     * Show member menu
     */
    showMemberMenu(event, memberId) {
        event.stopPropagation();

        // Remove existing menus
        document.querySelectorAll('.context-menu').forEach(menu => menu.remove());

        const menu = document.createElement('div');
        menu.className = 'context-menu';
        menu.innerHTML = `
            <div class="context-menu-item" onclick="App.viewMemberProfile(${memberId})">👤 View Profile</div>
            <div class="context-menu-item" onclick="App.editMember(${memberId})">✏️ Edit</div>
            <div class="context-menu-item" onclick="App.messageMember(${memberId})">💬 Message</div>
            <div class="context-menu-item danger" onclick="App.removeMember(${memberId})">🚪 Remove</div>
        `;

        document.body.appendChild(menu);

        // Position menu
        const rect = event.target.getBoundingClientRect();
        menu.style.left = `${rect.left}px`;
        menu.style.top = `${rect.bottom + 5}px`;

        // Close on outside click
        document.addEventListener('click', () => menu.remove(), { once: true });
    },

    /**
     * View member profile
     */
    viewMemberProfile(memberId) {
        const member = AppState.teamMembers.find(m => m.id === memberId);
        if (!member) return;

        this.showToast(`Viewing profile for ${member.name}`, 'info');
        // In a real app, this would open a profile modal or navigate to profile page
    },

    /**
     * Edit member
     */
    editMember(memberId) {
        this.showToast('Edit member functionality coming soon', 'info');
    },

    /**
     * Message member
     */
    messageMember(memberId) {
        this.showToast('Direct messaging functionality coming soon', 'info');
    },

    /**
     * Remove member
     */
    removeMember(memberId) {
        const member = AppState.teamMembers.find(m => m.id === memberId);
        if (!member) return;

        if (confirm(`Are you sure you want to remove ${member.name} from the team?`)) {
            AppState.teamMembers = AppState.teamMembers.filter(m => m.id !== memberId);
            this.renderTeamMembers();
            this.showToast(`${member.name} has been removed from the team`, 'success');
        }
    },

    /**
     * Render task detail view
     */
    renderTaskDetailView() {
        this.renderTaskHeader();
        this.renderTaskDescription();
        this.renderTaskMetadata();
        this.renderSubtasks();
        this.renderAttachments();
        this.renderComments();
        this.renderTaskActivity();
    },

    /**
     * Render task header
     */
    renderTaskHeader() {
        const taskHeader = document.querySelector('.task-header');
        if (!taskHeader) return;

        // Get current task (for demo, use first task)
        const task = AppState.tasks[0] || {
            id: 1,
            title: 'Design Homepage Mockup',
            status: 'in-progress',
            priority: 'high',
            assignee: 'Alice Johnson',
            createdAt: '2024-01-15T10:00:00Z',
            updatedAt: '2024-01-16T14:30:00Z'
        };

        const statusClass = `status-${task.status}`;
        const priorityClass = `priority-${task.priority}`;

        taskHeader.innerHTML = `
            <div class="task-title-section">
                <h1 class="task-title">${task.title}</h1>
                <div class="task-badges">
                    <span class="status-badge ${statusClass}">${task.status.replace('-', ' ')}</span>
                    <span class="priority-badge ${priorityClass}">${task.priority}</span>
                </div>
            </div>
            <div class="task-actions">
                <button class="btn btn-secondary" onclick="App.editTask(${task.id})">Edit Task</button>
                <button class="btn btn-outline" onclick="App.duplicateTask(${task.id})">Duplicate</button>
                <button class="btn btn-outline" onclick="App.shareTask(${task.id})">Share</button>
                <button class="btn btn-danger" onclick="App.deleteTask(${task.id})">Delete</button>
            </div>
        `;
    },

    /**
     * Render task description
     */
    renderTaskDescription() {
        const descriptionSection = document.querySelector('.task-description');
        if (!descriptionSection) return;

        const task = AppState.tasks[0] || {
            description: 'Create a modern, responsive homepage design for the TaskFlow application. The design should include hero section, features showcase, testimonials, and call-to-action sections. Ensure mobile-first approach and accessibility compliance.'
        };

        descriptionSection.innerHTML = `
            <div class="description-content">
                <p>${task.description}</p>
            </div>
            <div class="description-actions">
                <button class="btn-link" onclick="App.editDescription()">Edit Description</button>
            </div>
        `;
    },

    /**
     * Render task metadata
     */
    renderTaskMetadata() {
        const metadataSection = document.querySelector('.task-metadata');
        if (!metadataSection) return;

        const task = AppState.tasks[0] || {
            assignee: 'Alice Johnson',
            reporter: 'Bob Smith',
            labels: ['design', 'frontend', 'urgent'],
            dueDate: '2024-01-20T17:00:00Z',
            createdAt: '2024-01-15T10:00:00Z',
            updatedAt: '2024-01-16T14:30:00Z',
            timeSpent: '4h 30m',
            timeEstimate: '8h'
        };

        const assignee = AppState.teamMembers.find(m => m.name === task.assignee);
        const reporter = AppState.teamMembers.find(m => m.name === task.reporter);

        metadataSection.innerHTML = `
            <div class="metadata-grid">
                <div class="metadata-item">
                    <label>Assignee</label>
                    <div class="assignee-info">
                        <img src="${assignee?.avatar || ''}" alt="${task.assignee}" class="avatar-small" onerror="this.style.display='none'">
                        <span>${task.assignee}</span>
                    </div>
                </div>
                <div class="metadata-item">
                    <label>Reporter</label>
                    <div class="assignee-info">
                        <img src="${reporter?.avatar || ''}" alt="${task.reporter}" class="avatar-small" onerror="this.style.display='none'">
                        <span>${task.reporter}</span>
                    </div>
                </div>
                <div class="metadata-item">
                    <label>Labels</label>
                    <div class="labels-list">
                        ${task.labels.map(label => `<span class="label-tag">${label}</span>`).join('')}
                    </div>
                </div>
                <div class="metadata-item">
                    <label>Due Date</label>
                    <span class="due-date ${this.isOverdue(task.dueDate) ? 'overdue' : ''}">${this.formatDate(task.dueDate)}</span>
                </div>
                <div class="metadata-item">
                    <label>Time Tracking</label>
                    <div class="time-tracking">
                        <span class="time-spent">${task.timeSpent} logged</span>
                        <span class="time-estimate">${task.timeEstimate} estimated</span>
                    </div>
                </div>
                <div class="metadata-item">
                    <label>Created</label>
                    <span class="created-date">${this.formatDate(task.createdAt)}</span>
                </div>
            </div>
        `;
    },

    /**
     * Render subtasks
     */
    renderSubtasks() {
        const subtasksSection = document.querySelector('.subtasks-section');
        if (!subtasksSection) return;

        const subtasks = [
            { id: 1, title: 'Create wireframes', completed: true },
            { id: 2, title: 'Design hero section', completed: true },
            { id: 3, title: 'Design features section', completed: false },
            { id: 4, title: 'Design testimonials', completed: false },
            { id: 5, title: 'Mobile responsive design', completed: false }
        ];

        const completedCount = subtasks.filter(s => s.completed).length;
        const totalCount = subtasks.length;

        const subtasksHtml = subtasks.map(subtask => `
            <div class="subtask-item ${subtask.completed ? 'completed' : ''}">
                <label class="subtask-checkbox">
                    <input type="checkbox" ${subtask.completed ? 'checked' : ''} onchange="App.toggleSubtask(${subtask.id})">
                    <span class="checkmark"></span>
                </label>
                <span class="subtask-title ${subtask.completed ? 'completed' : ''}">${subtask.title}</span>
                <div class="subtask-actions">
                    <button class="btn-icon" onclick="App.editSubtask(${subtask.id})">✏️</button>
                    <button class="btn-icon" onclick="App.deleteSubtask(${subtask.id})">🗑️</button>
                </div>
            </div>
        `).join('');

        subtasksSection.innerHTML = `
            <div class="section-header">
                <h3>Subtasks</h3>
                <span class="subtasks-count">${completedCount}/${totalCount}</span>
                <button class="btn btn-primary" onclick="App.addSubtask()">Add Subtask</button>
            </div>
            <div class="subtasks-list">
                ${subtasksHtml}
            </div>
        `;
    },

    /**
     * Render attachments
     */
    renderAttachments() {
        const attachmentsSection = document.querySelector('.attachments-section');
        if (!attachmentsSection) return;

        const attachments = [
            { id: 1, name: 'homepage-wireframes.pdf', type: 'pdf', size: '2.4 MB', uploadedBy: 'Alice Johnson', uploadedAt: '2024-01-15T11:00:00Z' },
            { id: 2, name: 'design-assets.zip', type: 'zip', size: '15.7 MB', uploadedBy: 'Alice Johnson', uploadedAt: '2024-01-15T14:30:00Z' },
            { id: 3, name: 'color-palette.png', type: 'image', size: '245 KB', uploadedBy: 'Bob Smith', uploadedAt: '2024-01-16T09:15:00Z' }
        ];

        const attachmentsHtml = attachments.map(attachment => `
            <div class="attachment-item">
                <div class="attachment-icon">${this.getFileIcon(attachment.type)}</div>
                <div class="attachment-info">
                    <h5 class="attachment-name">${attachment.name}</h5>
                    <div class="attachment-meta">
                        <span class="attachment-size">${attachment.size}</span>
                        <span class="attachment-uploader">by ${attachment.uploadedBy}</span>
                        <span class="attachment-date">${this.formatDate(attachment.uploadedAt)}</span>
                    </div>
                </div>
                <div class="attachment-actions">
                    <button class="btn-icon" onclick="App.downloadAttachment(${attachment.id})">📥</button>
                    <button class="btn-icon" onclick="App.deleteAttachment(${attachment.id})">🗑️</button>
                </div>
            </div>
        `).join('');

        attachmentsSection.innerHTML = `
            <div class="section-header">
                <h3>Attachments</h3>
                <button class="btn btn-primary" onclick="App.uploadAttachment()">Upload Files</button>
            </div>
            <div class="attachments-list">
                ${attachmentsHtml}
            </div>
        `;
    },

    /**
     * Render comments
     */
    renderComments() {
        const commentsSection = document.querySelector('.comments-section');
        if (!commentsSection) return;

        const comments = [
            {
                id: 1,
                author: 'Bob Smith',
                avatar: '',
                text: 'The wireframes look great! I like the clean design approach. One suggestion - can we make the CTA button more prominent?',
                time: '2024-01-16T10:30:00Z',
                replies: [
                    {
                        id: 2,
                        author: 'Alice Johnson',
                        avatar: '',
                        text: 'Good point! I\'ll make the CTA button larger and add a subtle shadow effect.',
                        time: '2024-01-16T11:15:00Z'
                    }
                ]
            },
            {
                id: 3,
                author: 'Charlie Brown',
                avatar: '',
                text: 'The mobile layout looks good. Just need to ensure the spacing is consistent across all screen sizes.',
                time: '2024-01-16T14:20:00Z'
            }
        ];

        const commentsHtml = comments.map(comment => `
            <div class="comment-item">
                <div class="comment-avatar">
                    <img src="${comment.avatar}" alt="${comment.author}" onerror="this.style.display='none'">
                    <div class="avatar-placeholder">${comment.author.charAt(0)}</div>
                </div>
                <div class="comment-content">
                    <div class="comment-header">
                        <span class="comment-author">${comment.author}</span>
                        <span class="comment-time">${this.getTimeAgo(comment.time)}</span>
                    </div>
                    <p class="comment-text">${comment.text}</p>
                    <div class="comment-actions">
                        <button class="btn-link" onclick="App.replyToComment(${comment.id})">Reply</button>
                        <button class="btn-link" onclick="App.editComment(${comment.id})">Edit</button>
                        <button class="btn-link" onclick="App.deleteComment(${comment.id})">Delete</button>
                    </div>
                    ${comment.replies ? comment.replies.map(reply => `
                        <div class="comment-reply">
                            <div class="comment-avatar">
                                <img src="${reply.avatar}" alt="${reply.author}" onerror="this.style.display='none'">
                                <div class="avatar-placeholder">${reply.author.charAt(0)}</div>
                            </div>
                            <div class="comment-content">
                                <div class="comment-header">
                                    <span class="comment-author">${reply.author}</span>
                                    <span class="comment-time">${this.getTimeAgo(reply.time)}</span>
                                </div>
                                <p class="comment-text">${reply.text}</p>
                            </div>
                        </div>
                    `).join('') : ''}
                </div>
            </div>
        `).join('');

        commentsSection.innerHTML = `
            <div class="section-header">
                <h3>Comments</h3>
            </div>
            <div class="comments-list">
                ${commentsHtml}
            </div>
            <div class="comment-form">
                <div class="comment-avatar">
                    <div class="avatar-placeholder">Y</div>
                </div>
                <div class="comment-input">
                    <textarea placeholder="Add a comment..." rows="3"></textarea>
                    <div class="comment-form-actions">
                        <button class="btn btn-primary" onclick="App.addComment()">Comment</button>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Render task activity
     */
    renderTaskActivity() {
        const activitySection = document.querySelector('.task-activity');
        if (!activitySection) return;

        const activities = [
            { icon: '📝', text: 'Task created by Bob Smith', time: '2024-01-15T10:00:00Z' },
            { icon: '👤', text: 'Assigned to Alice Johnson', time: '2024-01-15T10:05:00Z' },
            { icon: '🏷️', text: 'Labels added: design, frontend, urgent', time: '2024-01-15T10:10:00Z' },
            { icon: '📎', text: 'Attachment added: homepage-wireframes.pdf', time: '2024-01-15T11:00:00Z' },
            { icon: '✅', text: 'Subtask completed: Create wireframes', time: '2024-01-15T14:00:00Z' },
            { icon: '💬', text: 'Comment added by Bob Smith', time: '2024-01-16T10:30:00Z' },
            { icon: '📊', text: 'Status changed to In Progress', time: '2024-01-16T09:00:00Z' }
        ];

        const activityHtml = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">${activity.icon}</div>
                <div class="activity-content">
                    <p class="activity-text">${activity.text}</p>
                    <span class="activity-time">${this.getTimeAgo(activity.time)}</span>
                </div>
            </div>
        `).join('');

        activitySection.innerHTML = `
            <div class="section-header">
                <h3>Activity</h3>
            </div>
            <div class="activity-timeline">
                ${activityHtml}
            </div>
        `;
    },

    /**
     * Toggle subtask completion
     */
    toggleSubtask(subtaskId) {
        this.showToast('Subtask toggled', 'success');
        // In a real app, this would update the subtask status
    },

    /**
     * Add subtask
     */
    addSubtask() {
        this.showToast('Add subtask functionality coming soon', 'info');
    },

    /**
     * Edit subtask
     */
    editSubtask(subtaskId) {
        this.showToast('Edit subtask functionality coming soon', 'info');
    },

    /**
     * Delete subtask
     */
    deleteSubtask(subtaskId) {
        this.showToast('Delete subtask functionality coming soon', 'info');
    },

    /**
     * Upload attachment
     */
    uploadAttachment() {
        this.showToast('Upload attachment functionality coming soon', 'info');
    },

    /**
     * Download attachment
     */
    downloadAttachment(attachmentId) {
        this.showToast('Downloading attachment...', 'info');
    },

    /**
     * Delete attachment
     */
    deleteAttachment(attachmentId) {
        this.showToast('Delete attachment functionality coming soon', 'info');
    },

    /**
     * Add comment
     */
    addComment() {
        this.showToast('Comment added successfully', 'success');
    },

    /**
     * Reply to comment
     */
    replyToComment(commentId) {
        this.showToast('Reply functionality coming soon', 'info');
    },

    /**
     * Edit comment
     */
    editComment(commentId) {
        this.showToast('Edit comment functionality coming soon', 'info');
    },

    /**
     * Delete comment
     */
    deleteComment(commentId) {
        this.showToast('Delete comment functionality coming soon', 'info');
    },

    /**
     * Share task
     */
    shareTask(taskId) {
        this.showToast('Share task functionality coming soon', 'info');
    },

    /**
     * Edit description
     */
    editDescription() {
        this.showToast('Edit description functionality coming soon', 'info');
    },

    /**
     * Render analytics dashboard
     */
    renderAnalyticsDashboard() {
        this.renderAnalyticsOverview();
        this.renderAnalyticsCharts();
        this.renderAnalyticsReports();
        this.renderCustomReports();
    },

    /**
     * Render analytics overview
     */
    renderAnalyticsOverview() {
        const overview = document.querySelector('.analytics-overview');
        if (!overview) return;

        const metrics = [
            { label: 'Total Tasks', value: '247', change: '+12%', trend: 'up' },
            { label: 'Completed Tasks', value: '189', change: '+8%', trend: 'up' },
            { label: 'Active Sprints', value: '3', change: '0%', trend: 'neutral' },
            { label: 'Team Velocity', value: '42', change: '+15%', trend: 'up' },
            { label: 'Avg Cycle Time', value: '3.2d', change: '-5%', trend: 'down' },
            { label: 'Burndown Rate', value: '94%', change: '+3%', trend: 'up' }
        ];

        const metricsHtml = metrics.map(metric => `
            <div class="metric-card">
                <div class="metric-header">
                    <h4 class="metric-value">${metric.value}</h4>
                    <div class="metric-change ${metric.trend}">
                        <span class="change-icon">${metric.trend === 'up' ? '↗️' : metric.trend === 'down' ? '↘️' : '→'}</span>
                        <span class="change-text">${metric.change}</span>
                    </div>
                </div>
                <p class="metric-label">${metric.label}</p>
            </div>
        `).join('');

        overview.innerHTML = metricsHtml;
    },

    /**
     * Render analytics charts
     */
    renderAnalyticsCharts() {
        setTimeout(() => {
            this.renderTaskStatusChart();
            this.renderSprintBurndownChart();
            this.renderTeamProductivityChart();
            this.renderTaskDistributionChart();
            this.renderVelocityChart();
            this.renderCycleTimeChart();
        }, 100);
    },

    /**
     * Render velocity chart
     */
    renderVelocityChart() {
        const canvas = document.getElementById('velocityChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const data = [38, 42, 45, 39, 44, 48, 42, 46, 41, 45];
        const labels = ['Sprint 1', 'Sprint 2', 'Sprint 3', 'Sprint 4', 'Sprint 5', 'Sprint 6', 'Sprint 7', 'Sprint 8', 'Sprint 9', 'Sprint 10'];

        this.drawLineChart(ctx, data, labels, '#5e72e4');
    },

    /**
     * Render cycle time chart
     */
    renderCycleTimeChart() {
        const canvas = document.getElementById('cycleTimeChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const data = [4.2, 3.8, 3.5, 4.1, 3.2, 3.9, 3.1, 3.7, 3.4, 3.2];
        const labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8', 'Week 9', 'Week 10'];

        this.drawLineChart(ctx, data, labels, '#f5a623');
    },

    /**
     * Render analytics reports
     */
    renderAnalyticsReports() {
        const reportsSection = document.querySelector('.analytics-reports');
        if (!reportsSection) return;

        const reports = [
            {
                title: 'Sprint Performance Report',
                description: 'Detailed analysis of sprint velocity, burndown, and team performance',
                type: 'performance',
                lastGenerated: '2024-01-16T08:00:00Z',
                status: 'ready'
            },
            {
                title: 'Team Productivity Report',
                description: 'Individual and team productivity metrics and trends',
                type: 'productivity',
                lastGenerated: '2024-01-15T18:00:00Z',
                status: 'ready'
            },
            {
                title: 'Quality Metrics Report',
                description: 'Bug rates, code quality, and testing coverage analysis',
                type: 'quality',
                lastGenerated: '2024-01-14T12:00:00Z',
                status: 'ready'
            },
            {
                title: 'Predictive Analytics Report',
                description: 'Forecasts and predictions based on historical data',
                type: 'predictive',
                lastGenerated: '2024-01-13T10:00:00Z',
                status: 'generating'
            }
        ];

        const reportsHtml = reports.map(report => `
            <div class="report-card">
                <div class="report-header">
                    <div class="report-icon">${this.getReportIcon(report.type)}</div>
                    <div class="report-info">
                        <h4 class="report-title">${report.title}</h4>
                        <p class="report-description">${report.description}</p>
                    </div>
                    <div class="report-status ${report.status}">
                        <span class="status-text">${report.status}</span>
                    </div>
                </div>
                <div class="report-meta">
                    <span class="report-date">Last generated: ${this.formatDate(report.lastGenerated)}</span>
                    <div class="report-actions">
                        <button class="btn btn-primary" onclick="App.generateReport('${report.type}')">Generate</button>
                        <button class="btn btn-outline" onclick="App.downloadReport('${report.type}')">Download</button>
                    </div>
                </div>
            </div>
        `).join('');

        reportsSection.innerHTML = `
            <div class="section-header">
                <h3>Reports</h3>
                <button class="btn btn-primary" onclick="App.createCustomReport()">Create Custom Report</button>
            </div>
            <div class="reports-grid">
                ${reportsHtml}
            </div>
        `;
    },

    /**
     * Render custom reports
     */
    renderCustomReports() {
        const customReports = document.querySelector('.custom-reports');
        if (!customReports) return;

        const savedReports = [
            { name: 'Q1 Performance', type: 'performance', created: '2024-01-10T09:00:00Z' },
            { name: 'Team Efficiency', type: 'productivity', created: '2024-01-08T14:30:00Z' },
            { name: 'Bug Analysis', type: 'quality', created: '2024-01-05T11:15:00Z' }
        ];

        const reportsHtml = savedReports.map(report => `
            <div class="custom-report-item">
                <div class="report-icon">${this.getReportIcon(report.type)}</div>
                <div class="report-info">
                    <h5 class="report-name">${report.name}</h5>
                    <span class="report-type">${report.type}</span>
                    <span class="report-date">Created ${this.formatDate(report.created)}</span>
                </div>
                <div class="report-actions">
                    <button class="btn-icon" onclick="App.runCustomReport('${report.name}')">▶️</button>
                    <button class="btn-icon" onclick="App.editCustomReport('${report.name}')">✏️</button>
                    <button class="btn-icon" onclick="App.deleteCustomReport('${report.name}')">🗑️</button>
                </div>
            </div>
        `).join('');

        customReports.innerHTML = `
            <div class="section-header">
                <h4>Saved Reports</h4>
            </div>
            <div class="custom-reports-list">
                ${reportsHtml}
            </div>
        `;
    },

    /**
     * Get report icon
     */
    getReportIcon(type) {
        const icons = {
            performance: '📊',
            productivity: '⚡',
            quality: '🎯',
            predictive: '🔮'
        };
        return icons[type] || '📄';
    },

    /**
     * Generate report
     */
    generateReport(type) {
        this.showToast(`Generating ${type} report...`, 'info');
        // In a real app, this would trigger report generation
    },

    /**
     * Download report
     */
    downloadReport(type) {
        this.showToast(`Downloading ${type} report...`, 'info');
        // In a real app, this would download the report
    },

    /**
     * Create custom report
     */
    createCustomReport() {
        this.showToast('Custom report builder coming soon', 'info');
    },

    /**
     * Run custom report
     */
    runCustomReport(name) {
        this.showToast(`Running report: ${name}`, 'info');
    },

    /**
     * Edit custom report
     */
    editCustomReport(name) {
        this.showToast(`Editing report: ${name}`, 'info');
    },

    /**
     * Delete custom report
     */
    deleteCustomReport(name) {
        this.showToast(`Deleting report: ${name}`, 'info');
    },

    /**
     * Render settings dashboard
     */
    renderSettingsDashboard() {
        this.renderSettingsProfile();
        this.renderSettingsPreferences();
        this.renderSettingsNotifications();
        this.renderSettingsTeam();
        this.renderSettingsIntegrations();
        this.renderSettingsBilling();
        this.renderSettingsSecurity();
        this.renderSettingsAdvanced();
    },

    /**
     * Render settings profile
     */
    renderSettingsProfile() {
        const profileSection = document.querySelector('.settings-profile');
        if (!profileSection) return;

        const user = AppState.user;

        profileSection.innerHTML = `
            <div class="settings-section">
                <div class="section-header">
                    <h3>Profile Information</h3>
                </div>
                <div class="profile-form">
                    <div class="profile-avatar-section">
                        <div class="current-avatar">
                            <img src="${user.avatar}" alt="Profile" class="profile-avatar-large" onerror="this.style.display='none'">
                            <div class="avatar-placeholder-large">${user.name.charAt(0)}</div>
                        </div>
                        <div class="avatar-actions">
                            <button class="btn btn-primary" onclick="App.uploadAvatar()">Upload New Photo</button>
                            <button class="btn btn-outline" onclick="App.removeAvatar()">Remove</button>
                        </div>
                    </div>
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="profile-name">Full Name</label>
                            <input type="text" id="profile-name" value="${user.name}">
                        </div>
                        <div class="form-group">
                            <label for="profile-email">Email Address</label>
                            <input type="email" id="profile-email" value="${user.email}">
                        </div>
                        <div class="form-group">
                            <label for="profile-title">Job Title</label>
                            <input type="text" id="profile-title" value="${user.title || ''}" placeholder="e.g. Product Manager">
                        </div>
                        <div class="form-group">
                            <label for="profile-department">Department</label>
                            <input type="text" id="profile-department" value="${user.department || ''}" placeholder="e.g. Engineering">
                        </div>
                        <div class="form-group full-width">
                            <label for="profile-bio">Bio</label>
                            <textarea id="profile-bio" rows="3" placeholder="Tell us about yourself...">${user.bio || ''}</textarea>
                        </div>
                        <div class="form-group full-width">
                            <label for="profile-location">Location</label>
                            <input type="text" id="profile-location" value="${user.location || ''}" placeholder="City, Country">
                        </div>
                    </div>
                    <div class="form-actions">
                        <button class="btn btn-secondary" onclick="App.resetProfileForm()">Reset</button>
                        <button class="btn btn-primary" onclick="App.saveProfile()">Save Changes</button>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Render settings preferences
     */
    renderSettingsPreferences() {
        const preferencesSection = document.querySelector('.settings-preferences');
        if (!preferencesSection) return;

        preferencesSection.innerHTML = `
            <div class="settings-section">
                <div class="section-header">
                    <h3>Preferences</h3>
                </div>
                <div class="preferences-form">
                    <div class="preference-group">
                        <h4>Appearance</h4>
                        <div class="preference-item">
                            <label for="theme-select">Theme</label>
                            <select id="theme-select" onchange="App.changeTheme(this.value)">
                                <option value="light-theme" ${AppState.currentTheme === 'light-theme' ? 'selected' : ''}>Light</option>
                                <option value="dark-theme" ${AppState.currentTheme === 'dark-theme' ? 'selected' : ''}>Dark</option>
                                <option value="professional-theme" ${AppState.currentTheme === 'professional-theme' ? 'selected' : ''}>Professional</option>
                            </select>
                        </div>
                        <div class="preference-item">
                            <label for="sidebar-collapsed">Collapsed Sidebar</label>
                            <label class="toggle">
                                <input type="checkbox" id="sidebar-collapsed" ${AppState.sidebarCollapsed ? 'checked' : ''} onchange="App.toggleSidebarPreference()">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="preference-group">
                        <h4>Language & Region</h4>
                        <div class="preference-item">
                            <label for="language-select">Language</label>
                            <select id="language-select">
                                <option value="en" selected>English</option>
                                <option value="es">Español</option>
                                <option value="fr">Français</option>
                                <option value="de">Deutsch</option>
                            </select>
                        </div>
                        <div class="preference-item">
                            <label for="timezone-select">Timezone</label>
                            <select id="timezone-select">
                                <option value="UTC" selected>UTC</option>
                                <option value="EST">Eastern Time</option>
                                <option value="PST">Pacific Time</option>
                                <option value="GMT">Greenwich Mean Time</option>
                            </select>
                        </div>
                    </div>

                    <div class="preference-group">
                        <h4>Task Management</h4>
                        <div class="preference-item">
                            <label for="default-priority">Default Task Priority</label>
                            <select id="default-priority">
                                <option value="low">Low</option>
                                <option value="medium" selected>Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                        <div class="preference-item">
                            <label for="auto-assign">Auto-assign to me</label>
                            <label class="toggle">
                                <input type="checkbox" id="auto-assign" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Render settings notifications
     */
    renderSettingsNotifications() {
        const notificationsSection = document.querySelector('.settings-notifications');
        if (!notificationsSection) return;

        notificationsSection.innerHTML = `
            <div class="settings-section">
                <div class="section-header">
                    <h3>Notification Preferences</h3>
                </div>
                <div class="notifications-form">
                    <div class="notification-group">
                        <h4>Email Notifications</h4>
                        <div class="notification-item">
                            <div class="notification-info">
                                <label>Task assignments</label>
                                <p>Get notified when you're assigned to a task</p>
                            </div>
                            <label class="toggle">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="notification-item">
                            <div class="notification-info">
                                <label>Task updates</label>
                                <p>Get notified when tasks you're watching are updated</p>
                            </div>
                            <label class="toggle">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="notification-item">
                            <div class="notification-info">
                                <label>Mentions</label>
                                <p>Get notified when someone mentions you</p>
                            </div>
                            <label class="toggle">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="notification-group">
                        <h4>In-App Notifications</h4>
                        <div class="notification-item">
                            <div class="notification-info">
                                <label>Desktop notifications</label>
                                <p>Show desktop notifications for important updates</p>
                            </div>
                            <label class="toggle">
                                <input type="checkbox">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="notification-item">
                            <div class="notification-info">
                                <label>Sound notifications</label>
                                <p>Play sounds for notifications</p>
                            </div>
                            <label class="toggle">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="notification-group">
                        <h4>Weekly Digest</h4>
                        <div class="notification-item">
                            <div class="notification-info">
                                <label>Weekly summary</label>
                                <p>Receive a weekly summary of your activity</p>
                            </div>
                            <label class="toggle">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Render settings team
     */
    renderSettingsTeam() {
        const teamSection = document.querySelector('.settings-team');
        if (!teamSection) return;

        teamSection.innerHTML = `
            <div class="settings-section">
                <div class="section-header">
                    <h3>Team Management</h3>
                    <button class="btn btn-primary" onclick="App.openInviteModal()">Invite Member</button>
                </div>
                <div class="team-members-list">
                    ${AppState.teamMembers.map(member => `
                        <div class="team-member-settings">
                            <div class="member-info">
                                <img src="${member.avatar}" alt="${member.name}" class="avatar-small" onerror="this.style.display='none'">
                                <div class="member-details">
                                    <h5>${member.name}</h5>
                                    <p>${member.role} • ${member.email}</p>
                                </div>
                            </div>
                            <div class="member-status ${member.status}">
                                <span>${member.status}</span>
                            </div>
                            <div class="member-role-select">
                                <select onchange="App.changeMemberRole(${member.id}, this.value)">
                                    <option value="member" ${member.role === 'member' ? 'selected' : ''}>Member</option>
                                    <option value="admin" ${member.role === 'admin' ? 'selected' : ''}>Admin</option>
                                    <option value="viewer" ${member.role === 'viewer' ? 'selected' : ''}>Viewer</option>
                                </select>
                            </div>
                            <div class="member-actions">
                                <button class="btn-icon" onclick="App.editMember(${member.id})">✏️</button>
                                <button class="btn-icon danger" onclick="App.removeMember(${member.id})">🚪</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    /**
     * Render settings integrations
     */
    renderSettingsIntegrations() {
        const integrationsSection = document.querySelector('.settings-integrations');
        if (!integrationsSection) return;

        const integrations = [
            { name: 'GitHub', description: 'Connect your GitHub repositories', connected: true, icon: '🐙' },
            { name: 'Slack', description: 'Send notifications to Slack channels', connected: false, icon: '💬' },
            { name: 'Jira', description: 'Sync with Jira issues and projects', connected: true, icon: '🎯' },
            { name: 'Google Drive', description: 'Store and access files from Drive', connected: false, icon: '📁' },
            { name: 'Microsoft Teams', description: 'Integrate with Microsoft Teams', connected: false, icon: '👥' },
            { name: 'Zapier', description: 'Automate workflows with Zapier', connected: true, icon: '⚡' }
        ];

        const integrationsHtml = integrations.map(integration => `
            <div class="integration-card ${integration.connected ? 'connected' : ''}">
                <div class="integration-header">
                    <div class="integration-icon">${integration.icon}</div>
                    <div class="integration-info">
                        <h4>${integration.name}</h4>
                        <p>${integration.description}</p>
                    </div>
                    <div class="integration-status">
                        <span class="status-indicator ${integration.connected ? 'connected' : 'disconnected'}"></span>
                        <span class="status-text">${integration.connected ? 'Connected' : 'Not Connected'}</span>
                    </div>
                </div>
                <div class="integration-actions">
                    <button class="btn ${integration.connected ? 'btn-outline' : 'btn-primary'}" onclick="App.toggleIntegration('${integration.name}')">
                        ${integration.connected ? 'Disconnect' : 'Connect'}
                    </button>
                    ${integration.connected ? '<button class="btn btn-outline" onclick="App.configureIntegration(\'' + integration.name + '\')">Configure</button>' : ''}
                </div>
            </div>
        `).join('');

        integrationsSection.innerHTML = `
            <div class="settings-section">
                <div class="section-header">
                    <h3>Integrations</h3>
                </div>
                <div class="integrations-grid">
                    ${integrationsHtml}
                </div>
            </div>
        `;
    },

    /**
     * Render settings billing
     */
    renderSettingsBilling() {
        const billingSection = document.querySelector('.settings-billing');
        if (!billingSection) return;

        const invoices = [
            { id: 'INV-001', date: '2024-01-15', amount: '$9.00', status: 'paid' },
            { id: 'INV-002', date: '2023-12-15', amount: '$9.00', status: 'paid' },
            { id: 'INV-003', date: '2023-11-15', amount: '$9.00', status: 'paid' }
        ];

        const invoicesHtml = invoices.map(invoice => `
            <div class="invoice-item">
                <div class="invoice-info">
                    <span class="invoice-id">${invoice.id}</span>
                    <span class="invoice-date">${this.formatDate(invoice.date)}</span>
                </div>
                <div class="invoice-amount">${invoice.amount}</div>
                <div class="invoice-status ${invoice.status}">
                    <span class="status-text">${invoice.status}</span>
                </div>
                <div class="invoice-actions">
                    <button class="btn-icon" onclick="App.downloadInvoice('${invoice.id}')">📥</button>
                </div>
            </div>
        `).join('');

        billingSection.innerHTML = `
            <div class="settings-section">
                <div class="section-header">
                    <h3>Billing & Subscription</h3>
                </div>
                <div class="billing-info">
                    <div class="current-plan">
                        <h4>Current Plan: Pro</h4>
                        <p>$9/month • Next billing: February 15, 2024</p>
                        <div class="plan-actions">
                            <button class="btn btn-primary" onclick="App.upgradePlan()">Upgrade Plan</button>
                            <button class="btn btn-outline" onclick="App.cancelSubscription()">Cancel Subscription</button>
                        </div>
                    </div>
                    <div class="payment-method">
                        <h4>Payment Method</h4>
                        <div class="payment-card">
                            <div class="card-info">
                                <span class="card-type">•••• •••• •••• 4242</span>
                                <span class="card-expiry">Expires 12/26</span>
                            </div>
                            <button class="btn btn-outline" onclick="App.updatePaymentMethod()">Update</button>
                        </div>
                    </div>
                </div>
                <div class="billing-history">
                    <h4>Billing History</h4>
                    <div class="invoices-list">
                        ${invoicesHtml}
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Render settings security
     */
    renderSettingsSecurity() {
        const securitySection = document.querySelector('.settings-security');
        if (!securitySection) return;

        securitySection.innerHTML = `
            <div class="settings-section">
                <div class="section-header">
                    <h3>Security & Privacy</h3>
                </div>
                <div class="security-form">
                    <div class="security-group">
                        <h4>Password</h4>
                        <div class="form-group">
                            <label for="current-password">Current Password</label>
                            <input type="password" id="current-password">
                        </div>
                        <div class="form-group">
                            <label for="new-password">New Password</label>
                            <input type="password" id="new-password">
                        </div>
                        <div class="form-group">
                            <label for="confirm-password">Confirm New Password</label>
                            <input type="password" id="confirm-password">
                        </div>
                        <button class="btn btn-primary" onclick="App.changePassword()">Change Password</button>
                    </div>

                    <div class="security-group">
                        <h4>Two-Factor Authentication</h4>
                        <div class="security-item">
                            <div class="security-info">
                                <label>Authenticator App</label>
                                <p>Add an extra layer of security to your account</p>
                            </div>
                            <label class="toggle">
                                <input type="checkbox">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="security-item">
                            <div class="security-info">
                                <label>SMS Authentication</label>
                                <p>Receive verification codes via SMS</p>
                            </div>
                            <label class="toggle">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="security-group">
                        <h4>Active Sessions</h4>
                        <div class="session-item">
                            <div class="session-info">
                                <span class="session-device">Chrome on Windows</span>
                                <span class="session-location">New York, US</span>
                                <span class="session-time">Current session</span>
                            </div>
                            <span class="session-status current">Current</span>
                        </div>
                        <div class="session-item">
                            <div class="session-info">
                                <span class="session-device">Safari on iPhone</span>
                                <span class="session-location">New York, US</span>
                                <span class="session-time">2 hours ago</span>
                            </div>
                            <button class="btn btn-outline btn-small" onclick="App.revokeSession()">Revoke</button>
                        </div>
                    </div>

                    <div class="security-group">
                        <h4>Danger Zone</h4>
                        <div class="danger-item">
                            <div class="danger-info">
                                <label>Delete Account</label>
                                <p>Permanently delete your account and all associated data</p>
                            </div>
                            <button class="btn btn-danger" onclick="App.deleteAccount()">Delete Account</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Render settings advanced
     */
    renderSettingsAdvanced() {
        const advancedSection = document.querySelector('.settings-advanced');
        if (!advancedSection) return;

        advancedSection.innerHTML = `
            <div class="settings-section">
                <div class="section-header">
                    <h3>Advanced Settings</h3>
                </div>
                <div class="advanced-form">
                    <div class="advanced-group">
                        <h4>Data Management</h4>
                        <div class="advanced-item">
                            <div class="advanced-info">
                                <label>Export Data</label>
                                <p>Download all your data in JSON format</p>
                            </div>
                            <button class="btn btn-outline" onclick="App.exportData()">Export</button>
                        </div>
                        <div class="advanced-item">
                            <div class="advanced-info">
                                <label>Import Data</label>
                                <p>Import data from a JSON file</p>
                            </div>
                            <button class="btn btn-outline" onclick="App.importData()">Import</button>
                        </div>
                    </div>

                    <div class="advanced-group">
                        <h4>API Access</h4>
                        <div class="advanced-item">
                            <div class="advanced-info">
                                <label>API Key</label>
                                <p>Generate an API key for integrations</p>
                            </div>
                            <button class="btn btn-outline" onclick="App.generateApiKey()">Generate Key</button>
                        </div>
                        <div class="api-key-display" style="display: none;">
                            <input type="text" readonly value="tsk_1234567890abcdef" class="api-key-input">
                            <button class="btn btn-outline" onclick="App.copyApiKey()">Copy</button>
                        </div>
                    </div>

                    <div class="advanced-group">
                        <h4>Developer Options</h4>
                        <div class="advanced-item">
                            <div class="advanced-info">
                                <label>Debug Mode</label>
                                <p>Enable detailed logging and error reporting</p>
                            </div>
                            <label class="toggle">
                                <input type="checkbox" id="debug-mode" onchange="App.toggleDebugMode()">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="advanced-item">
                            <div class="advanced-info">
                                <label>Experimental Features</label>
                                <p>Try out new features before they're released</p>
                            </div>
                            <label class="toggle">
                                <input type="checkbox" id="experimental-features">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Change theme
     */
    changeTheme(theme) {
        AppState.setTheme(theme);
        this.showToast('Theme updated successfully', 'success');
    },

    /**
     * Toggle sidebar preference
     */
    toggleSidebarPreference() {
        const collapsed = document.getElementById('sidebar-collapsed').checked;
        AppState.sidebarCollapsed = collapsed;
        AppState.save();
        this.applySidebarState();
        this.showToast('Sidebar preference updated', 'success');
    },

    /**
     * Upload avatar
     */
    uploadAvatar() {
        this.showToast('Avatar upload functionality coming soon', 'info');
    },

    /**
     * Remove avatar
     */
    removeAvatar() {
        this.showToast('Avatar removed', 'success');
    },

    /**
     * Save profile
     */
    saveProfile() {
        this.showToast('Profile updated successfully', 'success');
    },

    /**
     * Reset profile form
     */
    resetProfileForm() {
        this.renderSettingsProfile();
        this.showToast('Changes discarded', 'info');
    },

    /**
     * Change password
     */
    changePassword() {
        this.showToast('Password changed successfully', 'success');
    },

    /**
     * Change member role
     */
    changeMemberRole(memberId, newRole) {
        const member = AppState.teamMembers.find(m => m.id === memberId);
        if (member) {
            member.role = newRole;
            this.showToast(`${member.name}'s role updated to ${newRole}`, 'success');
        }
    },

    /**
     * Toggle integration
     */
    toggleIntegration(integrationName) {
        this.showToast(`${integrationName} ${integrationName === 'GitHub' || integrationName === 'Jira' || integrationName === 'Zapier' ? 'disconnected' : 'connected'}`, 'success');
    },

    /**
     * Configure integration
     */
    configureIntegration(integrationName) {
        this.showToast(`Configuring ${integrationName}...`, 'info');
    },

    /**
     * Upgrade plan
     */
    upgradePlan() {
        this.openUpgradeModal();
    },

    /**
     * Cancel subscription
     */
    cancelSubscription() {
        if (confirm('Are you sure you want to cancel your subscription?')) {
            this.showToast('Subscription cancelled', 'success');
        }
    },

    /**
     * Update payment method
     */
    updatePaymentMethod() {
        this.showToast('Payment method update coming soon', 'info');
    },

    /**
     * Download invoice
     */
    downloadInvoice(invoiceId) {
        this.showToast(`Downloading invoice ${invoiceId}...`, 'info');
    },

    /**
     * Revoke session
     */
    revokeSession() {
        this.showToast('Session revoked', 'success');
    },

    /**
     * Delete account
     */
    deleteAccount() {
        if (confirm('Are you sure you want to permanently delete your account? This action cannot be undone.')) {
            this.showToast('Account deletion initiated', 'warning');
        }
    },

    /**
     * Export data
     */
    exportData() {
        this.showToast('Data export started...', 'info');
    },

    /**
     * Import data
     */
    importData() {
        this.showToast('Data import functionality coming soon', 'info');
    },

    /**
     * Generate API key
     */
    generateApiKey() {
        document.querySelector('.api-key-display').style.display = 'flex';
        this.showToast('API key generated', 'success');
    },

    /**
     * Copy API key
     */
    copyApiKey() {
        const apiKeyInput = document.querySelector('.api-key-input');
        apiKeyInput.select();
        document.execCommand('copy');
        this.showToast('API key copied to clipboard', 'success');
    },

    /**
     * Toggle debug mode
     */
    toggleDebugMode() {
        const debugMode = document.getElementById('debug-mode').checked;
        console.log('Debug mode:', debugMode ? 'enabled' : 'disabled');
        this.showToast(`Debug mode ${debugMode ? 'enabled' : 'disabled'}`, 'info');
    },

    /**
     * Utility functions
     */
    isOverdue(dateString) {
        if (!dateString) return false;
        return new Date(dateString) < new Date();
    },

    formatDate(dateString) {
        if (!dateString) return '';
        return new Date(dateString).toLocaleDateString();
    },

    showToast(message, type = 'info') {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${this.getToastIcon(type)}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
        `;

        document.body.appendChild(toast);

        // Auto remove after 3 seconds
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 3000);
    },

    getToastIcon(type) {
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        return icons[type] || 'ℹ️';
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
    App.initKanbanBoard(); // Initialize Kanban functionality
});

// Make App and AppState globally available for debugging
window.App = App;
window.AppState = AppState;
window.Router = Router;
