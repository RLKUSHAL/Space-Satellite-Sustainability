/* ============================================
   NIMBUS — Prototype 1
   UI Interactions (No backend, just interface)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initDrawer();
    initModal();
    initParallax();
    initScrollReveal();
});

/* ============================================
   SIDE DRAWER
   ============================================ */
function initDrawer() {
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('sideDrawer');
    const overlay = document.getElementById('drawerOverlay');
    const close = document.getElementById('drawerClose');

    function openDrawer() {
        drawer.classList.add('open');
        overlay.classList.add('visible');
    }

    function closeDrawer() {
        drawer.classList.remove('open');
        overlay.classList.remove('visible');
    }

    toggle.addEventListener('click', openDrawer);
    close.addEventListener('click', closeDrawer);
    overlay.addEventListener('click', closeDrawer);

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeDrawer();
    });
}

/* ============================================
   ADD PROFILE MODAL
   ============================================ */
function initModal() {
    const addProfileBtn = document.getElementById('addProfileBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalCancel = document.getElementById('modalCancel');
    const modalEnter = document.getElementById('modalEnter');
    const locationInput = document.getElementById('locationInput');

    function openModal() {
        // Close the drawer first
        document.getElementById('sideDrawer').classList.remove('open');
        document.getElementById('drawerOverlay').classList.remove('visible');

        // Open modal
        modalOverlay.classList.add('visible');
        setTimeout(() => locationInput.focus(), 300);
    }

    function closeModal() {
        modalOverlay.classList.remove('visible');
        locationInput.value = '';
    }

    function handleEnter() {
        const location = locationInput.value.trim();
        if (location) {
            window.location.href = `profile.html?location=${encodeURIComponent(location)}`;
        } else {
            const group = locationInput.closest('.input-group');
            group.style.borderColor = 'var(--accent-red)';
            group.style.animation = 'shake 0.4s ease';
            setTimeout(() => {
                group.style.borderColor = '';
                group.style.animation = '';
            }, 500);
        }
    }

    addProfileBtn.addEventListener('click', openModal);
    modalClose.addEventListener('click', closeModal);
    modalCancel.addEventListener('click', closeModal);
    modalEnter.addEventListener('click', handleEnter);

    locationInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleEnter();
    });

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('visible')) {
            closeModal();
        }
    });
}

/* ============================================
   SHAKE ANIMATION (added via JS)
   ============================================ */
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-6px); }
        40% { transform: translateX(6px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
    }
`;
document.head.appendChild(style);

/* ============================================
   PARALLAX EFFECT
   - Global hero background layers (original)
   - Per-section background image parallax (NEW)
   ============================================ */
function initParallax() {
    const heroLayers = document.querySelectorAll('.parallax-layer');
    const sections = document.querySelectorAll('.parallax-section');
    const bgLayers = document.querySelectorAll('.parallax-bg-layer');
    const sectionBgs = document.querySelectorAll('.section-bg');
    let ticking = false;

    function updateParallax() {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;

        // ---- Global hero background layers ----
        bgLayers.forEach(layer => {
            const speed = parseFloat(layer.dataset.speed);
            const yOffset = -(scrollY * speed);
            layer.style.transform = `translate3d(0, ${yOffset}px, 0)`;
        });

        // ---- Hero text parallax — drift + fade ----
        heroLayers.forEach(layer => {
            const speed = parseFloat(layer.dataset.speed);
            const yOffset = scrollY * speed;
            const opacity = Math.max(1 - (scrollY / (windowHeight * 0.8)), 0);
            layer.style.transform = `translate3d(0, ${yOffset}px, 0)`;
            layer.style.opacity = opacity;
        });

        // ---- Per-section background image parallax (NEW) ----
        sectionBgs.forEach(bg => {
            const section = bg.parentElement;
            const rect = section.getBoundingClientRect();
            const speed = parseFloat(bg.dataset.bgSpeed) || 0.3;

            // Only process if section is near or in viewport
            if (rect.top < windowHeight + 200 && rect.bottom > -200) {
                // Calculate how far through the viewport the section is
                // 0 = section just entering bottom, 1 = section just leaving top
                const progress = (windowHeight - rect.top) / (windowHeight + rect.height);

                // Map progress to a parallax offset
                // At progress 0.5 (section centered), offset is 0
                // This creates a smooth upward drift as you scroll down
                const maxOffset = rect.height * speed;
                const yOffset = (progress - 0.5) * maxOffset;

                bg.style.transform = `translate3d(0, ${yOffset}px, 0) scale(1.1)`;
            }
        });

        // ---- Content sections — label, card, link drift + fade ----
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const sectionTop = rect.top;
            const sectionHeight = rect.height;

            if (sectionTop < windowHeight && sectionTop + sectionHeight > 0) {
                const progress = (windowHeight - sectionTop) / (windowHeight + sectionHeight);

                const label = section.querySelector('.section-label');
                const cards = section.querySelectorAll('.surface-card');
                const seeMore = section.querySelector('.see-more');

                // Section label drift
                if (label) {
                    const labelDrift = (progress - 0.5) * 40;
                    label.style.transform = `translate3d(0, ${labelDrift}px, 0)`;
                }

                // Cards — staggered drift speeds
                cards.forEach((card, i) => {
                    const cardSpeed = 0.3 + (i * 0.1);
                    const cardDrift = (progress - 0.5) * 30 * cardSpeed;
                    if (card.classList.contains('card-revealed')) {
                        card.style.transform = `translate3d(0, ${cardDrift}px, 0)`;
                    }
                });

                // See more link drift
                if (seeMore) {
                    const linkDrift = (progress - 0.5) * 50;
                    seeMore.style.transform = `translate3d(0, ${linkDrift}px, 0)`;
                }

                // Fade out as section scrolls above viewport
                const fadeStart = 0.75;
                if (progress > fadeStart) {
                    const fadeProgress = (progress - fadeStart) / (1 - fadeStart);
                    const fadeOpacity = Math.max(1 - fadeProgress, 0);
                    section.style.opacity = fadeOpacity;
                } else {
                    section.style.opacity = '';
                }
            }
        });

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }, { passive: true });

    // Initial call
    updateParallax();
}

/* ============================================
   SCROLL REVEAL ANIMATION
   ============================================ */
function initScrollReveal() {
    const sections = document.querySelectorAll('.content-section');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');

                // Stagger the cards inside
                const cards = entry.target.querySelectorAll('.surface-card');
                cards.forEach((card, i) => {
                    card.style.transitionDelay = `${i * 120}ms`;
                    card.classList.add('card-revealed');
                });
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    sections.forEach(section => observer.observe(section));
}