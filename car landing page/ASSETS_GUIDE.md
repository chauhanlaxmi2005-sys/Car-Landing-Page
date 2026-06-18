# Assets Folder Guide

## 📁 Folder Structure

```
assets/
├── images/
│   ├── car-1.jpg to car-6.jpg      # Vehicle showcase images
│   ├── car-white.jpg               # Customizer preview
│   ├── car-black.jpg
│   ├── car-hero.jpg                # Featured section
│   ├── testimonial-1.jpg
│   ├── testimonial-2.jpg
│   ├── testimonial-3.jpg
│   └── 360/
│       ├── view-0.jpg              # 0° angle
│       ├── view-1.jpg              # 10° angle
│       ├── ... (every 10°)
│       └── view-35.jpg             # 350° angle
│
└── hero-video.mp4                  # Hero background video
```

---

## 📸 Image Requirements

### Car Showcase Images (car-1.jpg to car-6.jpg)

**Specifications:**
- Resolution: 1920x1440px minimum
- Format: JPG (quality 80-90)
- File size: 300-500 KB each
- Background: Clean, white or gradient
- Car should fill 70% of frame
- Side angle preferred for vehicles

**Naming Convention:**
- `car-1.jpg` - Luxe M7 Pro (Sedan)
- `car-2.jpg` - Luxe X9 Elite (SUV)
- `car-3.jpg` - Luxe GT Turbo (Coupe)
- `car-4.jpg` - Luxe RS Navigator (Sport)
- `car-5.jpg` - Luxe Eco Hybrid (Sedan)
- `car-6.jpg` - Luxe Venture SUV (SUV)

### Featured Car Image (car-hero.jpg)

**Specifications:**
- Resolution: 1600x1200px
- Format: JPG (quality 85)
- File size: 400 KB
- Front 3/4 view ideal
- Professional lighting
- Clean background

### Customizer Images (car-white.jpg, car-black.jpg, etc.)

**Specifications:**
- Resolution: 1400x1000px
- Format: PNG or JPG
- File size: 300-400 KB
- Isolated car view
- Transparent background (PNG) preferred
- Color-specific variants

### 360° Rotation Images (view-0.jpg to view-35.jpg)

**Important:** 
- 36 total images (10° increments)
- Consistent camera angle
- Same lighting for all
- Identical framing
- No perspective changes

**Specifications per image:**
- Resolution: 1024x768px minimum
- Format: JPG (quality 80)
- File size: 150-250 KB each
- Total folder: ~6-9 MB
- Complete 360° rotation

**Generation Method:**
1. Use 3D rendering software (Blender, Maya, C4D)
2. Or use photography turntable with 36 shots
3. Or use online 360 creation tools
4. Ensure consistent lighting and framing

### Testimonial Images (testimonial-1.jpg to testimonial-3.jpg)

**Specifications:**
- Resolution: 400x400px (square)
- Format: JPG
- File size: 100-150 KB each
- Professional headshots
- Clear, well-lit
- Simple backgrounds

---

## 🎬 Video Requirements

### Hero Video (hero-video.mp4)

**Specifications:**
- Format: MP4 (H.264 codec)
- Resolution: 1920x1080px (Full HD)
- Duration: 10-30 seconds (looped)
- Frame rate: 30fps
- Bitrate: 5-8 Mbps
- File size: 30-50 MB

**Content Ideas:**
- Cinematic car driving footage
- Mountain roads with scenic views
- Urban highways
- Night driving with city lights
- Slow-motion detail shots
- Multiple angles montage

**Creation Tools:**
- Adobe Premiere Pro
- Final Cut Pro
- DaVinci Resolve (free)
- iMovie
- Stock footage: Pexels, Pixabay, Shutterstock

---

## 📋 Content Checklist

- [ ] All 6 car showcase images
- [ ] Featured car image
- [ ] Color variant images (optional)
- [ ] 36 360° rotation images
- [ ] 3 testimonial images
- [ ] Hero video (MP4, H.264)
- [ ] All images optimized
- [ ] All images properly named
- [ ] Folder structure created

---

## 🎯 Image Optimization

### Reduce File Size Without Quality Loss

**Using Online Tools:**
1. Visit: https://tinypng.com
2. Upload image
3. Download optimized version

**Using Command Line (ImageMagick):**
```bash
# Resize to max width 1920px
convert car.jpg -resize 1920 car-optimized.jpg

# Compress JPG
convert car.jpg -quality 80 car-compressed.jpg

# Generate WebP (better compression)
cwebp car.jpg -o car.webp -q 80
```

**Using Batch Processing:**
```bash
# Resize all images to max 1920px
for f in *.jpg; do
  convert "$f" -resize 1920 "resized_$f"
done
```

---

## 🖼️ Free Image Resources

### Car Images
- **Unsplash**: https://unsplash.com (search "luxury car")
- **Pexels**: https://pexels.com (free stock photos)
- **Pixabay**: https://pixabay.com (free images)
- **Freepik**: https://freepik.com (premium and free)

### Stock Videos
- **Pexels Videos**: https://pexels.com/videos
- **Pixabay Videos**: https://pixabay.com/videos
- **Videvo**: https://www.videvo.net (free footage)

