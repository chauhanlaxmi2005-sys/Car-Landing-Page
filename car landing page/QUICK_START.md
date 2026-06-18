# Quick Start Guide

## 🚀 Quick Launch

### Windows
1. Navigate to folder in Command Prompt:
   ```
   cd Desktop\car landing page
   ```

2. Start server:
   ```
   python -m http.server 8000
   ```

3. Open browser: `http://localhost:8000`

### Mac/Linux
```bash
cd ~/Desktop/car\ landing\ page
python3 -m http.server 8000
```

Or use VS Code Live Server extension:
- Right-click `index.html` → "Open with Live Server"

---

## 📖 Website Sections

### 1. Navigation Bar
- Links to all sections
- Mobile hamburger menu
- Fixed on top

### 2. Hero Section
- Parallax background
- Animated title
- Call-to-action button
- Scroll indicator

### 3. Featured Vehicle
- Current selected car details
- Specifications grid
- Configure button

### 4. Vehicle Gallery
- Filter by type (All, Sedan, SUV, Coupe, Sport)
- Click cards to select and view details
- Hover animations

### 5. 360° Car Viewer
- Drag to rotate car
- Slider control (0°-359°)
- Auto-rotate button
- Degree indicator

### 6. Color & Interior Customizer
- Choose from 10 colors
- Select interior material
- Pick wheel design
- Real-time price updates

### 7. Car Configurator
- Multi-step build process
- Select model, engine, features, add-ons
- Price summary
- Booking action

### 8. Compare Cars
- Select 2-3 vehicles
- Side-by-side specifications
- View all details

### 9. EMI Calculator
- Set car price with slider or input
- Input down payment
- Select tenure (months)
- Adjust interest rate
- Shows monthly EMI, total amount, and total interest

### 10. Dealer Locator
- Search by city
- Filter by type (showroom, service, both)
- View location details
- Contact information

### 11. Test Drive Booking
- Enter name, email, phone
- Select car model
- Choose date and time
- Pick location
- Submit booking

---

## 🎨 Customization Quick Tips

### Change Main Color (Cyan to Another)
1. Open `css/styles.css`
2. Find: `#00d4ff`
3. Replace with your hex color (e.g., `#FF6B35`)
4. Also update in `--primary-color` variable

### Add a New Car
1. Open `js/data.js`
2. Add to `carsData` array:
```javascript
{
    id: 7,
    name: "Your Car Name",
    type: "sedan",
    price: 99000,
    image: "assets/images/car-7.jpg",
    // ... copy other properties from existing cars
}
```

### Add a New Color
1. Open `js/data.js`
2. Add to `colorsData`:
```javascript
your_color: {
    hex: "#YOURCODE",
    name: "Color Name",
    price: 2000
}
```
3. Add to car's `colors` array

### Change Base Price
1. Open `js/main.js`
2. Find: `const basePrice = 95000;`
3. Change to your price

---

## 🐛 Troubleshooting

### Issue: Page Won't Load
**Solution**: 
- Check if server is running
- Verify URL is `http://localhost:8000`
- Hard refresh (Ctrl+Shift+R)

### Issue: Animations Not Smooth
**Solution**:
- Check if GSAP is loading (open DevTools, Network tab)
- Verify CDN links in `index.html`
- Try in different browser

### Issue: Video Not Playing
**Solution**:
- Add a valid MP4 video to `assets/hero-video.mp4`
- Check browser console for CORS errors
- Ensure video format is H.264

### Issue: Images Not Showing
**Solution**:
- Create `assets/images/` folder
- Add placeholder images (1920x1080 recommended)
- Check if paths in data.js are correct

### Issue: Booking Form Not Working
**Solution**:
- Check browser console for errors
- Test in different browser
- Verify all required fields have asterisks (*)

---

## 📱 Mobile Testing

### Test Responsive Design
1. Press F12 to open DevTools
2. Click device icon (mobile view)
3. Try different screen sizes

### Common Issues
- Hamburger menu might not appear on desktop
- Animations scale down on mobile
- Touch events for 360 viewer might differ

---

## ⚙️ Advanced Customization

