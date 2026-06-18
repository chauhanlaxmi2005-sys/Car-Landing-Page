/* ============================================
   ADMIN PANEL - MAIN FUNCTIONALITY
   ============================================ */

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

function initializeDashboard() {
    // Set user info in header
    updateUserInfo();

    // Setup navigation menu
    setupMenuItems();

    // Setup buttons
    setupButtons();

    // Setup modals
    setupModals();

    // Load initial data
    loadDashboardTab();

    // Setup search functionality
    setupSearch();
}

// ============================================
// USER INFORMATION
// ============================================

function updateUserInfo() {
    const user = adminAuth.getUser();
    if (user) {
        const userNameElement = document.querySelector('.header-user');
        if (userNameElement) {
            const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
            const avatarElement = userNameElement.querySelector('.user-avatar');
            if (avatarElement) {
                avatarElement.textContent = initials;
            }
        }
    }
}

// ============================================
// MENU ITEMS
// ============================================

function setupMenuItems() {
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (this.id !== 'logoutBtn') {
                e.preventDefault();
                const tabId = this.getAttribute('data-tab') || this.id;
                switchTab(tabId);
            }
        });
    });
}

function switchTab(tabIdOrEvent, tabId = null) {
    // Handle both event-based calls (from onclick) and direct calls
    if (tabIdOrEvent && typeof tabIdOrEvent === 'object' && tabIdOrEvent.preventDefault) {
        tabIdOrEvent.preventDefault();
        tabId = tabIdOrEvent.target.closest('.menu-item, .action-btn')?.getAttribute('data-tab') || 
                (arguments.length > 1 ? arguments[1] : null);
    } else {
        tabId = tabIdOrEvent;
    }

    if (!tabId) return;

    // Hide all panels
    const panels = document.querySelectorAll('.tab-panel');
    panels.forEach(panel => panel.classList.remove('active'));

    // Remove active from menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));

    // Show selected panel
    const selectedPanel = document.getElementById(tabId + 'Panel') || document.getElementById(tabId);
    if (selectedPanel) {
        selectedPanel.classList.add('active');
    }

    // Mark menu item as active
    const activeMenu = document.querySelector('[data-tab="' + tabId + '"], #' + tabId + '.menu-item, [onclick*="switchTab(event, \'' + tabId + '\')"]');
    if (activeMenu) {
        activeMenu.classList.add('active');
    }

    // Load content for the tab
    loadTabContent(tabId);

    // Update page title
    const titles = {
        dashboard: 'Dashboard',
        vehicles: 'Manage Vehicles',
        colors: 'Manage Colors',
        dealers: 'Manage Dealerships',
        messages: 'Messages',
        settings: 'Settings'
    };
    const titleElement = document.getElementById('pageTitle');
    if (titleElement) {
        titleElement.textContent = titles[tabId] || 'Dashboard';
    }
}

function loadTabContent(tabId) {
    switch(tabId) {
        case 'dashboard':
            loadDashboardTab();
            break;
        case 'vehicles':
            loadVehiclesTab();
            break;
        case 'colors':
            loadColorsTab();
            break;
        case 'dealers':
            loadDealersTab();
            break;
        case 'messages':
            loadMessagesTab();
            break;
        case 'settings':
            loadSettingsTab();
            break;
    }
}

// ============================================
// DASHBOARD TAB
// ============================================

function loadDashboardTab() {
    // Update statistics
    const vehicles = adminData.getVehicles();
    const colors = adminData.getColors();
    const dealers = adminData.getDealers();
    const messages = adminData.getMessages();

    const stats = [
        { id: 'statVehicles', value: vehicles.length },
        { id: 'statColors', value: colors.length },
        { id: 'statDealers', value: dealers.length },
        { id: 'statMessages', value: messages.filter(m => !m.read).length }
    ];

    stats.forEach(stat => {
        const element = document.getElementById(stat.id);
        if (element) {
            element.textContent = stat.value;
        }
    });

    // Update activity feed
    loadActivityFeed();
}

