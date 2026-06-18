/* ============================================
   ADMIN PANEL - DATA MANAGEMENT
   ============================================ */

class AdminDataManager {
    constructor() {
        this.storageKey = {
            vehicles: 'adminVehicles',
            colors: 'adminColors',
            dealers: 'adminDealers',
            messages: 'adminMessages',
            settings: 'adminSettings'
        };
        this.initializeData();
    }

    initializeData() {
        // Initialize with default data if not exists
        if (!localStorage.getItem(this.storageKey.vehicles)) {
            this.setVehicles(this.getDefaultVehicles());
        }
        if (!localStorage.getItem(this.storageKey.colors)) {
            this.setColors(this.getDefaultColors());
        }
        if (!localStorage.getItem(this.storageKey.dealers)) {
            this.setDealers(this.getDefaultDealers());
        }
        if (!localStorage.getItem(this.storageKey.messages)) {
            this.setMessages([]);
        }
        if (!localStorage.getItem(this.storageKey.settings)) {
            this.setSettings(this.getDefaultSettings());
        }
    }

    // ============================================
    // VEHICLES MANAGEMENT
    // ============================================

    getVehicles() {
        const data = localStorage.getItem(this.storageKey.vehicles);
        return data ? JSON.parse(data) : [];
    }

    setVehicles(vehicles) {
        localStorage.setItem(this.storageKey.vehicles, JSON.stringify(vehicles));
    }

    addVehicle(vehicle) {
        const vehicles = this.getVehicles();
        vehicle.id = 'vehicle_' + Date.now();
        vehicle.createdAt = new Date().toISOString();
        vehicles.push(vehicle);
        this.setVehicles(vehicles);
        return vehicle;
    }

    updateVehicle(id, updates) {
        const vehicles = this.getVehicles();
        const index = vehicles.findIndex(v => v.id === id);
        if (index !== -1) {
            vehicles[index] = { ...vehicles[index], ...updates };
            this.setVehicles(vehicles);
            return vehicles[index];
        }
        return null;
    }

    deleteVehicle(id) {
        const vehicles = this.getVehicles().filter(v => v.id !== id);
        this.setVehicles(vehicles);
    }

    getVehicleById(id) {
        return this.getVehicles().find(v => v.id === id);
    }

    getDefaultVehicles() {
        return [
            {
                id: 'vehicle_1',
                name: 'BMW M5',
                type: 'sedan',
                price: 1250000,
                engine: 'V8 Twin-Turbo',
                description: 'Performance luxury sedan',
                status: 'active',
                createdAt: new Date().toISOString()
            },
            {
                id: 'vehicle_2',
                name: 'BMW X5',
                type: 'suv',
                price: 950000,
                engine: 'V6 Twin-Turbo',
                description: 'Premium luxury SUV',
                status: 'active',
                createdAt: new Date().toISOString()
            },
            {
                id: 'vehicle_3',
                name: 'BMW 3 Series',
                type: 'sedan',
                price: 450000,
                engine: 'Inline-4 Turbo',
                description: 'Entry-level luxury sedan',
                status: 'active',
                createdAt: new Date().toISOString()
            }
        ];
    }

    // ============================================
    // COLORS MANAGEMENT
    // ============================================

    getColors() {
        const data = localStorage.getItem(this.storageKey.colors);
        return data ? JSON.parse(data) : [];
    }

    setColors(colors) {
        localStorage.setItem(this.storageKey.colors, JSON.stringify(colors));
    }

    addColor(color) {
        const colors = this.getColors();
        color.id = 'color_' + Date.now();
        color.createdAt = new Date().toISOString();
        colors.push(color);
        this.setColors(colors);
        return color;
    }

    updateColor(id, updates) {
        const colors = this.getColors();
        const index = colors.findIndex(c => c.id === id);
        if (index !== -1) {
            colors[index] = { ...colors[index], ...updates };
            this.setColors(colors);
            return colors[index];
        }
        return null;
    }

    deleteColor(id) {
        const colors = this.getColors().filter(c => c.id !== id);
        this.setColors(colors);
    }

    getColorById(id) {
        return this.getColors().find(c => c.id === id);
    }

    getDefaultColors() {
        return [
            {
                id: 'color_1',
                name: 'Alpine White',
                code: '#FFFFFF',
                price: 0,
                createdAt: new Date().toISOString()
            },
            {
                id: 'color_2',
                name: 'Black Sapphire',
                code: '#0A0E27',
                price: 15000,
                createdAt: new Date().toISOString()
            },
            {
                id: 'color_3',
                name: 'Carbon Metal Grey',
                code: '#4A4A4A',
                price: 25000,
                createdAt: new Date().toISOString()
            },
            {
                id: 'color_4',
                name: 'Midnight Blue',
                code: '#00205B',
                price: 20000,
                createdAt: new Date().toISOString()
            },
            {
                id: 'color_5',
                name: 'Metallic Red',
                code: '#C41E3A',
                price: 30000,
                createdAt: new Date().toISOString()
            }
        ];
    }

    // ============================================
    // DEALERS MANAGEMENT
    // ============================================

    getDealers() {
        const data = localStorage.getItem(this.storageKey.dealers);
        return data ? JSON.parse(data) : [];
    }

