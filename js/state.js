/**
 * TaskFlow Global State Management
 * Centralized state store for the entire application
 */

const AppState = {
    // Current view state
    currentView: 'dashboard',
    
    // Theme and mode settings
    currentTheme: 'light-theme',
    availableThemes: ['light-theme', 'dark-theme', 'professional-theme'],
    currentMode: 'beginner',
    availableModes: ['beginner', 'professional'],
    
    // Notifications
    notifications: [],
    notificationCount: 0,
    
    // Projects data
    projects: [],
    currentProject: null,
    
    // Tasks data
    tasks: [],
    currentTask: null,
    
    // Team data
    teamMembers: [],
    
    // UI state
    sidebarCollapsed: false,
    notificationPanelOpen: false,
    onboardingShown: false,
    
    // User data
    user: {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@taskflow.com',
        avatar: 'J',
        title: 'Product Manager',
        department: 'Engineering',
        bio: 'Experienced product manager passionate about building great user experiences.',
        location: 'New York, NY',
        plan: 'pro',
        joinDate: '2023-01-15',
        lastLogin: '2024-01-16T09:00:00Z',
        preferences: {
            theme: 'light-theme',
            sidebarCollapsed: false,
            notifications: {
                email: true,
                desktop: false,
                sound: true
            },
            language: 'en',
            timezone: 'America/New_York'
        }
    },

    /**
     * Initialize the state from localStorage
     */
    init() {
        this.loadSettings();
        this.applyTheme();
        this.applyMode();
        this.initializeSampleData();
    },

    /**
     * Load saved settings from localStorage
     */
    loadSettings() {
        try {
            const savedState = localStorage.getItem('taskflow_state');
            if (savedState) {
                const parsed = JSON.parse(savedState);
                Object.assign(this, parsed);
            }
        } catch (error) {
            console.error('Failed to load settings:', error);
        }
    },

    /**
     * Save state to localStorage
     */
    save() {
        try {
            localStorage.setItem('taskflow_state', JSON.stringify({
                currentTheme: this.currentTheme,
                currentMode: this.currentMode,
                sidebarCollapsed: this.sidebarCollapsed,
                onboardingShown: this.onboardingShown,
                user: this.user,
            }));
        } catch (error) {
            console.error('Failed to save settings:', error);
        }
    },

    /**
     * Initialize sample data for demo purposes
     */
    initializeSampleData() {
        // Only add sample data if arrays are empty
        if (this.projects.length === 0) {
            this.projects = [
                {
                    id: 1,
                    name: 'E-Commerce Platform',
                    description: 'Complete e-commerce solution with payment integration',
                    status: 'active',
                    progress: 75,
                    totalTasks: 24,
                    completedTasks: 18,
                    overdueTasks: 3,
                    team: ['Alice', 'Bob', 'Charlie', 'David', 'Eva'],
                    dueDate: '2026-04-15',
                    createdAt: '2026-01-15'
                },
                {
                    id: 2,
                    name: 'Mobile App Redesign',
                    description: 'Redesign mobile app for better user experience',
                    status: 'active',
                    progress: 45,
                    totalTasks: 16,
                    completedTasks: 7,
                    overdueTasks: 1,
                    team: ['Frank', 'Grace', 'Henry'],
                    dueDate: '2026-03-30',
                    createdAt: '2026-02-01'
                },
                {
                    id: 3,
                    name: 'API Integration',
                    description: 'Integrate third-party APIs for enhanced functionality',
                    status: 'planning',
                    progress: 10,
                    totalTasks: 8,
                    completedTasks: 0,
                    overdueTasks: 0,
                    team: ['Ivy', 'Jack'],
                    dueDate: '2026-05-01',
                    createdAt: '2026-03-01'
                }
            ];
        }

        if (this.tasks.length === 0) {
            this.tasks = [
                {
                    id: 1,
                    title: 'Design homepage mockup',
                    description: 'Create wireframes and mockups for the new homepage',
                    status: 'completed',
                    priority: 'high',
                    projectId: 1,
                    assignee: 'Alice',
                    dueDate: '2026-03-05',
                    createdAt: '2026-02-20'
                },
                {
                    id: 2,
                    title: 'Implement user authentication',
                    description: 'Add login and registration functionality',
                    status: 'in_progress',
                    priority: 'high',
                    projectId: 1,
                    assignee: 'Bob',
                    dueDate: '2026-03-10',
                    createdAt: '2026-02-25'
                },
                {
                    id: 3,
                    title: 'Fix login bug',
                    description: 'Resolve issue with password reset functionality',
                    status: 'overdue',
                    priority: 'medium',
                    projectId: 1,
                    assignee: 'Charlie',
                    dueDate: '2026-03-03',
                    createdAt: '2026-02-28'
                },
                {
                    id: 4,
                    title: 'Update user profile',
                    description: 'Add ability to edit user profile information',
                    status: 'completed',
                    priority: 'low',
                    projectId: 2,
                    assignee: 'Frank',
                    dueDate: '2026-03-08',
                    createdAt: '2026-03-01'
                },
                {
                    id: 5,
                    title: 'Design mobile navigation',
                    description: 'Create navigation patterns for mobile devices',
                    status: 'in_progress',
                    priority: 'medium',
                    projectId: 2,
                    assignee: 'Grace',
                    dueDate: '2026-03-12',
                    createdAt: '2026-03-02'
                }
            ];
        }

        if (this.teamMembers.length === 0) {
            this.teamMembers = [
                {
                    id: 1,
                    name: 'Alice Johnson',
                    role: 'UI/UX Designer',
                    avatar: 'A',
                    email: 'alice@taskflow.com',
                    status: 'active',
                    workload: 85,
                    tasksCompleted: 47,
                    projects: 3,
                    skills: ['UI Design', 'Figma', 'User Research', 'Prototyping'],
                    location: 'New York, US',
                    joinDate: '2023-01-15',
                    lastActive: '2024-01-16T14:30:00Z',
                    bio: 'Passionate UI/UX designer with 5+ years of experience creating intuitive user experiences.'
                },
                {
                    id: 2,
                    name: 'Bob Smith',
                    role: 'Frontend Developer',
                    avatar: 'B',
                    email: 'bob@taskflow.com',
                    status: 'active',
                    workload: 92,
                    tasksCompleted: 63,
                    projects: 4,
                    skills: ['React', 'JavaScript', 'CSS', 'TypeScript', 'Vue.js'],
                    location: 'San Francisco, US',
                    joinDate: '2022-08-20',
                    lastActive: '2024-01-16T16:45:00Z',
                    bio: 'Full-stack developer specializing in modern JavaScript frameworks and responsive design.'
                },
                {
                    id: 3,
                    name: 'Charlie Brown',
                    role: 'Backend Developer',
                    avatar: 'C',
                    email: 'charlie@taskflow.com',
                    status: 'away',
                    workload: 45,
                    tasksCompleted: 38,
                    projects: 2,
                    skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'AWS'],
                    location: 'London, UK',
                    joinDate: '2023-03-10',
                    lastActive: '2024-01-15T09:20:00Z',
                    bio: 'Backend engineer focused on scalable systems and cloud architecture.'
                },
                {
                    id: 4,
                    name: 'Diana Wilson',
                    role: 'Project Manager',
                    avatar: 'D',
                    email: 'diana@taskflow.com',
                    status: 'active',
                    workload: 78,
                    tasksCompleted: 29,
                    projects: 5,
                    skills: ['Agile', 'Scrum', 'Jira', 'Risk Management', 'Team Leadership'],
                    location: 'Toronto, CA',
                    joinDate: '2022-11-05',
                    lastActive: '2024-01-16T11:15:00Z',
                    bio: 'Certified Scrum Master with experience leading cross-functional teams.'
                },
                {
                    id: 5,
                    name: 'Eva Davis',
                    role: 'QA Engineer',
                    avatar: 'E',
                    email: 'eva@taskflow.com',
                    status: 'active',
                    workload: 67,
                    tasksCompleted: 41,
                    projects: 3,
                    skills: ['Test Automation', 'Selenium', 'Jest', 'API Testing', 'Performance Testing'],
                    location: 'Berlin, DE',
                    joinDate: '2023-06-12',
                    lastActive: '2024-01-16T13:50:00Z',
                    bio: 'Quality assurance specialist ensuring product excellence through comprehensive testing.'
                }
            ];
        }

        // Add some sample notifications
        if (this.notifications.length === 0) {
            this.addNotification({
                title: 'Task Completed',
                message: 'Task "Update user profile" was completed by Frank',
                type: 'success'
            });
            this.addNotification({
                title: 'New Team Member',
                message: 'John has joined the "Mobile App" project',
                type: 'info'
            });
            this.addNotification({
                title: 'Task Overdue',
                message: 'Task "Fix login bug" is now overdue',
                type: 'warning'
            });
        }
    },

    /**
     * Set current view
     * @param {string} view - View identifier
     */
    setView(view) {
        this.currentView = view;
        console.log('View changed to:', view);
    },

    /**
     * Set theme
     * @param {string} theme - 'light-theme', 'dark-theme', or 'professional-theme'
     */
    setTheme(theme) {
        if (this.availableThemes.includes(theme)) {
            // Remove all theme classes
            this.availableThemes.forEach(t => {
                document.body.classList.remove(t);
            });
            
            // Add new theme class
            this.currentTheme = theme;
            document.body.classList.add(theme);
            this.updateThemeIcon();
            this.save();
            console.log('Theme changed to:', theme);
        }
    },

    /**
     * Toggle to next theme
     */
    toggleTheme() {
        const currentIndex = this.availableThemes.indexOf(this.currentTheme);
        const nextIndex = (currentIndex + 1) % this.availableThemes.length;
        this.setTheme(this.availableThemes[nextIndex]);
    },

    /**
     * Apply theme from storage
     */
    applyTheme() {
        document.body.classList.add(this.currentTheme);
        this.updateThemeIcon();
    },

    /**
     * Update theme icon in topbar
     */
    updateThemeIcon() {
        const themeIcon = document.getElementById('theme-icon');
        if (themeIcon) {
            const icons = {
                'light-theme': '🌙',
                'dark-theme': '💻',
                'professional-theme': '⚙️'
            };
            themeIcon.textContent = icons[this.currentTheme] || '🌙';
        }
    },

    /**
     * Set mode
     * @param {string} mode - 'beginner' or 'professional'
     */
    setMode(mode) {
        if (this.availableModes.includes(mode)) {
            this.currentMode = mode;
            document.body.classList.remove('beginner-mode', 'professional-mode');
            document.body.classList.add(`${mode}-mode`);
            this.updateModeIcon();
            this.save();
            console.log('Mode changed to:', mode);
        }
    },

    /**
     * Toggle between beginner and professional mode
     */
    toggleMode() {
        const currentIndex = this.availableModes.indexOf(this.currentMode);
        const nextIndex = (currentIndex + 1) % this.availableModes.length;
        this.setMode(this.availableModes[nextIndex]);
    },

    /**
     * Apply mode from storage
     */
    applyMode() {
        document.body.classList.add(`${this.currentMode}-mode`);
        this.updateModeIcon();
    },

    /**
     * Update mode icon and text in topbar
     */
    updateModeIcon() {
        const modeIcon = document.getElementById('mode-icon');
        const modeText = document.getElementById('mode-text');
        if (modeIcon && modeText) {
            if (this.currentMode === 'beginner') {
                modeIcon.textContent = '👶';
                modeText.textContent = 'Beginner';
            } else {
                modeIcon.textContent = '💼';
                modeText.textContent = 'Professional';
            }
        }
    },

    /**
     * Toggle sidebar collapsed state
     */
    toggleSidebar() {
        this.sidebarCollapsed = !this.sidebarCollapsed;
        this.save();
    },

    /**
     * Add notification
     * @param {Object} notification - Notification object
     */
    addNotification(notification) {
        const id = Date.now();
        const notif = {
            id,
            ...notification,
            timestamp: new Date(),
        };
        this.notifications.unshift(notif);
        this.notificationCount++;
        this.updateNotificationBadge();
        console.log('Notification added:', notif);
        return id;
    },

    /**
     * Remove notification
     * @param {number} id - Notification ID
     */
    removeNotification(id) {
        const index = this.notifications.findIndex(n => n.id === id);
        if (index > -1) {
            this.notifications.splice(index, 1);
            this.updateNotificationBadge();
        }
    },

    /**
     * Clear all notifications
     */
    clearNotifications() {
        this.notifications = [];
        this.notificationCount = 0;
        this.updateNotificationBadge();
    },

    /**
     * Update notification badge in topbar
     */
    updateNotificationBadge() {
        const badge = document.getElementById('notification-badge');
        if (badge) {
            badge.textContent = this.notificationCount;
            badge.style.display = this.notificationCount > 0 ? 'flex' : 'none';
        }
    },

    /**
     * Add project
     * @param {Object} project - Project object
     */
    addProject(project) {
        const id = Date.now().toString();
        const newProject = {
            id,
            ...project,
            createdAt: new Date(),
        };
        this.projects.push(newProject);
        console.log('Project added:', newProject);
        return newProject;
    },

    /**
     * Get project by ID
     * @param {string} id - Project ID
     */
    getProject(id) {
        return this.projects.find(p => p.id === id);
    },

    /**
     * Update project
     * @param {string} id - Project ID
     * @param {Object} updates - Update object
     */
    updateProject(id, updates) {
        const project = this.getProject(id);
        if (project) {
            Object.assign(project, updates);
            console.log('Project updated:', project);
        }
    },

    /**
     * Delete project
     * @param {string} id - Project ID
     */
    deleteProject(id) {
        const index = this.projects.findIndex(p => p.id === id);
        if (index > -1) {
            this.projects.splice(index, 1);
            if (this.currentProject?.id === id) {
                this.currentProject = null;
            }
            console.log('Project deleted');
        }
    },

    /**
     * Add task
     * @param {Object} task - Task object
     */
    addTask(task) {
        const id = Date.now().toString();
        const newTask = {
            id,
            ...task,
            createdAt: new Date(),
            status: task.status || 'todo',
        };
        this.tasks.push(newTask);
        console.log('Task added:', newTask);
        return newTask;
    },

    /**
     * Get task by ID
     * @param {string} id - Task ID
     */
    getTask(id) {
        return this.tasks.find(t => t.id === id);
    },

    /**
     * Update task
     * @param {string} id - Task ID
     * @param {Object} updates - Update object
     */
    updateTask(id, updates) {
        const task = this.getTask(id);
        if (task) {
            Object.assign(task, updates);
            console.log('Task updated:', task);
        }
    },

    /**
     * Delete task
     * @param {string} id - Task ID
     */
    deleteTask(id) {
        const index = this.tasks.findIndex(t => t.id === id);
        if (index > -1) {
            this.tasks.splice(index, 1);
            if (this.currentTask?.id === id) {
                this.currentTask = null;
            }
            console.log('Task deleted');
        }
    },

    /**
     * Get tasks by project
     * @param {string} projectId - Project ID
     */
    getTasksByProject(projectId) {
        return this.tasks.filter(t => t.projectId === projectId);
    },

    /**
     * Get tasks by status
     * @param {string} status - Task status
     */
    getTasksByStatus(status) {
        return this.tasks.filter(t => t.status === status);
    },

    /**
     * Add team member
     * @param {Object} member - Member object
     */
    addTeamMember(member) {
        const id = Date.now().toString();
        const newMember = {
            id,
            ...member,
            joinedAt: new Date(),
        };
        this.teamMembers.push(newMember);
        console.log('Team member added:', newMember);
        return newMember;
    },

    /**
     * Remove team member
     * @param {string} id - Member ID
     */
    removeTeamMember(id) {
        const index = this.teamMembers.findIndex(m => m.id === id);
        if (index > -1) {
            this.teamMembers.splice(index, 1);
            console.log('Team member removed');
        }
    },

    /**
     * Get current project (detailed view)
     */
    getCurrentProject() {
        if (!this.currentProject) {
            // Set default project for demo
            this.currentProject = this.getDetailedProject(1);
        }
        return this.currentProject;
    },

    /**
     * Get detailed project data
     * @param {number} projectId - Project ID
     */
    getDetailedProject(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return null;

        return {
            ...project,
            tasks: this.getDetailedTasks(projectId),
            team: this.getProjectTeam(projectId),
            files: this.getProjectFiles(projectId),
            chat: this.getProjectChat(projectId),
            activity: this.getProjectActivity(projectId),
        };
    },

    /**
     * Get detailed tasks for project
     * @param {number} projectId - Project ID
     */
    getDetailedTasks(projectId) {
        return [
            {
                id: 1,
                title: 'Design product catalog',
                description: 'Create wireframes and mockups for the product catalog page',
                status: 'done',
                priority: 'high',
                assignee: 'Alice',
                dueDate: '2026-03-05',
                createdAt: '2026-02-20'
            },
            {
                id: 2,
                title: 'Implement user authentication',
                description: 'Add login and registration functionality with JWT tokens',
                status: 'in-progress',
                priority: 'high',
                assignee: 'Bob',
                dueDate: '2026-03-10',
                createdAt: '2026-02-25'
            },
            {
                id: 3,
                title: 'Setup payment gateway',
                description: 'Integrate Stripe payment processing for checkout',
                status: 'review',
                priority: 'high',
                assignee: 'Charlie',
                dueDate: '2026-03-12',
                createdAt: '2026-02-28'
            },
            {
                id: 4,
                title: 'Create product API',
                description: 'Build REST API endpoints for product management',
                status: 'todo',
                priority: 'medium',
                assignee: 'David',
                dueDate: '2026-03-15',
                createdAt: '2026-03-01'
            },
            {
                id: 5,
                title: 'Add search functionality',
                description: 'Implement product search with filters and sorting',
                status: 'todo',
                priority: 'medium',
                assignee: 'Eva',
                dueDate: '2026-03-18',
                createdAt: '2026-03-02'
            }
        ];
    },

    /**
     * Get project team members
     * @param {number} projectId - Project ID
     */
    getProjectTeam(projectId) {
        return [
            { name: 'Alice Johnson', role: 'UI/UX Designer', status: 'online' },
            { name: 'Bob Smith', role: 'Frontend Developer', status: 'online' },
            { name: 'Charlie Brown', role: 'Backend Developer', status: 'away' },
            { name: 'David Wilson', role: 'Full Stack Developer', status: 'offline' },
            { name: 'Eva Davis', role: 'QA Engineer', status: 'online' }
        ];
    },

    /**
     * Get project files
     * @param {number} projectId - Project ID
     */
    getProjectFiles(projectId) {
        return [
            {
                name: 'product-catalog-wireframes.pdf',
                type: 'pdf',
                size: '2.4 MB',
                uploadedBy: 'Alice',
                uploadedAt: '2 hours ago'
            },
            {
                name: 'api-documentation.docx',
                type: 'doc',
                size: '1.8 MB',
                uploadedBy: 'Charlie',
                uploadedAt: '1 day ago'
            },
            {
                name: 'payment-integration.xlsx',
                type: 'xls',
                size: '456 KB',
                uploadedBy: 'Bob',
                uploadedAt: '3 days ago'
            },
            {
                name: 'user-stories.pptx',
                type: 'ppt',
                size: '3.2 MB',
                uploadedBy: 'David',
                uploadedAt: '1 week ago'
            }
        ];
    },

    /**
     * Get project chat messages
     * @param {number} projectId - Project ID
     */
    getProjectChat(projectId) {
        return [
            {
                author: 'Alice',
                text: 'Just finished the wireframes for the product catalog. Let me know what you think!',
                time: '10:30 AM'
            },
            {
                author: 'Bob',
                text: 'Looks great! The search functionality placement makes sense.',
                time: '10:45 AM'
            },
            {
                author: 'Charlie',
                text: 'API endpoints are ready for testing. Should we schedule a demo?',
                time: '11:15 AM'
            },
            {
                author: 'David',
                text: 'I\'ll review the payment integration code this afternoon.',
                time: '2:20 PM'
            },
            {
                author: 'Eva',
                text: 'Found a small bug in the authentication flow. Will create a ticket.',
                time: '3:45 PM'
            }
        ];
    },

    /**
     * Get project activity timeline
     * @param {number} projectId - Project ID
     */
    getProjectActivity(projectId) {
        return [
            {
                icon: '✅',
                text: '<strong>Alice</strong> completed task "Design product catalog"',
                time: '2 hours ago'
            },
            {
                icon: '💬',
                text: '<strong>Bob</strong> commented on task "Implement user authentication"',
                time: '4 hours ago'
            },
            {
                icon: '📎',
                text: '<strong>Charlie</strong> uploaded file "api-documentation.docx"',
                time: '1 day ago'
            },
            {
                icon: '🔄',
                text: '<strong>David</strong> moved task "Setup payment gateway" to Review',
                time: '1 day ago'
            },
            {
                icon: '👥',
                text: '<strong>Eva</strong> joined the project team',
                time: '2 days ago'
            },
            {
                icon: '📋',
                text: 'New task "Add search functionality" was created',
                time: '3 days ago'
            }
        ];
    },

    /**
     * Get current sprint data
     */
    getCurrentSprint() {
        return {
            id: 1,
            name: 'Sprint 3 - Payment Integration',
            startDate: '2026-03-01',
            endDate: '2026-03-14',
            tasks: [
                { id: 2, title: 'Implement user authentication', status: 'in-progress' },
                { id: 3, title: 'Setup payment gateway', status: 'review' },
                { id: 4, title: 'Create product API', status: 'todo' }
            ]
        };
    },

    /**
     * Log current state (for debugging)
     */
    logState() {
        console.log('Current AppState:', {
            currentView: this.currentView,
            currentTheme: this.currentTheme,
            currentMode: this.currentMode,
            projects: this.projects,
            tasks: this.tasks,
            teamMembers: this.teamMembers,
            notifications: this.notifications,
        });
    },
};

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AppState;
}
