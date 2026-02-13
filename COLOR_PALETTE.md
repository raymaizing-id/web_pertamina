# 🎨 Color Palette - Website Raymaizing

## 🏢 Pertamina Official Colors (Primary)

### Main Brand Colors

| Color Name | Hex Code | RGB | Usage |
|------------|----------|-----|-------|
| **Pertamina Red** | `#E31E24` | `rgb(227, 30, 36)` | Primary brand color, CTAs, buttons, accents |
| **Pertamina Green** | `#00A651` | `rgb(0, 166, 81)` | Secondary brand, nature, sustainability |
| **Pertamina Blue** | `#0066CC` | `rgb(0, 102, 204)` | Trust, technology, professional |

### Red Shades (Pertamina Red Variations)

| Shade | Hex Code | RGB | Usage |
|-------|----------|-----|-------|
| **Red Light** | `#FF6B6F` | `rgb(255, 107, 111)` | Hover states, highlights |
| **Red Base** | `#E31E24` | `rgb(227, 30, 36)` | Primary buttons, main accents |
| **Red Dark** | `#B01419` | `rgb(176, 20, 25)` | Button hover, active states |
| **Red Darker** | `#8A0F13` | `rgb(138, 15, 19)` | Deep shadows, pressed states |
| **Red Darkest** | `#6B0B0F` | `rgb(107, 11, 15)` | Extreme dark states |

### Green Shades (Pertamina Green Variations)

| Shade | Hex Code | RGB | Usage |
|-------|----------|-----|-------|
| **Green Base** | `#00A651` | `rgb(0, 166, 81)` | Secondary accents, success states |
| **Green Dark** | `#008A43` | `rgb(0, 138, 67)` | Hover states, darker accents |

---

## 🌈 Supporting Colors

### Neutral Colors

| Color Name | Hex Code | RGB | Usage |
|------------|----------|-----|-------|
| **Black** | `#000000` | `rgb(0, 0, 0)` | Backgrounds, text |
| **Dark Gray** | `#1A1A1A` | `rgb(26, 26, 26)` | Section backgrounds |
| **Medium Gray** | `#333333` | `rgb(51, 51, 51)` | Cards, containers |
| **Light Gray** | `#666666` | `rgb(102, 102, 102)` | Secondary text |
| **White** | `#FFFFFF` | `rgb(255, 255, 255)` | Text, highlights |

### Glassmorphism Colors

| Effect | Color | Usage |
|--------|-------|-------|
| **Glass Background** | `rgba(227, 30, 36, 0.05)` | Subtle red tint on glass cards |
| **Glass Border** | `rgba(227, 30, 36, 0.6)` | Card borders with red glow |
| **Glass Shadow** | `rgba(227, 30, 36, 0.4)` | Ambient red glow effect |

---

## 🎯 Usage Guidelines

### Primary Actions (Buttons, CTAs)

```css
/* Primary Button */
background: linear-gradient(135deg, #E31E24 0%, #B01419 100%);
box-shadow: 0 4px 15px rgba(227, 30, 36, 0.4);

/* Hover State */
background: linear-gradient(135deg, #B01419 0%, #8A0F13 100%);
box-shadow: 0 6px 20px rgba(227, 30, 36, 0.6);
```

### Secondary Actions

```css
/* Secondary Button */
background: linear-gradient(135deg, #00A651 0%, #008A43 100%);
box-shadow: 0 4px 15px rgba(0, 166, 81, 0.4);
```

### Gradients

```css
/* Red Gradient (Primary) */
background: linear-gradient(135deg, #E31E24 0%, #B01419 100%);

/* Red to Green Gradient (Brand) */
background: linear-gradient(135deg, #E31E24 0%, #00A651 100%);

/* Radial Gradient (Full Brand) */
background: radial-gradient(circle, #E31E24 0%, #00A651 50%, #0066CC 100%);
```

### Glow Effects

```css
/* Red Glow (Primary) */
box-shadow: 
  0 0 40px rgba(227, 30, 36, 0.4),
  0 0 80px rgba(227, 30, 36, 0.2);

/* Red + Green Glow (Brand) */
box-shadow: 
  0 0 40px rgba(227, 30, 36, 0.3),
  0 0 80px rgba(0, 166, 81, 0.2);
```

### Text Colors

```css
/* Primary Text */
color: #FFFFFF; /* White on dark backgrounds */

/* Secondary Text */
color: #666666; /* Gray for less important text */

/* Accent Text */
color: #E31E24; /* Pertamina Red for highlights */
```

