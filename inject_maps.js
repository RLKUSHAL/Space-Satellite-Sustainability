// This script reads the generated india_svg_snippet.txt and replaces
// the old SVG maps in prototype1.html with the accurate ones.
// It creates 3 copies of the SVG (climate, deforestation, disaster)
// with appropriate data attributes for each.

const fs = require('fs');
const path = require('path');

const dir = __dirname;
const htmlPath = path.join(dir, 'prototype1.html');
const svgPath = path.join(dir, 'india_svg_snippet.txt');

let html = fs.readFileSync(htmlPath, 'utf8');
const svgContent = fs.readFileSync(svgPath, 'utf8');

// Deforestation data per state
const deforestData = {
    'Jammu & Kashmir': { cover: '56%', loss: '0.02M ha', cause: 'Grazing', trend: '↓ Stable' },
    'Himachal Pradesh': { cover: '66%', loss: '0.01M ha', cause: 'Forest fires', trend: '↓ Stable' },
    'Punjab': { cover: '6%', loss: '0.03M ha', cause: 'Agriculture', trend: '↑ Declining' },
    'Uttarakhand': { cover: '71%', loss: '0.04M ha', cause: 'Forest fires, Mining', trend: '↑ Declining' },
    'Haryana': { cover: '7%', loss: '0.01M ha', cause: 'Urbanization', trend: '↑ Declining' },
    'NCT of Delhi': { cover: '2%', loss: '0.001M ha', cause: 'Urbanization', trend: '↑ Declining' },
    'Uttar Pradesh': { cover: '9%', loss: '0.05M ha', cause: 'Agriculture', trend: '↑ Declining' },
    'Rajasthan': { cover: '8%', loss: '0.02M ha', cause: 'Desertification', trend: '→ Stable' },
    'Bihar': { cover: '12%', loss: '0.03M ha', cause: 'Agriculture', trend: '↑ Declining' },
    'West Bengal': { cover: '19%', loss: '0.04M ha', cause: 'Agriculture', trend: '→ Stable' },
    'Assam': { cover: '35%', loss: '0.08M ha', cause: 'Shifting cultivation', trend: '↑ Critical' },
    'Meghalaya': { cover: '76%', loss: '0.05M ha', cause: 'Shifting cultivation', trend: '↑ Declining' },
    'Gujarat': { cover: '11%', loss: '0.02M ha', cause: 'Industrial, Mining', trend: '→ Stable' },
    'Madhya Pradesh': { cover: '30%', loss: '0.12M ha', cause: 'Mining, Encroachment', trend: '↑ Declining' },
    'Jharkhand': { cover: '33%', loss: '0.08M ha', cause: 'Mining, Industry', trend: '↑ Declining' },
    'Odisha': { cover: '37%', loss: '0.06M ha', cause: 'Mining, Industry', trend: '→ Stable' },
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

// Disaster data per state
const disasterData = {
    'Jammu & Kashmir': { risk: 'Earthquake, Landslide', level: 'High', alerts: '2', zone: 'Seismic V' },
    'Himachal Pradesh': { risk: 'Landslide, Flash Flood', level: 'High', alerts: '1', zone: 'Seismic V' },
    'Punjab': { risk: 'Flood', level: 'Moderate', alerts: '0', zone: 'Seismic IV' },
    'Uttarakhand': { risk: 'Flash Flood, GLOF', level: 'Very High', alerts: '3', zone: 'Seismic V' },
    'Haryana': { risk: 'Heat Wave, Flood', level: 'Moderate', alerts: '1', zone: 'Seismic IV' },
    'NCT of Delhi': { risk: 'Heat Wave, Flood, AQI', level: 'High', alerts: '2', zone: 'Seismic IV' },
    'Uttar Pradesh': { risk: 'Flood, Heat Wave', level: 'High', alerts: '2', zone: 'Seismic III-IV' },
    'Rajasthan': { risk: 'Drought, Heat Wave', level: 'Moderate', alerts: '1', zone: 'Seismic II-III' },
    'Bihar': { risk: 'Flood, Earthquake', level: 'Very High', alerts: '4', zone: 'Seismic IV-V' },
    'West Bengal': { risk: 'Cyclone, Flood', level: 'High', alerts: '2', zone: 'Seismic III-IV' },
    'Assam': { risk: 'Earthquake, Flood', level: 'Very High', alerts: '3', zone: 'Seismic V' },
    'Meghalaya': { risk: 'Earthquake, Flood', level: 'High', alerts: '1', zone: 'Seismic V' },
    'Gujarat': { risk: 'Cyclone, Earthquake', level: 'High', alerts: '1', zone: 'Seismic III-V' },
    'Madhya Pradesh': { risk: 'Flood, Heat Wave', level: 'Moderate', alerts: '1', zone: 'Seismic II-III' },
    'Jharkhand': { risk: 'Flood, Drought', level: 'High', alerts: '1', zone: 'Seismic III' },
    'Odisha': { risk: 'Cyclone, Flood', level: 'Very High', alerts: '3', zone: 'Seismic II-III' },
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

// Function to add data attributes to SVG paths for a specific dashboard
function addDashData(svg, dataMap, fields) {
    let result = svg;
    Object.entries(dataMap).forEach(([stateName, data]) => {
        const escName = stateName.replace(/&/g, '&amp;');
        const searchStr = `data-name="${escName}"`;
        if (!result.includes(searchStr)) return;

        let attrs = fields.map(f => `data-${f}="${data[f] || '--'}"`).join(' ');
        result = result.replace(
            new RegExp(`data-name="${escName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g'),
            `data-name="${escName}" ${attrs}`
        );
    });
    return result;
}

// Create deforestation SVG
let deforestSvg = svgContent
    .replace(/data-temp="[^"]*"/g, '')
    .replace(/data-humidity="[^"]*"/g, '')
    .replace(/data-aqi="[^"]*"/g, '')
    .replace(/data-rain="[^"]*"/g, '');
deforestSvg = addDashData(deforestSvg, deforestData, ['cover', 'loss', 'cause', 'trend']);

// Create disaster SVG
let disasterSvg = svgContent
    .replace(/data-temp="[^"]*"/g, '')
    .replace(/data-humidity="[^"]*"/g, '')
    .replace(/data-aqi="[^"]*"/g, '')
    .replace(/data-rain="[^"]*"/g, '');
disasterSvg = addDashData(disasterSvg, disasterData, ['risk', 'level', 'alerts', 'zone']);

// Replace the old SVGs in HTML
// Climate map
const climateMapRegex = /<div class="india-map-wrap" id="climateMap">[\s\S]*?<svg[\s\S]*?<\/svg>/;
html = html.replace(climateMapRegex, `<div class="india-map-wrap" id="climateMap">\n${svgContent}`);

// Deforestation map
const deforestMapRegex = /<div class="india-map-wrap" id="deforestMap">[\s\S]*?<svg[\s\S]*?<\/svg>/;
html = html.replace(deforestMapRegex, `<div class="india-map-wrap" id="deforestMap">\n${deforestSvg}`);

// Disaster map
const disasterMapRegex = /<div class="india-map-wrap" id="disasterMap">[\s\S]*?<svg[\s\S]*?<\/svg>/;
html = html.replace(disasterMapRegex, `<div class="india-map-wrap" id="disasterMap">\n${disasterSvg}`);

fs.writeFileSync(htmlPath, html);
console.log('Updated prototype1.html with accurate India maps!');
console.log(`File size: ${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} KB`);