function loadActivityFeed() {
    const activityList = document.getElementById('activityList');
    if (!activityList) return;

    const messages = adminData.getMessages();
    const recentMessages = messages.slice(0, 5);

    activityList.innerHTML = recentMessages.length === 0 
        ? '<div style="padding: 2rem; text-align: center; color: var(--text-muted);">No recent activity</div>'
        : recentMessages.map(msg => `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas fa-envelope"></i>
                </div>
                <div class="activity-info" style="flex: 1;">
                    <p>${escapeHtml(msg.from)}</p>
                    <span>${escapeHtml(msg.subject || 'New Message')}</span>
                </div>
                <span style="color: var(--text-muted); font-size: 0.85rem;">
                    ${getTimeAgo(new Date(msg.timestamp))}
                </span>
            </div>
        `).join('');
}

// ============================================
// VEHICLES TAB
// ============================================

function loadVehiclesTab() {
    const vehicles = adminData.getVehicles();
    const tbody = document.getElementById('vehiclesTableBody');
    if (!tbody) return;

    tbody.innerHTML = vehicles.map((vehicle, index) => `
        <tr>
            <td>${escapeHtml(vehicle.name)}</td>
            <td style="text-transform: capitalize;">${escapeHtml(vehicle.type)}</td>
            <td>₹${vehicle.price.toLocaleString()}</td>
            <td>${escapeHtml(vehicle.engine)}</td>
            <td>
                <span style="background: rgba(0, 200, 83, 0.2); color: var(--success); padding: 0.3rem 0.8rem; border-radius: 5px;">
                    ${escapeHtml(vehicle.status)}
                </span>
            </td>
            <td>
                <div class="table-actions">
                    <button class="action-btn-small" onclick="editVehicle('${vehicle.id}');">Edit</button>
                    <button class="action-btn-small delete" onclick="deleteVehicle('${vehicle.id}');">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function editVehicle(vehicleId) {
    const vehicle = adminData.getVehicleById(vehicleId);
    if (vehicle) {
        document.getElementById('vehicleName').value = vehicle.name;
        document.getElementById('vehicleType').value = vehicle.type;
        document.getElementById('vehiclePrice').value = vehicle.price;
        document.getElementById('vehicleEngine').value = vehicle.engine;
        document.getElementById('vehicleDescription').value = vehicle.description || '';
        
        const modalTitle = document.querySelector('#vehicleModal .modal-header h2');
        if (modalTitle) modalTitle.textContent = 'Edit Vehicle';
        
        document.getElementById('vehicleModal').setAttribute('data-vehicle-id', vehicleId);
        openVehicleModal();
    }
}

function deleteVehicle(vehicleId) {
    if (confirm('Are you sure you want to delete this vehicle?')) {
        adminData.deleteVehicle(vehicleId);
        loadVehiclesTab();
        showNotification('Vehicle deleted successfully', 'success');
    }
}

// ============================================
// COLORS TAB
// ============================================

function loadColorsTab() {
    const colors = adminData.getColors();
    const grid = document.getElementById('colorsGrid');
    if (!grid) return;

    grid.innerHTML = colors.map(color => `
        <div class="color-card">
            <div class="color-sample" style="background-color: ${color.code};"></div>
            <div class="color-info">
                <div class="color-name">${escapeHtml(color.name)}</div>
                <div class="color-code">${escapeHtml(color.code)}</div>
                <div style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 0.8rem;">+₹${color.price.toLocaleString()}</div>
                <div class="color-actions">
                    <button class="action-btn-small" onclick="editColor('${color.id}');">Edit</button>
                    <button class="action-btn-small delete" onclick="deleteColor('${color.id}');">Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

function editColor(colorId) {
    const color = adminData.getColorById(colorId);
    if (color) {
        document.getElementById('colorName').value = color.name;
        document.getElementById('colorCode').value = color.code;
        document.getElementById('colorPrice').value = color.price;
        
        const modalTitle = document.querySelector('#colorModal .modal-header h2');
        if (modalTitle) modalTitle.textContent = 'Edit Color';
        
        document.getElementById('colorModal').setAttribute('data-color-id', colorId);
        openColorModal();
    }
}

function deleteColor(colorId) {
    if (confirm('Are you sure you want to delete this color option?')) {
        adminData.deleteColor(colorId);
        loadColorsTab();
        showNotification('Color deleted successfully', 'success');
    }
}

// ============================================
// DEALERS TAB
// ============================================

function loadDealersTab() {
    const dealers = adminData.getDealers();
    const grid = document.getElementById('dealersGrid');
    if (!grid) return;

    grid.innerHTML = dealers.map(dealer => `
        <div class="dealer-card">
            <div class="dealer-name">${escapeHtml(dealer.name)}</div>
            <div class="dealer-city">${escapeHtml(dealer.city)}</div>
            <div class="dealer-info">
                <i class="fas fa-phone"></i>
                <a href="tel:${dealer.phone}" style="color: var(--text); text-decoration: none;">${dealer.phone}</a>
            </div>
            <div class="dealer-info">
                <i class="fas fa-envelope"></i>
                <a href="mailto:${dealer.email}" style="color: var(--text); text-decoration: none;">${dealer.email}</a>
            </div>
            <div class="dealer-info">
                <i class="fas fa-map-marker-alt"></i>
                <span>${escapeHtml(dealer.address)}</span>
            </div>
            <div class="dealer-actions">
                <button class="action-btn-small" onclick="editDealer('${dealer.id}');">Edit</button>
                <button class="action-btn-small delete" onclick="deleteDealer('${dealer.id}');">Delete</button>
            </div>
        </div>
    `).join('');
}

function editDealer(dealerId) {
    const dealer = adminData.getDealerById(dealerId);
    if (dealer) {
        document.getElementById('dealerName').value = dealer.name;
        document.getElementById('dealerCity').value = dealer.city;
        document.getElementById('dealerPhone').value = dealer.phone;
        document.getElementById('dealerEmail').value = dealer.email;
        document.getElementById('dealerAddress').value = dealer.address;
        
        const modalTitle = document.querySelector('#dealerModal .modal-header h2');
        if (modalTitle) modalTitle.textContent = 'Edit Dealer';
        
        document.getElementById('dealerModal').setAttribute('data-dealer-id', dealerId);
        openDealerModal();
    }
}

function deleteDealer(dealerId) {
    if (confirm('Are you sure you want to delete this dealer?')) {
        adminData.deleteDealer(dealerId);
        loadDealersTab();
        showNotification('Dealer deleted successfully', 'success');
    }
}

// ============================================
// MESSAGES TAB
// ============================================

function loadMessagesTab() {
    const messages = adminData.getMessages();
    const list = document.getElementById('messagesList');
    if (!list) return;

    list.innerHTML = messages.length === 0
        ? '<div style="padding: 2rem; text-align: center; color: var(--text-muted);">No messages</div>'
        : messages.map(msg => `
            <div class="message-card" style="${msg.read ? '' : 'border-left: 4px solid var(--primary);'}">
                <div class="message-header">
                    <div>
                        <div class="message-from">${escapeHtml(msg.from)} ${!msg.read ? '<span style="color: var(--primary);">●</span>' : ''}</div>
                        <div class="message-subject">${escapeHtml(msg.subject)}</div>
                    </div>
                    <div class="message-time">${getFormattedDate(new Date(msg.timestamp))}</div>
                </div>
                <div class="message-body">${escapeHtml(msg.message)}</div>
                <div class="message-actions">
                    ${!msg.read ? `<button class="action-btn-small" onclick="markMessageAsRead('${msg.id}');">Mark as Read</button>` : ''}
                    <button class="action-btn-small delete" onclick="deleteMessage('${msg.id}');">Delete</button>
                </div>
            </div>
        `).join('');
}

function markMessageAsRead(messageId) {
    adminData.markMessageAsRead(messageId);
    loadMessagesTab();
}

function deleteMessage(messageId) {
    adminData.deleteMessage(messageId);
    loadMessagesTab();
    showNotification('Message deleted', 'success');
}

// ============================================
// SETTINGS TAB
// ============================================

function loadSettingsTab() {
    const settings = adminData.getSettings();
    const form = document.getElementById('settingsForm');
    if (form) {
        // Populate form fields
        const fields = ['siteName', 'siteEmail', 'currency', 'language'];
        fields.forEach(field => {
            const input = document.getElementById('setting_' + field);
            if (input && settings[field]) {
                input.value = settings[field];
            }
        });

        // Handle checkboxes
        document.getElementById('setting_enableTestDrive').checked = settings.enableTestDrive;
        document.getElementById('setting_enableComparison').checked = settings.enableComparison;
        document.getElementById('setting_enableConfigurator').checked = settings.enableConfigurator;

        // Setup save button
        const saveBtn = form.querySelector('button[type="submit"]');
        if (saveBtn) {
            saveBtn.addEventListener('click', function(e) {
                e.preventDefault();
                saveSettings();
            });
        }
    }
}

function saveSettings() {
    const updates = {
        siteName: document.getElementById('setting_siteName').value,
        siteEmail: document.getElementById('setting_siteEmail').value,
        currency: document.getElementById('setting_currency').value,
        language: document.getElementById('setting_language').value,
        enableTestDrive: document.getElementById('setting_enableTestDrive').checked,
        enableComparison: document.getElementById('setting_enableComparison').checked,
        enableConfigurator: document.getElementById('setting_enableConfigurator').checked
    };

    adminData.updateSettings(updates);
    showNotification('Settings saved successfully', 'success');
}

// ============================================
// MODALS
// ============================================

function setupModals() {
    // Close button functionality
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').classList.remove('active');
        });
    });

    // Setup form submissions
    const vehicleForm = document.getElementById('vehicleForm');
    if (vehicleForm) {
        vehicleForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveVehicle();
        });
    }

    const colorForm = document.getElementById('colorForm');
    if (colorForm) {
        colorForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveColor();
        });
    }

    const dealerForm = document.getElementById('dealerForm');
    if (dealerForm) {
        dealerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveDealer();
        });
    }
}

