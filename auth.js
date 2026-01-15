// Authentication Functions for SafeWeather

// Check if user is logged in
function checkAuth() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// Get current user role
function getUserRole() {
    return localStorage.getItem('userRole') || 'guest';
}

// Get current user email
function getUserEmail() {
    return localStorage.getItem('userEmail') || 'guest';
}

// Redirect based on user role
function redirectBasedOnRole() {
    if (!checkAuth()) {
        return; // Not logged in
    }
    
    const role = getUserRole();
    const currentPage = window.location.pathname.split('/').pop();
    
    // Don't redirect if already on correct dashboard
    if ((role === 'admin' && currentPage === 'admin-dashboard.html') ||
        (role === 'user' && currentPage === 'user-dashboard.html')) {
        return;
    }
    
    // Redirect to appropriate dashboard
    if (role === 'admin' && currentPage !== 'admin-dashboard.html') {
        window.location.href = 'admin-dashboard.html';
    } else if (role === 'user' && currentPage !== 'user-dashboard.html') {
        window.location.href = 'user-dashboard.html';
    }
}

// Logout function
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userPlan');
    localStorage.removeItem('premiumUntil');
    
    window.location.href = 'index.html';
}

// Check premium status
function isPremiumUser() {
    const plan = localStorage.getItem('userPlan');
    const premiumUntil = localStorage.getItem('premiumUntil');
    
    if (plan !== 'premium' || !premiumUntil) {
        return false;
    }
    
    // Check if premium hasn't expired
    const expiryDate = new Date(premiumUntil);
    const now = new Date();
    
    return now < expiryDate;
}

// Get days remaining in premium
function getPremiumDaysRemaining() {
    if (!isPremiumUser()) {
        return 0;
    }
    
    const premiumUntil = localStorage.getItem('premiumUntil');
    const expiryDate = new Date(premiumUntil);
    const now = new Date();
    
    const diffTime = expiryDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return Math.max(0, diffDays);
}

// Demo login function (in real app, this would call a backend API)
function demoLogin(email, password, role) {
    // Demo credentials
    const demoCredentials = {
        'admin@demo.com': { password: 'admin123', role: 'admin' },
        'user@demo.com': { password: 'user123', role: 'user' }
    };
    
    if (demoCredentials[email] && 
        demoCredentials[email].password === password && 
        demoCredentials[email].role === role) {
        
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userRole', role);
        
        return { success: true, role: role };
    }
    
    return { success: false, message: 'Invalid credentials' };
}

// Initialize auth check on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if we should redirect based on auth status
    redirectBasedOnRole();
    
    // Add logout event listeners
    document.querySelectorAll('#logout-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    });
    
    // Update UI based on auth status
    updateAuthUI();
});

// Update UI elements based on authentication
function updateAuthUI() {
    const isLoggedIn = checkAuth();
    const userRole = getUserRole();
    const isPremium = isPremiumUser();
    
    // Update user display if logged in
    const userElements = document.querySelectorAll('.user-name, .user-email');
    userElements.forEach(el => {
        if (el.classList.contains('user-name')) {
            el.textContent = getUserEmail().split('@')[0];
        }
        if (el.classList.contains('user-email')) {
            el.textContent = getUserEmail();
        }
    });
    
    // Update premium badges
    if (isPremium) {
        document.querySelectorAll('.user-badge').forEach(badge => {
            badge.textContent = 'Premium User';
            badge.style.backgroundColor = '#f39c12'; // Gold color for premium
        });
    }
    
    // Show/hide elements based on role
    if (userRole === 'admin') {
        document.querySelectorAll('.admin-only').forEach(el => {
            el.classList.remove('hidden');
        });
    }
}

// Export functions for use in other files
window.checkAuth = checkAuth;
window.getUserRole = getUserRole;
window.getUserEmail = getUserEmail;
window.logout = logout;
window.isPremiumUser = isPremiumUser;
window.getPremiumDaysRemaining = getPremiumDaysRemaining;
window.demoLogin = demoLogin;
window.updateAuthUI = updateAuthUI;