// Script to download India GeoJSON, simplify paths, and convert to SVG
const https = require('https');
const fs = require('fs');

const GEOJSON_URL = 'https://raw.githubusercontent.com/geohacker/india/master/state/india_state.geojson';

function fetchJSON(url) {
    return new Promise((resolve, reject) => {
        https.get(url, res => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(JSON.parse(data)));
            res.on('error', reject);
        }).on('error', reject);
    });
}

// Simple Douglas-Peucker line simplification
function simplify(points, tolerance) {
    if (points.length <= 2) return points;

    let maxDist = 0, maxIdx = 0;
    const first = points[0], last = points[points.length - 1];

    for (let i = 1; i < points.length - 1; i++) {
        const d = perpendicularDist(points[i], first, last);
        if (d > maxDist) { maxDist = d; maxIdx = i; }
    }

    if (maxDist > tolerance) {
        const left = simplify(points.slice(0, maxIdx + 1), tolerance);
        const right = simplify(points.slice(maxIdx), tolerance);
        return left.slice(0, -1).concat(right);
    }
    return [first, last];
}

function perpendicularDist(pt, lineStart, lineEnd) {
    const dx = lineEnd[0] - lineStart[0];
    const dy = lineEnd[1] - lineStart[1];
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len === 0) return Math.sqrt((pt[0] - lineStart[0]) ** 2 + (pt[1] - lineStart[1]) ** 2);
    return Math.abs(dy * pt[0] - dx * pt[1] + lineEnd[0] * lineStart[1] - lineEnd[1] * lineStart[0]) / len;
}

// Project to SVG coordinates 
function project(lon, lat) {
    const minLon = 68, maxLon = 97.5;
    const minLat = 6.5, maxLat = 37.5;
    const w = 600, h = 680;
    const x = ((lon - minLon) / (maxLon - minLon)) * w;
    const y = h - ((lat - minLat) / (maxLat - minLat)) * h;
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

function ringToPath(ring, tolerance) {
    const simplified = simplify(ring, tolerance);
    return simplified.map((pt, j) => {
        const [x, y] = project(pt[0], pt[1]);
        return (j === 0 ? 'M' : 'L') + x + ',' + y;
    }).join(' ') + ' Z';
}

function getCentroid(coords) {
    let totalX = 0, totalY = 0, count = 0;
    const ring = coords[0];
    ring.forEach(pt => {
        const [x, y] = project(pt[0], pt[1]);
        totalX += x; totalY += y; count++;
    });
    return [Math.round(totalX / count), Math.round(totalY / count)];
}

const regionMap = {
    'Jammu & Kashmir': 'north', 'Himachal Pradesh': 'north', 'Punjab': 'north',
    'Uttarakhand': 'north', 'Haryana': 'north', 'NCT of Delhi': 'north', 'Chandigarh': 'north',
    'Uttar Pradesh': 'central', 'Madhya Pradesh': 'central', 'Chhattisgarh': 'central',
    'Bihar': 'east', 'Jharkhand': 'east', 'Odisha': 'east', 'Orissa': 'east',
    'West Bengal': 'northeast', 'Assam': 'northeast', 'Meghalaya': 'northeast',
    'Tripura': 'northeast', 'Mizoram': 'northeast', 'Manipur': 'northeast',
    'Nagaland': 'northeast', 'Arunachal Pradesh': 'northeast', 'Sikkim': 'northeast',
    'Rajasthan': 'west', 'Gujarat': 'west', 'Maharashtra': 'west', 'Goa': 'west',
    'Daman & Diu': 'west', 'Dadra & Nagar Haveli': 'west',
    'Karnataka': 'south', 'Kerala': 'south', 'Tamil Nadu': 'south',
    'Andhra Pradesh': 'south', 'Telangana': 'south', 'Puducherry': 'south',
};

const shortNames = {
    'Jammu & Kashmir': 'J&K', 'Himachal Pradesh': 'HP', 'Punjab': 'PB',
    'Uttarakhand': 'UK', 'Haryana': 'HR', 'NCT of Delhi': 'DL',
    'Uttar Pradesh': 'UP', 'Rajasthan': 'RJ', 'Bihar': 'BR',
    'West Bengal': 'WB', 'Assam': 'AS', 'Meghalaya': 'ML',
    'Gujarat': 'GJ', 'Madhya Pradesh': 'MP', 'Jharkhand': 'JH',
    'Odisha': 'OD', 'Orissa': 'OD', 'Chhattisgarh': 'CG',
    'Maharashtra': 'MH', 'Telangana': 'TS', 'Andhra Pradesh': 'AP',
    'Karnataka': 'KA', 'Goa': 'GA', 'Kerala': 'KL', 'Tamil Nadu': 'TN',
    'Tripura': 'TR', 'Mizoram': 'MZ', 'Manipur': 'MN',
    'Nagaland': 'NL', 'Arunachal Pradesh': 'AR', 'Sikkim': 'SK',
    'Chandigarh': 'CH', 'Daman & Diu': 'DD', 'Dadra & Nagar Haveli': 'DN',
    'Puducherry': 'PY',
};

const skipStates = new Set(['Andaman & Nicobar', 'Lakshadweep', 'Andaman & Nicobar Island']);

async function main() {
    console.log('Fetching GeoJSON...');
    const geo = await fetchJSON(GEOJSON_URL);
    console.log(`Got ${geo.features.length} features`);

    const TOLERANCE = 0.04; // degree tolerance for simplification
    let paths = '';
    let labels = '';

    geo.features.forEach(f => {
        const name = f.properties.NAME_1 || f.properties.name || f.properties.ST_NM || '';
        if (!name || skipStates.has(name)) return;

        const region = regionMap[name] || 'central';

        let pathD = '';
        if (f.geometry.type === 'Polygon') {
            pathD = f.geometry.coordinates.map(ring => ringToPath(ring, TOLERANCE)).join(' ');
        } else if (f.geometry.type === 'MultiPolygon') {
            pathD = f.geometry.coordinates.map(poly =>
                poly.map(ring => ringToPath(ring, TOLERANCE)).join(' ')
            ).join(' ');
        }
        if (!pathD) return;

        const firstCoords = f.geometry.type === 'Polygon'
            ? f.geometry.coordinates : f.geometry.coordinates[0];
        const [cx, cy] = getCentroid(firstCoords);
        const abbr = shortNames[name] || name.substring(0, 2).toUpperCase();

        paths += `            <path class="state" data-region="${region}" data-name="${name}" d="${pathD}"/>\n`;
        labels += `            <text class="state-label" x="${cx}" y="${cy}">${abbr}</text>\n`;
    });

    const svgInner = `                        <svg viewBox="0 0 600 680" class="india-map-svg">\n                            <g class="states-group">\n${paths}                            </g>\n                            <g class="labels-group">\n${labels}                            </g>\n                        </svg>`;

    fs.writeFileSync('india_svg_snippet.txt', svgInner);
    const size = Buffer.byteLength(svgInner, 'utf8');
    console.log(`Written india_svg_snippet.txt (${(size / 1024).toFixed(1)} KB)`);
}

main().catch(console.error);
