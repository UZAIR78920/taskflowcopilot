# TaskFlow - Frontend Architecture

A vanilla HTML, CSS, and JavaScript project management application with a modular, scalable base architecture.

## Project Structure

```
/taskflow
├── index.html                 # Main application entry point
├── components-demo.html       # Component library showcase
├── README.md                  # Project documentation
│
├── css/
│   ├── variables.css         # CSS variables, colors, typography, spacing
│   ├── base.css              # Base styles, typography, forms, buttons
│   ├── layout.css            # Layout system, sidebar, topbar, views, modals
│   ├── themes.css            # Theme system (light, dark, professional)
│   ├── components.css        # Styled UI components (cards, panels, buttons, etc.)
│   ├── animations.css        # Keyframe animations and animation utilities
│   └── icons.css             # Icon system with emoji and SVG support
│
├── js/
│   ├── state.js              # Global state management (AppState)
│   ├── router.js             # Client-side routing system (Router)
│   └── app.js                # Application initialization and core logic (App)
│
└── components/
    ├── modals.html           # Modal templates (upgrade, confirm, error, success)
    └── overlays.html         # Overlay templates (notifications, onboarding, loading)
```

## Features

### Layout System
- **Responsive Design**: Mobile, tablet, and desktop support
- **Left Sidebar**: Collapsible navigation with icon support
- **Top Navigation Bar**: Breadcrumb, notifications, theme toggle, user menu
- **Main Content Area**: View containers with smooth transitions

### Theme System
- **Three Complete Themes**:
  - Light Theme (default) - Clean, professional look
  - Dark Theme - Eye-friendly for low-light environments
  - Professional Theme - Minimal neutral color scheme
- **Theme Variables**: Comprehensive color system per theme
- **Instant Switching**: Themes change immediately via JavaScript
- **Persistent Storage**: Theme preference saved to localStorage
- **Smooth Transitions**: All theme changes animated

### Component System
- **Styled Components**:
  - Cards (with color variants)
  - Panels (collapsible)
  - Buttons (6 color variants + sizes)
  - Dropdowns
  - Tooltips (4 directions)
  - Progress Bars (color variants)
  - Avatars (sizes + colors)
  - Kanban Cards (with priority)
  - Modals (enhanced)
  - Form Elements
  - Badges
  - Icon System

### Animation System
- **Keyframe Animations**:
  - Fade In/Out (4 directions)
  - Scale In/Out
  - Slide In/Out (4 directions)
  - Bounce, Spin, Pulse
  - Jello, Swing, Heartbeat
  - Shimmer Loading
- **Interactive Effects**:
  - Hover lift, glow, scale, rotate
  - Drag feedback
  - Modal animations
  - Skeleton loading
  - Spinners (with color variants)

### Icon System
- **Icon Types**: Dashboard, Projects, Tasks, Team, Chat, Files, Notifications, Settings
- **Icon Variants**: Emoji fallbacks + SVG support
- **Icon Buttons**: Standalone icon buttons with colors
- **Icon Badges**: Icon status indicators
- **Icon Library**: Organized icon showcase
- **Animations**: Spin, pulse, bounce effects for icons

### Routing System
- **Client-side Router**: Switch views without page reload
- **Five Main Routes**:
  - `dashboard` - Dashboard view
  - `project` - Projects management
  - `team` - Team collaboration
  - `task` - Task details
  - `settings` - Application settings

### State Management
- **Global AppState**: Centralized state store
- **LocalStorage Integration**: Persists settings and preferences
- **Notification System**: Add, remove, and manage notifications
- **Project Management**: Create, read, update, delete projects
- **Task Management**: Manage tasks with status tracking
- **Team Management**: Manage team members
- **Theme Management**: Switch between 3 themes with persistence

### Theme System
- **Dark/Light Mode**: Toggle between themes
- **CSS Variables**: Consistent color scheme and spacing
- **Smooth Transitions**: Theme changes with animations

### Component System
- **Modal Components**: Reusable modal templates
- **Overlay Components**: Notification panels, onboarding, loading states
- **Event Management**: Centralized event handling

## Usage

### Opening the Application
1. Open `index.html` in a web browser
2. The application initializes automatically with default settings
3. Sidebar and routing are ready to use

### Viewing the Component Library
1. Open `components-demo.html` to see all styled components
2. Use theme selector buttons to switch between themes
3. Interactive animations and states visible in real-time

### Navigation
- Click sidebar menu items to navigate between views
- URL hash reflects current view (e.g., `#dashboard`, `#projects`)
- Breadcrumb in topbar shows current page title

### Theme Toggle
- Click the 🌙 (light mode), 💻 (dark mode), or ⚙️ (professional) button in the topbar
- Theme preference is saved to localStorage
- Themes switch instantly with all colors and animations

### Sidebar Toggle
- Click the hamburger menu (≡) to collapse/expand sidebar
- Sidebar state is saved to localStorage

### Adding Notifications
```javascript
App.notify({
    title: 'Success',
    message: 'Operation completed successfully',
    type: 'success',
    duration: 5000  // Auto-hide after 5 seconds
});
```

### Opening Modals
```javascript
App.openModal('upgrade-modal');
App.closeModal('upgrade-modal');
```

### Opening Overlays
```javascript
App.openOverlay('onboarding-overlay');
App.closeOverlay('onboarding-overlay');
```

## CSS Variables