    setDealers(dealers) {
        localStorage.setItem(this.storageKey.dealers, JSON.stringify(dealers));
    }

    addDealer(dealer) {
        const dealers = this.getDealers();
        dealer.id = 'dealer_' + Date.now();
        dealer.createdAt = new Date().toISOString();
        dealers.push(dealer);
        this.setDealers(dealers);
        return dealer;
    }

    updateDealer(id, updates) {
        const dealers = this.getDealers();
        const index = dealers.findIndex(d => d.id === id);
        if (index !== -1) {
            dealers[index] = { ...dealers[index], ...updates };
            this.setDealers(dealers);
            return dealers[index];
        }
        return null;
    }

    deleteDealer(id) {
        const dealers = this.getDealers().filter(d => d.id !== id);
        this.setDealers(dealers);
    }

    getDealerById(id) {
        return this.getDealers().find(d => d.id === id);
    }

    getDefaultDealers() {
        return [
            {
                id: 'dealer_1',
                name: 'BMW Mumbai Premium',
                city: 'Mumbai',
                address: 'Bandra Kurla Complex',
                phone: '+91-22-6155-5555',
                email: 'mumbai@bmw.com',
                createdAt: new Date().toISOString()
            },
            {
                id: 'dealer_2',
                name: 'BMW Delhi Luxury',
                city: 'Delhi',
                address: 'Connaught Place',
                phone: '+91-11-4141-4141',
                email: 'delhi@bmw.com',
                createdAt: new Date().toISOString()
            },
            {
                id: 'dealer_3',
                name: 'BMW Bangalore Motors',
                city: 'Bangalore',
                address: 'White Field',
                phone: '+91-80-4166-4166',
                email: 'bangalore@bmw.com',
                createdAt: new Date().toISOString()
            },
            {
                id: 'dealer_4',
                name: 'BMW Goa Coastal',
                city: 'Goa',
                address: 'Panjim Downtown',
                phone: '+91-832-2225-225',
                email: 'goa@bmw.com',
                createdAt: new Date().toISOString()
            }
        ];
    }

    // ============================================
    // MESSAGES MANAGEMENT
    // ============================================

    getMessages() {
        const data = localStorage.getItem(this.storageKey.messages);
        return data ? JSON.parse(data) : [];
    }

    setMessages(messages) {
        localStorage.setItem(this.storageKey.messages, JSON.stringify(messages));
    }

    addMessage(message) {
        const messages = this.getMessages();
        message.id = 'msg_' + Date.now();
        message.timestamp = new Date().toISOString();
        message.read = false;
        messages.unshift(message); // Add to beginning
        this.setMessages(messages);
        return message;
    }

    markMessageAsRead(id) {
        const messages = this.getMessages();
        const message = messages.find(m => m.id === id);
        if (message) {
            message.read = true;
            this.setMessages(messages);
        }
    }

    deleteMessage(id) {
        const messages = this.getMessages().filter(m => m.id !== id);
        this.setMessages(messages);
    }

    getUnreadMessageCount() {
        return this.getMessages().filter(m => !m.read).length;
    }

    // ============================================
    // SETTINGS MANAGEMENT
    // ============================================

    getSettings() {
        const data = localStorage.getItem(this.storageKey.settings);
        return data ? JSON.parse(data) : this.getDefaultSettings();
    }

    setSettings(settings) {
        localStorage.setItem(this.storageKey.settings, JSON.stringify(settings));
    }

    updateSettings(updates) {
        const settings = this.getSettings();
        const updated = { ...settings, ...updates };
        this.setSettings(updated);
        return updated;
    }

    getDefaultSettings() {
        return {
            siteName: 'BMW Luxury Collection',
            siteEmail: 'info@bmw.com',
            primaryColor: '#00d4ff',
            enableTestDrive: true,
            enableComparison: true,
            enableConfigurator: true,
            currency: 'INR',
            language: 'en',
            maintenanceMode: false
        };
    }

    // ============================================
    // DATA IMPORT/EXPORT
    // ============================================

    exportAllData() {
        return {
            version: '1.0',
            exportDate: new Date().toISOString(),
            vehicles: this.getVehicles(),
            colors: this.getColors(),
            dealers: this.getDealers(),
            messages: this.getMessages(),
            settings: this.getSettings()
        };
    }

    importData(data) {
        try {
            if (data.vehicles) this.setVehicles(data.vehicles);
            if (data.colors) this.setColors(data.colors);
            if (data.dealers) this.setDealers(data.dealers);
            if (data.messages) this.setMessages(data.messages);
            if (data.settings) this.setSettings(data.settings);
            return { success: true, message: 'Data imported successfully' };
        } catch (error) {
            return { success: false, message: 'Import failed: ' + error.message };
        }
    }

    // ============================================
    // SYNC WITH MAIN WEBSITE
    // ============================================

    syncWithMainWebsite() {
        // This would sync admin data with the main website data.js
        const mainData = {
            vehicles: this.getVehicles(),
            colors: this.getColors(),
            dealers: this.getDealers()
        };
        localStorage.setItem('mainWebsiteData', JSON.stringify(mainData));
        return mainData;
    }

    getMainWebsiteData() {
        const data = localStorage.getItem('mainWebsiteData');
        return data ? JSON.parse(data) : null;
    }
}

// Initialize data manager
const adminData = new AdminDataManager();