function openVehicleModal() {
    const modal = document.getElementById('vehicleModal');
    if (modal) {
        modal.classList.add('active');
        if (!modal.getAttribute('data-vehicle-id')) {
            // Clear form for new vehicle
            document.getElementById('vehicleForm').reset();
            document.querySelector('#vehicleModal .modal-header h2').textContent = 'Add Vehicle';
        }
    }
}

function openColorModal() {
    const modal = document.getElementById('colorModal');
    if (modal) {
        modal.classList.add('active');
        if (!modal.getAttribute('data-color-id')) {
            document.getElementById('colorForm').reset();
            document.querySelector('#colorModal .modal-header h2').textContent = 'Add Color';
        }
    }
}

function openDealerModal() {
    const modal = document.getElementById('dealerModal');
    if (modal) {
        modal.classList.add('active');
        if (!modal.getAttribute('data-dealer-id')) {
            document.getElementById('dealerForm').reset();
            document.querySelector('#dealerModal .modal-header h2').textContent = 'Add Dealer';
        }
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        modal.removeAttribute('data-vehicle-id');
        modal.removeAttribute('data-color-id');
        modal.removeAttribute('data-dealer-id');
    }
}

// ============================================
// SAVE FUNCTIONS
// ============================================

function saveVehicle() {
    const vehicleId = document.getElementById('vehicleModal').getAttribute('data-vehicle-id');
    const vehicle = {
        name: document.getElementById('vehicleName').value,
        type: document.getElementById('vehicleType').value,
        price: parseInt(document.getElementById('vehiclePrice').value),
        engine: document.getElementById('vehicleEngine').value,
        description: document.getElementById('vehicleDescription').value,
        status: 'active'
    };

    if (vehicleId) {
        adminData.updateVehicle(vehicleId, vehicle);
        showNotification('Vehicle updated successfully', 'success');
    } else {
        adminData.addVehicle(vehicle);
        showNotification('Vehicle added successfully', 'success');
    }

    closeModal('vehicleModal');
    loadVehiclesTab();
}

