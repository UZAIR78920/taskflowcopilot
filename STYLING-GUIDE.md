# TaskFlow Styling System - Quick Reference

## File Organization

| File | Purpose | Size |
|------|---------|------|
| `css/variables.css` | Base CSS variables & design tokens | Core foundation |
| `css/base.css` | Reset, typography, form defaults | ~400 lines |
| `css/layout.css` | Page structure, sidebar, topbar | ~500 lines |
| `css/themes.css` | 3 complete color themes | ~300 lines |
| `css/components.css` | UI component styles | ~800 lines |
| `css/animations.css` | Keyframe animations & effects | ~500 lines |
| `css/icons.css` | Icon system with emoji support | ~400 lines |

## Theme Overview

### Light Theme (Default)
- **Primary**: Clean blue (#5e72e4)
- **Background**: White
- **Text**: Dark gray
- **Use Case**: Professional day-time use

### Dark Theme
- **Primary**: Light blue (#7c8ff4)
- **Background**: Dark blue-gray (#1a1a2e)
- **Text**: Light gray (#e0e0e0)
- **Use Case**: Low-light environments, eye strain reduction

### Professional Theme
- **Primary**: Neutral dark (#2d3436)
- **Background**: Clean white
- **Text**: Dark gray
- **Use Case**: Minimal, corporate aesthetic

## Switching Themes in Code

```javascript
// From app.js or browser console
AppState.setTheme('light-theme');
AppState.setTheme('dark-theme');
AppState.setTheme('professional-theme');

// Cycle to next theme
AppState.toggleTheme();

// Check current theme
console.log(AppState.currentTheme);
console.log(AppState.availableThemes);
```

## Component CSS Classes

### Buttons
```
.btn                    // Base button
.btn-primary            // Blue button
.btn-secondary          // Gray button
.btn-success            // Green button
.btn-warning            // Orange button
.btn-danger             // Red button
.btn-info               // Cyan button
.btn-outline            // Transparent with border
.btn-small              // Smaller variant
.btn-large              // Larger variant
.btn-block              // Full width
```

### Cards
```
.card                   // Standard card
.card-header            // Card header section
.card-body              // Card content
.card-footer            // Card footer
.card-compact           // Smaller padding
.card-success           // Green accent
.card-warning           // Orange accent
.card-danger            // Red accent
.card-info              // Cyan accent
```

### Panels
```
.panel                  // Collapsible panel
.panel-header           // Panel header (clickable)
.panel-body             // Panel content
.panel-footer           // Panel actions
.panel-body.collapsed   // Hide content
```

### Progress Bars
```
.progress               // Container
.progress-bar           // Fill bar
.progress-bar-success   // Green
.progress-bar-warning   // Orange
.progress-bar-danger    // Red
.progress-bar-info      // Cyan
.progress-bar-striped   // Animated stripes
```

### Avatars
```
.avatar                 // Base avatar
.avatar-small           // 32px
.avatar-medium          // 48px
.avatar-large           // 64px
.avatar-xlarge          // 96px
.avatar-primary         // Blue background
.avatar-success         // Green background
.avatar-danger          // Red background
.avatar-group           // Avatar stack
```

### Kanban Cards
```
.kanban-card            // Task card
.kanban-card-title      // Task title
.kanban-card-label      // Tag/label
.kanban-card-priority   // Priority indicator
.kanban-card-priority-high      // Red dot
.kanban-card-priority-medium    // Orange dot
.kanban-card-priority-low       // Green dot
```

### Forms
```
.form-group             // Form field wrapper
.form-label             // Label element
.form-text              // Help text
.form-error             // Error message (red)
.form-success           // Success message (green)
```

### Badges & Tags
```
.badge                  // Standard badge
.badge-success          // Green
.badge-warning          // Orange
.badge-danger           // Red
.badge-info             // Cyan
.badge-outline          // Transparent border
```

### Dropdowns
```
.dropdown               // Container
.dropdown-toggle        // Button (with chevron)
.dropdown-menu          // Menu container
.dropdown-item          // Menu item
.dropdown-divider       // Separator line
```

### Tooltips
```
.tooltip-container      // Wrapper
.tooltip                // Tooltip (top, default)
.tooltip-top            // Top position
.tooltip-bottom         // Bottom position
.tooltip-left           // Left position
.tooltip-right          // Right position
```

## Animation Classes

### Entrance Animations
```
.animate-duration-200   // 0.2s
.animate-duration-300   // 0.3s (default)
.animate-duration-500   // 0.5s
.animate-duration-1000  // 1s

.animate-delay-100      // 0.1s delay
.animate-delay-200      // 0.2s delay
.animate-delay-300      // 0.3s delay
```

### Interactive Effects
```
.hover-lift             // Lift on hover
.hover-glow             // Glow on hover
.hover-scale            // Scale on hover
.hover-rotate           // Rotate on hover
```

### Loading States
```
.skeleton               // Shimmer animation
.skeleton-text          // Text placeholder
.skeleton-avatar        // Avatar placeholder
.skeleton-card          // Card placeholder

.spinner                // Loading spinner
.spinner-small          // 24px
.spinner-large          // 56px
.spinner-success        // Green spinner
.spinner-warning        // Orange spinner
.spinner-danger         // Red spinner
```

## Color Variables Reference

Each theme provides these base colors:
```css
--theme-primary         /* Main brand color */
--theme-primary-dark    /* Darker variant */
--theme-primary-light   /* Lighter variant */
--theme-primary-lighter /* Very light (background) */

--theme-success         /* Green - #2dce89 (light) */
--theme-warning         /* Orange - #f5a623 (light) */
--theme-danger          /* Red - #f5365c (light) */
--theme-info            /* Cyan - #11cdef (light) */

--theme-bg-primary      /* Main background */
--theme-bg-secondary    /* Secondary background */
--theme-bg-tertiary     /* Tertiary background */

--theme-text-primary    /* Main text color */
--theme-text-secondary  /* Secondary text */
--theme-text-tertiary   /* Muted text */
--theme-text-inverse    /* Text on primary (white) */

--theme-border          /* Standard border */
--theme-border-light    /* Light border */
--theme-border-dark     /* Dark border */

--theme-shadow-sm       /* Subtle shadow */
--theme-shadow-md       /* Medium shadow */
--theme-shadow-lg       /* Large shadow */
```

## Responsive Breakpoints

```css
Desktop (default)       /* 1024px+ */
Tablet                  /* 768px - 1023px */
Mobile                  /* < 768px */
Small Mobile            /* < 480px */
```

## Keyframe Animations

### Fade Animations
- `fadeIn` - Simple fade in
- `fadeOut` - Simple fade out
- `fadeInDown` - Fade in from top
- `fadeInUp` - Fade in from bottom
- `fadeInLeft` - Fade in from left
- `fadeInRight` - Fade in from right

### Scale Animations
- `scaleIn` - Grow while fading
- `scaleOut` - Shrink while fading

### Slide Animations
- `slideInRight` - Slide from right
- `slideOutRight` - Slide to right
- `slideInLeft` - Slide from left
- `slideOutLeft` - Slide to left
- `slideInUp` - Slide from bottom
- `slideOutDown` - Slide to bottom

### Motion Animations
- `spin` - Continuous rotation
- `bounce` - Vertical bounce
- `pulse` - Opacity pulse
- `heartbeat` - Heart beat effect
- `swing` - Swinging motion
- `jello` - Jelly shake
- `rubberBand` - Rubber band stretch
- `flash` - On/off flash

## Icon System

### Available Icon Classes (Emoji)
```
.icon-dashboard    📊
.icon-projects     📁
.icon-tasks        ✓
.icon-team         👥
.icon-chat         💬
.icon-files        📄
.icon-notifications 🔔
.icon-settings     ⚙️
.icon-home         🏠
.icon-calendar     📅
.icon-search       🔍
.icon-edit         ✏️
.icon-delete       ❌
.icon-save         💾
.icon-share        📤
(And 15+ more...)
```

### Icon Animations
```
.icon-spin          /* Continuous rotation */
.icon-pulse         /* Opacity pulse */
.icon-bounce        /* Vertical bounce */
```

## Best Practices

1. **Use CSS Variables**: Always reference theme variables, not hardcoded colors
2. **Mobile First**: Base styles for mobile, add larger screen styles
3. **Accessibility**: Use semantic HTML with proper ARIA labels
4. **Performance**: Use CSS animations over JavaScript animations
5. **Consistency**: Follow the spacing scale (space-1 through space-24)
6. **Theming**: Test components in all three themes
7. **Dark Mode**: Ensure sufficient contrast in dark theme

## Common Patterns

### Card with Button
```html
<div class="card">
    <div class="card-header">
        <h3>Title</h3>
    </div>
    <div class="card-body">Content</div>
    <div class="card-footer">
        <button class="btn btn-primary">Action</button>
    </div>
</div>
```

### Status Badge
```html
<span class="badge badge-success">Active</span>
```

### Loading State
```html
<div class="spinner spinner-primary"></div>
```

### Form with Validation
```html
<div class="form-group">
    <label class="form-label">Email</label>
    <input type="email" placeholder="name@example.com">
    <span class="form-error">Invalid email</span>
</div>
```

---

**For live component demonstrations, open `components-demo.html` in your browser.**
