// Lean Nimbus JS

const climateData = {
    'Jammu and Kashmir': { temp: '14°C', humidity: '65%', aqi: '45', rain: '12mm' },
    'Himachal Pradesh': { temp: '18°C', humidity: '55%', aqi: '42', rain: '5mm' },
    'Punjab': { temp: '32°C', humidity: '40%', aqi: '120', rain: '0mm' },
    'Uttarakhand': { temp: '22°C', humidity: '60%', aqi: '50', rain: '15mm' },
    'Haryana': { temp: '34°C', humidity: '35%', aqi: '150', rain: '0mm' },
    'Delhi': { temp: '36°C', humidity: '30%', aqi: '210', rain: '0mm' },
    'Uttar Pradesh': { temp: '35°C', humidity: '38%', aqi: '180', rain: '2mm' },
    'Rajasthan': { temp: '39°C', humidity: '20%', aqi: '160', rain: '0mm' },
    'Bihar': { temp: '32°C', humidity: '65%', aqi: '140', rain: '5mm' },
    'West Bengal': { temp: '30°C', humidity: '80%', aqi: '95', rain: '20mm' },
    'Assam': { temp: '28°C', humidity: '85%', aqi: '55', rain: '45mm' },
    'Meghalaya': { temp: '24°C', humidity: '90%', aqi: '30', rain: '80mm' },
    'Gujarat': { temp: '35°C', humidity: '45%', aqi: '110', rain: '0mm' },
    'Madhya Pradesh': { temp: '36°C', humidity: '30%', aqi: '130', rain: '0mm' },
    'Jharkhand': { temp: '33°C', humidity: '45%', aqi: '115', rain: '5mm' },
    'Orissa': { temp: '32°C', humidity: '75%', aqi: '85', rain: '15mm' },
    'Chhattisgarh': { temp: '34°C', humidity: '40%', aqi: '105', rain: '2mm' },
    'Maharashtra': { temp: '31°C', humidity: '60%', aqi: '125', rain: '8mm' },
    'Telangana': { temp: '35°C', humidity: '45%', aqi: '90', rain: '0mm' },
    'Andhra Pradesh': { temp: '34°C', humidity: '65%', aqi: '80', rain: '5mm' },
    'Karnataka': { temp: '29°C', humidity: '60%', aqi: '75', rain: '12mm' },
    'Goa': { temp: '31°C', humidity: '75%', aqi: '60', rain: '25mm' },
    'Kerala': { temp: '28°C', humidity: '85%', aqi: '45', rain: '35mm' },
    'Tamil Nadu': { temp: '33°C', humidity: '70%', aqi: '85', rain: '10mm' },
    'Tripura': { temp: '29°C', humidity: '80%', aqi: '50', rain: '30mm' },
    'Mizoram': { temp: '26°C', humidity: '85%', aqi: '40', rain: '25mm' },
    'Manipur': { temp: '27°C', humidity: '80%', aqi: '45', rain: '20mm' },
    'Nagaland': { temp: '25°C', humidity: '75%', aqi: '35', rain: '15mm' },
    'Arunachal Pradesh': { temp: '22°C', humidity: '80%', aqi: '25', rain: '40mm' },
    'Sikkim': { temp: '18°C', humidity: '70%', aqi: '30', rain: '25mm' }
};

const deforestData = {
    'Jammu and Kashmir': { cover: '56%', loss: '0.02M ha', cause: 'Grazing', trend: '↓ Stable' },
    'Himachal Pradesh': { cover: '66%', loss: '0.01M ha', cause: 'Forest fires', trend: '↓ Stable' },
    'Punjab': { cover: '6%', loss: '0.03M ha', cause: 'Agriculture', trend: '↑ Declining' },
    'Uttarakhand': { cover: '71%', loss: '0.04M ha', cause: 'Forest fires, Mining', trend: '↑ Declining' },
    'Haryana': { cover: '7%', loss: '0.01M ha', cause: 'Urbanization', trend: '↑ Declining' },
    'Delhi': { cover: '2%', loss: '0.001M ha', cause: 'Urbanization', trend: '↑ Declining' },
    'Uttar Pradesh': { cover: '9%', loss: '0.05M ha', cause: 'Agriculture', trend: '↑ Declining' },
    'Rajasthan': { cover: '8%', loss: '0.02M ha', cause: 'Desertification', trend: '→ Stable' },
    'Bihar': { cover: '12%', loss: '0.03M ha', cause: 'Agriculture', trend: '↑ Declining' },
    'West Bengal': { cover: '19%', loss: '0.04M ha', cause: 'Agriculture', trend: '→ Stable' },
    'Assam': { cover: '35%', loss: '0.08M ha', cause: 'Shifting cultivation', trend: '↑ Critical' },
    'Meghalaya': { cover: '76%', loss: '0.05M ha', cause: 'Shifting cultivation', trend: '↑ Declining' },
    'Gujarat': { cover: '11%', loss: '0.02M ha', cause: 'Industrial, Mining', trend: '→ Stable' },
    'Madhya Pradesh': { cover: '30%', loss: '0.12M ha', cause: 'Mining, Encroachment', trend: '↑ Declining' },
    'Jharkhand': { cover: '33%', loss: '0.08M ha', cause: 'Mining, Industry', trend: '↑ Declining' },
    'Orissa': { cover: '37%', loss: '0.06M ha', cause: 'Mining, Industry', trend: '→ Stable' },
    'Chhattisgarh': { cover: '44%', loss: '0.10M ha', cause: 'Mining', trend: '↑ Declining' },
    'Maharashtra': { cover: '21%', loss: '0.08M ha', cause: 'Agriculture', trend: '→ Stable' },
    'Telangana': { cover: '24%', loss: '0.03M ha', cause: 'Agriculture', trend: '→ Stable' },
    'Andhra Pradesh': { cover: '29%', loss: '0.04M ha', cause: 'Mining', trend: '→ Stable' },
    'Karnataka': { cover: '38%', loss: '0.05M ha', cause: 'Encroachment', trend: '→ Stable' },
    'Goa': { cover: '60%', loss: '0.002M ha', cause: 'Tourism, Mining', trend: '→ Stable' },
    'Kerala': { cover: '54%', loss: '0.01M ha', cause: 'Encroachment', trend: '↓ Improving' },
    'Tamil Nadu': { cover: '26%', loss: '0.03M ha', cause: 'Quarrying', trend: '→ Stable' },
    'Tripura': { cover: '74%', loss: '0.02M ha', cause: 'Shifting cultivation', trend: '→ Stable' },
    'Mizoram': { cover: '86%', loss: '0.06M ha', cause: 'Shifting cultivation', trend: '↑ Declining' },
    'Manipur': { cover: '75%', loss: '0.04M ha', cause: 'Shifting cultivation', trend: '↑ Declining' },
    'Nagaland': { cover: '75%', loss: '0.05M ha', cause: 'Shifting cultivation', trend: '↑ Declining' },
    'Arunachal Pradesh': { cover: '79%', loss: '0.08M ha', cause: 'Logging', trend: '↑ Declining' },
    'Sikkim': { cover: '47%', loss: '0.01M ha', cause: 'Landslides', trend: '→ Stable' },
};

const disasterData = {
    'Jammu and Kashmir': { risk: 'Earthquake, Landslide', level: 'High', alerts: '2', zone: 'Seismic V' },
    'Himachal Pradesh': { risk: 'Landslide, Flash Flood', level: 'High', alerts: '1', zone: 'Seismic V' },
    'Punjab': { risk: 'Flood', level: 'Moderate', alerts: '0', zone: 'Seismic IV' },
    'Uttarakhand': { risk: 'Flash Flood, GLOF', level: 'Very High', alerts: '3', zone: 'Seismic V' },
    'Haryana': { risk: 'Heat Wave, Flood', level: 'Moderate', alerts: '1', zone: 'Seismic IV' },
    'Delhi': { risk: 'Heat Wave, Flood, AQI', level: 'High', alerts: '2', zone: 'Seismic IV' },
    'Uttar Pradesh': { risk: 'Flood, Heat Wave', level: 'High', alerts: '2', zone: 'Seismic III-IV' },
    'Rajasthan': { risk: 'Drought, Heat Wave', level: 'Moderate', alerts: '1', zone: 'Seismic II-III' },
    'Bihar': { risk: 'Flood, Earthquake', level: 'Very High', alerts: '4', zone: 'Seismic IV-V' },
    'West Bengal': { risk: 'Cyclone, Flood', level: 'High', alerts: '2', zone: 'Seismic III-IV' },
    'Assam': { risk: 'Earthquake, Flood', level: 'Very High', alerts: '3', zone: 'Seismic V' },
    'Meghalaya': { risk: 'Earthquake, Flood', level: 'High', alerts: '1', zone: 'Seismic V' },
    'Gujarat': { risk: 'Cyclone, Earthquake', level: 'High', alerts: '1', zone: 'Seismic III-V' },
    'Madhya Pradesh': { risk: 'Flood, Heat Wave', level: 'Moderate', alerts: '1', zone: 'Seismic II-III' },
    'Jharkhand': { risk: 'Flood, Drought', level: 'High', alerts: '1', zone: 'Seismic III' },
    'Orissa': { risk: 'Cyclone, Flood', level: 'Very High', alerts: '3', zone: 'Seismic II-III' },
    'Chhattisgarh': { risk: 'Flood, Lightning', level: 'Moderate', alerts: '0', zone: 'Seismic II' },
    'Maharashtra': { risk: 'Flood, Cyclone', level: 'High', alerts: '2', zone: 'Seismic III' },
    'Telangana': { risk: 'Flood, Heat Wave', level: 'Moderate', alerts: '1', zone: 'Seismic II' },
    'Andhra Pradesh': { risk: 'Cyclone, Flood', level: 'High', alerts: '2', zone: 'Seismic II-III' },
    'Karnataka': { risk: 'Flood, Landslide', level: 'Moderate', alerts: '1', zone: 'Seismic II' },
    'Goa': { risk: 'Flood', level: 'Low', alerts: '0', zone: 'Seismic III' },
    'Kerala': { risk: 'Flood, Landslide', level: 'Very High', alerts: '3', zone: 'Seismic III' },
    'Tamil Nadu': { risk: 'Cyclone, Drought', level: 'High', alerts: '1', zone: 'Seismic II-III' },
    'Tripura': { risk: 'Earthquake, Flood', level: 'High', alerts: '1', zone: 'Seismic V' },
    'Mizoram': { risk: 'Earthquake, Landslide', level: 'High', alerts: '1', zone: 'Seismic V' },
    'Manipur': { risk: 'Earthquake, Landslide', level: 'High', alerts: '1', zone: 'Seismic V' },
    'Nagaland': { risk: 'Earthquake, Landslide', level: 'High', alerts: '1', zone: 'Seismic V' },
    'Arunachal Pradesh': { risk: 'Earthquake, Flood', level: 'Very High', alerts: '2', zone: 'Seismic V' },
    'Sikkim': { risk: 'Earthquake, GLOF', level: 'Very High', alerts: '2', zone: 'Seismic IV-V' },
};

document.addEventListener('DOMContentLoaded', () => {
    initDrawer();
    initModal();
    initViewSwitcher();
    initParallax();
    initScrollReveal();
    loadAndInitIndiaMap();
});

function initViewSwitcher() {
    const views = document.querySelectorAll('.view');
    const bgLayer1 = document.getElementById('bgLayer1');
    const defaultBg = 'https://learn.corel.com/wp-content/uploads/2022/02/tree-736885_1280.jpg';

    function setBg(viewEl) {
        const bg = viewEl.dataset.bg || defaultBg;
        bgLayer1.style.backgroundImage = 'url(' + bg + ')';
        bgLayer1.style.backgroundSize = 'cover';
        bgLayer1.style.backgroundPosition = 'center';
    }

    function switchView(viewName) {
        views.forEach(v => v.classList.remove('active'));
        const target = document.getElementById('view-' + viewName);
        if (target) {
            target.classList.add('active');
            setBg(target);
        }
        document.querySelectorAll('.drawer-link[data-view]').forEach(link => {
            link.classList.toggle('active', link.dataset.view === viewName);
        });
        document.getElementById('sideDrawer').classList.remove('open');
        document.getElementById('drawerOverlay').classList.remove('visible');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => initScrollReveal(), 100);
    }

    setBg(document.getElementById('view-home'));
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-view]');
        if (trigger) {
            e.preventDefault();
            switchView(trigger.dataset.view);
        }
    });
}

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

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeDrawer();
    });
}

