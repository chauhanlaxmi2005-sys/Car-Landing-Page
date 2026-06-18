/* ============================================
   ADMIN PANEL - AUTHENTICATION
   ============================================ */

class AdminAuth {
    constructor() {
        this.user = null;
        this.sessionToken = null;
        this.initializeAuth();
    }

    initializeAuth() {
        // Check if user is already logged in
        const savedSession = localStorage.getItem('adminSession');
        if (savedSession) {
            try {
                const session = JSON.parse(savedSession);
                if (this.isSessionValid(session)) {
                    this.user = session.user;
                    this.sessionToken = session.token;
                    return true;
                }
            } catch (e) {
                console.error('Session parsing error:', e);
            }
        }
        return false;
    }

    isSessionValid(session) {
        const now = new Date().getTime();
        const expiresAt = session.expiresAt;
        return now < expiresAt;
    }

    login(username, password) {
        // Validate credentials (in real app, this would be backend validation)
        const validUsers = [
            { username: 'admin', password: 'admin123', name: 'Administrator', role: 'admin' },
            { username: 'manager', password: 'manager123', name: 'Manager', role: 'manager' }
        ];

        const user = validUsers.find(u => u.username === username && u.password === password);

        if (!user) {
            return {
                success: false,
                message: 'Invalid username or password'
            };
        }

        // Create session
        const sessionDuration = 24 * 60 * 60 * 1000; // 24 hours
        const now = new Date().getTime();
        const expiresAt = now + sessionDuration;

        const session = {
            user: {
                username: user.username,
                name: user.name,
                role: user.role
            },
            token: this.generateToken(),
            createdAt: now,
            expiresAt: expiresAt
        };

        // Save session
        localStorage.setItem('adminSession', JSON.stringify(session));
        this.user = session.user;
        this.sessionToken = session.token;

        return {
            success: true,
            message: 'Login successful',
            user: session.user
        };
    }

    logout() {
        localStorage.removeItem('adminSession');
        this.user = null;
        this.sessionToken = null;
        window.location.href = 'login.html';
    }

    generateToken() {
        return 'token_' + Math.random().toString(36).substr(2, 9) + '_' + new Date().getTime();
    }

    getUser() {
        return this.user;
    }

    isAuthenticated() {
        return this.user !== null && this.sessionToken !== null;
    }

    requireAuth() {
        if (!this.isAuthenticated()) {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    }
}

// Initialize auth system
const adminAuth = new AdminAuth();

// Handle login form submission
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }

    // Password visibility toggle
    const togglePassword = document.getElementById('togglePassword');
    if (togglePassword) {
        togglePassword.addEventListener('click', function() {
            const passwordInput = document.getElementById('password');
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
        });
    }

    // Check authentication on dashboard
    const dashboardMain = document.querySelector('.admin-main');
    if (dashboardMain) {
        adminAuth.requireAuth();
        initializeDashboard();
    }

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            logout();
        });
    }
});

function handleLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    const rememberMe = document.getElementById('rememberMe').checked;

    // Clear previous error
    if (errorMessage) {
        errorMessage.style.display = 'none';
    }

    // Validate inputs
    if (!username || !password) {
        showError('Please enter both username and password');
        return;
    }

    // Attempt login
    const result = adminAuth.login(username, password);

    if (result.success) {
        // Save remember me preference
        if (rememberMe) {
            localStorage.setItem('rememberUsername', username);
        }

        // Show success message
        showSuccessMessage('Login successful! Redirecting...');

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 500);
    } else {
        showError(result.message);
    }
}

function showError(message) {
    const errorMessage = document.getElementById('errorMessage');
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
        errorMessage.style.animation = 'slideUp 0.3s ease';
    }
}

function showSuccessMessage(message) {
    const errorMessage = document.getElementById('errorMessage');
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
        errorMessage.style.color = '#00c853';
        errorMessage.style.borderColor = 'rgba(0, 200, 83, 0.3)';
        errorMessage.style.background = 'rgba(0, 200, 83, 0.1)';
    }
}

// Load remembered username
window.addEventListener('DOMContentLoaded', function() {
    const usernameInput = document.getElementById('username');
    if (usernameInput) {
        const rememberedUsername = localStorage.getItem('rememberUsername');
        if (rememberedUsername) {
            usernameInput.value = rememberedUsername;
            document.getElementById('rememberMe').checked = true;
        }
    }
});