### Professional Sources
- **Shutterstock**: https://shutterstock.com
- **Getty Images**: https://gettyimages.com
- **Adobe Stock**: https://stock.adobe.com

---

## 🎨 Creating 360° Images

### Method 1: 3D Rendering
1. Use Blender (free)
2. Import or create car model
3. Set up camera
4. Rotate 360° in 36 steps
5. Export as image sequence
6. Rename to view-0.jpg to view-35.jpg

### Method 2: Photography Turntable
1. Use rotating turntable
2. Set up camera on tripod
3. Use consistent lighting
4. Take 36 photos at 10° intervals
5. Edit for consistency
6. Optimize and rename

### Method 3: Online Tools
- **Spline**: https://spline.design
- **Sketchfab**: https://sketchfab.com
- **Babylon.js Playground**: https://playground.babylonjs.com

---

## 🔧 Image Optimization Script

**Save as `optimize-images.sh`:**

```bash
#!/bin/bash

# Create backup
cp -r assets assets_backup

# Optimize JPG images
find assets -name "*.jpg" -type f -exec \
  convert {} -quality 80 -strip {} \;

# Convert to WebP for better compression
find assets -name "*.jpg" -type f -exec \
  cwebp {} -o {}.webp -q 80 \;

# Optimize PNG images
find assets -name "*.png" -type f -exec \
  pngquant 256 {} --ext .png --force \;

echo "Optimization complete!"
```

**Run:** `bash optimize-images.sh`

---

## 📐 Recommended Aspect Ratios

| Image Type | Ratio | Resolution | Notes |
|-----------|-------|-----------|-------|
| Car Showcase | 4:3 | 1920x1440 | Vehicle cards |
| Featured Car | 4:3 | 1600x1200 | Hero section |
| 360 Image | 4:3 | 1024x768 | Rotation viewer |
| Testimonial | 1:1 | 400x400 | Profile images |
| Thumbnail | 16:9 | 400x225 | Preview images |

---

## 🎯 Image Placement Map

```
HTML Section → Image Path → Dimensions

Hero           assets/hero-video.mp4         (video)
Featured       assets/images/car-hero.jpg    (1600x1200)
Vehicle Grid   assets/images/car-1.jpg etc   (1920x1440 each)
Customizer     assets/images/car-white.jpg   (1400x1000)
360 Viewer     assets/images/360/view-*.jpg  (1024x768 each)
Testimonials   assets/images/testimonial-*.jpg (400x400)
```

---

## 🚀 Quick Setup

1. **Create folders:**
   ```
   assets/
   ├── images/
   └── images/360/
   ```

2. **Add images:**
   - Place car images in `assets/images/`
   - Place 360 images in `assets/images/360/`
   - Place video in `assets/`

3. **Name correctly:**
   - `car-1.jpg` to `car-6.jpg`
   - `view-0.jpg` to `view-35.jpg`
   - `hero-video.mp4`

4. **Test:** Open index.html and verify all images load

---

## 📊 Total Storage Estimate

| Asset | Count | Size/Each | Total |
|-------|-------|-----------|-------|
| Showcase Cars | 6 | 400 KB | 2.4 MB |
| Featured | 1 | 400 KB | 400 KB |
| Variants | 3 | 350 KB | 1 MB |
| 360 Images | 36 | 200 KB | 7.2 MB |
| Testimonials | 3 | 120 KB | 360 KB |
| Video | 1 | 40 MB | 40 MB |
| **Total** | | | **51.36 MB** |

---

## ⚠️ Common Issues & Solutions

### Images Not Loading
- Check file names (case-sensitive on Linux)
- Verify paths relative to index.html
- Check file permissions (644 for files)
- Clear browser cache (Ctrl+Shift+R)

### 360 Viewer Rotation Jumpy
- Ensure all images are same dimensions
- Verify image naming (0-35 sequence)
- Check image quality consistency
- Test with more than 36 images for smoothness

### Video Not Playing
- Verify MP4 format (H.264, AAC)
- Check file permissions
- Test CORS headers
- Try different video player

### Images Too Large/Slow
- Reduce resolution to 1920 max width
- Compress with TinyPNG or similar
- Use JPG for photos, PNG for graphics
- Consider WebP format for better compression

---

## 🎓 Best Practices

1. **Naming**: Use lowercase, hyphens, no spaces
2. **Format**: JPG for photos, PNG for graphics
3. **Size**: Keep individual images < 500 KB
4. **Resolution**: Optimize for 1920px screens
5. **Alt-text**: Add to HTML for accessibility
6. **CDN**: Use CDN for production
7. **Caching**: Set long cache headers
8. **Backup**: Keep original unoptimized copies

---

## 📞 Image Sources

### Royalty-Free Cars
- **Unsplash Car Photos**: https://unsplash.com/s/photos/luxury-car
- **Pexels**: https://pexels.com/search/luxury%20car/
- **Pixabay**: https://pixabay.com/search/luxury%20car/

### Cinematic Footage
- **Pexels Videos**: https://pexels.com/videos/driving/
- **Pixabay Videos**: https://pixabay.com/videos/search/driving/
- **CreativeCommons**: https://search.creativecommons.org

---

**Last Updated: February 2024**

For specific image needs, consider professional photography or 3D rendering services.