function initModal() {
    const addProfileBtn = document.getElementById('addProfileBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalCancel = document.getElementById('modalCancel');
    const modalEnter = document.getElementById('modalEnter');
    const locationInput = document.getElementById('locationInput');

    function openModal() {
        document.getElementById('sideDrawer').classList.remove('open');
        document.getElementById('drawerOverlay').classList.remove('visible');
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
            window.location.href = 'profile.html?location=' + encodeURIComponent(location);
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

const style = document.createElement('style');
style.textContent = 
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-6px); }
        40% { transform: translateX(6px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
    }
;
document.head.appendChild(style);

function initParallax() {
    const heroLayers = document.querySelectorAll('.parallax-layer');
    const sections = document.querySelectorAll('.parallax-section');
    const bgLayers = document.querySelectorAll('.parallax-bg-layer');
    let ticking = false;

    function updateParallax() {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;

        bgLayers.forEach(layer => {
            const speed = parseFloat(layer.dataset.speed);
            const yOffset = -(scrollY * speed);
            layer.style.transform = 'translateY(' + yOffset + 'px)';
        });

        heroLayers.forEach(layer => {
            const speed = parseFloat(layer.dataset.speed);
            const yOffset = scrollY * speed;
            const opacity = Math.max(1 - (scrollY / (windowHeight * 0.8)), 0);
            layer.style.transform = 'translateY(' + yOffset + 'px)';
            layer.style.opacity = opacity;
        });

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const sectionTop = rect.top;
            const sectionHeight = rect.height;

            if (sectionTop < windowHeight && sectionTop + sectionHeight > 0) {
                const progress = (windowHeight - sectionTop) / (windowHeight + sectionHeight);
                const label = section.querySelector('.section-label');
                const cards = section.querySelectorAll('.surface-card');
                const seeMore = section.querySelector('.see-more');

                if (label) {
                    const labelDrift = (progress - 0.5) * 40;
                    label.style.transform = 'translateY(' + labelDrift + 'px)';
                }

                cards.forEach((card, i) => {
                    const cardSpeed = 0.3 + (i * 0.1);
                    const cardDrift = (progress - 0.5) * 30 * cardSpeed;
                    if (card.classList.contains('card-revealed')) {
                        card.style.transform = 'translateY(' + cardDrift + 'px)';
                    }
                });

                if (seeMore) {
                    const linkDrift = (progress - 0.5) * 50;
                    seeMore.style.transform = 'translateY(' + linkDrift + 'px)';
                }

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

    updateParallax();
}

function initScrollReveal() {
    const sections = document.querySelectorAll('.content-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                const cards = entry.target.querySelectorAll('.surface-card');
                cards.forEach((card, i) => {
                    card.style.transitionDelay = i * 120 + 'ms';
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

function loadAndInitIndiaMap() {
    const rawSvg = `                        <svg viewBox="0 0 600 680" class="india-map-svg">
                            <g class="states-group">
            <path class="state" data-region="central" data-name="Andaman and Nicobar" d="M524.5,672.3 L524.5,672.3 Z M523.1,664.5 L523.1,664.5 Z M525.7,663.8 L527.8,669.1 L526.8,673.1 L525.3,674.4 L523.6,669.9 L522,668.9 L521.8,666.3 L525.7,663.8 Z M525.7,662.7 L525.7,662.7 Z M522,660.6 L522,660.6 Z M524.1,660.2 L524.1,660.2 Z M522.5,660 L522.5,660 Z M523,659.3 L523.8,661.1 L521.7,663.7 L521.3,660.9 L523,659.3 Z M521.6,658.6 L521.6,658.6 Z M521.4,658.6 L521.4,658.6 Z M519.5,657.5 L519.5,657.5 Z M515.4,649.1 L515.4,649.1 Z M515.4,649 L515.4,649 Z M516.2,646.6 L517.9,649.9 L514.9,648.6 L516.2,646.6 Z M519.6,646.5 L520.2,648.7 L518.8,647.4 L519.6,646.5 Z M520.2,644.3 L520.5,646.3 L520.2,644.3 Z M519.2,642 L519.7,646.3 L518.7,647.2 L519.3,645.4 L518.3,646 L517.7,643.3 L519.2,642 Z M513.3,641.3 L513.3,642.3 L513.3,641.3 Z M511,639.3 L512.5,642.8 L510.2,641.2 L511,639.3 Z M521.7,638.4 L521.7,638.4 Z M521.4,638.4 L521.4,638.4 Z M509.4,636.7 L509.4,636.7 Z M520.9,636.5 L520.9,636.5 Z M521,634.5 L521.1,637.8 L521,634.5 Z M520.9,634.3 L520.9,634.3 Z M505.6,629.1 L505.6,629.1 Z M504.3,622.6 L504.3,622.6 Z M504.5,622.5 L504.5,622.5 Z M504.7,622.4 L504.7,622.4 Z M504.2,619.8 L505.5,620.6 L505,622.1 L503,622.4 L502.8,620.5 L504.2,619.8 Z M498.6,583.5 L500.1,586 L499.7,590.5 L498.6,592 L496,591.6 L495.8,586.1 L498.6,583.5 Z M500.5,582.6 L500.5,582.6 Z M492.7,581.7 L492.7,581.7 Z M501.6,581.7 L501.6,581.7 Z M502.9,578.1 L502.9,578.1 Z M503,578 L503,578 Z M501.9,577.3 L501.9,577.3 Z M502.5,574.9 L502.1,576 L502.5,574.9 Z M502.4,574.5 L502.4,574.5 Z M502.8,574.4 L502.8,574.4 Z M499.3,572.7 L499.3,572.7 Z M499.5,572.7 L499.5,572.7 Z M501.8,570.6 L501.8,570.6 Z M500.6,570.2 L500.6,570.2 Z M501.2,570 L501.2,570 Z M501.2,570.1 L502.2,573.2 L500.3,573.7 L501.2,570.1 Z M493.7,570 L493.7,570 Z M500.4,569.6 L500.4,569.6 Z M499.5,569.5 L499.5,569.5 Z M500.9,569.4 L500.9,569.4 Z M500.5,569 L500.5,569 Z M499.8,569 L499.8,569 Z M499.7,568.8 L499.7,568.8 Z M500.3,569.4 L500.3,569.4 Z M499.9,568.5 L499.9,568.5 Z M500.6,568.4 L500.6,568.4 Z M492.6,568.3 L493.6,569.8 L492.5,569.7 L492.6,568.3 Z M499.1,568.1 L498.9,569.1 L499.1,568.1 Z M502.4,566.7 L502.4,566.7 Z M503.6,566.6 L503.6,566.6 Z M502.9,566.2 L502.9,566.2 Z M499.3,565.5 L499.3,565.5 Z M510.2,564.2 L510.2,564.2 Z M508.9,562.8 L509.9,563 L508.9,562.8 Z M500.3,561.4 L500.3,561.4 Z M499.6,560.5 L499.6,560.5 Z M503,560.4 L503,560.4 Z M503.2,560.1 L503.2,560.1 Z M503.4,560 L503.4,560 Z M500.3,559.9 L500.3,560.9 L500.3,559.9 Z M500,559.9 L500,559.9 Z M503.9,559 L503.9,559 Z M507.9,558.6 L509.3,561.9 L507,559.4 L507.9,558.6 Z M507.9,558 L507.9,558 Z M508.3,557 L508.3,558.4 L508.3,557 Z M508.4,556.9 L508.4,556.9 Z M503.2,556.8 L503.2,556.8 Z M507.4,556.8 L507.4,556.8 Z M500.9,556.9 L500.9,556.9 Z M501,556.8 L501,556.8 Z M510.5,556.3 L510.5,556.3 Z M510.9,556.1 L510.9,556.1 Z M505.3,556.1 L505.3,556.1 Z M509,555.9 L509.4,558.4 L507.6,556.2 L509,555.9 Z M503.6,555.4 L503.6,555.4 Z M502.8,555.4 L502.8,555.4 Z M503,555.2 L503,555.2 Z M509.9,554.7 L510,557.5 L509.9,554.7 Z M502,554.6 L502,554.6 Z M508.9,554.4 L508.9,554.4 Z M507.2,554.4 L507.2,554.4 Z M502.4,554.2 L504.1,558.3 L502,563.3 L503.3,560.9 L504.2,561.5 L503.5,565.9 L501.7,566.9 L503.5,566.7 L502.6,570.8 L500.7,568.9 L501.2,567.3 L498.6,562.7 L499.6,560.5 L500.6,562.2 L500.8,557.1 L502.4,554.2 Z M503,554 L503.7,555.4 L503,554 Z M506,553.9 L506,553.9 Z M505.8,554.2 L505.8,554.2 Z M502.4,554 L502.4,554 Z M506.5,553.7 L506,554.8 L506.5,553.7 Z M510.1,553.6 L510.5,554.9 L510.1,553.6 Z M506.5,553.6 L506.5,553.6 Z M503.1,553.4 L503.1,553.4 Z M509.1,553.2 L509.1,553.2 Z M503.4,553 L503.1,553.9 L503.4,553 Z M503.1,553.1 L503.1,553.1 Z M503.7,553.4 L503.7,553.4 Z M503.5,552.9 L503.5,552.9 Z M503.8,552.9 L503.8,552.9 Z M506,552.9 L506,552.9 Z M502.6,552.9 L502.6,554.3 L502.6,552.9 Z M503.7,552.8 L503.7,552.8 Z M507.3,553.2 L506.9,554.3 L507.3,553.2 Z M503.9,552.5 L506.2,553.5 L503.7,558 L503.9,552.5 Z M510,552.4 L510,552.4 Z M525.6,552.3 L526.4,554.2 L525.3,554 L525.6,552.3 Z M506.7,552.1 L506.7,552.1 Z M506.6,551.9 L506.6,551.9 Z M506.7,551.9 L506.7,551.9 Z M506.4,550.8 L506.4,550.8 Z M505.5,550.4 L506.1,551.1 L505.5,550.4 Z M506.4,550.4 L506.4,550.4 Z M506.2,550.3 L506.2,550.3 Z M505.7,550.1 L505.7,550.1 Z M506.5,550.1 L506.5,550.1 Z M505.1,550 L505.1,550 Z M507.6,550.3 L506.8,551.4 L507.6,550.3 Z M505.9,549.6 L505.9,549.6 Z M502,547.5 L502,547.5 Z M502.4,545.4 L502.4,545.4 Z M503,543.9 L503,543.9 Z M502.9,543.2 L502.9,543.2 Z M502.9,542.9 L502.9,542.9 Z M501.5,542.5 L501.5,542.5 Z M502.7,542.4 L502.7,542.4 Z M502.9,542.6 L502.9,542.6 Z M502.7,541.9 L502.7,541.9 Z M502.7,541.8 L502.7,541.8 Z M502.7,541.7 L502.7,541.7 Z M502.6,541.2 L502.7,543.6 L502.6,541.2 Z M502.9,541 L502.9,541 Z M503,540.6 L503,540.6 Z M503,540.4 L503,540.4 Z M504,540.4 L504,540.4 Z M503.7,540.6 L503.7,540.6 Z M503.6,540.1 L503.6,540.1 Z M504.1,539.8 L504.1,539.8 Z M506.3,539.6 L506.3,539.6 Z M503.5,539.3 L503.5,539.3 Z M505.7,539.3 L505.7,539.3 Z M504.3,539.4 L504.3,539.4 Z M506.7,539.2 L506.7,539.2 Z M503.8,539.2 L503.8,539.2 Z M507.2,539.2 L507.2,539.2 Z M503.7,539.1 L503.7,539.1 Z M506.4,539.3 L508.1,543.8 L507.8,548.5 L506.7,550.5 L505.1,548.5 L506.4,550.2 L504.2,549.1 L506.3,552.3 L502.8,552.8 L502.1,546 L503.5,544.6 L504.1,545.8 L504.2,544.6 L503,544.6 L502.9,541.2 L503.6,540.5 L504,541.6 L504.2,539.8 L506.4,539.3 Z M503.9,538.9 L503.9,538.9 Z M506,538.9 L506,538.9 Z M503.7,538.9 L503.7,538.9 Z M506.3,538.8 L506.3,538.8 Z M506.5,538.7 L506.5,538.7 Z M501.8,538.6 L501.8,538.6 Z M501.7,538.4 L501.7,538.4 Z M502.3,537.6 L501.7,542.2 L500.9,540 L502.3,537.6 Z M508.6,537.5 L507.5,538.7 L508.6,537.5 Z M508.2,537.5 L508.2,537.5 Z M506.7,537.4 L506.7,537.4 Z M507.5,537 L507.5,537 Z M507,536.9 L507,536.9 Z M506.8,536.5 L506.8,536.5 Z M507.1,536.3 L507.1,536.3 Z M506.8,536.1 L506.8,536.1 Z M503,535.3 L503,535.3 Z M502.8,535.3 L502.8,535.3 Z M504.3,533.7 L504.3,533.7 Z M509.7,532.6 L509.7,532.6 Z M508.8,531.2 L508.8,531.2 Z M510,530.8 L510,530.8 Z M508.9,530.2 L508.9,530.2 Z M507.8,530.1 L507.8,530.1 Z M508.8,530 L508.8,530 Z M509.2,529.9 L509.2,529.9 Z M510,529.4 L510,529.4 Z M510.2,529.4 L510.2,529.4 Z M509.7,529 L509.7,529 Z M505.7,528.3 L505.7,528.3 Z M504.7,528.2 L504.7,528.2 Z M510.4,528.3 L510.4,528.3 Z M509.9,528.1 L509.9,528.1 Z M510.5,527.9 L510.5,527.9 Z M505.3,527.7 L505.3,527.7 Z M534.4,527.2 L534.4,527.2 Z M505.9,526.2 L505.9,526.2 Z M506.8,526.1 L506.8,526.1 Z M506.6,525.6 L506.6,525.6 Z M505.9,525.6 L505.9,525.6 Z M508.6,525.2 L508.6,525.2 Z M509.6,525 L509.6,525 Z M509.1,524.8 L508.9,528 L509.9,528.5 L509,529.2 L510.3,530.1 L507.5,529.9 L509.8,531.4 L509.2,535.6 L508,537.1 L507.2,535.6 L506.3,536.2 L507.2,538 L506.1,537.8 L505.3,540.1 L504.2,537 L505.4,534.4 L505.3,528.6 L506.8,525.7 L509.1,524.8 Z M506.4,524.2 L506.4,524.2 Z M509.8,523.1 L509.8,523.1 Z M509,522.7 L509,522.7 Z M508.8,522.6 L509,523.7 L508,523.1 L508.8,522.6 Z M513,515.1 L513,516.1 L513,515.1 Z M515.9,514.4 L515.9,514.4 Z M516.3,512.7 L516.3,512.7 Z M515.9,512.1 L515.9,514.2 L515.9,512.1 Z M515.7,511.3 L515.7,511.3 Z M516,511.2 L516,511.2 Z M519.7,498.3 L519.7,498.3 Z M520.1,496.9 L520.1,496.9 Z M520.1,496.6 L520.1,496.6 Z M520.1,496.4 L520.1,496.4 Z M521.5,495.7 L520.9,497.2 L521.5,495.7 Z M521.7,495 L521.7,495 Z"/>
            <path class="state" data-region="south" data-name="Andhra Pradesh" d="M249.7,527.3 L249.7,527.3 Z M248.7,526.6 L248.7,526.6 Z M248.8,526.6 L248.8,526.6 Z M249.5,526 L249.5,526 Z M248,526 L248,526 Z M247.8,525.7 L247.8,525.7 Z M245.2,524.5 L245.2,524.5 Z M247.1,523.9 L247,525.5 L247.1,523.9 Z M246,523.3 L246,523.3 Z M246.2,523.1 L246.2,523.1 Z M246.2,522.6 L246.2,522.6 Z M245.3,489.2 L245.3,489.2 Z M248.4,482.5 L248.4,482.5 Z M265,476.8 L265,476.8 Z M260,475.2 L260,475.2 Z M260.1,475.1 L260.1,475.1 Z M260.1,474.8 L260.1,474.8 Z M259.8,474.6 L259.8,474.6 Z M275.4,463.8 L275.4,463.8 Z M275.3,463.8 L275.3,463.8 Z M291.2,459 L291.2,459 Z M290.1,456.7 L290.1,456.7 Z M290.8,455.9 L290.8,455.9 Z M291,455.9 L291,455.9 Z M291.1,455.7 L291.1,455.7 Z M291.5,455.7 L291.5,455.7 Z M291.5,455.7 L291.1,458.4 L290,456.5 L291.5,455.7 Z M308.6,437.2 L308.6,437.2 Z M311.3,434.7 L311.3,434.7 Z M311.4,434.7 L311.4,434.7 Z M310.6,434.1 L310.6,434.1 Z M290.8,455.9 L288.3,455.7 L290,456.5 L290.2,459.2 L291,459.2 L283.6,462.9 L279.1,464.8 L271.8,463.7 L269.1,466.5 L267.4,472.2 L263.7,477.5 L260.8,477.9 L260.4,475.1 L258,474.2 L252.8,475.9 L249.6,478.8 L245.7,486.6 L245,491.9 L245.3,497.5 L248.1,502.6 L246.6,513 L250.5,527.9 L247.1,521.5 L246.9,524 L246.2,521.9 L245.1,524.5 L249.4,527 L250.4,529.3 L248.8,527 L244.2,525.7 L244.8,526.8 L242.6,530.1 L238.4,531.4 L239.7,532.5 L238.9,533.1 L237.3,531.2 L235.5,532 L232.5,530.3 L231.3,530.8 L232.3,533.3 L230,535.3 L228.2,534.4 L226.8,537.3 L223.3,535.7 L222,535.9 L222.2,537 L221.2,535.5 L217.7,536.2 L215.9,537.9 L216.5,539.2 L214.5,544.3 L213.2,543.2 L212.6,545.9 L210.9,545.9 L207.3,544.4 L208.3,540.8 L210.4,539 L212.6,540.6 L212,538.1 L215,534 L215.1,531.7 L210.9,530.4 L211.3,524.7 L207.1,525.2 L206.6,523.2 L205,523.5 L205.5,518.7 L204.2,518 L202.3,519.4 L203,516.6 L201.6,517.7 L199.7,516.9 L199.9,518.5 L197.5,521.3 L196.3,520.4 L192.2,522.6 L191.7,519.1 L188.1,519 L187.8,517.8 L186.7,518.6 L186.7,517.3 L185.6,518.8 L186.4,520.9 L182.9,521.1 L182.4,519.6 L183.8,517.1 L180.8,512 L183.5,511.7 L183.5,514.3 L186,515.7 L189.4,514.9 L191.1,518.1 L191.8,516.2 L189.7,515 L191.1,513.2 L190.1,512.8 L193.2,512.2 L193.2,509.8 L190.9,508.4 L190.9,511.3 L188.8,508.2 L186.1,508.1 L185.2,510.8 L181.8,510.2 L180.7,506.9 L182.5,505 L180.4,505.2 L178.2,502.4 L180.3,494.9 L178.2,494.2 L178.4,492.3 L184.7,493.5 L186.2,490.9 L185.5,488.7 L186.4,487.9 L182.4,482.8 L183.6,482.6 L183.6,479.6 L185.5,479.6 L183.5,475.3 L184.4,473.8 L188.1,472.5 L193.4,473.3 L193,466.1 L195.1,464.2 L190,463.3 L187.8,461.3 L190.5,461 L192.5,458.8 L191.5,457.1 L192.5,456.7 L191.7,455.9 L193.2,449.5 L190.4,446.1 L190.8,444.9 L192.3,443.6 L192.2,441.6 L193.8,441.5 L193.4,440.3 L197,438.9 L192,436.9 L192.2,434.5 L194.5,433.3 L193.4,432.1 L196.3,428.4 L194.2,426.6 L195.2,425.9 L195.3,421.6 L193.6,420.1 L193.8,418.1 L195,418 L194.2,417.6 L195.3,417.3 L195.2,415.7 L198,415.6 L197.9,413.2 L200.1,410 L202.2,409.7 L198.5,405.2 L200.3,403.8 L201.5,399.9 L200.6,399.2 L202.4,398.3 L204.4,400.5 L206.8,400.6 L207.1,396.8 L209.7,395.8 L208.9,391.3 L210.9,388.7 L209.4,387.2 L209.7,385.8 L213.4,388.4 L220.6,389.2 L220.9,391.4 L223.1,391.6 L222.8,393.7 L227.3,395.7 L228.7,392.4 L233.3,394.9 L234.8,393.8 L235.9,394.8 L238.8,392.6 L240.2,393.2 L243.5,397 L242.9,402.1 L241.2,403.5 L241.2,405 L242.7,405.3 L242.2,410 L246.3,412.9 L249.5,412 L251,414.9 L253.9,414 L256.9,416.4 L260.1,422.2 L259,424 L260.9,422.6 L261.6,424.8 L263.9,424.1 L263.3,426 L265.3,432.5 L267.7,431 L276.8,431.8 L285.2,426.5 L290.1,428.1 L292.2,424.8 L291,423.5 L292.7,421 L291.5,420.8 L292.1,418.8 L294.4,416 L297.5,422.7 L300.3,420.5 L301,418.1 L303.1,419.9 L306.2,419.5 L305.4,418 L306.9,415.9 L305.3,413.8 L307.8,410.8 L309.3,412 L313.1,409.5 L311.3,406 L314.3,407 L314.4,404.3 L315.9,405.7 L317.8,402.4 L320.3,407.6 L321.1,405.6 L322.8,409.8 L327.1,411.4 L331.8,410.7 L334.2,407.7 L333.9,405.5 L335,406.2 L336.9,404.4 L337.4,405.5 L338.9,404.4 L337.5,403.1 L339.8,402.5 L340.6,404.7 L328,421 L316.7,427.3 L309.4,436.7 L292.2,447.1 L289.8,451.2 L292,452.9 L292,450.5 L290.8,455.9 Z"/>
            <path class="state" data-region="northeast" data-name="Arunachal Pradesh" d="M572.7,178 L574.4,181.3 L577.5,180.8 L576.5,182.7 L571.8,184.7 L573.3,186.7 L572.9,188.5 L580.2,184.7 L579.2,186.6 L582,191.3 L579.1,193.3 L579.5,194.4 L576.1,196.7 L577.1,197.7 L574.9,199.3 L577.6,200.8 L578.8,199.2 L583,198.2 L589.8,201.5 L591.7,200.3 L598,204 L596.1,206.7 L598.3,207.9 L597.7,210.7 L595,210.4 L587.7,216.7 L588,220.2 L593.2,226.9 L592.8,228.1 L587.1,225.9 L587.6,224.5 L585.8,222.5 L582.1,222.1 L580.1,223.9 L571.5,225.2 L568.4,229 L565.6,229.9 L564,232.8 L560,234 L557.8,237 L554,237.2 L553.1,229.4 L558.5,227.3 L559.7,224.4 L567.3,224.6 L569.9,222.2 L569,220.8 L566.4,220.9 L567.1,218.2 L564.6,214.3 L569,209.1 L561.5,209.3 L559.6,211 L546.3,214.1 L538.2,218.1 L533.9,216.3 L533.1,216.9 L534.1,218.8 L524.9,227 L525.5,228.7 L518.4,231.7 L508.9,232.1 L501.5,229.5 L500,231.2 L490.3,232.7 L488.6,226.8 L488.9,224.5 L490.6,224 L488.5,219.8 L481.1,219.7 L479.2,217.5 L480.8,213.7 L479,211.5 L484.6,212.5 L486.5,214.6 L492.4,211.5 L494.6,213.3 L499.5,212.3 L503.2,208.6 L501.6,207 L502.1,205.6 L507.8,202.6 L508.5,203.3 L509,201.7 L512.9,201.1 L512.2,198.7 L515.3,194.3 L527.3,193.7 L528.7,189.9 L532,187.4 L533.2,184.6 L537.6,181.5 L540.2,181.4 L541.6,178.8 L545,182.8 L549.6,183.6 L549.1,182.7 L557.5,185.7 L560.3,183.6 L560.1,181.8 L565,178.6 L571.1,176.3 L572.7,178 Z"/>
            <path class="state" data-region="northeast" data-name="Assam" d="M444.8,262.4 L444.6,263.8 L444.8,262.4 Z M444.8,262.4 L444.8,262.4 Z M568.5,209.7 L564.6,214.4 L567.1,218.2 L566.4,220.9 L569,220.8 L569.9,222.3 L567.3,224.6 L559.5,224.5 L558.5,227.3 L549.6,232 L547,231.7 L544.2,235.3 L538.3,237.6 L535.3,242.1 L534.4,240 L532.4,244.7 L528.9,248.5 L528.4,254 L524.7,256.3 L524.2,253 L515.2,262.2 L517.9,264.7 L518.1,267.4 L513.5,273.8 L512.5,278.3 L510.7,278.4 L509.3,287.1 L505,287.8 L503.7,284.7 L502.2,288.3 L497.6,293.2 L496.7,290.6 L492.5,290.7 L494.2,280 L493,276.4 L498.1,277 L496.8,274.3 L498,271.8 L504.5,269.4 L504.1,266.9 L499.7,263.9 L501.4,261.2 L499.8,261.9 L496,257.7 L491.4,259.5 L491.2,256.4 L492.7,254.3 L491.3,253.5 L494.2,250.5 L486.6,252.3 L484.5,249.7 L481.4,254.3 L479.5,251.5 L477.5,254.9 L478.5,255 L474.6,255.8 L472.4,258.3 L471.8,255.4 L467.8,256.2 L468.4,254.7 L466.6,253.4 L463.3,254.3 L461.4,253.3 L460.2,254.5 L459.3,253.1 L457.9,254.5 L457.2,251.9 L449.9,253.1 L445.3,258.1 L447.8,261 L444.8,262.3 L443.7,256.3 L445.2,253.6 L444,253.5 L444.9,252.8 L441.3,248.1 L441.7,245.6 L444.6,243.8 L444.7,236.1 L450.1,235.8 L451.8,233.5 L455.8,232.5 L461.7,235.4 L469.8,234.3 L474.6,235.2 L476.1,233.9 L481.8,234.6 L485.2,232.2 L489.3,233.7 L500,231.2 L501.5,229.5 L508.9,232.1 L521.8,231.1 L525.5,228.7 L524.9,227 L534.1,218.9 L533.1,216.9 L533.9,216.3 L538.2,218.1 L546.3,214.1 L559.6,211 L561.5,209.3 L568.5,209.7 Z"/>
            <path class="state" data-region="east" data-name="Bihar" d="M408.9,240.4 L408.9,240.4 Z M327.9,219.1 L331.4,221.9 L338.1,222.9 L339.5,225.6 L338.5,229.3 L345,231.2 L347,232.8 L346.3,233.5 L349.8,233.2 L350.1,235.6 L352.6,236 L358.7,233.1 L360.7,234.8 L360.7,237.9 L363.1,239.8 L366.7,237.6 L370.6,239.4 L372.8,238.7 L381,243 L388,239.4 L388.4,242.4 L393.4,244.6 L396,242.6 L398.8,243.9 L404.6,241.6 L407.4,244.3 L408.9,240.5 L411.5,240.2 L410.4,241.5 L412.5,244.9 L406,248.9 L406.2,250.4 L403.6,251.3 L402.8,254 L405,255.5 L404.7,257.3 L407.8,259 L408.2,263.7 L405.3,262.4 L402.3,264.4 L403.5,269.8 L398.2,266.6 L396.2,267.7 L396,269.9 L393,269.3 L392.4,272.2 L389.4,273.7 L389.7,276.7 L388,278.1 L387.5,282.8 L385,282 L384.6,284.3 L381.9,282.5 L379.7,283.8 L378.4,282.9 L375.3,288 L371.8,286 L372.7,283.3 L368.8,282.9 L367.1,279 L365.1,280.1 L360.7,278.1 L359,281.1 L359.3,283.4 L351.5,284.6 L347.6,287.8 L347.3,286.5 L343.7,288 L341.6,284.5 L338.8,287.5 L336,287.9 L335.5,289.8 L331.4,286.2 L331.4,283.7 L327.7,285.6 L325.3,282.1 L322.7,284.4 L315.2,284.6 L316.1,282.4 L313,278.9 L311.6,273.8 L312.2,269.8 L322.1,264.6 L323.7,261.9 L327,260.2 L327.3,258.4 L331.2,259.7 L332.2,257.9 L335.4,259.3 L338.2,258.2 L336.2,254.9 L328.8,252.4 L326.4,250.1 L325.5,247.1 L328.6,246.9 L328.9,244.1 L323.4,242.4 L323.4,240.9 L326.4,240.3 L327.1,238.2 L333.9,238.5 L331.5,235.7 L330.2,236 L330.3,233.3 L326.5,232.7 L325.8,228.2 L324.2,228.3 L325.1,226.3 L323.3,224.6 L323.9,223.4 L321.9,223.2 L323.5,222.1 L322.8,220.9 L326,220.8 L327.9,219.1 Z M392.7,211.8 L392.7,211.8 Z M391.8,211.7 L391.8,211.7 Z M391.8,211.7 L391.8,211.7 Z"/>
            <path class="state" data-region="north" data-name="Chandigarh" d="M179.4,149.5 L176.8,147.8 L178.9,147.3 L179.4,149.5 Z"/>
            <path class="state" data-region="central" data-name="Chhattisgarh" d="M311.7,293.9 L315.4,295.5 L316.5,299.1 L319.2,300.1 L320.8,304.9 L324.1,305.7 L324.2,304.4 L325.6,304.2 L324.7,309.7 L326.9,310.8 L326.1,315 L328.1,316.3 L328.4,318.9 L329.3,317.5 L333,318.6 L333.1,320.8 L329.9,325.3 L325.5,327.5 L325.5,331.9 L317.7,335.7 L316.4,337.8 L317.3,338.6 L315.9,339.3 L317,343.4 L314.6,344.8 L313.6,347.1 L314.9,348.2 L312.8,348.5 L311.9,351.1 L313.3,354.3 L310.6,353.7 L309,359 L297.7,358.7 L297.4,361.1 L294.1,365.8 L291.8,364.5 L291.3,371.7 L293.5,374.5 L292.7,382.6 L299.1,384.1 L299.2,387.2 L296.6,388.9 L296.8,386.8 L293.7,386 L291.6,387.6 L289.4,383.9 L285.9,382.8 L285.2,383.7 L283.6,381.6 L282.2,382.9 L281.7,385.9 L286,388.6 L285.2,394.8 L288.5,396.6 L288,403 L289.6,407.8 L288.3,408.1 L286.3,412.1 L282.4,413.5 L283.7,415.5 L279.6,420.2 L275.1,422.1 L272.2,432.1 L267.7,431 L265.2,432.4 L263.3,426 L263.9,424.1 L261.6,424.8 L260.9,422.6 L259,424 L260.1,422.3 L258.8,418.8 L254,414 L251,414.8 L248.9,411.2 L251.1,409.8 L249.5,406.1 L251.9,400.6 L255.6,397 L256.5,399.1 L259.3,399.5 L261.3,397.9 L260.1,396.4 L262.2,395.6 L260.9,393.5 L257.4,392.4 L257.6,390.6 L255.1,387.8 L252.1,388.4 L254.2,386.8 L252.3,385.4 L254.7,385.4 L255.2,382.4 L254.2,380.8 L252.1,380.7 L251.9,378.6 L256.6,376.6 L256.7,370.6 L253.9,370.3 L255.9,368.9 L255.1,363.4 L253.4,363.5 L252.7,361.7 L253.3,358.2 L257.8,355.4 L258.7,346.3 L260.6,345.5 L260.7,340.9 L262.5,337.5 L264.5,338.5 L263.8,337.3 L266.7,333.5 L266.6,330.3 L271,328.5 L272.5,330.3 L275,328.2 L276.9,328.2 L277.8,326.1 L279.9,325.4 L280.1,320.8 L283.5,319 L283.5,316.4 L287.8,315 L288.5,310.9 L284.3,309 L283,306.4 L279.4,305.6 L276.8,306.9 L276,305.2 L278.4,302.2 L276.8,298.2 L277.9,297.8 L280.3,300.3 L283,298.9 L295.2,300.9 L301,297 L304.1,298.9 L307.7,298.5 L311.7,293.9 Z"/>
            <path class="state" data-region="central" data-name="Dadra and Nagar Haveli" d="M101.5,377.5 L103.8,376 L104,377.2 L105.3,377 L103,379.4 L103.4,380.4 L106.3,379.8 L105.7,382.5 L101.4,381.4 L100.1,377.9 L101.5,377.5 Z"/>
            <path class="state" data-region="central" data-name="Daman and Diu" d="M98.9,373.5 L99.2,375.5 L98.1,375.7 L98.9,373.5 Z M58.7,368.3 L58.7,368.3 Z M60,367.8 L60.6,368.5 L58.8,368.3 L60,367.8 Z M56.3,362.8 L59,364.1 L57.3,365.2 L58.9,365.8 L57.7,368.7 L54.4,367.2 L55.6,362.2 L56.3,362.8 Z"/>
            <path class="state" data-region="central" data-name="Delhi" d="M187.5,190.1 L189.9,194.8 L189,195.7 L189.9,197.2 L188,197.8 L187.9,199 L186.4,199.4 L184.5,197 L180.6,197.2 L179.7,196.2 L181.7,194.4 L181.9,190.4 L184.6,189 L187.5,190.1 Z"/>
            <path class="state" data-region="west" data-name="Goa" d="M117.6,485.7 L117.6,485.7 Z M117.9,485.2 L117.9,485.2 Z M119.3,484.6 L119.3,484.6 Z M119.6,476.5 L122.1,480.2 L127.2,479.2 L129,487.1 L127.3,487.9 L128.6,489.5 L128.2,492.7 L126.3,495.3 L122.9,495.3 L123.1,493.8 L120.2,491.7 L121,490.3 L119.7,485.9 L117.6,484.6 L119.9,484.4 L117.7,483.4 L115.5,477.7 L119.6,476.5 Z"/>
            <path class="state" data-region="west" data-name="Gujarat" d="M58.2,367.4 L58.2,367.4 Z M98.6,367.1 L98.6,367.1 Z M68.9,364.9 L68.9,364.9 Z M71.5,363.8 L71.5,363.8 Z M74.2,362.4 L74.2,362.4 Z M75,362 L75,362 Z M75.3,361.9 L75.3,361.9 Z M75.5,361.9 L75.5,361.9 Z M94.5,360.3 L94.5,360.3 Z M95.2,359.8 L95.2,359.8 Z M95,359.4 L95,359.4 Z M95.6,359.3 L95.6,359.3 Z M95.1,358.5 L95.4,360 L95.1,358.5 Z M83.4,355.9 L83.4,355.9 Z M93.3,354.5 L93.3,354.5 Z M93.2,353.9 L93.2,353.9 Z M93.6,353.4 L93.6,353.4 Z M94.1,352.8 L94.1,352.8 Z M94.3,352.8 L94.3,352.8 Z M95.1,352.1 L95.1,352.1 Z M35.1,349.6 L35.1,349.6 Z M35.2,348.5 L35.2,348.5 Z M88.5,348.5 L88.5,348.5 Z M93.2,348.1 L93.2,348.1 Z M93.7,348.1 L93.7,348.1 Z M93.8,348.1 L93.8,348.1 Z M93.9,347.9 L93.9,347.9 Z M93.5,347.9 L93.5,347.9 Z M94,347.9 L94,347.9 Z M93.6,347.9 L93.6,347.9 Z M96.1,347.3 L96.1,347.3 Z M86.9,345.5 L87.2,346.4 L86.9,345.5 Z M88.6,341.2 L88.6,341.2 Z M85.7,339.9 L85.7,339.9 Z M91,335.4 L91,335.4 Z M89.2,335.3 L89.2,335.3 Z M88.9,334.8 L88.9,334.8 Z M26.7,333.3 L26.7,333.3 Z M29.5,332.1 L29.5,332.1 Z M24.1,331.9 L24.1,331.9 Z M24.3,331.8 L24.3,331.8 Z M24.7,331.6 L24.7,331.6 Z M24.4,331.5 L24.4,331.5 Z M27.2,331.5 L27.2,331.5 Z M30.2,331.3 L30.2,331.3 Z M26,330.8 L26,330.8 Z M26,330.8 L26,330.8 Z M23.2,330 L23.2,330 Z M33.1,329.9 L33.3,331.1 L32.3,330.4 L33.1,329.9 Z M26.5,329.6 L26.5,329.6 Z M23.1,329.5 L22.1,330.8 L23.1,329.5 Z M22.1,329.2 L22.1,329.2 Z M26.9,328.4 L27.7,328.8 L26.9,328.4 Z M39.6,328.3 L39.6,328.3 Z M28.6,328.3 L28.6,328.3 Z M39.8,328.2 L39.8,328.2 Z M39.9,328.1 L39.9,328.1 Z M39.7,327.9 L39.7,327.9 Z M39,327.9 L39.5,328.6 L37.9,328.4 L39,327.9 Z M41.2,327.9 L41.2,327.9 Z M40.9,327.9 L40.9,327.9 Z M41.2,327.7 L41.2,327.7 Z M41.5,327.5 L41.5,327.5 Z M41.6,327.4 L41.6,327.4 Z M44.4,327.2 L44.4,327.2 Z M40.9,327 L39.8,327.9 L40.9,327 Z M44.6,326.8 L44.6,326.8 Z M39.6,326.7 L39.6,326.7 Z M45.1,325.8 L45.1,325.8 Z M45.5,325 L45.5,325 Z M45.6,325 L45.6,325 Z M45.7,324.8 L45.7,324.8 Z M45.6,324.2 L45.6,324.2 Z M33.4,323.2 L33.4,323.2 Z M33.3,322.9 L33.3,322.9 Z M49.9,318.2 L49.9,318.2 Z M49.7,317 L49.7,317 Z M49.8,316.9 L49.1,318.3 L49.8,316.9 Z M49.9,316.9 L49.9,316.9 Z M50,316.8 L50,316.8 Z M49.9,316.7 L49.9,316.7 Z M50.2,316.7 L50.2,316.7 Z M50.5,316.6 L49.8,317.5 L50.5,316.6 Z M12.4,313 L12.4,313 Z M12.1,312.3 L12.1,312.3 Z M13.4,312.1 L13.4,312.1 Z M12.8,311.7 L12.8,311.7 Z M14.3,311.2 L14.3,311.2 Z M11.4,311.2 L12.5,312.1 L11,312.2 L11.4,311.2 Z M13.1,311.2 L13.1,311.2 Z M12.9,311.1 L12.9,311.1 Z M13,311.1 L13,311.1 Z M12,311.1 L12,311.1 Z M12.9,311 L12.9,311 Z M12.8,311 L12.8,311 Z M12.7,310.9 L12.7,310.9 Z M11,310.6 L11,310.6 Z M11.2,310.6 L11.2,310.6 Z M11.3,310.6 L11.3,310.6 Z M10.3,310.6 L10.3,310.6 Z M10.7,310.5 L10.7,310.5 Z M11.5,310.5 L11.5,310.5 Z M12.8,310.3 L12.8,310.3 Z M9.6,310.2 L9.6,310.2 Z M11.7,310.2 L11.7,310.2 Z M12.2,310.1 L12.2,310.1 Z M12,309.9 L12.6,310.9 L12,309.9 Z M11,309.8 L11,309.8 Z M10.2,309.7 L10.2,309.7 Z M10.3,309.6 L10.3,309.6 Z M10.9,309.6 L10.9,309.6 Z M11.8,309.6 L11.8,309.6 Z M10.9,309.6 L10.9,309.6 Z M11.3,309.2 L11.3,309.2 Z M10.9,309.2 L11.3,310.2 L10.9,309.2 Z M9.4,309.2 L9.4,309.2 Z M10.6,309.2 L10.6,309.2 Z M9.6,309.2 L9.6,309.2 Z M8.7,309.1 L8.7,309.1 Z M9.4,309.1 L9.4,309.1 Z M8.3,309.1 L8.3,309.1 Z M11.3,309.1 L11.3,309.1 Z M8.4,309.1 L8.4,309.1 Z M9.4,309 L9.4,309 Z M11.2,309 L11.2,309 Z M8.1,308.8 L8.1,308.8 Z M8.2,308.8 L8.2,308.8 Z M8.1,308.7 L8.1,308.7 Z M10.2,308.6 L10.2,308.6 Z M10.5,308.6 L10.5,308.6 Z M10.2,308.5 L10.2,308.5 Z M10.2,308.3 L10.2,308.3 Z M10.2,308.1 L10.2,308.1 Z M10.3,308.1 L10.3,308.1 Z M8.3,308 L8.3,308 Z M10.1,307.6 L10.1,307.6 Z M9.6,307.5 L9.9,309.2 L9.7,308 L8.6,308.8 L9.6,307.5 Z M10.1,307.3 L10.1,307.3 Z M10.3,307.3 L10.3,307.3 Z M10.4,307.3 L10.4,307.3 Z M9.9,307.2 L9.9,307.2 Z M9.5,307.1 L9.5,307.1 Z M8.9,307.1 L8.9,307.1 Z M9.8,307.1 L9.8,307.1 Z M9.5,306.6 L9.5,306.6 Z M9.7,306.5 L9.7,306.5 Z M9.6,306.3 L9.6,306.3 Z M9.8,306 L9.8,306 Z M9.7,305.9 L9.7,305.9 Z M4.5,305.2 L4.5,305.2 Z M5.2,305.1 L5.2,305.1 Z M4.4,305.1 L4.4,305.1 Z M9.8,305 L8.8,306.9 L9.8,305 Z M9.3,304.9 L9.3,304.9 Z M9.8,304.8 L9.8,304.8 Z M9.3,304.4 L9,305.2 L9.3,304.4 Z M9.9,304.3 L9.9,304.3 Z M9.7,302.2 L9.7,302.2 Z M9.1,302 L9.1,302 Z M9.5,301.8 L9.5,301.8 Z M9.9,301.7 L9.9,301.7 Z M4.4,301 L4.4,301 Z M7.1,300.5 L7.1,300.5 Z M7.3,300.4 L8.7,300.6 L7.9,303.7 L6.4,305.3 L6.2,304.2 L4,305 L4.2,303.9 L6.3,303.8 L4.7,303.9 L7.3,300.4 Z M12.3,300.3 L12.3,300.3 Z M12.1,300.2 L12.1,300.2 Z M6.3,300 L5.6,302.7 L6.3,300 Z M10.1,299.8 L10.5,301.5 L8.9,301.8 L10.1,299.8 Z M14.4,299.4 L14.4,299.4 Z M14.2,299.3 L14.2,299.3 Z M10.8,298.9 L10.8,298.9 Z M8,298.8 L8.7,300.3 L6.7,300.8 L8,298.8 Z M5,298.8 L4.4,299.5 L5,298.8 Z M9.1,297.5 L9,299 L7.1,299.5 L9.1,297.5 Z M10.9,297.3 L12,298 L10.5,299.3 L10.9,297.3 Z M10.7,297.2 L10.7,297.2 Z M9.8,296.3 L10.5,297.8 L9,299.5 L9.8,296.3 Z M8.7,296.2 L4.8,303.1 L4.3,299.8 L5.8,299.7 L5.6,298 L8.7,296.2 Z M83.4,282 L88.6,282.6 L86.5,283.4 L90.4,285.1 L90.8,287.2 L92.4,285 L95.5,286.1 L96.3,288.2 L100.1,289 L101.5,288.1 L102,285.5 L103.7,285.3 L103.4,287.5 L106.4,288.1 L103.4,292.1 L106.2,294 L106.7,295.9 L109.3,293.3 L110.3,297.6 L109.1,300.8 L112,302.6 L112.1,304.5 L115.1,304.4 L114.6,308.1 L118.6,308.3 L119.9,310.7 L121.3,309.7 L124.2,311.6 L124.6,314.1 L127,313.9 L129.4,319.5 L131.2,319.7 L131.8,321.2 L129.8,326 L127.4,325.9 L125.2,328.7 L122.9,328.1 L124.5,330.8 L125.9,329.5 L128,331.3 L125.9,332.9 L123.5,332.1 L123.6,335.1 L125.7,338.1 L124,339.7 L125.1,340.9 L118.2,343.9 L120,347.3 L117.7,348.2 L119.2,351.1 L128.3,349.5 L128.7,351.1 L123.4,351.4 L123,352.7 L121.1,353.1 L121,355.4 L118.6,356.1 L118.4,358.2 L113.7,358.3 L117,359.4 L117.5,361.7 L120.1,362.3 L121,367.6 L118.4,368.7 L118.7,370.4 L115.3,371.5 L110.9,368.3 L109.9,369.8 L111.9,372 L109.7,375.3 L110.4,379.3 L108,379.3 L107,381.1 L105.4,379.3 L103.2,380.3 L105.3,377.5 L103.9,376 L100.2,377.8 L101.1,379.2 L99.1,378.9 L98.3,380.7 L96.4,380.9 L97.1,376.6 L99.2,375.5 L98.4,374.5 L99.4,367.5 L96.7,363.1 L96,358.8 L94.9,358.5 L94.1,360.3 L94.6,357 L93.3,355.9 L95.5,351.7 L94.5,352.4 L95.1,350.5 L96.5,349.9 L94.1,351.1 L93.5,349.8 L94.2,348.4 L98.3,347.3 L92.3,347.4 L92.9,343.9 L91.6,341 L93.2,335.6 L96.8,336.2 L100,333.9 L96.7,334.9 L92.4,333.8 L91.2,335.7 L88.7,331.8 L89.8,335 L88.6,334.1 L89.3,336.3 L88.6,335.8 L88.3,337.3 L87.3,335.6 L87,341.5 L86.3,338.9 L87.5,337.6 L86.1,339.6 L84.9,339.1 L85.9,341 L84.3,340.4 L86.5,342.3 L86.8,345.7 L85.1,343.9 L87.6,348.1 L85.9,352.3 L82.9,355.3 L83.7,357.6 L62,367.8 L58.4,368.3 L59.4,367.7 L57.8,367.2 L58.9,365.8 L57.3,365.2 L59,364.4 L58.7,363.1 L55.6,362.2 L54.2,367.4 L42.7,359.6 L34.8,350.3 L35.9,349.2 L35.3,347.7 L34.1,347.9 L34.5,348.9 L33.2,347.8 L34.8,350.1 L32.3,348.3 L19,333.2 L21.7,329.5 L21.7,331.3 L24.3,330.7 L23.6,333.1 L25.1,334.3 L30.3,332.6 L30.5,330.4 L32,333 L35.1,329.6 L36.6,331.2 L37.3,329 L38,330.2 L40.2,328.1 L44,327.9 L50.7,316.4 L47.7,319.6 L44.7,318.1 L45.1,319 L43.2,318.9 L43.8,317.4 L42.5,319.1 L43.4,319.7 L36.6,321.3 L34.7,324 L33.2,322.6 L29.9,323 L24.2,321.5 L13.4,314.8 L11.9,312.9 L12.8,313.4 L13.7,312.1 L12.8,311.6 L15.4,310.8 L13.2,311.4 L10,307.1 L10.1,303.7 L15.5,298.9 L12.3,299.4 L10.9,301.5 L10.5,300 L13.5,297.9 L11.1,296.9 L15.2,297 L15.7,289.7 L16.8,289.4 L18.1,291.8 L19.3,290.1 L20.3,291.2 L32.6,290 L35.1,292.3 L40.7,292.5 L43.1,289.8 L52.4,286.9 L52.4,290.6 L57.1,291.2 L63.7,287.3 L61.2,286.4 L61,284.3 L63.2,281.2 L67.1,282.8 L71.9,281.2 L74.5,282.2 L77.3,281.4 L78.5,282.9 L78.8,281.3 L80.2,282.4 L82.4,280.6 L83.4,282 Z"/>
            <path class="state" data-region="north" data-name="Haryana" d="M179.7,145.2 L181.1,144.8 L183.3,148.2 L186.2,149.4 L185.3,152.1 L187.2,154 L191.2,155.3 L192.2,154.3 L191.9,155.7 L193.4,154.7 L195.1,156.4 L191.5,162.2 L188.6,163.5 L185.4,169.5 L185.5,184.1 L187.5,188.6 L181.9,190.4 L181.7,194.4 L179.7,195.6 L180.6,197.2 L184.5,197 L186.4,199.4 L189.9,197.2 L192.7,199.3 L192.5,202.3 L194,202.8 L193,203.7 L194.1,204.4 L192.6,206.5 L194,209.5 L187.8,213.1 L183.8,212.3 L184.7,214.1 L182.9,214.1 L182.5,215.9 L180.6,215 L182.3,205.2 L180.3,203.5 L173.7,209 L173.7,207.5 L171.9,207.3 L172.8,207 L172.3,205 L168.6,204.4 L169.9,205.6 L168.8,206.2 L169.6,207.7 L166.3,207.1 L167.1,207.7 L165.9,208.4 L167.3,211.9 L162,211.4 L161.2,209.9 L163.4,206.8 L161.4,206.3 L163.3,204.6 L164.6,205 L161.1,200.3 L158,199.4 L158.2,198.3 L153.7,194.9 L151.9,188.1 L152.8,186.2 L151.2,186.1 L149.7,183.3 L150.4,180.7 L144,181.4 L139.1,177.6 L134.2,179.2 L132.8,176.6 L134.5,174.9 L133.6,174.1 L134.3,169.9 L131.6,170.1 L131.5,169.2 L133.3,167.5 L132.7,165.6 L135.2,166.6 L138.3,164.7 L142.2,167.7 L144.1,166.4 L144.2,168.8 L145.5,169.3 L146.1,168.1 L147.1,170 L145.6,171.9 L146.9,174.5 L148.4,174 L151.4,168.7 L153.9,170.2 L158.1,168.3 L160.3,170.1 L163.6,170 L167.6,167.4 L166.1,166.1 L167.9,162.2 L166.9,161 L169.3,162.1 L171.1,160.1 L171.9,162.3 L174.9,162.8 L175.7,160 L173.9,158.7 L177.3,157.2 L178.1,154.9 L180.6,156.6 L181.6,155.9 L181.3,151.4 L179.4,150 L179.9,147.1 L178.2,144.9 L179.2,144.1 L179.7,145.2 Z"/>
            <path class="state" data-region="north" data-name="Himachal Pradesh" d="M179,93.5 L181.4,98 L185.8,99.1 L186,100.6 L189.7,102.7 L197.5,99.3 L199.1,100.8 L198.5,101.7 L201.7,103.8 L203,107.8 L210.9,103.9 L211.3,107 L209.1,109.5 L212.3,109.6 L213.9,111.5 L212.3,115.2 L215.4,115.8 L215.5,118 L219.1,120.6 L217.5,125.2 L220.3,129.1 L217.8,131.2 L223.7,140.1 L221.1,140.2 L219.6,138.1 L213,138.1 L210.6,136.2 L201.1,139.2 L199.3,141.2 L199.7,143.6 L198,143.5 L199.1,145.7 L198.2,145.2 L197,147.7 L198.9,150 L197.9,151.4 L199.5,152.8 L194.5,156.1 L193.4,154.7 L191.5,155.6 L192.2,154.3 L191.2,155.3 L185.5,152.5 L186.2,149.4 L183.3,148.2 L181.1,144.8 L180,145.4 L175.1,142.5 L175.6,137.9 L174.3,136.4 L171.5,136.4 L170.1,132.9 L168.7,135.6 L166.2,135.9 L160.6,121.7 L154.1,118.9 L155.8,117 L155,115.5 L161.4,111.3 L159.7,109.5 L160.9,104 L158.4,101 L162.5,100.9 L170.7,94.6 L175.5,95.1 L179,93.5 Z"/>
            <path class="state" data-region="central" data-name="Jammu and Kashmir" d="M201.3,45.5 L205.6,44.4 L203.2,47.2 L205.9,51.9 L205.1,53 L208.4,61.5 L212,63.5 L215,63.4 L223.4,69.5 L222.8,72 L217.8,75.2 L219.1,76.3 L217.9,78.5 L219.3,81.8 L217.9,84.3 L225.3,93.7 L232.1,94.8 L230.9,99.2 L234.7,104.2 L234.8,107.3 L230.1,110 L227.9,109.4 L225.9,112.5 L223.3,113.1 L219.3,110.2 L218.6,105.4 L209.7,110.2 L209.4,108 L211.3,107 L210.9,103.9 L203,107.8 L201.7,103.8 L198.5,101.7 L199.1,100.8 L197.5,99.3 L189.7,102.7 L186,100.6 L185.8,99.1 L181.4,98 L178.5,93.1 L177.6,94.8 L170.7,94.6 L167.5,98 L164.6,98.6 L161.6,101.2 L158.8,100.2 L161.2,106.5 L158.7,110 L153.5,112.7 L152.5,114.6 L152,113.2 L148.9,113.2 L143.8,110.1 L136.2,110 L135.1,107.2 L136.2,102.2 L132.8,104.4 L130.5,100.8 L128.5,100.5 L129.1,98.4 L126.2,97.8 L122.3,94.4 L125.5,91.1 L125.8,88.7 L122.6,86.1 L121.1,82.9 L126.5,79.7 L127.4,77.3 L126.4,75.9 L119.7,75.7 L121.6,71 L120,68.9 L117.2,68.6 L121,64.2 L121.2,61.5 L124.9,61.6 L129.7,59.2 L136.3,61.6 L147.5,62.6 L150.1,64.7 L157.6,65.5 L163.5,62.1 L165.9,62.7 L172.4,59.3 L176.6,60.1 L178,56.4 L183,56.2 L183.4,54 L186.2,53.6 L199.8,43.8 L201.3,45.5 Z"/>
            <path class="state" data-region="east" data-name="Jharkhand" d="M398.6,267.3 L402.4,268.8 L402.2,272.2 L406.2,276.5 L403.1,279.3 L404.8,280.3 L404.9,283.1 L402.1,283.4 L402.9,287.2 L399.4,290.8 L400.5,292.8 L398,292.7 L398.2,294.3 L396.5,293.6 L395.8,296.5 L391.3,295.2 L392.4,298.4 L391.5,298.2 L391.4,299.9 L389.1,299 L389,300.6 L384.3,298.8 L384,300.2 L382.2,299.8 L382.2,303 L375,304.3 L372.2,308.9 L367.1,305.3 L367.1,307.2 L363.2,308.2 L364,309.9 L362.7,313.8 L364.4,315.2 L366.9,314.9 L370.4,318.2 L377.1,318.3 L374.9,319.7 L374.6,323 L378.7,325.2 L379.4,327.4 L381.6,327.4 L382.3,329.4 L381.4,330.1 L383.3,331.3 L384.1,334.5 L381.3,335.4 L376.3,332.5 L374.9,333.4 L366.9,327.6 L365.2,330 L367,333.3 L365.5,334.7 L366.6,335.9 L364.2,340.7 L361.2,340.2 L362.1,337.6 L359.6,338.9 L353.8,336.5 L350.5,340 L347.7,337.8 L345.4,338.1 L348.1,333.6 L347,329.5 L331.3,332.6 L325.5,328.6 L327.1,326 L329.9,325.3 L333.3,319.4 L329.3,317.5 L328.4,318.9 L328.1,316.3 L326.1,315 L326.9,310.8 L324.7,309.7 L325.6,304.2 L324.2,304.4 L324.1,305.7 L320.8,304.9 L319.2,300.1 L316.5,299.1 L315.4,295.5 L311.7,293.9 L312.7,289.2 L314.3,288.1 L313.1,285.1 L322.7,284.4 L325.3,282.1 L327.7,285.6 L331.5,283.8 L331.4,286.2 L335.5,289.8 L336,287.9 L338.8,287.5 L341.6,284.5 L343.7,288 L347.3,286.5 L347.6,287.8 L351.5,284.6 L359.3,283.4 L359,281.1 L360.7,278.1 L365.1,280.1 L367.1,279 L368.8,282.9 L372.7,283.3 L371.8,286 L375.3,288 L378.4,282.9 L379.7,283.8 L381.9,282.5 L384.6,284.3 L385,282 L387.5,282.8 L390,272.8 L392.4,272.2 L393,269.3 L396,270 L396.4,267.5 L398.6,267.3 Z"/>
            <path class="state" data-region="south" data-name="Karnataka" d="M135.7,533 L135.7,533 Z M136.9,531.2 L136.9,531.2 Z M136.3,531.2 L136.3,531.2 Z M136.8,531.1 L136.8,531.1 Z M136.1,530.1 L136.1,530.1 Z M136,529.9 L136,529.9 Z M135.9,529.8 L135.9,529.8 Z M135.7,529 L135.7,529 Z M131.9,515.2 L131.9,515.2 Z M128.7,515 L128.7,515 Z M130.2,508.6 L130.2,508.6 Z M129.5,503.4 L129.5,503.4 Z M127.2,500 L127.2,500 Z M126.9,499.9 L126.9,499.9 Z M125.2,499.2 L125.2,499.2 Z M124.3,498.8 L124.3,498.8 Z M123.8,498 L123.8,498 Z M123.2,497.6 L123.2,497.6 Z M123.3,497.5 L123.3,497.5 Z M123.2,497.5 L123.2,497.5 Z M123.9,497.1 L123.9,497.1 Z M124,496.9 L124,496.9 Z M124,496.2 L124,496.2 Z M189.9,418.2 L191.4,419.2 L190.4,421 L195.3,421.6 L195.2,425.9 L194.2,426.6 L196.3,428.4 L193.4,432.1 L194.5,433.3 L192.2,434.5 L192,436.9 L197,438.7 L193.4,440.3 L193.8,441.5 L192.2,441.6 L192.3,443.6 L190.8,444.9 L190.4,446.1 L193.2,449.5 L191.7,455.9 L192.5,456.7 L191.5,457.1 L192.5,458.8 L190.5,461 L187.8,461.3 L190,463.3 L195.1,464.2 L195.1,465.2 L193,466.1 L193.4,473.3 L186.7,472.7 L183.5,475.3 L185.6,479.1 L183.6,479.6 L183.6,482.6 L182.4,482.8 L186.4,487.9 L185.5,488.7 L186.4,490 L184.7,493.5 L178.5,492 L178.2,494.2 L180.3,494.9 L178.2,502.4 L180.4,505.2 L182.5,505 L180.7,506.9 L181.9,510.3 L185.2,510.8 L186.1,508.1 L188.8,508.2 L190.9,511.3 L190.9,508.4 L193.2,509.8 L193.2,512.2 L190.1,512.8 L191.1,513.2 L189.7,515 L191.8,516.2 L191.1,518.1 L189.4,514.9 L186,515.7 L183.5,514.3 L183.5,511.7 L180.8,512 L183.8,517.1 L182.4,519.6 L182.9,521.2 L186.4,520.9 L185.6,518.8 L186.7,517.3 L186.7,518.6 L187.8,517.8 L188.1,519 L191.7,519.1 L192.7,522.6 L196.3,520.4 L197.5,521.3 L199.9,518.5 L199.7,516.9 L201.6,517.7 L203,516.6 L202.3,519.4 L204.2,518 L205.7,519 L205,523.5 L206.6,523.2 L207.1,525.2 L211.3,524.7 L210.9,530.4 L215.1,531.7 L215,534 L212,538.1 L212.6,540.6 L210.4,539 L207.9,542.8 L204.3,540.9 L201.6,541.4 L201.8,540.1 L199.8,540.5 L197.9,544.8 L195.1,544.9 L195.7,550.4 L192.5,554.9 L197.8,555.7 L198.7,557 L196.6,560.7 L192.9,560.8 L191.6,564.8 L188,563.7 L185.1,564.6 L185.3,565.7 L183.1,563.7 L181,564.1 L179.7,568.7 L174.1,567.9 L173,566 L171.1,566.7 L171,564.8 L169.5,565.3 L166.5,562.3 L164.9,562.6 L164.9,560 L160,560.5 L158.6,557.8 L155.8,557.4 L150.9,553.1 L149.8,550.4 L150.8,548.5 L149.3,549.4 L147.9,547.5 L149,546.5 L146.9,547 L145.4,544.5 L143.3,544.9 L142.2,542 L139.7,542.8 L136.1,529.8 L134.9,518.8 L132.2,515 L129.2,504.5 L129.9,503.5 L128.3,504.1 L127.1,499.3 L123.9,497.9 L124.2,495.7 L127.5,494.3 L128.6,489.5 L127.3,487.9 L129,487.1 L127.2,479.2 L124,478.8 L126.7,476.3 L127.1,477.3 L129.5,476.6 L130,475 L129,474.9 L130.4,474.8 L131.6,470.7 L129.5,470.5 L132.1,469.4 L132.3,466.5 L128.8,465.6 L129.5,463 L127.2,460.8 L127.7,459.7 L130,460 L131.7,457.1 L133.7,459.5 L136.1,458.4 L136.2,455.9 L140.8,454.7 L141.1,451 L144.2,450.8 L146.8,453.2 L148.2,450.7 L151.9,450 L152.4,450.9 L154.1,449.5 L156.1,450.5 L155.8,443.9 L154.1,441.3 L155.3,439.2 L158.7,441.6 L160.4,440.5 L161.3,442.6 L165.2,441.6 L166.3,443.2 L167.7,441.5 L170.5,442.8 L169.5,436.6 L172.7,435.2 L173.4,433 L174.4,434.3 L175.2,432.8 L176.8,434.8 L178.7,431.5 L177.8,430 L181.4,429.6 L182.1,423.7 L185.3,424.4 L187.9,418.8 L189.9,418.2 Z"/>
            <path class="state" data-region="south" data-name="Kerala" d="M172.2,613.3 L172.2,613.3 Z M170.9,613.3 L170.9,613.3 Z M171.6,613.1 L171.6,613.1 Z M171.6,613.1 L171.6,613.1 Z M171.1,612.8 L170.5,613.4 L171.1,612.8 Z M170.6,611.5 L170.6,611.5 Z M170.5,609.5 L170.5,609.5 Z M170.3,608.5 L170.3,608.5 Z M169.3,607 L169.3,607 Z M170.3,607 L170.3,607 Z M170.2,607 L170.2,607 Z M170.4,606.7 L170.4,606.7 Z M170.4,606.7 L170.4,606.7 Z M168.6,606.6 L168.6,606.6 Z M169.8,606 L170.3,606.9 L169.8,606 Z M169,604.9 L169,604.9 Z M168,603.9 L168.7,604.9 L168,603.9 Z M168.3,603.8 L168.3,603.8 Z M167.7,603.6 L167.7,603.6 Z M168.2,603.2 L168.2,603.2 Z M167.6,602.9 L167.6,602.9 Z M167.9,602.9 L167.9,602.9 Z M168,602.6 L168,602.6 Z M168.1,602.6 L168.1,602.6 Z M167.6,601 L167.6,601 Z M163.8,591.5 L163.8,591.5 Z M163.7,591.4 L163.7,591.4 Z M159.4,578.3 L159.4,578.3 Z M158.9,577.7 L158.9,577.7 Z M149.8,560.6 L149.8,560.6 Z M149.9,560.6 L149.9,560.6 Z M148.5,560.2 L148.5,560.2 Z M148.4,560 L148.4,560 Z M148.2,559.6 L148.2,559.6 Z M148.4,559 L148.4,559 Z M148.4,558.8 L148.4,558.8 Z M145.6,557 L146.1,558.3 L145.6,557 Z M145.7,556.8 L145.7,556.8 Z M146.3,556.8 L146.3,556.8 Z M145.5,556.2 L145.5,556.2 Z M145.1,555.3 L145.4,556.1 L145.1,555.3 Z M145.1,555.2 L145.1,555.2 Z M145,555 L145,555 Z M144.9,554.9 L145.6,556.9 L144.9,554.9 Z M142.3,542.1 L143.3,544.9 L145.4,544.5 L146.9,547 L149,546.5 L147.9,547.2 L149.2,549.3 L150.8,548.5 L149.8,550.4 L150.9,553.1 L152.2,553.1 L154.1,556 L158.5,557.7 L160.2,560.7 L164.9,560 L165.1,562.8 L166.5,562.3 L169.5,565.3 L171,564.8 L171.5,567.4 L167.3,568.9 L167.6,571.2 L173.7,573.6 L171.9,577.3 L177.5,576.7 L176.8,578.1 L178.8,580.4 L177.1,580.6 L175.9,583 L181,586.3 L180.5,589.4 L179.1,589.5 L179.4,596.7 L182.5,598.6 L187.6,595.8 L188.8,598.7 L186.9,601.2 L188.4,604 L186.1,611.9 L190,612.1 L191.1,614.3 L188.5,618.8 L188.2,622 L185.7,624.9 L188,628.1 L186.2,630.9 L188.4,635.2 L186.8,636.3 L186.3,640.2 L182.6,638.7 L173.8,627.3 L172.7,621.4 L171.3,619.8 L172.1,622.1 L169,613.7 L167.8,603.9 L169.7,609.5 L169.2,606.1 L170.3,607.2 L170,613.6 L172.9,613.5 L171.2,612.9 L170.4,606.2 L167,600.1 L167.3,603.7 L164.1,591.3 L163.6,590.6 L163.4,591.9 L160.9,585.8 L159.8,578.3 L154.9,570.8 L152.5,563.8 L151.6,564.4 L148.4,560.6 L150.5,561.2 L150,560.3 L147.8,559.2 L149.1,559.1 L148.7,557.1 L150.6,556.4 L146.9,557.1 L146.4,559.2 L146,557.6 L146.9,557.8 L139.7,542.8 L142.3,542.1 Z"/>
            <path class="state" data-region="central" data-name="Madhya Pradesh" d="M210.8,233.2 L214.9,235.6 L217.9,234.7 L222.5,237.7 L223.6,237.2 L223.3,239.7 L224.7,242.3 L226.3,242.5 L225.3,244.3 L226.4,244.7 L222.6,249.2 L223.8,250.5 L220.6,255.3 L220.9,256.7 L219.9,256 L218.6,257.8 L219.8,260.5 L212.1,261.8 L211.9,263.7 L209.4,266 L212.4,271.4 L210.1,272.2 L210.1,274.2 L206.7,277.3 L208.9,281.5 L207.9,284.7 L210.7,287.7 L210,288.9 L211.2,290.1 L213.7,287.5 L217,290.8 L218.9,290.5 L219.5,292.2 L223.1,288.4 L223.4,286.4 L221.9,285.9 L223,285.2 L221.3,282.1 L218.6,282.9 L219.3,278.3 L216,275 L215,268.5 L212.1,267.9 L214.1,267.5 L216.7,264.5 L217.7,264.8 L216.8,265.7 L218.9,266.3 L218.5,265.1 L219.9,264.8 L218.3,263.2 L220.4,264.7 L221.4,261.9 L222.5,262.1 L221.8,264.4 L223.3,265.9 L221.2,265.7 L219.3,267.5 L220.5,269.2 L221.2,266.6 L222.8,266.6 L221.2,270.6 L223.6,269.9 L223.8,268.1 L224.9,269.2 L224.2,271.1 L225.4,270 L226.3,271.7 L228.7,270.6 L229.4,271.6 L229.3,268.8 L230.8,269.5 L230.6,268.2 L228.9,268.1 L229.9,266.7 L230.9,268.4 L233.7,268.3 L231.5,270.5 L231.8,271.7 L233.3,271.2 L233.7,272.4 L235.2,270.3 L241,272.1 L241,268.9 L249.3,264.8 L252.7,270.4 L249.8,272.8 L250.5,274.1 L252.4,272.5 L254.1,273.2 L253.8,272 L256.4,272.6 L256.2,270.8 L257.8,273 L259.8,272.8 L258.3,271.2 L260.9,271.8 L261.9,269.9 L260.4,275.4 L266,275.2 L267.1,276.6 L267.7,275.1 L268.7,275.6 L269.9,270.5 L274.2,272.5 L274,271.2 L275.9,269.9 L277,270.7 L276.7,272.9 L282.7,274 L283.9,277.9 L288.7,278 L288.3,279.9 L289.7,279.1 L289.4,281.4 L290.8,281.4 L290.7,282.7 L293.1,283 L293.3,280.7 L295.5,281.8 L298.1,280.8 L300.9,283 L301,284 L299.2,283.9 L300.3,289.7 L299.4,293.1 L298.1,293.2 L300.3,294.4 L299.8,295.7 L301.2,296.9 L298.1,298.2 L297.5,299.7 L294.8,300.8 L283,298.9 L280.9,300.3 L277.9,297.8 L276.5,298.6 L278.4,302.2 L276,305.2 L276.8,306.9 L279.4,305.6 L283,306.4 L284.3,309 L288.5,310.9 L287.8,315 L283.5,316.4 L283.5,319 L280.1,320.8 L279.9,325.4 L277.8,326.1 L276.9,328.2 L275,328.2 L272.5,330.3 L271,328.5 L266.6,330.3 L266.7,333.5 L263.8,337.3 L264.5,338.5 L262.5,337.5 L260.7,340.9 L260.6,345.5 L258.7,346.3 L258.9,351.6 L257.6,354.5 L252.3,353.7 L251.6,350.5 L249.4,348.3 L242.4,350.4 L238.6,348.7 L234.6,350 L233.7,347.1 L228.4,346.1 L228.2,347.7 L222,348.9 L222.3,351.2 L212.1,350.9 L211.1,348.4 L202.1,353.4 L194.9,353.9 L193,353.6 L191.5,350.2 L195.4,350 L194.1,346.6 L192.7,345 L188.9,345.2 L187.3,346.7 L184.5,346.1 L181,348.8 L178.9,348.8 L178.7,351.7 L175.4,354.6 L175.4,357.7 L172.6,357.6 L170.4,360.2 L166.2,360.1 L164.7,353.7 L146.8,352.9 L140.4,348.1 L133.4,347 L132.4,346 L132.8,342 L131.1,339.4 L127.9,341.4 L125,341 L124,339.7 L125.7,338.1 L123.6,335.1 L123.5,332.1 L125.9,332.9 L128,331.3 L125.9,329.5 L124.5,330.8 L122.9,328.1 L125.2,328.7 L127.4,325.9 L129.8,326 L131.8,321.2 L131.2,319.7 L129.4,319.5 L128.6,316.7 L137.2,313.4 L132.6,310.9 L134.5,307.9 L141.1,304.2 L140.5,298.9 L142.2,295.5 L140.2,290.4 L137.3,289.9 L139.5,285.9 L136.5,284.9 L138.7,281.4 L138.3,278.7 L140.2,281.8 L142.8,279.2 L139.3,278.7 L139,274.9 L143.3,277.3 L144.8,276.6 L145.6,273.2 L149.4,273.3 L148.8,276.4 L148,274.7 L147.7,276.6 L150.9,277.2 L148.6,278.3 L146.6,276.2 L147.5,277.8 L146.1,279.3 L146.8,280.3 L159.4,280.1 L160.9,286.1 L159.6,286.9 L158.5,285.7 L157.2,287.2 L159.2,290.7 L157.5,293.1 L159.3,294.5 L156.6,296.8 L156,295.4 L154.2,296.3 L152.8,295.1 L151.7,297.9 L154.2,300.5 L156.3,301.4 L156.7,298.2 L158.2,299.3 L162.2,297.6 L161.9,295.6 L165.5,294 L166.5,288.9 L167.1,291.4 L172.3,291.1 L173.5,292.5 L176.8,289.9 L177,292.4 L181,293.3 L181.9,291.6 L179.8,288.7 L179.3,284.4 L181.3,284.2 L182.3,286 L184.4,283.6 L183.6,280.5 L179.9,279.7 L179,278.1 L182,277 L180.1,274 L186.5,271.7 L191.2,271.7 L190.4,265.1 L188.8,264.9 L187.2,267.4 L178.4,267.3 L174.2,264.5 L172.5,258.4 L174.8,255 L177.9,254.2 L180.8,250.2 L185.6,247 L199.6,240.1 L201.2,237.7 L205.1,237.3 L205.5,234.7 L210.8,233.2 Z"/>
            <path class="state" data-region="west" data-name="Maharashtra" d="M111,474 L111,474 Z M111.1,474 L111.1,474 Z M111.2,473.9 L111.2,473.9 Z M111.1,470.6 L111.1,470.6 Z M110.7,469.4 L110.7,469.4 Z M103.4,431.7 L103.4,431.7 Z M102.5,426.6 L102.5,426.6 Z M101,421.1 L101,421.1 Z M103.3,420.9 L103.3,420.9 Z M103.4,420.7 L103.4,420.7 Z M98.9,413.8 L98.9,413.8 Z M97.9,412.2 L97.9,412.2 Z M98.5,412.2 L98.5,412.2 Z M99.7,406.6 L99.7,406.6 Z M100.5,406.4 L100.5,406.4 Z M102.2,405.8 L102.2,405.8 Z M97.3,402.8 L97.3,402.8 Z M96.2,395.5 L96.2,395.5 Z M130.9,339.3 L132.8,342 L132.4,346 L134,347.4 L140.4,348.1 L148.5,353.4 L164.7,353.7 L166.2,357.8 L165,358.2 L165.5,359.2 L168.4,360.3 L171.9,359.4 L172.7,357.6 L175.4,357.7 L175.4,354.6 L178.7,351.7 L178.9,348.8 L181,348.8 L184.5,346.1 L187.3,346.7 L188.9,345.2 L192.7,345 L194.1,346.6 L195.4,350 L191.5,350.2 L193,353.6 L194.9,353.9 L202.1,353.4 L211.1,348.4 L212.1,350.9 L222.3,351.2 L222,348.9 L228.2,347.7 L228.4,346.1 L233.7,347.1 L234.6,350 L238.6,348.7 L242.4,350.4 L249.4,348.3 L251.6,350.5 L252.3,353.7 L254.5,353.3 L257.8,355.2 L253.4,358.1 L252.9,359.8 L253.3,363.4 L255.1,363.4 L255.9,368.9 L253.9,370.3 L256.7,370.6 L256.6,376.6 L251.9,378.6 L252.1,380.7 L254.2,380.8 L255.2,382.4 L254.7,385.4 L252.3,385.4 L254.2,386.8 L252.1,388.4 L255.1,387.8 L257.6,390.6 L257.4,392.4 L260.9,393.5 L262.2,395.6 L260.1,396.4 L261.3,397.9 L259.3,399.5 L256.5,399.1 L255.6,397 L253.7,398.5 L249.5,406.1 L251.1,410 L249,411.1 L249.1,412.4 L246.3,412.9 L241.9,409.5 L242.7,405.3 L241.2,405 L241.2,403.5 L242.9,402.1 L243.5,397 L239.7,392.8 L233.3,394.9 L228.7,392.4 L227.3,395.7 L222.8,393.7 L223.1,391.6 L220.9,391.4 L220.6,389.2 L213.4,388.4 L209.7,385.8 L209.4,387.2 L210.9,388.7 L208.9,391.3 L209.7,395.8 L207.1,396.8 L206.8,400.6 L204.4,400.5 L202.4,398.3 L200.6,399.2 L201.5,399.9 L200.3,403.8 L198.5,405.2 L202.2,409.7 L200.1,410 L198,412.9 L198,415.6 L195.2,415.7 L195.3,417.3 L194.2,417.6 L195,418 L193.7,418.4 L194.6,421 L192.5,422 L190.4,421 L191.4,419.2 L189.5,417.8 L185.3,424.4 L182.1,423.7 L181.4,429.6 L177.8,430 L178.7,431.5 L176.8,434.8 L175.2,432.8 L174.4,434.3 L173.4,433 L172.7,435.2 L169.5,436.6 L170.5,442.8 L167.7,441.5 L166.3,443.2 L165.2,441.6 L161.3,442.6 L160.4,440.5 L158.7,441.6 L155.3,439.2 L154.1,441.3 L155.8,443.9 L156.1,450.5 L154.1,449.5 L152.4,450.9 L151.9,450 L148.2,450.7 L146.8,453.2 L144.2,450.8 L141.1,451 L140.8,454.7 L136.2,455.9 L136.1,458.4 L133.7,459.5 L131.7,457.1 L130,460 L127.6,459.8 L129.5,463 L128.8,465.7 L130.6,465.5 L132.5,467.2 L132,469.7 L129.5,470.5 L131.6,470.7 L130.4,474.8 L129,474.9 L130,475 L129.5,476.6 L127.1,477.3 L126.7,476.3 L122.6,480.3 L119.5,476.1 L117.9,477.6 L115.5,477.6 L110.9,470.4 L110.6,465.3 L109.2,463.6 L109.9,462.7 L108.1,460.3 L109.7,459.5 L108.1,458.4 L108.5,453.7 L106.9,449.1 L108.2,448.8 L105.5,443.1 L106.7,442.9 L105.1,440.8 L105.9,440 L103.5,431.9 L104.4,431.5 L100.3,422.9 L100.9,421.6 L103.6,424.2 L102.6,421.2 L103.5,420.6 L102.3,421.9 L99.9,420 L100.2,415.9 L98.7,412.5 L99,410.1 L101.3,410 L101.5,408.7 L99.8,408 L102.4,405.8 L100.9,404.5 L97.8,408.2 L98.3,401.9 L97.2,402.2 L98.4,399.9 L97.2,401.5 L96.5,395.7 L97.3,394.3 L96,394 L96,389.2 L94.6,387.1 L95.4,384.8 L96.7,385.5 L96.4,380.9 L98.3,380.7 L99.1,378.9 L101.1,379.2 L102.6,382.3 L105.4,382.7 L108,379.3 L110.4,379.4 L109.7,375.3 L111.9,372 L109.9,369.6 L111,368.2 L115.3,371.5 L118.7,370.4 L118.4,368.7 L121,367.6 L120.1,362.3 L117.5,361.7 L117,359.4 L113.7,358.3 L118.4,358.2 L118.6,356.1 L121,355.4 L121.1,353.1 L123,352.7 L123.4,351.4 L128.3,351.4 L128.9,350.1 L123.4,349.7 L119.2,351.1 L117.7,348.2 L119.9,346.6 L118.2,343.9 L124.8,341 L127.9,341.4 L130.9,339.3 Z"/>
            <path class="state" data-region="northeast" data-name="Manipur" d="M540.6,260 L540.2,262.9 L542.7,264.1 L540.7,269.5 L544,271.2 L543.9,273.6 L541.2,280.3 L540,280.4 L535.5,288.7 L532.1,299.4 L527.9,297.2 L525.1,297.7 L523.9,295.9 L518.8,297.2 L515.6,293.7 L513.7,295.6 L513.5,294.3 L510.5,295.1 L510.1,293.9 L508,293.6 L510.7,278.4 L512.5,278.3 L516.7,268.4 L518.1,267.4 L520.8,269.8 L524.9,264 L524.1,262.3 L525.5,261.8 L529.1,261.1 L535.1,263.4 L540.5,258.9 L540.6,260 Z"/>
            <path class="state" data-region="northeast" data-name="Meghalaya" d="M485.2,250 L486.6,252.3 L494.3,250.6 L491.3,253.5 L492.7,254.3 L491.2,256.4 L491.4,259.5 L496,257.7 L499.8,261.9 L501.6,261.4 L499.7,263.9 L504.1,266.9 L504.5,269.4 L500.8,271.6 L498.8,271.1 L497.5,273.4 L489.6,270 L480.9,271.5 L480.4,270.3 L477.4,271.3 L473.4,269.7 L456.7,271 L444.1,267.7 L444.8,262.3 L447.8,260.8 L445.3,257.9 L449.9,253.1 L457.2,251.9 L457.9,254.5 L459.3,253.1 L460.2,254.5 L461.4,253.3 L463.3,254.3 L466.6,253.4 L468.4,254.7 L467.8,256.2 L471.8,255.4 L472.4,258.3 L474.6,255.8 L478.5,255 L477.5,254.9 L479.5,251.5 L481.4,254.3 L482.7,251 L485.2,250 Z"/>
            <path class="state" data-region="northeast" data-name="Mizoram" d="M504.4,286.9 L509,287.6 L508,293.6 L510.1,293.9 L510.5,295.1 L511.5,294.2 L513.5,294.3 L513.7,295.6 L515.3,295 L517.5,303.1 L515.9,310.3 L516.5,315 L514.5,317.9 L511.2,317 L511.9,319.8 L510.3,324.4 L512.7,334.3 L511.5,334.6 L511.6,336.1 L509.4,335.7 L508.7,340.4 L507.6,339.3 L506.7,341.2 L505.8,338.6 L502.7,336.7 L502.1,339.6 L500.5,340.5 L498.9,325.2 L497.2,320.4 L495.8,319.5 L495.5,312.9 L496.4,312.7 L493.4,300.2 L494.9,298.1 L494.2,290.6 L496.7,290.6 L497.6,293.2 L502.2,288.3 L503.7,284.7 L504.4,286.9 Z"/>
            <path class="state" data-region="northeast" data-name="Nagaland" d="M553.5,231.7 L554,237.2 L550.5,242.2 L551.9,243.8 L551.6,249.9 L552.9,250.5 L549.6,254.2 L550.2,257.5 L547.2,261.8 L541.7,264 L540.2,262.9 L540.5,258.9 L535.2,263.3 L529.1,261.1 L525.5,261.8 L524.1,262.3 L524.9,264 L520.9,269.7 L518.7,268.8 L517.9,264.7 L515.2,262.2 L524.2,253 L524.7,256.3 L528.4,254 L528.9,248.5 L532.4,244.7 L534.4,240 L535.3,242.1 L538.3,237.6 L544.2,235.3 L547.6,231.4 L549.6,232 L553.1,229.4 L553.5,231.7 Z"/>
            <path class="state" data-region="east" data-name="Orissa" d="M341.1,403.5 L341.1,403.5 Z M340.8,403.4 L340.8,403.4 Z M341.4,403.4 L340.3,403.8 L341.4,403.4 Z M371,385.9 L371,385.9 Z M373.7,384.9 L373.7,384.9 Z M374,384.7 L374,384.7 Z M374.1,384.6 L374.1,384.6 Z M373.6,384.4 L373.6,384.4 Z M372.6,384.1 L372.6,384.1 Z M372.6,383.9 L372.6,383.9 Z M372.9,384.1 L372.9,384.1 Z M372.4,383.5 L372.4,383.5 Z M371.2,383.3 L371.2,383.3 Z M374.5,383.5 L374.5,383.5 Z M371.6,383.3 L371.6,383.3 Z M372.6,383.2 L372.6,383.2 Z M372.5,383.2 L372.5,383.2 Z M371.5,383.1 L371.5,383.1 Z M372.4,383 L372.4,383 Z M372.2,382.9 L372.2,382.9 Z M374.8,383 L374.8,383 Z M372.1,382.8 L372.1,382.8 Z M371.6,382.6 L372.4,383.1 L371.6,382.6 Z M371.5,382.6 L371.5,382.6 Z M375,382.6 L375,382.6 Z M376.1,380.6 L376.1,380.6 Z M376.3,380 L376.3,380 Z M377.3,379.4 L377.3,379.4 Z M382.2,375.7 L382.2,375.7 Z M382.2,375.5 L382.2,375.5 Z M382.2,375.4 L382.2,375.4 Z M382.4,374.6 L382.5,375.7 L382.4,374.6 Z M382.2,375.4 L382.2,374.5 L382.2,375.4 Z M382.4,373.8 L382.4,373.8 Z M382.5,373.1 L382.5,373.1 Z M383.9,369.1 L383.9,369.1 Z M382.3,368.7 L382.3,368.7 Z M386.5,368.3 L386.5,368.3 Z M386.6,368.3 L386.6,368.3 Z M387.6,367.5 L387.6,367.5 Z M387.9,367.7 L387.9,367.7 Z M388.3,367.3 L388.3,367.3 Z M383.8,366.9 L386.3,367 L386.5,368.2 L383.6,369.3 L384,367.8 L383.5,369.5 L381.8,369.7 L383.8,366.9 Z M383.9,366.9 L383.9,366.9 Z M383.7,366.7 L383.7,366.7 Z M386.1,366.7 L386.1,366.7 Z M385.4,366.7 L385.4,366.7 Z M384,366.6 L385.5,366.9 L384,366.6 Z M386.8,366.3 L386.8,366.3 Z M389,350.5 L389,350.5 Z M367.7,328.4 L374.9,333.4 L376.3,332.5 L380.8,335.2 L380.7,336.9 L385.8,338.3 L387,339.4 L387.1,343 L388.4,343.1 L389.8,340.6 L391.2,341 L392,344.3 L395.9,346 L396.2,348.6 L388.6,350.6 L382.8,357.7 L385.8,365.8 L382.9,366.9 L381.5,370.4 L382.4,369.1 L387.4,368.3 L381,373.4 L381.7,376.6 L375.5,380.3 L375.7,381.7 L377.5,379.5 L374,384.4 L371.2,382.7 L373.5,384.9 L354.3,392.1 L343.8,399.9 L341.2,403.4 L338.9,402.4 L337.5,403.1 L338.9,404.4 L337.4,405.5 L336.9,404.4 L335,406.2 L333.9,405.5 L334.2,407.7 L331.8,410.7 L327.1,411.4 L323.1,410.1 L321.1,405.6 L320.3,407.6 L317.8,402.4 L315.9,405.7 L314.4,404.3 L314.3,407 L311.3,406 L313.1,409.5 L309.3,412 L307.8,410.8 L305.3,413.8 L306.9,415.9 L305.4,418 L306.2,419.5 L303.1,419.9 L301,418.1 L300.3,420.5 L297.5,422.7 L294.4,416 L292.1,418.8 L291.5,420.8 L292.7,421 L291,423.5 L292.2,424.8 L290.2,428 L285.2,426.5 L276.8,431.8 L272.2,432 L275.1,422.1 L279.6,420.2 L283.7,415.5 L282.4,413.5 L286.3,412.1 L288.3,408.1 L289.6,407.8 L288,403 L288.5,396.6 L285.2,394.8 L286,388.6 L281.7,385.9 L282,383.1 L283.6,381.6 L285.2,383.7 L285.9,382.8 L289.4,383.9 L291.6,387.6 L293.7,386 L296.8,386.8 L296.6,388.9 L299,387.6 L299.1,384.1 L292.7,382.6 L293.5,374.5 L291.3,371.7 L291.8,364.5 L294.1,365.8 L297.4,361.1 L297.7,358.7 L304.2,358.1 L307.5,359.7 L310.5,356 L310.6,353.7 L313.3,354.3 L311.9,351.1 L312.8,348.5 L314.9,348.2 L313.6,347.1 L314.6,344.8 L317,343.4 L315.9,339.3 L317.3,338.6 L316.4,337.8 L317.8,335.5 L325.5,331.9 L326.3,329.8 L325.3,328.4 L331.3,332.6 L347,329.5 L348.1,333.6 L345.5,338.3 L347.7,337.8 L350.5,340 L353.1,336.6 L359.6,338.9 L362.1,337.6 L361.2,340.2 L364.2,340.7 L366.6,335.9 L365.5,334.7 L367,333.3 L365.3,329.6 L366.9,327.6 L367.7,328.4 Z"/>
            <path class="state" data-region="south" data-name="Puducherry" d="M240.9,585.1 L240.9,585.1 Z M238.9,581.7 L241.1,581.8 L241,585.4 L238.1,583.1 L238.9,581.7 Z M237.8,559.3 L239,559.7 L238.7,561.4 L240.8,560.7 L240,563.6 L237.1,562.3 L238.5,561.7 L236.8,559.9 L237.8,559.3 Z M150,556.1 L147.8,558.9 L148.4,560.5 L146.9,557.1 L150,556.1 Z M290.1,456.2 L290.1,456.2 Z M289,455.6 L290.9,455.8 L289,455.6 Z"/>
            <path class="state" data-region="north" data-name="Punjab" d="M160,109.9 L161.3,111.5 L155,115.5 L155.8,117 L154.1,118.9 L160.6,121.7 L166.2,135.9 L168.7,135.6 L170.1,132.9 L171.5,136.4 L175.4,137.6 L175.1,142.5 L179.9,147.1 L176.8,148.1 L180.2,149.6 L181.6,156 L180.6,156.6 L178.1,154.9 L177.3,157.2 L173.9,158.7 L175.7,160 L174.9,162.8 L171.9,162.3 L171.1,160.1 L169.3,162.1 L166.9,161 L167.9,162.2 L166.1,166.1 L167.6,167.4 L163.6,170 L160.3,170.1 L158.1,168.3 L153.9,170.2 L151.4,168.7 L148.4,174 L146.9,174.5 L145.6,171.9 L147.1,170 L146.1,168.1 L145.5,169.3 L144.2,168.8 L144.1,166.4 L142.2,167.7 L138.3,164.7 L135,166.6 L119.8,165.2 L121.4,160.5 L119.5,156.1 L127.8,148.5 L128.5,145.9 L133,142.7 L133.4,141.1 L136.2,140.5 L134.7,139.6 L133.3,140.7 L132.3,139.5 L132.4,136.6 L135.1,132.5 L133.5,131.6 L134.3,130.1 L132.6,126.7 L134.2,123.2 L138.5,121.6 L140.6,119.2 L142.5,120 L147.2,118.7 L149.8,115.5 L149,113.1 L152,113.2 L152.5,114.6 L160.1,108 L160,109.9 Z"/>
            <path class="state" data-region="west" data-name="Rajasthan" d="M119.8,165 L132.6,165.8 L133.3,167.5 L131.5,169.2 L131.6,170.1 L134.3,169.9 L133.6,174.1 L134.5,174.9 L132.8,176.6 L134.2,179.2 L139.1,177.6 L144,181.4 L150.4,180.7 L149.7,183.3 L151.2,186.1 L152.8,186.2 L151.9,188.1 L153.7,194.9 L158.2,198.3 L158,199.4 L161.1,200.3 L164.6,205 L163.3,204.6 L161.4,206.3 L163.4,206.8 L161.2,209.9 L162,211.4 L167.3,211.9 L165.9,208.4 L167.1,207.7 L166.3,207.1 L169.6,207.7 L168.8,206.2 L169.9,205.6 L168.6,204.4 L172.3,205 L172.8,207 L171.9,207.3 L173.7,207.5 L173.7,209 L176.1,208 L175.9,206.4 L179.1,203.7 L181,203.9 L182.3,205.2 L181.1,215.9 L184.7,214.1 L183.8,212.3 L189.1,212.8 L189.9,218.7 L191.8,221.6 L195.5,222.8 L196.7,225.9 L193.2,228.2 L195.8,230 L198.4,229.8 L191.6,233.2 L192.2,235.9 L193.2,233.7 L195.3,234 L198.4,231.7 L203.5,232.3 L203.8,233.4 L205.7,231.3 L208.7,232 L207.3,232.8 L207,234.9 L205.4,234.8 L205.1,237.3 L201.2,237.7 L199.6,240.1 L185.6,247 L180.8,250.2 L177.9,254.2 L174.8,255 L172.5,258.4 L174.2,264.5 L178.4,267.3 L187.2,267.4 L188.8,264.9 L190.4,265.1 L191.2,271.7 L186.5,271.7 L180.1,274 L182,277 L179,278.1 L179.9,279.7 L183.6,280.5 L184.4,283.6 L182.3,286 L181.3,284.2 L179.3,284.4 L179.8,288.7 L181.9,291.6 L181,293.3 L177,292.4 L176.8,289.9 L173.5,292.5 L172.3,291.1 L167.1,291.4 L166.5,288.9 L165.5,294 L161.9,295.6 L162.2,297.6 L158.2,299.3 L156.7,298.2 L156.3,301.4 L154.2,300.5 L151.7,297.9 L152.8,295.1 L154.2,296.3 L156,295.4 L156.6,296.8 L159.3,294.5 L157.5,293.1 L159.2,290.7 L157.2,287.2 L158.5,285.7 L159.6,286.9 L160.9,286.1 L159.4,280.1 L146.8,280.3 L146.1,279.3 L147.5,277.8 L146.6,276.2 L148.6,278.3 L150.9,277.2 L147.7,276.6 L148,274.7 L148.8,276.4 L149.4,273.3 L145.6,273.2 L144.8,276.6 L143.3,277.3 L139.2,274.8 L139.3,278.7 L142.8,279.6 L140.2,281.8 L138.3,278.7 L138.7,281.4 L136.5,284.9 L139.5,285.9 L137.3,289.9 L140.2,290.4 L142.2,295.5 L140.5,298.9 L141.1,304.2 L134.5,307.9 L132.6,310.9 L137.2,313.4 L128.6,316.7 L127,313.9 L124.6,314.1 L124.8,312.2 L121.4,309.8 L119.9,310.7 L118.6,308.3 L114.6,308.1 L115.1,304.4 L112.1,304.5 L112,302.6 L109.1,300.8 L110.3,297.6 L109.3,293.3 L106.7,295.9 L106.2,294 L103.4,292.1 L106.4,288.1 L103.4,287.5 L103.6,285.3 L101.7,285.8 L101.5,288.1 L100.1,289 L96.3,288.2 L95.5,286.1 L92.4,285 L90.8,287.2 L90.4,285.1 L86.5,283.4 L88.6,282.6 L84.7,282.6 L82.4,280.6 L80.2,282.4 L78.8,281.3 L78.5,282.9 L77.3,281.4 L70.9,281.3 L67.1,282.8 L63.4,281.5 L59.9,275.6 L58.9,271 L54.4,265.7 L54.2,258.9 L46.4,258.8 L42.6,253.5 L42.4,250.6 L44.2,246.9 L44.1,240.2 L36.9,239.3 L30.2,234.6 L32.3,226.4 L41,218.1 L43.9,212 L48.1,208.2 L52.1,208 L56.1,214.6 L58.7,215 L66.6,211.9 L74.4,211.3 L79.3,209.3 L80,205.6 L85.1,200.5 L89.2,191.6 L100.5,185.9 L107.2,174.2 L109.7,165.9 L117.7,163.1 L121.3,160.2 L119.8,165 Z"/>
            <path class="state" data-region="northeast" data-name="Sikkim" d="M419.9,206.2 L423.6,208.1 L424.7,210.7 L424,215.6 L422.4,217.9 L425.2,224.1 L423.1,224.9 L421.7,227.3 L418.1,226.2 L415.6,228.5 L408.7,227.3 L407.1,225.5 L408.5,221 L407.7,219.4 L410.9,212 L409.3,209.5 L414.7,208.9 L419.1,205.6 L419.9,206.2 Z"/>
            <path class="state" data-region="south" data-name="Tamil Nadu" d="M194.4,645.4 L194.4,645.4 Z M205.7,633.6 L205.7,633.6 Z M205.9,633.6 L205.9,633.6 Z M205.8,633.1 L205.8,633.1 Z M206,632.9 L206,632.9 Z M205.8,632.7 L205.8,632.7 Z M207.6,628.6 L207.6,628.6 Z M208,627.9 L208,627.9 Z M208.5,626.1 L208.5,626.1 Z M213.4,623.1 L213.4,623.1 Z M214.4,622.8 L214.4,622.8 Z M215.2,622.7 L215.2,622.7 Z M213.3,622.2 L213.3,622.2 Z M217.6,621.8 L217.6,621.8 Z M218.3,621.7 L218.3,621.7 Z M220.2,621.4 L220.2,621.4 Z M222.5,621.1 L221.7,621.2 L222.5,621.1 Z M223.1,621 L223.1,621 Z M225.2,620.6 L225.2,620.6 Z M226.6,620.4 L226.6,620.4 Z M226.3,620.4 L226.3,620.4 Z M228.5,619.8 L228.5,619.8 Z M227.5,619.7 L227.5,619.7 Z M228.2,619.7 L228.2,619.7 Z M230.1,618 L232.7,621.7 L228.1,619.6 L230.1,618 Z M234.5,616.7 L234.5,616.7 Z M234.5,616.7 L234.5,616.7 Z M234.5,616.7 L234.5,616.7 Z M234.5,616.6 L234.5,616.6 Z M234.5,616.6 L234.5,616.6 Z M234.5,616.6 L234.5,616.6 Z M234.5,616.6 L234.5,616.6 Z M234.5,616.6 L234.5,616.6 Z M238.1,596.9 L238.1,596.9 Z M237.9,596.9 L237.9,596.9 Z M237.9,596.8 L237.9,596.8 Z M237.8,596.7 L237.8,596.7 Z M237.7,596.7 L237.7,596.7 Z M236.4,596.6 L236.4,596.6 Z M236.1,596.6 L236.1,596.6 Z M236.3,596.5 L236.3,596.5 Z M236.4,596.5 L236.4,596.5 Z M236.6,596.5 L236.6,596.5 Z M238,596.4 L238,596.4 Z M237.5,596.4 L237.5,596.4 Z M237.8,596.4 L237.8,596.4 Z M236.1,596.4 L236.1,596.4 Z M237.9,596.2 L237.9,596.2 Z M236.6,595.9 L236.6,595.9 Z M236.5,595.7 L236.5,595.7 Z M240.8,576.1 L240.8,576.1 Z M240.6,576.1 L240.6,576.1 Z M243.9,553.8 L243.9,553.8 Z M250.6,527.8 L250.6,527.8 Z M245.6,525.9 L249,527.1 L250.4,529.3 L250.7,527.7 L249.2,542.3 L247.2,549.1 L244.4,551.9 L240.8,560.7 L238.7,561.4 L239,559.7 L236.8,559.9 L238.5,561.7 L237.1,562.3 L240,563.6 L239.1,568.9 L240.8,573.5 L241.1,581.8 L238.6,581.6 L238.1,583.1 L241,585.4 L241.7,596.6 L238.8,597.2 L239.6,596.6 L236.5,595.3 L235,596.4 L238.6,597.2 L234.4,596.5 L235.7,595.9 L234.8,595.6 L229.7,597.5 L228.4,600.1 L229.2,602.4 L223.4,610 L221.7,614.4 L224.4,618.2 L227.6,619 L220.3,619.3 L216.8,621.7 L210.8,623.1 L206.8,627.7 L206.6,630.2 L208.1,630.7 L205.5,632.8 L206,636.2 L204.7,639 L194.3,645.4 L189.5,644.4 L184.9,640.6 L186.3,640.2 L186.8,636.3 L188.4,635.3 L186.2,630.9 L188,628.1 L185.7,624.9 L188.2,622 L188.5,618.8 L191.1,614.3 L190,612.1 L186.1,611.9 L188.4,604 L186.9,601.1 L188.3,600.6 L188.8,598.7 L187.6,595.8 L182.5,598.6 L179.4,596.7 L179.1,589.5 L180.5,589.4 L181,586.3 L175.9,583 L177.1,580.6 L178.8,580.4 L176.8,578.1 L177.5,576.7 L171.9,577.3 L173.7,573.6 L167.6,571.2 L167.3,568.9 L173,566 L174.1,567.9 L179.7,568.7 L181,564.1 L183.1,563.7 L185.3,565.7 L185.1,564.6 L188,563.7 L191.6,564.8 L192.9,560.8 L196.6,560.7 L198.7,557 L197.7,555.6 L192.9,555.2 L192.5,554 L195.4,551.5 L195.1,544.9 L197.9,544.8 L199.8,540.5 L201.8,540.1 L201.6,541.4 L203,541.9 L204.3,540.9 L207.9,542.8 L207.3,544.4 L212.6,545.9 L213.2,543.2 L214.5,544.3 L216.5,539.2 L215.9,537.9 L217.7,536.2 L221.2,535.5 L222.2,537 L222,535.9 L223.3,535.7 L226.8,537.3 L228.2,534.4 L230,535.3 L232.3,533.3 L231.3,530.8 L232.5,530.3 L235.5,532 L237.3,531.2 L238.9,533.1 L239.7,532.5 L238.4,531.4 L242.6,530.1 L244.8,526.8 L243.9,525.9 L245.6,525.9 Z"/>
            <path class="state" data-region="northeast" data-name="Tripura" d="M491.9,284.7 L493.7,287.6 L492.5,290.7 L494.8,291.9 L494.7,299 L492.7,303.6 L491.8,301.8 L489.6,303.9 L487.4,302.1 L487.6,307.5 L483.5,312.3 L484.8,316 L480.4,319.3 L476.3,311.9 L476.4,316.8 L475,316 L474.4,310.1 L471.2,304.9 L472.1,303 L471.1,301.8 L472.4,301.8 L473.6,296.5 L475.5,296.6 L475.4,293.8 L479.9,294.4 L481.4,291.1 L483.3,293 L482.9,290.7 L485,291.1 L486.2,293.1 L486.5,288.8 L490.6,287.7 L491.9,284.7 Z"/>
            <path class="state" data-region="central" data-name="Uttar Pradesh" d="M194.9,155.5 L202,159.1 L199,162.3 L197.3,167.3 L199.2,171.5 L202.4,171 L203.1,174.5 L210.1,169 L211.8,169.5 L215.7,174.1 L222.2,176.4 L217.9,179.5 L220.7,180.7 L221.7,183.1 L226.4,183.6 L226.9,185.9 L231,187.1 L232.1,189.6 L239.5,188.8 L239.7,190.7 L241.1,189.9 L243.4,192.7 L245.3,190.1 L246.5,190.2 L254.6,196.3 L254.3,193.8 L255.7,193.3 L262.7,198.4 L268.7,200.5 L270.9,205.5 L273.5,204.8 L274.2,206.6 L282.4,211.5 L286.2,210.1 L293.9,215.4 L299.2,214.5 L299.7,219.3 L309,220.4 L311.6,223.1 L313.5,221.3 L313,219.8 L317.6,220 L322,222.2 L322,223.3 L323.7,223.2 L323.3,224.6 L325.1,226.3 L324.2,228.3 L325.8,228.2 L326.5,232.7 L330.3,233.3 L330.2,236 L331.5,235.7 L333.9,238.5 L327.1,238.2 L326.4,240.3 L323.4,240.9 L323.4,242.4 L328.9,244.1 L328.7,246.9 L325.7,247 L325.5,248.3 L328.8,252.4 L336.2,254.9 L338.2,258.2 L335.4,259.3 L332.2,257.9 L331.2,259.7 L327.3,258.4 L327,260.2 L323.7,261.9 L322.1,264.6 L311.9,270.2 L312.3,277 L316.1,282.4 L315.2,284.6 L313.1,285.1 L314.3,288.1 L308.9,297.9 L303.8,298.9 L298.2,293.4 L299.4,293.1 L300.3,289.7 L299.1,287.7 L299.2,283.9 L301,284 L300.3,282 L293.5,280.6 L293.1,283 L290.7,282.7 L290.8,281.4 L289.4,281.4 L289.7,279.1 L288.3,279.9 L288.7,278 L283.9,277.9 L282.7,274 L276.7,272.9 L277,270.7 L275.9,269.9 L274,271.2 L274.2,272.5 L269.9,270.5 L268.7,275.6 L267.7,275.1 L267.1,276.6 L266,275.2 L260.4,275.4 L261.9,269.9 L260.9,271.8 L258.3,271.2 L259.8,272.8 L257.8,273 L256.2,270.8 L256.4,272.6 L253.8,272 L254.1,273.2 L253,272.4 L251.5,272.9 L251.8,274 L249.7,273.7 L252.7,270.4 L249.3,264.8 L241,268.9 L241.1,272 L235.2,270.3 L233.7,272.4 L233.3,271.2 L231.8,271.7 L231.5,270.5 L233.7,268.3 L230.9,268.4 L229.7,266.7 L229,268.2 L230.6,268.2 L230.8,269.5 L229.3,268.8 L229.9,271.3 L226.4,271.8 L225.4,270 L224.2,271.1 L224.9,269.2 L223.8,268.1 L223.6,269.9 L221.1,270.6 L221.2,268.6 L223.1,267.9 L222.8,266.5 L221.2,266.6 L220.5,269.2 L219.3,267.7 L221.2,265.7 L223.3,265.9 L221.8,264.4 L222.3,261.9 L220.2,263 L220.4,264.7 L218.3,263.2 L219.9,264.8 L218.5,265.1 L218.9,266.3 L216.8,265.7 L217.7,264.8 L216.7,264.5 L214.1,267.5 L212.1,267.9 L215,268.5 L216,275 L219.3,278.3 L218.6,282.9 L221.3,282.1 L223,285.2 L221.9,285.9 L223.4,286.4 L223.1,288.4 L219.5,292.2 L218.9,290.5 L217,290.8 L213.7,287.5 L211.7,290.1 L210.4,289.4 L210.7,287.7 L207.8,284.5 L208.9,281.5 L206.7,277.3 L210.1,274.2 L210.1,272.2 L212.4,271.4 L209.4,266 L211.9,263.7 L212.1,261.8 L219.8,260.5 L218.6,257.8 L219.9,256 L220.9,256.7 L220.6,255.3 L223.8,250.5 L222.6,249.2 L226.3,245.3 L225.3,244.2 L226.3,242.5 L224.7,242.3 L223.3,239.7 L223.6,237.2 L222.5,237.7 L217.9,234.7 L214.9,235.6 L210.5,233.1 L207.7,233.9 L207.3,232.8 L208.7,232 L207.8,231.3 L205.7,231.3 L203.8,233.4 L203.5,232.3 L198.4,231.7 L191.8,235.4 L191.6,233.2 L198.4,229.8 L193.5,228.8 L196.7,225.9 L195.5,222.8 L191.8,221.6 L189.4,216.9 L189.9,215.1 L188.7,212.6 L194,209.5 L192.6,206.5 L194.1,203 L192.6,202.5 L192.7,199.3 L189.1,196.1 L189.6,192.7 L187,190.8 L187.4,186.3 L185.5,184.1 L186.2,179.1 L184.8,173.3 L186.9,166.2 L188.6,163.5 L191.5,162.2 L194.9,155.5 Z"/>
            <path class="state" data-region="central" data-name="Uttaranchal" d="M227.7,134.8 L232.1,141.8 L233.9,141.7 L235.7,143.8 L238.8,142.4 L241.1,143 L246.2,147.4 L248.6,147.8 L248.5,151.8 L254.8,154.6 L255.9,153.8 L264.8,159 L262.6,159.6 L259.3,164.4 L256.4,165.4 L254.2,169 L251.6,170 L252.4,173.4 L249,176.7 L250.5,179.5 L250.1,182 L249.2,181.6 L249.6,183.3 L247,184.2 L243.8,192.7 L241.1,189.9 L239.7,190.7 L239.5,188.8 L232.1,189.6 L231,187.1 L226.9,185.9 L226.4,183.6 L221.7,183.1 L220.7,180.7 L217.9,179.5 L222.2,176.4 L215.7,174.1 L213,170 L210.1,169 L203.1,174.5 L202.4,171 L199.2,171.5 L197.3,167.3 L199,162.3 L202,159.1 L194.5,155.4 L199.5,152.8 L197.9,151.4 L198.9,150 L197,147.7 L198.2,145.2 L199.1,145.7 L198,143.5 L199.7,143.6 L199.3,141.2 L201.1,139.2 L210.6,136.2 L213,138.1 L219.6,138.1 L222.6,140.3 L223.7,140 L221.9,137.5 L222.2,135.4 L224.6,132.3 L227.7,134.8 Z"/>
            <path class="state" data-region="northeast" data-name="West Bengal" d="M407.2,349.4 L407.2,349.4 Z M416.9,348.8 L417.6,350 L416.9,348.8 Z M410.4,348.7 L410.6,349.7 L410.4,348.7 Z M423.8,348.6 L425.2,349.7 L423.8,348.6 Z M421.6,348 L421.7,349.4 L421.6,348 Z M417.7,347.9 L418.7,348.7 L418,349.6 L417.7,347.9 Z M424.9,347.6 L424.9,347.6 Z M422.5,347.6 L423,349 L422.1,349.3 L422.5,347.6 Z M426.4,347.9 L426.4,347.9 Z M419.7,347.5 L419.7,347.5 Z M418.5,346.8 L419,348.3 L418.5,346.8 Z M418.8,346.7 L418.8,346.7 Z M426.8,346.5 L427.7,348.7 L426.4,347.8 L426.8,346.5 Z M423.2,346.4 L423,347.6 L421.6,346.9 L423.2,346.4 Z M413.1,346.4 L414.1,347.7 L413.2,348.6 L413.1,346.4 Z M416,346.4 L415.8,348.4 L416,346.4 Z M421,346.3 L422.1,347.7 L421,346.3 Z M410.9,346.1 L411.1,348.7 L410.9,346.1 Z M428.3,346.1 L429.1,347.8 L428.2,348.4 L427.3,346.5 L428.3,346.1 Z M426.7,346 L427.3,347.6 L426.7,346 Z M417.9,345.8 L418.8,346.8 L417.8,346.1 L418,348 L417.9,345.8 Z M410.8,346 L410.8,346 Z M424.7,345.6 L425.5,348.1 L424.7,345.6 Z M415.2,345.9 L414.9,348.9 L414.3,346 L415.2,345.9 Z M411.3,345.2 L413.1,347.1 L412.7,349.6 L411.2,348.4 L411.3,345.2 Z M425.6,345.2 L426.8,346.5 L425.6,345.2 Z M414.2,345.2 L414.1,346.9 L414.2,345.2 Z M427.2,345.2 L428.3,346 L427.2,345.2 Z M423.7,345.1 L424,348.3 L423.4,346.4 L422.3,346.6 L423.7,345.1 Z M414.6,345.2 L414.6,345.2 Z M410.9,345.1 L410.9,345.1 Z M412.5,345.2 L412.5,345.2 Z M418.6,344.9 L419.3,346 L418.6,344.9 Z M412.9,346 L412.7,344.9 L412.9,346 Z M417.1,344.8 L417.1,344.8 Z M427.1,344.7 L427.2,346.2 L426.1,345.3 L427.1,344.7 Z M419.2,344.6 L419.2,346.4 L419.2,344.6 Z M412.4,344.6 L412.4,344.6 Z M410.5,344.7 L410.5,344.7 Z M416.1,344.6 L415.6,346.5 L416.1,344.6 Z M421.3,344.2 L422.6,346.1 L422,347.5 L421.3,344.2 Z M410.3,344.2 L410.3,344.2 Z M417.9,344.2 L418.4,345.8 L417.3,346.2 L417.9,344.2 Z M415.4,344.1 L415.4,346.1 L415.4,344.1 Z M427.1,344.1 L427.6,345.3 L427.1,344.1 Z M422,344.5 L422,344.5 Z M423.6,344.3 L422.9,345.5 L423.6,344.3 Z M422.8,345.6 L422.7,343.8 L422.8,345.6 Z M425.4,343.8 L425,345.4 L425.4,343.8 Z M410.5,343.8 L410.5,343.8 Z M418.2,343.7 L418.2,343.7 Z M416.6,343.6 L416,344.3 L416.6,343.6 Z M425.9,343.4 L426.6,343.9 L425.4,345.4 L425.9,343.4 Z M418.8,343.3 L419.3,344.4 L418.8,343.3 Z M417.4,343.2 L417.4,343.2 Z M417.7,343.2 L417.7,343.2 Z M413.5,343.1 L414.5,344.7 L413.2,346.4 L412.1,344.3 L413.5,343.1 Z M424.2,343 L425.4,346 L423.8,344.8 L424.2,343 Z M418.6,342.9 L418.6,342.9 Z M409.6,342.7 L410.3,345.7 L409,348.2 L407.5,347.1 L409.6,342.7 Z M422.8,342.7 L422.9,344.6 L422.8,342.7 Z M426.7,342.3 L427.7,343.6 L426.5,344.9 L426.7,342.3 Z M419.4,342.2 L419.8,344.7 L419.4,342.2 Z M409.6,342.3 L409.6,342.3 Z M423.4,342.2 L423.4,342.2 Z M418.2,342.2 L418,344 L418.2,342.2 Z M415.4,342.1 L415.4,342.1 Z M415.9,342.1 L416.2,344.6 L414.8,343.7 L415.9,342.1 Z M421.4,342 L422.7,343.1 L422.2,344.8 L420.9,343.6 L421.4,342 Z M409,342.3 L409,342.3 Z M417,341.9 L417,341.9 Z M416,342.1 L416,342.1 Z M419.8,341.7 L419.7,342.8 L419.8,341.7 Z M409.5,341.6 L409.5,341.6 Z M423.8,341.8 L426.6,342.9 L425.2,342.7 L424.8,344.1 L423.8,341.8 Z M421.5,341.5 L423.2,342.5 L421.5,341.5 Z M410.1,341.4 L410.1,341.4 Z M421.9,340.4 L423,341.6 L421.7,341.7 L421.9,340.4 Z M422.2,340 L422.2,340 Z M420.2,339.6 L421.3,340 L420.6,341.3 L419.6,340.9 L420.2,339.6 Z M409.7,339.4 L407.7,341.9 L409.7,339.4 Z M423.3,339.6 L425.1,339.7 L425.2,341.5 L422.1,341 L423.3,339.6 Z M421.7,339 L421.7,339 Z M422.3,338.9 L422.3,338.9 Z M425.1,339 L424.1,339.1 L425.1,339 Z M407.4,338.7 L407.4,338.7 Z M427.4,338.9 L428.3,341.5 L427.1,341.1 L427.8,340 L426.6,340.1 L427.4,338.9 Z M419.7,338.9 L419.7,338.9 Z M423.3,338.7 L423.3,338.7 Z M424.5,338.3 L423.8,339.4 L424.5,338.3 Z M420.8,338.2 L420.8,338.2 Z M425.2,338.2 L425.2,338.2 Z M421.5,337.8 L421.5,337.8 Z M423.1,338.1 L422,338.7 L423.1,338.1 Z M423.4,337.3 L424.4,338.2 L423.4,337.3 Z M421.6,337.5 L421.6,337.5 Z M424.4,336.3 L425.4,338 L423.7,337.2 L424.4,336.3 Z M426.1,335.8 L426.8,337.2 L425.6,339.5 L426.4,338.8 L427.4,342.1 L425.3,340.1 L425.9,337.2 L425,336.3 L426.1,335.8 Z M427.2,335.6 L428.1,337.1 L426.7,339.1 L427.2,335.6 Z M420.9,335.4 L422.8,336.3 L420.7,338.2 L421.4,339.9 L419.7,337.7 L420.9,335.4 Z M424,335.8 L424.2,336.8 L421.1,338.6 L424,335.8 Z M406.6,335.2 L406.6,335.2 Z M425.7,335.1 L425.7,336.1 L425.7,335.1 Z M423.3,333.8 L423.7,336.3 L422,335.6 L423.3,333.8 Z M424.1,332 L425.8,333.4 L425.4,335.2 L423.9,333.6 L425.5,336.4 L423.9,335.3 L424.6,334.5 L424.7,335.6 L423.1,335 L424.1,332 Z M426.8,331.6 L429.1,336.6 L428.4,337.2 L426,334.4 L426.8,331.6 Z M405.5,331.3 L405.5,331.3 Z M424.3,331.3 L425.1,332.6 L424.3,331.3 Z M424.4,331 L424.4,331 Z M425.5,330.6 L425.5,330.6 Z M405.3,330.7 L405.3,330.7 Z M405,330.5 L405,330.5 Z M424.3,329.7 L424.3,329.7 Z M422.7,329 L423.8,330.5 L422.7,329 Z M425,328 L425,332 L423.9,328.9 L425,328 Z M425.8,327.6 L425.8,327.6 Z M425.5,327.6 L427.1,330.6 L426.3,332 L425.9,330.8 L425.9,333.2 L425.5,327.6 Z M425.8,326.4 L425.8,326.4 Z M420.5,289.2 L420.5,289.2 Z M409.4,227.6 L415.6,228.5 L418.8,226.1 L423.1,227.3 L424.5,227.9 L424.6,231.4 L425.5,230.4 L426.4,232 L427.6,231.6 L429.8,234.5 L434.8,233.3 L440.2,235.1 L440,236.5 L444.5,236.8 L444.8,242.4 L441.7,245.6 L442,248.5 L440.1,247.3 L439.3,250 L440.4,250.9 L438.4,253 L430.5,249.3 L429,243.5 L426.4,242.1 L425.5,244.1 L428.5,246.7 L424.8,245.9 L424,247.1 L419.4,241.9 L415.6,240.3 L415.2,238.3 L414.5,239.2 L413.6,241.8 L416.6,242.1 L417.5,244.4 L416.1,244.1 L413.9,247.4 L410.4,249.1 L410.6,251.7 L408.5,254.2 L409.2,256.7 L412.3,256.5 L417.8,263.1 L421,263.9 L423.3,262.8 L423.9,266.2 L427.3,267.8 L425.6,270.5 L415.8,269.9 L414.9,275.4 L413.4,277.1 L411.4,275.1 L409.6,275.6 L410.4,277.2 L407,281.5 L413.6,287.7 L421.7,290.1 L420.9,293.6 L422.5,296.5 L418.5,299.2 L418.2,304 L421.9,307.5 L423,307.2 L421.4,312.5 L427,313.4 L424,318 L426.5,321.5 L425.5,323.3 L426.3,324.9 L424.4,325.4 L423.2,324.4 L424,323.5 L423.2,323.9 L426.3,326.6 L423.9,328.9 L424.1,330.5 L422.4,327.7 L422.4,328.7 L420.8,328.5 L420.6,327 L424.6,332.2 L423.4,332 L421.7,335.7 L419.7,335.3 L420.3,332.6 L419.4,337.6 L418.4,335.9 L419.7,339 L418.9,338.6 L419.1,341.9 L417.9,340.6 L418.4,342.1 L416.8,342.7 L418.1,339.2 L416.4,342.3 L416.2,339.7 L415.1,342.5 L414.4,340.7 L414.7,344.4 L414,341.7 L414,343.1 L412.2,342.6 L413.2,343.4 L412.5,345.2 L411.9,344.3 L412.3,345.9 L410.1,342.6 L410.9,336.3 L408.2,335.4 L408.9,333.3 L407.8,335.2 L406.5,334.6 L404.4,330.3 L405.6,334.3 L409.5,335.9 L410.6,337.8 L408,339.7 L406,337.7 L407.9,339.8 L405.3,344.4 L402.5,346.7 L396.2,348.6 L395.5,345.2 L391.8,344.1 L391.2,341 L389.8,340.6 L388.4,343.1 L387.1,343 L386.8,339.1 L380.7,336.9 L380.8,335.3 L384.1,333.5 L381.6,330.7 L381.6,327.4 L379.4,327.4 L378.7,325.2 L374.6,323 L374.9,319.7 L377.1,318.3 L370.3,318.2 L366.9,314.9 L364.4,315.2 L362.6,312.3 L364,309.9 L363.4,307.7 L367.1,307.2 L366.9,305.3 L369,305.6 L369.1,307.7 L372.2,308.9 L375,304.3 L382.2,303 L382.2,299.8 L384,300.2 L384.3,298.8 L389,300.6 L389.1,299 L391.4,299.9 L391.5,298.2 L392.4,298.4 L391.3,295.2 L395.8,296.5 L396.5,293.6 L398.2,294.3 L398,292.7 L400.5,292.7 L399.4,290.8 L402.9,287.2 L402.1,283.4 L404.9,283.1 L404.8,280.3 L403.1,279.3 L406.2,276.5 L402.2,272 L403.9,268.1 L401.9,265.2 L405.2,262.4 L408.3,263.1 L407.2,261.3 L407.8,259 L404.7,257.3 L405,255.5 L402.8,254 L403.6,251.3 L406.1,250.5 L406,248.9 L412.7,244.5 L410.4,241.5 L411.5,240.2 L408.9,240.5 L410.4,233.3 L406.6,227.7 L407.4,225.5 L409.4,227.6 Z"/>
                            </g>
                            <g class="labels-group">
            <text class="state-label" x="525" y="672">AN</text>
            <text class="state-label" x="250" y="527">AP</text>
            <text class="state-label" x="549" y="211">AR</text>
            <text class="state-label" x="445" y="263">AS</text>
            <text class="state-label" x="409" y="240">BR</text>
            <text class="state-label" x="178" y="148">CH</text>
            <text class="state-label" x="283" y="357">CG</text>
            <text class="state-label" x="104" y="379">DA</text>
            <text class="state-label" x="98" y="374">DA</text>
            <text class="state-label" x="186" y="194">DE</text>
            <text class="state-label" x="117" y="486">GA</text>
            <text class="state-label" x="58" y="368">GJ</text>
            <text class="state-label" x="172" y="182">HR</text>
            <text class="state-label" x="195" y="126">HP</text>
            <text class="state-label" x="181" y="89">JA</text>
            <text class="state-label" x="368" y="302">JH</text>
            <text class="state-label" x="136" y="533">KA</text>
            <text class="state-label" x="172" y="613">KL</text>
            <text class="state-label" x="204" y="300">MP</text>
            <text class="state-label" x="111" y="474">MH</text>
            <text class="state-label" x="525" y="279">MN</text>
            <text class="state-label" x="475" y="264">ML</text>
            <text class="state-label" x="502" y="313">MZ</text>
            <text class="state-label" x="537" y="251">NL</text>
            <text class="state-label" x="341" y="404">OD</text>
            <text class="state-label" x="241" y="585">PY</text>
            <text class="state-label" x="151" y="145">PB</text>
            <text class="state-label" x="147" y="254">RJ</text>
            <text class="state-label" x="417" y="217">SK</text>
            <text class="state-label" x="194" y="645">TN</text>
            <text class="state-label" x="483" y="304">TR</text>
            <text class="state-label" x="248" y="239">UP</text>
            <text class="state-label" x="229" y="161">UT</text>
            <text class="state-label" x="407" y="349">WB</text>
                            </g>
                        </svg>`;
    const svgContent = '<svg viewBox="0 0 600 680" class="india-map-svg">' + rawSvg + '</svg>';
    document.querySelectorAll('.injected-svg-container').forEach(container => {
        container.innerHTML = svgContent;
    });
    initIndiaMapHover();
}

function initIndiaMapHover() {
    const mapConfigs = [
        { wrapId: 'climateMap', tipId: 'climateTooltip', fields: ['temp', 'humidity', 'aqi', 'rain'], jsData: climateData },
        { wrapId: 'deforestMap', tipId: 'deforestTooltip', fields: ['cover', 'loss', 'cause', 'trend'], jsData: deforestData },
        { wrapId: 'disasterMap', tipId: 'disasterTooltip', fields: ['risk', 'level', 'alerts', 'zone'], jsData: disasterData }
    ];

    mapConfigs.forEach(cfg => {
        const wrap = document.getElementById(cfg.wrapId);
        let tip = document.getElementById(cfg.tipId);
        if (!wrap || !tip) return;

        const states = wrap.querySelectorAll('.state');
        const nameEl = tip.querySelector('.tt-name');

        states.forEach(state => {
            state.addEventListener('mouseenter', () => {
                const sName = state.dataset.name || '';
                nameEl.textContent = sName;
                
                const dataObj = cfg.jsData[sName] || {};
                
                cfg.fields.forEach(f => {
                    const valEl = tip.querySelector('[data-field="' + f + '"]');
                    if (valEl) valEl.textContent = dataObj[f] || '—';
                });
                tip.classList.add('active');
            });

            state.addEventListener('mousemove', e => {
                const rect = wrap.getBoundingClientRect();
                let x = e.clientX - rect.left + 16;
                let y = e.clientY - rect.top - 10;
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