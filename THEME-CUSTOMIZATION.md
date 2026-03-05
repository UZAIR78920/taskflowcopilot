# TaskFlow Theme Customization Guide

## Creating Custom Themes

TaskFlow uses CSS custom properties (variables) to manage themes, making it easy to create new themes or modify existing ones.

## Theme Structure

Each theme in `css/themes.css` follows this pattern:

```css
body.your-theme-name {
    /* Primary Colors */
    --theme-primary: #color;
    --theme-primary-dark: #color;
    --theme-primary-light: #color;
    --theme-primary-lighter: #color;
    
    /* Status Colors */
    --theme-success: #color;
    --theme-warning: #color;
    --theme-danger: #color;
    --theme-info: #color;
    
    /* Background Colors */
    --theme-bg-primary: #color;
    --theme-bg-secondary: #color;
    --theme-bg-tertiary: #color;
    
    /* Surface Colors */
    --theme-surface: #color;
    --theme-surface-alt: #color;
    --theme-surface-hover: #color;
    --theme-surface-active: #color;
    
    /* Text Colors */
    --theme-text-primary: #color;
    --theme-text-secondary: #color;
    --theme-text-tertiary: #color;
    --theme-text-inverse: #color;
    
    /* Border Colors */
    --theme-border: #color;
    --theme-border-light: #color;
    --theme-border-dark: #color;
    
    /* Component Colors */
    --theme-card-bg: #color;
    --theme-card-border: #color;
    --theme-panel-bg: #color;
    --theme-panel-border: #color;
    --theme-input-bg: #color;
    --theme-input-border: #color;
    --theme-input-focus: #color;
    --theme-hover-bg: #color;
    
    /* Shadows */
    --theme-shadow-sm: shadow;
    --theme-shadow-base: shadow;
    --theme-shadow-md: shadow;
    --theme-shadow-lg: shadow;
    --theme-shadow-xl: shadow;
}
```

## Step-by-Step: Create a Custom Theme

### 1. Add Theme to CSS

In `css/themes.css`, add your new theme:

```css
/* OCEAN THEME */
body.ocean-theme {
    --theme-primary: #0066cc;
    --theme-primary-dark: #004499;
    --theme-primary-light: #3399ff;
    --theme-primary-lighter: #e6f2ff;
    
    --theme-success: #009900;
    --theme-warning: #ff9900;
    --theme-danger: #cc0000;
    --theme-info: #0099cc;
    
    --theme-bg-primary: #f0f8ff;
    --theme-bg-secondary: #e8f5ff;
    --theme-bg-tertiary: #e0f2ff;
    
    --theme-surface: #ffffff;
    --theme-surface-alt: #f0f8ff;
    --theme-surface-hover: #e8f5ff;
    --theme-surface-active: #d0e8ff;
    
    --theme-text-primary: #003366;
    --theme-text-secondary: #666666;
    --theme-text-tertiary: #999999;
    --theme-text-inverse: #ffffff;
    
    --theme-border: #b3d9ff;
    --theme-border-light: #d9ebff;
    --theme-border-dark: #6699cc;
    
    --theme-card-bg: #ffffff;
    --theme-card-border: #b3d9ff;
    --theme-panel-bg: #f0f8ff;
    --theme-panel-border: #b3d9ff;
    --theme-input-bg: #ffffff;
    --theme-input-border: #99ccff;
    --theme-input-focus: #0066cc;
    --theme-hover-bg: #e8f5ff;
    
    --theme-shadow-sm: 0 1px 3px rgba(0, 102, 204, 0.08);
    --theme-shadow-base: 0 2px 8px rgba(0, 102, 204, 0.1);
    --theme-shadow-md: 0 4px 12px rgba(0, 102, 204, 0.12);
    --theme-shadow-lg: 0 8px 24px rgba(0, 102, 204, 0.15);
    --theme-shadow-xl: 0 16px 40px rgba(0, 102, 204, 0.2);
}
```

### 2. Register Theme in JavaScript

Update `js/state.js` to include your new theme:

```javascript
const AppState = {
    // ... existing code ...
    
    availableThemes: [
        'light-theme',
        'dark-theme',
        'professional-theme',
        'ocean-theme'  // Add your theme here
    ],
    
    // ... rest of code ...
};
```

Update the theme icon mapping in `updateThemeIcon()`:

```javascript
updateThemeIcon() {
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) {
        const icons = {
            'light-theme': '🌙',
            'dark-theme': '💻',
            'professional-theme': '⚙️',
            'ocean-theme': '🌊'  // Add your icon here
        };
        themeIcon.textContent = icons[this.currentTheme] || '🌙';
    }
}
```

### 3. Update Theme Selector (Optional)

In `components-demo.html`, add a button for your theme:

```html
<div class="theme-selector">
    <button class="theme-btn active" onclick="switchTheme('light-theme')">Light</button>
    <button class="theme-btn" onclick="switchTheme('dark-theme')">Dark</button>
    <button class="theme-btn" onclick="switchTheme('professional-theme')">Pro</button>
    <button class="theme-btn" onclick="switchTheme('ocean-theme')">Ocean</button>
</div>
```

### 4. Test Your Theme

Open the application and use the browser console:

```javascript
// Test theme switching
AppState.setTheme('ocean-theme');

// Verify theme is active
console.log(AppState.currentTheme); // Should output: 'ocean-theme'

// Check if theme is persisted
AppState.save();
// Reload page, theme should persist
```

## Theme Variables Explained