### Colors
- Primary: `--color-primary` (#5e72e4)
- Secondary: `--color-secondary` (#825ee4)
- Success: `--color-success` (#2dce89)
- Warning: `--color-warning` (#f5a623)
- Danger: `--color-danger` (#f5365c)

### Spacing
- Space units: `--space-1` through `--space-24`
- Example: `--space-4` = 1rem

### Typography
- Font family: `--font-family-base`
- Font sizes: `--font-size-xs` through `--font-size-4xl`
- Font weights: Light, Normal, Medium, Semibold, Bold

### Layout
- Sidebar width: `--sidebar-width` (250px)
- Topbar height: `--topbar-height` (60px)
- Transition speed: `--transition-speed` (0.3s)

### AppState
Global state management object with the following methods:

- `init()` - Initialize state from localStorage
- `save()` - Save state to localStorage
- `setView(view)` - Change current view
- `setTheme(theme)` - Set theme ('light-theme', 'dark-theme', 'professional-theme')
- `toggleTheme()` - Cycle to next theme
- `applyTheme()` - Apply theme colors to DOM
- `toggleSidebar()` - Toggle sidebar collapsed state
- `addNotification(notification)` - Add notification
- `removeNotification(id)` - Remove notification
- `clearNotifications()` - Clear all notifications
- `addProject(project)` - Add new project
- `getProject(id)` - Get project by ID
- `updateProject(id, updates)` - Update project
- `deleteProject(id)` - Delete project
- `addTask(task)` - Add new task
- `getTask(id)` - Get task by ID
- `updateTask(id, updates)` - Update task
- `deleteTask(id)` - Delete task

### Router
Client-side routing system with the following methods:

- `init()` - Initialize router
- `navigateTo(route, params)` - Navigate to a route
- `handleRouteChange()` - Handle route change
- `renderView(route)` - Render view for route
- `getParams()` - Get current route parameters

### App
Main application object with the following methods:

- `init()` - Initialize application
- `notify(options)` - Show notification
- `openModal(modalId)` - Open modal
- `closeModal(modalId)` - Close modal
- `openOverlay(overlayId)` - Open overlay
- `closeOverlay(overlayId)` - Close overlay
- `toggleNotificationPanel()` - Toggle notification panel
- `toggleTheme()` - Cycle through themes (via AppState)
- `getInfo()` - Get app information
- `logState()` - Log current state (debugging)

## Debugging

All major objects are available globally in the browser console:

```javascript
// View state
App.logState();
AppState.logState();
Router.logState();

// Manual notifications
App.notify({ title: 'Test', message: 'Test notification' });

// Manual routing
Router.navigateTo('project');

// Theme switching
AppState.setTheme('dark-theme');
AppState.toggleTheme();

// View app info
App.getInfo();

// View available themes
console.log(AppState.availableThemes);
console.log(AppState.currentTheme);
```

## Component Usage Examples

### Using Buttons
```html
<button class="btn btn-primary">Primary</button>
<button class="btn btn-success btn-large">Success Large</button>
<button class="btn btn-outline">Outline</button>
```

### Using Cards
```html
<div class="card">
    <div class="card-header">
        <h3>Card Title</h3>
    </div>
    <div class="card-body">
        <p>Card content</p>
    </div>
</div>
```

### Using Kanban Cards
```html
<div class="kanban-card">
    <div class="kanban-card-header">
        <h4 class="kanban-card-title">Task Title</h4>
        <span class="kanban-card-label">Priority</span>
    </div>
    <p class="kanban-card-description">Task description</p>
    <div class="kanban-card-footer">
        <span class="kanban-card-priority kanban-card-priority-high"></span>
        <span>Due: Mar 15</span>
    </div>
</div>
```

### Using Progress Bars
```html
<div class="progress">
    <div class="progress-bar" style="width: 65%;"></div>
</div>
```

### Using Avatars
```html
<div class="avatar avatar-medium avatar-primary">JD</div>
<div class="avatar-group">
    <div class="avatar avatar-medium avatar-primary">A</div>
    <div class="avatar avatar-medium avatar-success">B</div>
</div>
```

### Using Animations
```html
<div class="animate-duration-500" style="animation: fadeInDown 0.5s ease-out;">
    Content with animation
</div>

<div class="spinner"></div>
<div class="spinner spinner-success"></div>
```

## Browser Compatibility

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers with ES6 support

## Technologies Used

- HTML5
- CSS3 (with custom properties/variables)
- Vanilla JavaScript (ES6)
- No frameworks or dependencies

## Future Enhancements

This base architecture supports adding:
- Dashboard widgets and analytics
- Project creation and management UI
- Team collaboration features
- Task management system
- User authentication
- Backend API integration
- Real-time notifications
- Advanced search and filtering

## Notes

- All styling uses CSS variables for easy customization
- State is automatically saved to localStorage on changes
- Router preserves URL hash for bookmarking and sharing
- Application is fully responsive with mobile-first design
- All views fade in smoothly with animations
- Modals and overlays support keyboard navigation
- Three complete themes can be switched instantly
- Component library available in `components-demo.html`
- All animations use CSS keyframes for performance
- Comprehensive icon system with emoji fallbacks
- Form elements with validation styling
- Loading states with skeleton loaders

---

**TaskFlow v1.0.0** | Created with vanilla HTML, CSS, and JavaScript
| Three Complete Themes | Comprehensive Component Library | Smooth Animations
