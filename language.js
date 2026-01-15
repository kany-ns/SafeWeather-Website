// Language Switcher Functionality
document.addEventListener('DOMContentLoaded', function() {
    const languageSelect = document.getElementById('language-select');
    const savedLanguage = localStorage.getItem('language') || 'en';
    
    // Set initial language
    if (languageSelect) {
        languageSelect.value = savedLanguage;
        updateLanguage(savedLanguage);
    }
    
    // Change language when select changes
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            const selectedLanguage = this.value;
            localStorage.setItem('language', selectedLanguage);
            updateLanguage(selectedLanguage);
        });
    }
    
    function updateLanguage(lang) {
        // Show/hide elements based on language
        document.querySelectorAll('.title-en, .desc-en').forEach(el => {
            el.classList.toggle('hidden', lang !== 'en');
        });
        
        document.querySelectorAll('.title-ms, .desc-ms').forEach(el => {
            el.classList.toggle('hidden', lang !== 'ms');
        });
        
        // Update specific text elements
        if (lang === 'ms') {
            updateTextToMalay();
        } else {
            updateTextToEnglish();
        }
    }
    
    function updateTextToMalay() {
        // Update navbar
        const navLinks = document.querySelectorAll('.nav-links a');
        if (navLinks.length >= 4) {
            navLinks[0].textContent = 'Laman Utama';
            navLinks[1].textContent = 'Cuaca';
            navLinks[2].textContent = 'Galeri';
            navLinks[3].textContent = 'Log Masuk';
            navLinks[4].textContent = 'Daftar';
        }
        
        // Update buttons
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
        buttons.forEach(btn => {
            if (btn.textContent.includes('View Weather Now')) {
                btn.textContent = 'Lihat Cuaca Sekarang';
            }
            if (btn.textContent.includes('Create Free Account')) {
                btn.textContent = 'Buat Akaun Percuma';
            }
        });
        
        // Update feature cards
        const features = document.querySelectorAll('.feature-card h3');
        if (features.length >= 4) {
            features[0].textContent = 'Akses Berasaskan Peranan';
            features[1].textContent = 'Data Cuaca Langsung';
            features[2].textContent = 'Laporan Cuaca';
            features[3].textContent = 'Model Freemium';
        }
    }
    
    function updateTextToEnglish() {
        // Revert to English (default in HTML)
        const navLinks = document.querySelectorAll('.nav-links a');
        if (navLinks.length >= 4) {
            navLinks[0].textContent = 'Home';
            navLinks[1].textContent = 'Weather';
            navLinks[2].textContent = 'Gallery';
            navLinks[3].textContent = 'Login';
            navLinks[4].textContent = 'Register';
        }
        
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
        buttons.forEach(btn => {
            if (btn.textContent.includes('Lihat Cuaca Sekarang')) {
                btn.textContent = 'View Weather Now';
            }
            if (btn.textContent.includes('Buat Akaun Percuma')) {
                btn.textContent = 'Create Free Account';
            }
        });
    }
});