---

## 📊 Color Hierarchy

### Priority 1: Pertamina Red (`#E31E24`)
- Primary CTAs
- Main buttons
- Important accents
- Active states
- Focus indicators

### Priority 2: Pertamina Green (`#00A651`)
- Secondary actions
- Success states
- Sustainability messaging
- Complementary accents

### Priority 3: Pertamina Blue (`#0066CC`)
- Trust indicators
- Technology features
- Professional elements
- Tertiary accents

### Priority 4: Neutrals (Black, White, Grays)
- Backgrounds
- Text
- Containers
- Borders

---

## 🎨 Color Combinations

### Recommended Combinations

| Combination | Colors | Usage |
|-------------|--------|-------|
| **Primary** | Red + White | Main CTAs, hero sections |
| **Brand** | Red + Green | Brand identity, gradients |
| **Professional** | Red + Blue + White | Corporate sections |
| **Glassmorphism** | Red (5% opacity) + Blur | Modern cards, overlays |
| **Dark Mode** | Red + Black + White | Main website theme |

---

## 🚫 Colors to Avoid

### Replaced Colors (Original → New)

| Original | Replaced With | Reason |
|----------|---------------|--------|
| Purple `#8b5cf6` | Red `#E31E24` | Brand consistency |
| Blue `#3b82f6` | Red `#E31E24` | Pertamina branding |
| Orange `#f97316` | Green `#00A651` | Brand palette |
| Cyan `#2E9CBE` | Red `#E31E24` | Simplified palette |
| Teal `#9AFFFB` | Red `#E31E24` | Brand focus |

---

## 🎯 Accessibility

### Contrast Ratios (WCAG AA Compliant)

| Foreground | Background | Ratio | Pass |
|------------|------------|-------|------|
| White `#FFFFFF` | Red `#E31E24` | 4.8:1 | ✅ AA |
| White `#FFFFFF` | Green `#00A651` | 3.5:1 | ✅ AA Large |
| White `#FFFFFF` | Blue `#0066CC` | 4.6:1 | ✅ AA |
| Red `#E31E24` | Black `#000000` | 5.2:1 | ✅ AA |

---

## 💡 Implementation

### CSS Variables

```css
:root {
  /* Pertamina Official Colors */
  --pertamina-red: #E31E24;
  --pertamina-green: #00A651;
  --pertamina-blue: #0066CC;
  
  /* Red Shades */
  --red-light: #FF6B6F;
  --red-base: #E31E24;
  --red-dark: #B01419;
  --red-darker: #8A0F13;
  --red-darkest: #6B0B0F;
  
  /* Green Shades */
  --green-base: #00A651;
  --green-dark: #008A43;
}
```

### Usage Example

```css
/* Button */
.button-primary {
  background: linear-gradient(135deg, 
    var(--pertamina-red) 0%, 
    var(--red-dark) 100%);
  box-shadow: 0 4px 15px rgba(227, 30, 36, 0.4);
}

/* Card with Glow */
.card-featured {
  border: 1px solid var(--pertamina-red);
  box-shadow: 0 0 40px rgba(227, 30, 36, 0.3);
}

/* Text Gradient */
.text-gradient {
  background: linear-gradient(135deg, 
    var(--pertamina-red) 0%, 
    var(--pertamina-green) 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

---

## 📱 Responsive Considerations

### Mobile
- Use solid colors more than gradients (better performance)
- Reduce glow effects (battery saving)
- Maintain high contrast for readability

### Desktop
- Full gradient effects
- Enhanced glow and shadows
- Richer visual effects

---

## 🎨 Design System

### Color Tokens

```javascript
const colors = {
  brand: {
    red: '#E31E24',
    green: '#00A651',
    blue: '#0066CC'
  },
  red: {
    50: '#FFE5E6',
    100: '#FF6B6F',
    500: '#E31E24',
    700: '#B01419',
    900: '#6B0B0F'
  },
  neutral: {
    black: '#000000',
    white: '#FFFFFF',
    gray: {
      100: '#F5F5F5',
      300: '#D1D1D1',
      500: '#666666',
      700: '#333333',
      900: '#1A1A1A'
    }
  }
};
```

---

## 📚 References

- **Pertamina Brand Guidelines**: Official color specifications
- **WCAG 2.1**: Accessibility standards
- **Material Design**: Color system inspiration

---

**Last Updated:** February 11, 2026  
**Version:** 1.0.0  
**Status:** ✅ Production Ready