### Primary Colors
- `--theme-primary`: Main brand color
- `--theme-primary-dark`: Darker shade for hover/active states
- `--theme-primary-light`: Lighter shade for accents
- `--theme-primary-lighter`: Very light, used for backgrounds

### Status Colors
Used for feedback and messaging:
- `--theme-success`: Green for positive actions
- `--theme-warning`: Orange for caution
- `--theme-danger`: Red for destructive actions
- `--theme-info`: Cyan for informational messages

### Background Colors
- `--theme-bg-primary`: Main page background
- `--theme-bg-secondary`: Secondary sections
- `--theme-bg-tertiary`: Tertiary elements

### Surface Colors
Interactive element backgrounds:
- `--theme-surface`: Normal state
- `--theme-surface-alt`: Alternative/secondary
- `--theme-surface-hover`: Hover state
- `--theme-surface-active`: Active/pressed state

### Text Colors
- `--theme-text-primary`: Main text
- `--theme-text-secondary`: Secondary/muted text
- `--theme-text-tertiary`: Very muted text
- `--theme-text-inverse`: Text on primary (usually white)

### Border Colors
- `--theme-border`: Standard borders
- `--theme-border-light`: Light/subtle borders
- `--theme-border-dark`: Dark/prominent borders

### Component Colors
Specific element backgrounds:
- `--theme-card-bg`: Card background
- `--theme-card-border`: Card border
- `--theme-panel-bg`: Panel background
- `--theme-panel-border`: Panel border
- `--theme-input-bg`: Input/form background
- `--theme-input-border`: Input border (normal)
- `--theme-input-focus`: Input border (focused)
- `--theme-hover-bg`: Default hover background

### Shadows
Define depth with multiple shadow values:
- `--theme-shadow-sm`: Subtle shadow
- `--theme-shadow-base`: Standard shadow
- `--theme-shadow-md`: Medium shadow
- `--theme-shadow-lg`: Large shadow
- `--theme-shadow-xl`: Extra large shadow

## Color Selection Tips

### For Light Themes
1. **Primary**: Choose a vibrant, saturated color
2. **Success**: Use bright green (#28a745 or similar)
3. **Warning**: Use bright orange (#ffc107 or similar)
4. **Danger**: Use bright red (#dc3545 or similar)
5. **Backgrounds**: Use very light grays/whites
6. **Text**: Use dark grays/blacks for contrast

### For Dark Themes
1. **Primary**: Use lighter, more vibrant variant
2. **Status colors**: Slightly lighter than light theme
3. **Backgrounds**: Use dark grays/blues
4. **Text**: Use light grays/whites for contrast
5. **Borders**: Use slightly lighter than surface

### Accessibility Considerations
- Ensure **WCAG AA contrast** (minimum 4.5:1 for text)
- Test with color blindness simulators
- Avoid pure black on pure white (use slightly offset)
- Provide multiple visual indicators (not just color)

## Advanced: Theme with Custom Component Colors

For fine-grained control, override component-specific colors:

```css
body.premium-theme {
    /* Base theme */
    --theme-primary: #b300ff;
    --theme-primary-dark: #8800cc;
    --theme-primary-light: #e6b3ff;
    
    /* Component overrides */
    --theme-card-bg: linear-gradient(135deg, #f0e6ff 0%, #f5f0ff 100%);
    --theme-card-border: #d4b3ff;
    
    /* ... rest of variables ... */
}
```

Then in `css/components.css`, use these variables:

```css
.card {
    background-color: var(--theme-card-bg);
    border-color: var(--theme-card-border);
}
```

## Live Theme Testing

Use browser DevTools to test colors before committing:

1. Open DevTools (F12)
2. Go to Console tab
3. Run:

```javascript
// Temporarily test a color change
document.documentElement.style.setProperty('--theme-primary', '#ff0000');

// Reset
document.documentElement.style.removeProperty('--theme-primary');
```

## Exporting Themes

To save theme settings:

```javascript
// Export current theme
const exportTheme = (themeName) => {
    const root = document.documentElement;
    const computedStyle = getComputedStyle(root);
    
    const theme = {
        name: themeName,
        variables: {
            primary: computedStyle.getPropertyValue('--theme-primary').trim(),
            success: computedStyle.getPropertyValue('--theme-success').trim(),
            warning: computedStyle.getPropertyValue('--theme-warning').trim(),
            danger: computedStyle.getPropertyValue('--theme-danger').trim(),
            // ... etc
        }
    };
    
    console.log(JSON.stringify(theme, null, 2));
};

exportTheme('light-theme');
```

## Theme Naming Convention

Use descriptive names:
- `light-theme` - Light mode
- `dark-theme` - Dark mode
- `professional-theme` - Corporate
- `ocean-theme` - Blue ocean
- `forest-theme` - Green nature
- `sunset-theme` - Warm orange/red
- `monochrome-theme` - Black & white

## Troubleshooting

### Theme not applying?
1. Check theme name is in `availableThemes` array
2. Verify CSS selector matches: `body.theme-name`
3. Clear browser cache (Ctrl+Shift+Delete)
4. Check console for errors: `console.log(AppState.currentTheme)`

### Colors looking wrong?
1. Check CSS specificity (avoid `!important`)
2. Verify hex color format (#RRGGBB)
3. Use DevTools color picker to compare
4. Check for CSS variable typos

### Shadows too dark/light?
Adjust `rgba()` opacity in shadow values:
```css
/* Light shadow */
0 2px 8px rgba(0, 0, 0, 0.08);  /* Very subtle */

/* Dark shadow */
0 2px 8px rgba(0, 0, 0, 0.25);  /* More prominent */
```

---

**Happy theming! 🎨**
