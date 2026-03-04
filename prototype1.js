/* ============================================
   NIMBUS — Prototype 1
   UI Interactions (No backend, just interface)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initDrawer();
    initModal();
    initViewSwitcher();
    initParallax();
    initScrollReveal();
    initIndiaMap();
});

/* ============================================
   VIEW SWITCHER — Single Page Navigation
   ============================================ */
function initViewSwitcher() {
    const views = document.querySelectorAll('.view');
    const bgLayer1 = document.getElementById('bgLayer1');
    const defaultBg = 'https://learn.corel.com/wp-content/uploads/2022/02/tree-736885_1280.jpg';

    // Change the background image for a view
    function setBg(viewEl) {
        const bg = viewEl.dataset.bg || defaultBg;
        bgLayer1.style.backgroundImage = `url('${bg}')`;
        bgLayer1.style.backgroundSize = 'cover';
        bgLayer1.style.backgroundPosition = 'center';
    }

    // Switch to a view
    function switchView(viewName) {
        // Hide all views
        views.forEach(v => v.classList.remove('active'));

        // Show target view
        const target = document.getElementById('view-' + viewName);
        if (target) {
            target.classList.add('active');
            setBg(target);
        }

        // Update drawer active state
        document.querySelectorAll('.drawer-link[data-view]').forEach(link => {
            link.classList.toggle('active', link.dataset.view === viewName);
        });

        // Close drawer if open
        document.getElementById('sideDrawer').classList.remove('open');
        document.getElementById('drawerOverlay').classList.remove('visible');

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Re-init scroll reveal for new view
        setTimeout(() => initScrollReveal(), 100);
    }

    // Set default background
    setBg(document.getElementById('view-home'));

    // Listen for all data-view clicks
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-view]');
        if (trigger) {
            e.preventDefault();
            switchView(trigger.dataset.view);
        }
    });
}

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
            // Navigate to a profile page (placeholder — no backend)
            window.location.href = `profile.html?location=${encodeURIComponent(location)}`;
        } else {
            // Shake the input to indicate error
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

    // Enter key submits
    locationInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleEnter();
    });

    // Close on overlay click
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // Close on Escape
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
   PARALLAX EFFECT — Applied to ALL sections
   ============================================ */
function initParallax() {
    const heroLayers = document.querySelectorAll('.parallax-layer');
    const sections = document.querySelectorAll('.parallax-section');
    const bgLayers = document.querySelectorAll('.parallax-bg-layer');
    let ticking = false;

    function updateParallax() {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;

        // Background layers — each scrolls at a different speed for depth
        bgLayers.forEach(layer => {
            const speed = parseFloat(layer.dataset.speed);
            const yOffset = -(scrollY * speed);
            layer.style.transform = `translateY(${yOffset}px)`;
        });

        // Hero parallax — title and nav drift + fade
        heroLayers.forEach(layer => {
            const speed = parseFloat(layer.dataset.speed);
            const yOffset = scrollY * speed;
            const opacity = Math.max(1 - (scrollY / (windowHeight * 0.8)), 0);
            layer.style.transform = `translateY(${yOffset}px)`;
            layer.style.opacity = opacity;
        });

        // Every content section — same drift + fade effect
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const sectionTop = rect.top;
            const sectionHeight = rect.height;

            // Section is in the viewport zone
            if (sectionTop < windowHeight && sectionTop + sectionHeight > 0) {
                // How far through the viewport is this section (0 = top entering, 1 = fully past)
                const progress = (windowHeight - sectionTop) / (windowHeight + sectionHeight);

                // Get children to apply layered speeds
                const label = section.querySelector('.section-label');
                const cards = section.querySelectorAll('.surface-card');
                const seeMore = section.querySelector('.see-more');

                // Section label — drifts slower (like the Nimbus title)
                if (label) {
                    const labelDrift = (progress - 0.5) * 40;
                    label.style.transform = `translateY(${labelDrift}px)`;
                }

                // Cards — each card drifts at a slightly different speed
                cards.forEach((card, i) => {
                    const cardSpeed = 0.3 + (i * 0.1);
                    const cardDrift = (progress - 0.5) * 30 * cardSpeed;
                    // Only apply parallax transform if already revealed
                    if (card.classList.contains('card-revealed')) {
                        card.style.transform = `translateY(${cardDrift}px)`;
                    }
                });

                // See more link — drifts faster
                if (seeMore) {
                    const linkDrift = (progress - 0.5) * 50;
                    seeMore.style.transform = `translateY(${linkDrift}px)`;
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

/* ============================================
   INDIA MAP — Hover Tooltips
   ============================================ */
function initIndiaMap() {
    const mapConfigs = [
        { wrapId: 'climateMap', tipId: 'climateTooltip', fields: ['temp', 'humidity', 'aqi', 'rain'] },
        { wrapId: 'deforestMap', tipId: 'deforestTooltip', fields: ['cover', 'loss', 'cause', 'trend'] },
        { wrapId: 'disasterMap', tipId: 'disasterTooltip', fields: ['risk', 'level', 'alerts', 'zone'] }
    ];

    mapConfigs.forEach(cfg => {
        const wrap = document.getElementById(cfg.wrapId);
        const tip = document.getElementById(cfg.tipId);
        if (!wrap || !tip) return;

        const states = wrap.querySelectorAll('.state');
        const nameEl = tip.querySelector('.tt-name');

        states.forEach(state => {
            state.addEventListener('mouseenter', () => {
                nameEl.textContent = state.dataset.name || '';
                cfg.fields.forEach(f => {
                    const valEl = tip.querySelector(`[data-field="${f}"]`);
                    if (valEl) valEl.textContent = state.dataset[f] || '—';
                });
                tip.classList.add('active');
            });

            state.addEventListener('mousemove', e => {
                const rect = wrap.getBoundingClientRect();
                let x = e.clientX - rect.left + 16;
                let y = e.clientY - rect.top - 10;
                // Keep tooltip inside wrap
                if (x + 260 > rect.width) x = e.clientX - rect.left - 270;
                if (y + 160 > rect.height) y = e.clientY - rect.top - 170;
                if (y < 0) y = 8;
                tip.style.left = x + 'px';
                tip.style.top = y + 'px';
            });

            state.addEventListener('mouseleave', () => {
                tip.classList.remove('active');
            });
        });
    });
}
