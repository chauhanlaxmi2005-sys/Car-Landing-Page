# Admin Panel - Quick Reference

## 🚀 Getting Started
- **Login URL:** `admin/login.html`
- **Username:** `admin`
- **Password:** `admin123`
- **Fallback User:** `manager` / `manager123`

---

## 📋 Main Features at a Glance

### Dashboard
- View key statistics (vehicles, colors, dealers, messages)
- Quick action buttons for common tasks
- Recent activity feed

### 🚗 Vehicles
- View all vehicle listings in table format
- Add new vehicles (name, type, price, engine)
- Edit existing vehicles
- Delete vehicles
- Auto-sync with main website

### 🎨 Colors
- View color options in grid layout
- Add custom colors (name, hex code, price)
- Edit color details
- Delete color options
- Visual color swatches

### 📍 Dealers
- View dealership network
- Add new dealerships (name, city, phone, email, address)
- Edit dealership information
- Delete dealership entries
- Click phone/email for quick contact

### 💬 Messages
- View customer messages and inquiries
- Mark messages as read/unread
- Delete individual messages
- Clear all messages (with confirmation)
- Unread count badge

### ⚙️ Settings
- Configure website metadata (name, email, currency, language)
- Enable/disable features (test drive, comparison, configurator)
- Export all data as JSON backup
- Reset data to defaults

---

## 🎯 Common Tasks

### Add a New Vehicle
1. Go to **Vehicles** tab
2. Click **"Add New Vehicle"**
3. Fill form (name, type, price, engine, description)
4. Click **"Save Vehicle"**

### Update Vehicle Price
1. Go to **Vehicles** tab
2. Click **"Edit"** on target vehicle
3. Change price value
4. Click **"Save Vehicle"**

### Add Paint Color
1. Go to **Colors** tab
2. Click **"Add New Color"**
3. Enter name, pick color, set price add-on
4. Click **"Save Color"**

### Add Dealership Location
1. Go to **Dealers** tab
2. Click **"Add New Dealership"**
3. Fill name, city, contact info, address
4. Click **"Save Dealership"**

### Export Data (Backup)
1. Go to **Settings** tab
2. Click **"Export Data"**
3. JSON file downloads automatically
4. Save for backup or migration

### Reset to Defaults
1. Go to **Settings** tab
2. Click **"Reset to Default"**
3. Confirm action
4. All data reverts to sample data

---

## 🔑 Key Shortcuts

| Action | How To |
|--------|--------|
| Search Vehicles | Use header search bar |
| Add Item | Click "Add New ___" button in section |
| Edit Item | Click "Edit" button on any card/row |
| Delete Item | Click "Delete" button, then confirm |
| Logout | Click "Logout" in sidebar footer |
| Change Tab | Click menu item in sidebar |

---

## 💾 Data Storage
- All data stored in browser's **localStorage**
- Data persists across sessions
- Backup: Export data regularly
- Clear browser data = lose all admin data

---

## 📱 Responsive Layouts

| Device | Behavior |
|--------|----------|
| Desktop | Full sidebar, optimized layouts |
| Tablet | Collapsible sidebar, adjusted grids |
| Mobile | Full-screen hamburger menu, single-column |

---

## ⚠️ Important Notes

1. **Auto-Logout:** 24-hour session timeout
2. **Demo Credentials:** For testing only
3. **Data Loss:** Reset and clear operations are permanent
4. **Browser Storage:** Clearing browser data deletes all admin data
5. **One Tab Only:** Use only one admin tab to avoid conflicts

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Can't login | Check credentials, clear cache |
| Changes not saving | Check console (F12 → Console) |
| Sidebar hidden | Click hamburger menu icon |
| Data disappeared | Check if localStorage cleared |
| Slow performance | Refresh page (Ctrl+R) |

---

## 📊 Data Statistics

### Default Sample Data
- **Vehicles:** 3 pre-loaded (M5, X5, 3 Series)
- **Colors:** 5 available (White, Black, Grey, Blue, Red)
- **Dealers:** 4 locations (Mumbai, Delhi, Bangalore, Goa)
- **Messages:** 0 (built as you receive)

---

## 🔗 Integration with Main Website

Admin Panel ↔️ Main Website
- Vehicle changes appear on website immediately
- Color options update in configurator
- Dealer info syncs to dealer locator
- Settings affect website features

---

## 📝 Form Fields Reference

### Vehicle Info
- Name (required)
- Type: sedan, SUV, truck, coupe, hatchback
- Price (numeric, in rupees)
- Engine (text description)
- Description (longer details)

### Color Info
- Name (e.g., "Alpine White")
- Color Code (hex, e.g., #FFFFFF)
- Price Add-on (₹ extra cost)

### Dealer Info
- Name (dealership name)
- City (location)
- Phone (contact number)
- Email (contact email)
- Address (full address)

### Settings
- Site Name
- Email
- Currency (INR/USD/EUR)
- Language (EN/HI)
- Feature toggles (3 checkboxes)

---

## 🎨 Color Codes Quick Reference

| Color | Hex Code |
|-------|----------|
| Alpine White | #FFFFFF |
| Black Sapphire | #0A0E27 |
| Carbon Metal Grey | #4A4A4A |
| Midnight Blue | #00205B |
| Metallic Red | #C41E3A |

---

## 📞 Contact & Support

- **Admin Access:** Dashboard footer → "Admin Panel" link
- **Feedback:** Use message system on main website
- **Bug Reports:** Check browser console (F12) for errors

---

**Last Updated:** 2024 | **Version:** 1.0.0