function saveColor() {
    const colorId = document.getElementById('colorModal').getAttribute('data-color-id');
    const color = {
        name: document.getElementById('colorName').value,
        code: document.getElementById('colorCode').value,
        price: parseInt(document.getElementById('colorPrice').value) || 0
    };

    if (colorId) {
        adminData.updateColor(colorId, color);
        showNotification('Color updated successfully', 'success');
    } else {
        adminData.addColor(color);
        showNotification('Color added successfully', 'success');
    }

    closeModal('colorModal');
    loadColorsTab();
}

function saveDealer() {
    const dealerId = document.getElementById('dealerModal').getAttribute('data-dealer-id');
    const dealer = {
        name: document.getElementById('dealerName').value,
        city: document.getElementById('dealerCity').value,
        phone: document.getElementById('dealerPhone').value,
        email: document.getElementById('dealerEmail').value,
        address: document.getElementById('dealerAddress').value
    };

    if (dealerId) {
        adminData.updateDealer(dealerId, dealer);
        showNotification('Dealer updated successfully', 'success');
    } else {
        adminData.addDealer(dealer);
        showNotification('Dealer added successfully', 'success');
    }

    closeModal('dealerModal');
    loadDealersTab();
}

// ============================================
// BUTTONS
// ============================================

function setupButtons() {
    const buttons = {
        'addVehicleBtn': openVehicleModal,
        'addColorBtn': openColorModal,
        'addDealerBtn': openDealerModal,
        'exportDataBtn': exportData,
        'importDataBtn': () => document.getElementById('importFile').click()
    };

    Object.entries(buttons).forEach(([id, handler]) => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', handler);
        }
    });
}

