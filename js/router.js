/**
 * TaskFlow Router
 * Client-side routing without page reload
 */

const Router = {
    // Route definitions
    routes: {
        dashboard: {
            view: 'dashboard-view',
            title: 'Dashboard',
        },
        project: {
            view: 'project-view',
            title: 'Projects',
        },
        team: {
            view: 'team-view',
            title: 'Team',
        },
        task: {
            view: 'task-detail-view',
            title: 'Task Details',
        },
        analytics: {
            view: 'analytics-view',
            title: 'Analytics',
        },
        settings: {
            view: 'settings-view',
            title: 'Settings',
        },
    },

    // Current route
    currentRoute: 'dashboard',

    /**
     * Initialize router
     */
    init() {
        this.setupNavigation();
        this.handleRouteChange();
        window.addEventListener('hashchange', () => this.handleRouteChange());
    },

    /**
     * Setup navigation click handlers
     */
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const route = link.getAttribute('data-route');
                this.navigateTo(route);
            });
        });
    },

    /**
     * Navigate to a route
     * @param {string} route - Route name
     * @param {Object} params - Route parameters
     */
    navigateTo(route, params = {}) {
        if (!this.routes[route]) {
            console.warn('Route not found:', route);
            return;
        }

        // Update URL hash
        window.location.hash = `#${route}`;
        
        // Store params if provided
        if (Object.keys(params).length > 0) {
            sessionStorage.setItem('routeParams', JSON.stringify(params));
        }

        this.handleRouteChange();
    },

    /**
     * Handle route change
     */
    handleRouteChange() {
        // Get route from hash or default to dashboard
        const hash = window.location.hash.slice(1);
        const route = hash || 'dashboard';

        if (!this.routes[route]) {
            window.location.hash = '#dashboard';
            return;
        }

        this.currentRoute = route;
        this.renderView(route);
    },

    /**
     * Render view for route
     * @param {string} route - Route name
     */
    renderView(route) {
        const routeConfig = this.routes[route];
        
        // Hide all views
        const views = document.querySelectorAll('.view-container');
        views.forEach(view => view.classList.remove('active'));

        // Show current view
        const viewElement = document.getElementById(routeConfig.view);
        if (viewElement) {
            viewElement.classList.add('active');
        }

        // Update active nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            const linkRoute = link.getAttribute('data-route');
            if (linkRoute === route) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Update breadcrumb
        this.updateBreadcrumb(routeConfig.title);

        // Update app state
        AppState.setView(route);

        // Render dashboard if dashboard route
        if (route === 'dashboard') {
            App.renderDashboard();
        }

        // Render project dashboard if project route
        if (route === 'project') {
            App.renderProjectDashboard();
        }

        // Render team dashboard if team route
        if (route === 'team') {
            App.renderTeamDashboard();
        }

        // Render task detail view if task route
        if (route === 'task') {
            App.renderTaskDetailView();
        }

        // Render analytics dashboard if analytics route
        if (route === 'analytics') {
            App.renderAnalyticsDashboard();
        }

        // Render settings dashboard if settings route
        if (route === 'settings') {
            App.renderSettingsDashboard();
        }

        console.log('Route changed to:', route);
    },

    /**
     * Update breadcrumb
     * @param {string} title - Page title
     */
    updateBreadcrumb(title) {
        const breadcrumb = document.getElementById('breadcrumb-text');
        if (breadcrumb) {
            breadcrumb.textContent = title;
        }
        document.title = `${title} - TaskFlow`;
    },

    /**
     * Get current route params
     */
    getParams() {
        try {
            const params = sessionStorage.getItem('routeParams');
            return params ? JSON.parse(params) : {};
        } catch (error) {
            console.error('Failed to get route params:', error);
            return {};
        }
    },

    /**
     * Log router state (for debugging)
     */
    logState() {
        console.log('Router State:', {
            currentRoute: this.currentRoute,
            availableRoutes: Object.keys(this.routes),
            currentParams: this.getParams(),
        });
    },
};

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Router;
}
