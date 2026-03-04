const fs = require('fs');
let html = fs.readFileSync('prototype1.html', 'utf8');

// Replace everything from <svg viewBox="0 0 600 680" class="india-map-svg"> to </svg>
const regex = /<svg viewBox="0 0 600 680" class="india-map-svg">[\s\S]*?<\/svg>/g;
html = html.replace(regex, '<div class="injected-svg-container"></div>');

// Replace prototype1.js with lean_nimbus.js
html = html.replace('prototype1.js', 'lean_nimbus.js');

fs.writeFileSync('lean_nimbus.html', html, 'utf8');
console.log('Processed prototype1.html to lean_nimbus.html. Result size:', html.length);