function exportData() {
    const data = adminData.exportAllData();
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'admin-data-' + new Date().getTime() + '.json';
    link.click();
    showNotification('Data exported successfully', 'success');
}

function resetData() {
    if (confirm('Are you sure you want to reset all data to default? This action cannot be undone.')) {
        adminData.setVehicles(adminData.getDefaultVehicles());
        adminData.setColors(adminData.getDefaultColors());
        adminData.setDealers(adminData.getDefaultDealers());
        adminData.setMessages([]);
        showNotification('Data reset to default successfully', 'success');
        loadDashboardTab();
    }
}

function clearMessages() {
    if (confirm('Are you sure you want to delete all messages? This action cannot be undone.')) {
        adminData.setMessages([]);
        loadMessagesTab();
        showNotification('All messages cleared', 'success');
    }
}

// ============================================
// SEARCH
// ============================================

function setupSearch() {
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase();
            if (query.length > 0) {
                performSearch(query);
            }
        });
    }
}

function performSearch(query) {
    const vehicles = adminData.getVehicles().filter(v => 
        v.name.toLowerCase().includes(query)
    );
    const colors = adminData.getColors().filter(c => 
        c.name.toLowerCase().includes(query)
    );
    const dealers = adminData.getDealers().filter(d => 
        d.name.toLowerCase().includes(query) || d.city.toLowerCase().includes(query)
    );

    console.log('Search results:', { vehicles, colors, dealers });
    // Could display results in a dropdown
}

// ============================================
// SIDEBAR TOGGLE
// ============================================

function toggleSidebar() {
    const sidebar = document.querySelector('.admin-sidebar');
    if (sidebar) {
        sidebar.classList.toggle('active');
    }
}

// ============================================
// LOGOUT
// ============================================

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        adminAuth.logout();
    }
}

// ============================================
// UTILITIES
// ============================================

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification notification-' + type;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? 'rgba(0, 200, 83, 0.9)' : 'rgba(0, 212, 255, 0.9)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideUp 0.3s ease;
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    const intervals = {
        year: 31536000,
        month: 2592000,
        week: 604800,
        day: 86400,
        hour: 3600,
        minute: 60
    };

    for (const [name, secondsInInterval] of Object.entries(intervals)) {
        const interval = Math.floor(seconds / secondsInInterval);
        if (interval >= 1) {
            return interval + ' ' + name + (interval > 1 ? 's' : '') + ' ago';
        }
    }
    return 'just now';
}

function getFormattedDate(date) {
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Click outside modal to close
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});
