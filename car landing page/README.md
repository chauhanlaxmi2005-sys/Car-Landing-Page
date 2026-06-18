# Luxe Motors - Premium Car Landing Page

A sophisticated BMW-style luxury car showcase website built with HTML5, CSS3, JavaScript, and GSAP animations. Features glass morphism UI, parallax effects, and interactive configurator.

## 📋 Table of Contents
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Features Overview](#features-overview)
- [Customization](#customization)
- [Future Enhancements](#future-enhancements)
- [Browser Support](#browser-support)

## ✨ Features

### Current Features
- ✅ **Glass Morphism UI** - Modern frosted glass effects with backdrop blur
- ✅ **Parallax Scrolling** - Dynamic parallax effects on scroll
- ✅ **GSAP Animations** - Smooth scroll-triggered animations
- ✅ **Responsive Design** - Mobile, tablet, and desktop optimized
- ✅ **Vehicle Showcase** - Interactive car gallery with filters
- ✅ **Color Customizer** - Real-time color selection with price calculator
- ✅ **360° Car View** - Drag-to-rotate interactive car viewer
- ✅ **Configurator** - Multi-step car configuration tool
- ✅ **Car Comparison** - Compare up to 3 vehicles side-by-side
- ✅ **EMI Calculator** - Finance calculator with real-time updates
- ✅ **Dealer Locator** - Find nearby showrooms and service centers
- ✅ **Test Drive Booking** - Simple booking form with validation
- ✅ **Premium Sound** - Font Awesome icons throughout
- ✅ **Smooth Navigation** - Mobile hamburger menu

### Future Enhancements
- 🔜 **Full-Screen Hero Video** - Embedded video background with controls
- 🔜 **Car Variant Selector** - Switch between sedan, SUV, coupe variants
- 🔜 **360° Image Sequence** - Complete rotation with image sequence
- 🔜 **Feature Animation Scroll** - Feature highlights on scroll
- 🔜 **Interior Customizer** - Wheel and interior color changes live
- 🔜 **3D Car Viewer** - Three.js integration for 3D model
- 🔜 **Advanced Compare Tool** - Detailed spec comparison with charts
- 🔜 **AI Chatbot** - Intelligent customer support
- 🔜 **Virtual Showroom** - VR/AR experience
- 🔜 **Trade-in Calculator** - Calculate vehicle value
- 🔜 **Insurance Calculator** - Estimate insurance costs
- 🔜 **User Accounts** - Save configurations and preferences

## 📁 Project Structure

```
car landing page/
├── index.html                 # Main HTML file
├── css/
│   ├── styles.css            # Main stylesheet
│   ├── glass-ui.css          # Glass morphism effects
│   └── animations.css        # Scroll and feature animations
├── js/
│   ├── main.js              # Core functionality
│   ├── data.js              # Car data and specifications
│   └── animations.js        # GSAP animations
├── data/
│   └── configurations.json   # Car configurations
├── assets/
│   ├── images/              # Car images
│   ├── 360/                 # 360-degree view images
│   └── hero-video.mp4       # Hero video (placeholder)
└── README.md                # This file
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- HTTP server (for CORS compliance with video)

### Installation

1. **Clone or Download** the project files
2. **Navigate to folder**: `cd car landing page`
3. **Start local server**:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   
   # Node.js
   npx http-server
   
   # Or use VS Code Live Server extension
   ```
4. **Open browser**: http://localhost:8000
5. **Enjoy!** 🎉

## 🎯 Features Overview

### 1. **Glass Morphism UI**
- Located in: `css/glass-ui.css`
- Features frosted glass effects with blur backdrop filter
- Smooth transparency variations
- Color-coded glass effects (cyan, dark, etc.)

### 2. **Parallax Scrolling**
- Dynamic parallax on hero section
- Data-speed attributes on elements
- Calculated transform on scroll
- Smooth parallax layers

### 3. **GSAP Animations**
- Scroll-triggered animations
- Staggered animations
- Timeline animations
- Hover effects
- Located in: `js/animations.js`

### 4. **Vehicle Database**
- 6 pre-loaded luxury cars
- Multiple car types (sedan, SUV, coupe, sport)
- Complete specifications
- Located in: `js/data.js`

### 5. **Color Customizer**
- 10 premium colors with prices
- Real-time price calculation
- Visual color preview
- Interactive color palette

### 6. **360° Car Viewer**
- Drag-to-rotate functionality
- Slider control
- Auto-rotate feature
- Degree indicator

### 7. **Car Configurator**
- Multi-step configuration process
- Engine options
- Interior materials
- Wheel designs
- Add-on packages
- Real-time price updates

### 8. **Car Comparison Tool**
- Compare up to 3 vehicles
- Side-by-side specs
- Dynamic table generation
- Filter by type

### 9. **EMI Calculator**
- Interactive sliders
- Real-time calculations
- Down payment calculator
- Shows monthly EMI, total amount, and interest
- Located in: `js/main.js`

### 10. **Dealer Locator**
- 8 sample dealers
- Search by location
- Filter by type
- Contact information
- Hours of operation

### 11. **Test Drive Booking**
- Form validation
- Car model selection
- Date and time picker
- Location selection
- Terms acceptance

## 🎨 Customization

### Adding New Cars
Edit `js/data.js`:
```javascript
{
    id: 7,
    name: "Your Car Name",
    type: "sedan|suv|coupe|sport",
    price: 95000,
    image: "assets/images/car-7.jpg",
    // ... other properties
}
```

### Changing Colors
Edit color scheme in `css/styles.css`:
```css
:root {
    --primary-color: #00d4ff;
    --dark-bg: #0f0f0f;
    --text-light: #fff;
}
```

### Modifying Animations
Edit duration and easing in `js/animations.js`:
```javascript
gsap.from('.element', {
    duration: 0.8,  // Change duration
    ease: 'power3.out',  // Change easing
    // ... other properties
});
```

## 🔮 Future Enhancements

### 1. Full-Screen Hero Video
```html
<video autoplay muted loop class="hero-video">
    <source src="assets/luxury-car-cinematic.mp4" type="video/mp4">
</video>
```

### 2. 360° Image Sequence
- Generate 36 images (10° each)
- Place in `assets/images/360/` folder
- Named: `view-0.jpg` to `view-35.jpg`
- Automatic rotation based on cursor position

### 3. 3D Car Viewer (Three.js)
```javascript
// Install: npm install three
import * as THREE from 'three';

// Create 3D scene with car model
const scene = new THREE.Scene();
// ... 3D car viewer implementation
```

### 4. Advanced Compare Tool
- Feature-by-feature breakdown
- Performance charts
- Visual spec comparison
- Export comparison PDF

### 5. Virtual Showroom
- 360° showroom environment
- Click-to-explore furniture
- VR support
- 3D model interaction

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: 768px - 1024px
- **Large Desktop**: > 1024px

## 🌐 Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | Latest | ✅ Full |
| Firefox | Latest | ✅ Full |
| Safari | Latest | ✅ Full |
| Edge | Latest | ✅ Full |
| IE | 11 | ❌ Not Supported |

## 📚 Libraries & Technologies

- **GSAP** (GreenSock Animation Platform) - Advanced animations
- **ScrollTrigger** - Scroll-based animations
- **Font Awesome** - Icon library
- **Google Fonts** - Typography

## 🛠️ Development Tips

### Enable Developer Tools
```javascript
// In browser console
gsap.globalTimeline.timeScale(0.5); // Slow down animations
```

### Inspect Animations
Open DevTools → Sources → js/animations.js for live editing

### Performance Optimization
1. Lazy load images
2. Minimize animations on mobile
3. Use `will-change` CSS property
4. Compress images to WebP

## 📝 File Size Reference

| File | Size |
|------|------|
| index.html | ~25 KB |
| styles.css | ~35 KB |
| main.js | ~20 KB |
| animations.js | ~18 KB |
| GSAP (CDN) | ~60 KB |

## 🔧 Troubleshooting

### Video Not Playing
- Ensure video format is MP4 (H.264)
- Check CORS headers
- Verify file path is correct

### Animations Not Working
- Clear browser cache
- Ensure GSAP is loaded from CDN
- Check console for JavaScript errors

### Layout Issues
- Clear CSS cache (Ctrl+Shift+R)
- Check browser zoom (Ctrl+0)
- Verify viewport meta tag

## 📞 Support & Contact

For issues or questions:
1. Check the console for errors (F12)
2. Verify all assets are loaded
3. Test in different browser
4. Review code comments

## 📄 License

This project is open source and available under MIT License.

---

**Made with ❤️ for luxury car enthusiasts**

Last Updated: February 2024
