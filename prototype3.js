/* ============================================
   NIMBUS — Prototype 3
   Leaflet Maps + Interactive Dashboard
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initDrawer();
    initModal();
    initViewSwitcher();
    animateCounters();
});

// GeoJSON URL for India states
const INDIA_GEOJSON_URL = 'https://gist.githubusercontent.com/jbrobst/56c13bbbf9d97d187fea01ca62ea5112/raw/e388c4cae20aa53cb5090210a42ebb9b765c0a36/india_states.geojson';

let geoJsonCache = null;
const mapInstances = {};

// ============================================
//   COMPREHENSIVE STATE DATA
// ============================================

const climateData = {
    "Andaman and Nicobar Islands": { temp: "28°C", humidity: "82%", aqi: "32 (Good)", rain: "2,800 mm/yr" },
    "Andhra Pradesh": { temp: "33°C", humidity: "65%", aqi: "89 (Moderate)", rain: "940 mm/yr" },
    "Arunachal Pradesh": { temp: "18°C", humidity: "78%", aqi: "28 (Good)", rain: "2,780 mm/yr" },
    "Assam": { temp: "26°C", humidity: "80%", aqi: "72 (Moderate)", rain: "2,818 mm/yr" },
    "Bihar": { temp: "30°C", humidity: "68%", aqi: "158 (Unhealthy)", rain: "1,200 mm/yr" },
    "Chandigarh": { temp: "29°C", humidity: "55%", aqi: "135 (Unhealthy)", rain: "1,100 mm/yr" },
    "Chhattisgarh": { temp: "31°C", humidity: "60%", aqi: "95 (Moderate)", rain: "1,292 mm/yr" },
    "Dadra and Nagar Haveli and Daman and Diu": { temp: "30°C", humidity: "75%", aqi: "78 (Moderate)", rain: "1,900 mm/yr" },
    "Delhi": { temp: "32°C", humidity: "48%", aqi: "224 (Very Unhealthy)", rain: "797 mm/yr" },
    "Goa": { temp: "30°C", humidity: "78%", aqi: "42 (Good)", rain: "2,932 mm/yr" },
    "Gujarat": { temp: "33°C", humidity: "55%", aqi: "110 (Unhealthy)", rain: "820 mm/yr" },
    "Haryana": { temp: "31°C", humidity: "50%", aqi: "172 (Unhealthy)", rain: "560 mm/yr" },
    "Himachal Pradesh": { temp: "20°C", humidity: "65%", aqi: "45 (Good)", rain: "1,251 mm/yr" },
    "Jammu and Kashmir": { temp: "16°C", humidity: "60%", aqi: "52 (Moderate)", rain: "1,011 mm/yr" },
    "Jharkhand": { temp: "30°C", humidity: "62%", aqi: "142 (Unhealthy)", rain: "1,300 mm/yr" },
    "Karnataka": { temp: "29°C", humidity: "68%", aqi: "82 (Moderate)", rain: "1,248 mm/yr" },
    "Kerala": { temp: "28°C", humidity: "82%", aqi: "48 (Good)", rain: "3,055 mm/yr" },
    "Ladakh": { temp: "8°C", humidity: "30%", aqi: "22 (Good)", rain: "102 mm/yr" },
    "Lakshadweep": { temp: "29°C", humidity: "80%", aqi: "25 (Good)", rain: "1,600 mm/yr" },
    "Madhya Pradesh": { temp: "32°C", humidity: "52%", aqi: "120 (Unhealthy)", rain: "1,160 mm/yr" },
    "Maharashtra": { temp: "31°C", humidity: "65%", aqi: "105 (Unhealthy)", rain: "1,083 mm/yr" },
    "Manipur": { temp: "22°C", humidity: "76%", aqi: "35 (Good)", rain: "1,467 mm/yr" },
    "Meghalaya": { temp: "21°C", humidity: "82%", aqi: "30 (Good)", rain: "6,250 mm/yr" },
    "Mizoram": { temp: "23°C", humidity: "78%", aqi: "28 (Good)", rain: "1,857 mm/yr" },
    "Nagaland": { temp: "21°C", humidity: "75%", aqi: "32 (Good)", rain: "1,800 mm/yr" },
    "Odisha": { temp: "31°C", humidity: "72%", aqi: "98 (Moderate)", rain: "1,451 mm/yr" },
    "Puducherry": { temp: "30°C", humidity: "78%", aqi: "68 (Moderate)", rain: "1,254 mm/yr" },
    "Punjab": { temp: "30°C", humidity: "55%", aqi: "165 (Unhealthy)", rain: "649 mm/yr" },
    "Rajasthan": { temp: "35°C", humidity: "35%", aqi: "128 (Unhealthy)", rain: "313 mm/yr" },
    "Sikkim": { temp: "15°C", humidity: "80%", aqi: "25 (Good)", rain: "2,739 mm/yr" },
    "Tamil Nadu": { temp: "32°C", humidity: "72%", aqi: "75 (Moderate)", rain: "998 mm/yr" },
    "Telangana": { temp: "33°C", humidity: "58%", aqi: "105 (Unhealthy)", rain: "906 mm/yr" },
    "Tripura": { temp: "27°C", humidity: "78%", aqi: "45 (Good)", rain: "2,092 mm/yr" },
    "Uttar Pradesh": { temp: "31°C", humidity: "55%", aqi: "195 (Very Unhealthy)", rain: "990 mm/yr" },
    "Uttarakhand": { temp: "22°C", humidity: "62%", aqi: "68 (Moderate)", rain: "1,495 mm/yr" },
    "West Bengal": { temp: "30°C", humidity: "75%", aqi: "135 (Unhealthy)", rain: "1,750 mm/yr" },
};

const deforestData = {
    "Andaman and Nicobar Islands": { cover: "81%", loss: "0.002M ha", cause: "Coastal erosion", trend: "→ Stable" },
    "Andhra Pradesh": { cover: "29%", loss: "0.04M ha", cause: "Mining", trend: "→ Stable" },
    "Arunachal Pradesh": { cover: "79%", loss: "0.08M ha", cause: "Logging", trend: "↑ Declining" },
    "Assam": { cover: "35%", loss: "0.08M ha", cause: "Shifting cultivation", trend: "↑ Critical" },
    "Bihar": { cover: "12%", loss: "0.03M ha", cause: "Agriculture", trend: "↑ Declining" },
    "Chandigarh": { cover: "21%", loss: "Negligible", cause: "Urbanization", trend: "→ Stable" },
    "Chhattisgarh": { cover: "44%", loss: "0.10M ha", cause: "Mining", trend: "↑ Declining" },
    "Dadra and Nagar Haveli and Daman and Diu": { cover: "42%", loss: "Negligible", cause: "Industrial", trend: "→ Stable" },
    "Delhi": { cover: "13%", loss: "Negligible", cause: "Urbanization", trend: "↑ Declining" },
    "Goa": { cover: "60%", loss: "0.002M ha", cause: "Tourism, Mining", trend: "→ Stable" },
    "Gujarat": { cover: "11%", loss: "0.02M ha", cause: "Industrial", trend: "→ Stable" },
    "Haryana": { cover: "7%", loss: "0.01M ha", cause: "Urbanization", trend: "↑ Declining" },
    "Himachal Pradesh": { cover: "66%", loss: "0.01M ha", cause: "Forest fires", trend: "↓ Improving" },
    "Jammu and Kashmir": { cover: "52%", loss: "0.03M ha", cause: "Encroachment", trend: "→ Stable" },
    "Jharkhand": { cover: "33%", loss: "0.08M ha", cause: "Mining, Industry", trend: "↑ Declining" },
    "Karnataka": { cover: "38%", loss: "0.05M ha", cause: "Encroachment", trend: "→ Stable" },
    "Kerala": { cover: "54%", loss: "0.01M ha", cause: "Encroachment", trend: "↓ Improving" },
    "Ladakh": { cover: "4%", loss: "Negligible", cause: "Sparse vegetation", trend: "→ Stable" },
    "Lakshadweep": { cover: "78%", loss: "Negligible", cause: "N/A", trend: "→ Stable" },
    "Madhya Pradesh": { cover: "30%", loss: "0.12M ha", cause: "Mining, Encroach.", trend: "↑ Declining" },
    "Maharashtra": { cover: "21%", loss: "0.08M ha", cause: "Agriculture", trend: "→ Stable" },
    "Manipur": { cover: "75%", loss: "0.04M ha", cause: "Shifting cultivation", trend: "↑ Declining" },
    "Meghalaya": { cover: "76%", loss: "0.05M ha", cause: "Shifting cultivation", trend: "↑ Declining" },
    "Mizoram": { cover: "86%", loss: "0.06M ha", cause: "Shifting cultivation", trend: "↑ Declining" },
    "Nagaland": { cover: "75%", loss: "0.05M ha", cause: "Shifting cultivation", trend: "↑ Declining" },
    "Odisha": { cover: "37%", loss: "0.06M ha", cause: "Mining, Industry", trend: "→ Stable" },
    "Puducherry": { cover: "9%", loss: "Negligible", cause: "Urban expansion", trend: "→ Stable" },
    "Punjab": { cover: "6%", loss: "0.03M ha", cause: "Agriculture", trend: "↑ Declining" },
    "Rajasthan": { cover: "8%", loss: "0.02M ha", cause: "Desertification", trend: "→ Stable" },
    "Sikkim": { cover: "47%", loss: "0.01M ha", cause: "Landslides", trend: "→ Stable" },
    "Tamil Nadu": { cover: "26%", loss: "0.03M ha", cause: "Quarrying", trend: "→ Stable" },
    "Telangana": { cover: "24%", loss: "0.04M ha", cause: "Mining", trend: "↑ Declining" },
    "Tripura": { cover: "74%", loss: "0.02M ha", cause: "Shifting cultivation", trend: "→ Stable" },
    "Uttar Pradesh": { cover: "9%", loss: "0.05M ha", cause: "Agriculture", trend: "↑ Declining" },
    "Uttarakhand": { cover: "45%", loss: "0.01M ha", cause: "Forest fires", trend: "→ Stable" },
    "West Bengal": { cover: "19%", loss: "0.04M ha", cause: "Urbanization", trend: "↑ Declining" },
};

const disasterData = {
    "Andaman and Nicobar Islands": { risk: "Cyclone, Tsunami", level: "High", alerts: "1 Active", zone: "Seismic V" },
    "Andhra Pradesh": { risk: "Cyclone, Flood", level: "High", alerts: "2 Active", zone: "Seismic II-III" },
    "Arunachal Pradesh": { risk: "Earthquake, Landslide", level: "Very High", alerts: "1 Active", zone: "Seismic V" },
    "Assam": { risk: "Flood, Earthquake", level: "Very High", alerts: "3 Active", zone: "Seismic V" },
    "Bihar": { risk: "Flood", level: "Very High", alerts: "2 Active", zone: "Seismic IV-V" },
    "Chandigarh": { risk: "Earthquake", level: "Moderate", alerts: "0", zone: "Seismic IV" },
    "Chhattisgarh": { risk: "Flood, Drought", level: "Moderate", alerts: "1 Active", zone: "Seismic II" },
    "Dadra and Nagar Haveli and Daman and Diu": { risk: "Cyclone", level: "Moderate", alerts: "0", zone: "Seismic III" },
    "Delhi": { risk: "Earthquake, Flood", level: "High", alerts: "1 Active", zone: "Seismic IV" },
    "Goa": { risk: "Flood, Cyclone", level: "Moderate", alerts: "0", zone: "Seismic III" },
    "Gujarat": { risk: "Earthquake, Cyclone", level: "Very High", alerts: "1 Active", zone: "Seismic III-V" },
    "Haryana": { risk: "Flood, Drought", level: "Moderate", alerts: "0", zone: "Seismic IV" },
    "Himachal Pradesh": { risk: "Earthquake, Landslide", level: "Very High", alerts: "2 Active", zone: "Seismic IV-V" },
    "Jammu and Kashmir": { risk: "Earthquake, Avalanche", level: "Very High", alerts: "2 Active", zone: "Seismic IV-V" },
    "Jharkhand": { risk: "Flood, Drought", level: "Moderate", alerts: "0", zone: "Seismic II-III" },
    "Karnataka": { risk: "Flood, Drought", level: "Moderate", alerts: "1 Active", zone: "Seismic II-III" },
    "Kerala": { risk: "Flood, Landslide", level: "High", alerts: "2 Active", zone: "Seismic III" },
    "Ladakh": { risk: "Earthquake, Avalanche", level: "Very High", alerts: "1 Active", zone: "Seismic V" },
    "Lakshadweep": { risk: "Cyclone, Tsunami", level: "High", alerts: "0", zone: "Seismic I" },
    "Madhya Pradesh": { risk: "Drought, Flood", level: "Moderate", alerts: "0", zone: "Seismic II-III" },
    "Maharashtra": { risk: "Flood, Cyclone", level: "High", alerts: "1 Active", zone: "Seismic III" },
    "Manipur": { risk: "Earthquake, Landslide", level: "Very High", alerts: "1 Active", zone: "Seismic V" },
    "Meghalaya": { risk: "Earthquake, Flood", level: "High", alerts: "0", zone: "Seismic V" },
    "Mizoram": { risk: "Earthquake, Landslide", level: "Very High", alerts: "0", zone: "Seismic V" },
    "Nagaland": { risk: "Earthquake, Landslide", level: "High", alerts: "0", zone: "Seismic V" },
    "Odisha": { risk: "Cyclone, Flood", level: "Very High", alerts: "2 Active", zone: "Seismic II-III" },
    "Puducherry": { risk: "Cyclone, Flood", level: "Moderate", alerts: "0", zone: "Seismic II" },
    "Punjab": { risk: "Flood", level: "Moderate", alerts: "0", zone: "Seismic IV" },
    "Rajasthan": { risk: "Drought, Earthquake", level: "Moderate", alerts: "0", zone: "Seismic II-III" },
    "Sikkim": { risk: "Earthquake, Landslide", level: "Very High", alerts: "1 Active", zone: "Seismic IV" },
    "Tamil Nadu": { risk: "Cyclone, Flood", level: "High", alerts: "1 Active", zone: "Seismic II-III" },
    "Telangana": { risk: "Flood, Drought", level: "Moderate", alerts: "0", zone: "Seismic II" },
    "Tripura": { risk: "Earthquake, Flood", level: "High", alerts: "0", zone: "Seismic V" },
    "Uttar Pradesh": { risk: "Flood, Earthquake", level: "High", alerts: "1 Active", zone: "Seismic II-IV" },
    "Uttarakhand": { risk: "Earthquake, Landslide", level: "Very High", alerts: "2 Active", zone: "Seismic IV-V" },
    "West Bengal": { risk: "Cyclone, Flood", level: "High", alerts: "1 Active", zone: "Seismic III-IV" },
};

// Color functions
function getClimateColor(stateName) {
    const d = climateData[stateName];
    if (!d) return '#1a2744';
    const aqi = parseInt(d.aqi);
    if (aqi > 150) return '#c62828';
    if (aqi > 100) return '#e65100';
    if (aqi > 75) return '#f9a825';
    if (aqi > 50) return '#2e7d32';
    return '#1b5e20';
}

function getDeforestColor(stateName) {
    const d = deforestData[stateName];
    if (!d) return '#1a2744';
    const cover = parseInt(d.cover);
    if (cover > 60) return '#1b5e20';
    if (cover > 40) return '#2e7d32';
    if (cover > 25) return '#558b2f';
    if (cover > 15) return '#f9a825';
    return '#c62828';
}

function getDisasterColor(stateName) {
    const d = disasterData[stateName];
    if (!d) return '#1a2744';
    const level = d.level;
    if (level === 'Very High') return '#b71c1c';
    if (level === 'High') return '#e65100';
    if (level === 'Moderate') return '#f9a825';
    return '#2e7d32';
}

// ============================================
//   MAP INITIALIZATION
// ============================================

async function fetchGeoJson() {
    if (geoJsonCache) return geoJsonCache;
    try {
        const response = await fetch(INDIA_GEOJSON_URL);
        geoJsonCache = await response.json();
        return geoJsonCache;
    } catch (err) {
        console.error('Failed to load India GeoJSON:', err);
        return null;
    }
}

function findStateData(featureName, dataObj) {
    // Try direct match first
    if (dataObj[featureName]) return dataObj[featureName];

    // Try fuzzy matching
    const lower = featureName.toLowerCase();
    for (const key of Object.keys(dataObj)) {
        if (key.toLowerCase() === lower) return dataObj[key];
        if (lower.includes(key.toLowerCase().split(' ')[0]) || key.toLowerCase().includes(lower.split(' ')[0])) {
            return dataObj[key];
        }
    }

    // Common name mappings
    const aliases = {
        'nct of delhi': 'Delhi',
        'nct': 'Delhi',
        'orissa': 'Odisha',
        'uttaranchal': 'Uttarakhand',
        'pondicherry': 'Puducherry',
        'andaman & nicobar': 'Andaman and Nicobar Islands',
        'andaman & nicobar island': 'Andaman and Nicobar Islands',
        'dadra & nagar haveli': 'Dadra and Nagar Haveli and Daman and Diu',
        'daman & diu': 'Dadra and Nagar Haveli and Daman and Diu',
        'jammu & kashmir': 'Jammu and Kashmir',
    };

    for (const [alias, canonical] of Object.entries(aliases)) {
        if (lower.includes(alias)) return dataObj[canonical];
    }

    return null;
}

function buildTooltipHTML(stateName, dataObj, fields) {
    const data = findStateData(stateName, dataObj);
    if (!data) {
        return `<span class="tt-name">${stateName}</span><div class="tt-row"><span class="tt-label">No data available</span></div>`;
    }

    const iconMap = {
        temp: 'thermostat', humidity: 'water_drop', aqi: 'air', rain: 'grain',
        cover: 'eco', loss: 'trending_down', cause: 'local_fire_department', trend: 'show_chart',
        risk: 'warning', level: 'speed', alerts: 'notification_important', zone: 'layers'
    };

    const labelMap = {
        temp: 'Temp', humidity: 'Humidity', aqi: 'AQI', rain: 'Rainfall',
        cover: 'Forest Cover', loss: 'Loss', cause: 'Primary Cause', trend: 'Trend',
        risk: 'Risk Type', level: 'Risk Level', alerts: 'Alerts', zone: 'Seismic Zone'
    };

    let rows = fields.map(f =>
        `<div class="tt-row"><span class="material-icons">${iconMap[f] || 'info'}</span><span class="tt-label">${labelMap[f] || f}:</span><span class="tt-val">${data[f] || '—'}</span></div>`
    ).join('');

    return `<span class="tt-name">${stateName}</span>${rows}`;
}

async function initMap(containerId, dataObj, colorFn, fields) {
    if (mapInstances[containerId]) {
        mapInstances[containerId].invalidateSize();
        return;
    }

    const container = document.getElementById(containerId);
    if (!container) return;

    // Create map
    const map = L.map(containerId, {
        center: [22.5, 82],
        zoom: 4.5,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false,
        doubleClickZoom: false,
        touchZoom: true,
        dragging: true,
        minZoom: 4,
        maxZoom: 7,
    });

    // Dark tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
    }).addTo(map);

    mapInstances[containerId] = map;

    // Load GeoJSON
    const geojson = await fetchGeoJson();
    if (!geojson) {
        container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:rgba(255,255,255,0.5);font-size:0.9rem;">Unable to load map data</div>';
        return;
    }

    // Add GeoJSON layer
    L.geoJSON(geojson, {
        style: function (feature) {
            const name = feature.properties.ST_NM || feature.properties.NAME_1 || feature.properties.name || '';
            return {
                fillColor: colorFn(name),
                weight: 1.5,
                opacity: 0.8,
                color: 'rgba(130, 177, 255, 0.3)',
                fillOpacity: 0.65,
            };
        },
        onEachFeature: function (feature, layer) {
            const name = feature.properties.ST_NM || feature.properties.NAME_1 || feature.properties.name || 'Unknown';

            // Tooltip
            const tooltipContent = buildTooltipHTML(name, dataObj, fields);
            layer.bindTooltip(tooltipContent, {
                sticky: true,
                direction: 'auto',
                className: 'map-custom-tooltip',
                offset: [15, 0],
            });

            // Hover effects
            layer.on({
                mouseover: function (e) {
                    const l = e.target;
                    l.setStyle({
                        weight: 2.5,
                        color: 'rgba(130, 177, 255, 0.8)',
                        fillOpacity: 0.85,
                    });
                    l.bringToFront();
                },
                mouseout: function (e) {
                    const l = e.target;
                    l.setStyle({
                        weight: 1.5,
                        color: 'rgba(130, 177, 255, 0.3)',
                        fillOpacity: 0.65,
                    });
                },
            });
        }
    }).addTo(map);

    // Fit map to India bounds
    setTimeout(() => map.invalidateSize(), 100);
}

// ============================================
//   VIEW SWITCHER
// ============================================
function initViewSwitcher() {
    const views = document.querySelectorAll('.view');

    function switchView(viewName) {
        views.forEach(v => v.classList.remove('active'));
        const target = document.getElementById('view-' + viewName);
        if (target) target.classList.add('active');

        // Update drawer
        document.querySelectorAll('.drawer-link[data-view]').forEach(link => {
            link.classList.toggle('active', link.dataset.view === viewName);
        });

        // Close drawer
        document.getElementById('sideDrawer').classList.remove('open');
        document.getElementById('drawerOverlay').classList.remove('visible');

        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Init maps when their view is shown
        setTimeout(() => {
            if (viewName === 'weather') {
                initMap('climateMap', climateData, getClimateColor, ['temp', 'humidity', 'aqi', 'rain']);
            } else if (viewName === 'deforestation') {
                initMap('deforestMap', deforestData, getDeforestColor, ['cover', 'loss', 'cause', 'trend']);
            } else if (viewName === 'disaster') {
                initMap('disasterMap', disasterData, getDisasterColor, ['risk', 'level', 'alerts', 'zone']);
            }
        }, 300);
    }

    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-view]');
        if (trigger) {
            e.preventDefault();
            switchView(trigger.dataset.view);
        }
    });
}

// ============================================
//   SIDE DRAWER
// ============================================
function initDrawer() {
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('sideDrawer');
    const overlay = document.getElementById('drawerOverlay');
    const close = document.getElementById('drawerClose');

    function openDrawer() { drawer.classList.add('open'); overlay.classList.add('visible'); }
    function closeDrawer() { drawer.classList.remove('open'); overlay.classList.remove('visible'); }

    toggle.addEventListener('click', openDrawer);
    close.addEventListener('click', closeDrawer);
    overlay.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });
}

// ============================================
//   ADD PROFILE MODAL
// ============================================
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
            window.location.href = `profile.html?location=${encodeURIComponent(location)}`;
        } else {
            const group = locationInput.closest('.input-group');
            group.style.borderColor = 'var(--accent-red)';
            group.style.animation = 'shake 0.4s ease';
            setTimeout(() => { group.style.borderColor = ''; group.style.animation = ''; }, 500);
        }
    }

    addProfileBtn.addEventListener('click', openModal);
    modalClose.addEventListener('click', closeModal);
    modalCancel.addEventListener('click', closeModal);
    modalEnter.addEventListener('click', handleEnter);
    locationInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleEnter(); });
    modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('visible')) closeModal();
    });
}

// ============================================
//   ANIMATED COUNTERS
// ============================================
function animateCounters() {
    const counters = [
        { el: document.getElementById('statSatellites'), target: 7560, suffix: '', format: true },
        { el: document.getElementById('statDebris'), target: 36860, suffix: '+', format: true },
        { el: document.getElementById('statCountries'), target: 195, suffix: '', format: false },
    ];

    counters.forEach(({ el, target, suffix, format }) => {
        if (!el) return;
        let current = 0;
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        const interval = duration / steps;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            const val = Math.floor(current);
            el.textContent = (format ? val.toLocaleString() : val) + suffix;
        }, interval);
    });
}

// Shake animation injected
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-6px); }
        40% { transform: translateX(6px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
    }
`;
document.head.appendChild(shakeStyle);