### Change Button Colors
In `css/styles.css`, find `.btn-primary`:
```css
.btn-primary {
    background: linear-gradient(135deg, #00d4ff 0%, #0099cc 100%);
}
```

### Adjust Animation Speed
In `js/animations.js`, change `duration`:
```javascript
duration: 0.8  // Reduce for faster, increase for slower
```

### Modify EMI Calculation
In `js/main.js`, function `calculateEMI()`:
- Adjust interest rate defaults
- Change tenure ranges
- Modify calculation formula

### Add More Dealers
In `js/data.js`, add to `dealersData`:
```javascript
{
    id: 9,
    name: "Your Dealer",
    type: "showroom",
    city: "Your City",
    // ... other properties
}
```

---

## 📊 Using EMI Calculator

1. **Enter Car Price**: Drag slider or type amount
2. **Down Payment**: How much you're paying upfront
3. **Tenure**: Loan duration in months (12-84)
4. **Interest Rate**: Annual percentage rate (3-15%)
5. **Click Calculate**: Results appear instantly

**Formula Used**:
```
EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
Where:
  P = Loan amount (Price - Down Payment)
  r = Monthly interest rate
  n = Number of months
```

---

## 🎯 Using Configurator

1. **Step 1 - Model**: Load pre-configured models
2. **Step 2 - Engine**: Choose engine type
3. **Step 3 - Features**: Select features
4. **Step 4 - Add-ons**: Add optional packages
5. **Review**: Check summary and total price
6. **Book**: Proceed to test drive booking

---

## 📸 Adding Your Own Images

### Image Sizes
- **Car Cards**: 400x300px minimum
- **Featured Image**: 800x600px recommended
- **360 View**: 1024x768px per image
- **Hero Background**: 1920x1080px

### Image Paths
```
assets/
├── images/
│   ├── car-1.jpg (featured car)
│   ├── car-2.jpg
│   └── ... (up to car-6.jpg)
├── 360/
│   ├── view-0.jpg
│   ├── view-1.jpg
│   └── ... (up to view-35.jpg for 360 viewer)
└── hero-video.mp4
```

---

## 🔗 Important Files Reference

| File | Purpose |
|------|---------|
| `index.html` | Main structure |
| `css/styles.css` | Main styles |
| `css/glass-ui.css` | Glass effects |
| `css/animations.css` | All animations |
| `js/main.js` | Core functions |
| `js/data.js` | Car data |
| `js/animations.js` | GSAP animations |
| `README.md` | Full documentation |
| `CONFIGURATION.md` | Configuration guide |

---

## 🌐 Hosting Options

### Free Services
1. **GitHub Pages**: Free, good for static sites
2. **Netlify**: Easy deployment, free tier
3. **Vercel**: Optimized for web apps

### Paid Hosting
1. **Bluehost**: Reliable WordPress hosting
2. **SiteGround**: Premium features
3. **AWS/Google Cloud**: Enterprise solutions

---

## ✅ Pre-Launch Checklist

- [ ] All images added to `assets/images/`
- [ ] 360 images in `assets/images/360/`
- [ ] Video in `assets/hero-video.mp4`
- [ ] Dealers updated in `js/data.js`
- [ ] Car models customized
- [ ] Colors updated
- [ ] Company info updated (name, phone, email)
- [ ] Forms tested (booking, contact)
- [ ] Mobile responsive tested
- [ ] All animations working
- [ ] No console errors
- [ ] Links all functional
- [ ] SEO meta tags added

---

## 🆘 Getting Help

1. **Check Console** (F12 → Console tab)
2. **Read Error Messages** - they're usually helpful
3. **Test in Different Browser** - might be browser-specific
4. **Clear Cache** (Ctrl+Shift+R)
5. **Review Code Comments** - many functions have inline docs

---

## 📞 Contact Information Form

Update this in `index.html` footer:

```html
<p>Phone: +1-800-YOUR-LUXE</p>
<p>Email: info@yourdomain.com</p>
<p>Hours: 9 AM - 6 PM (Mon-Sat)</p>
```

---

**Happy Building! 🚗✨**

Last Updated: February 2024
