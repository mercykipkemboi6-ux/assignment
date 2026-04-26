 // Change Navigation Style on Scroll
window.addEventListener('scroll', function() {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.style.padding = '10px 0';
        nav.style.background = '#ffffff';
    } else {
        nav.style.padding = '20px 0';
        nav.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Simple Fade-In effect for Hero items
document.addEventListener('DOMContentLoaded', () => {
    const faders = document.querySelectorAll('.fade-in');
    faders.forEach((fader, index) => {
        setTimeout(() => {
            fader.style.opacity = '1';
            fader.style.transform = 'translateY(0)';
        }, 300 * index);
    });
});

// Note: Add CSS for the JS fade-in
// Add this to your style.css if it's not there:
/*
.fade-in {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}
*/