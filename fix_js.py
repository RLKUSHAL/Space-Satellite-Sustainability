import re

try:
    with open('lean_nimbus.js', 'r', encoding='utf-8', errors='ignore') as f:
        js = f.read()
        
    climateDataStr = '''const climateData = {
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
};'''
    pattern = re.compile(r'const climateData = \{[\s\S]*?Sikkim.*?\n\};')
    js = pattern.sub(climateDataStr, js)
    js = js.replace('', '°')
    
    with open('india_svg_snippet.txt', 'r', encoding='utf-8') as f:
        svg = f.read()
    
    # Escape for JS template literal
    svg = svg.replace('\\\\', '\\\\\\\\').replace('\', '\\\').replace('\$', '\\\$')
    
    initFunction = f'''function loadAndInitIndiaMap() {{
    const rawSvg = {svg};
    const svgContent = '<svg viewBox="0 0 600 680" class="india-map-svg">' + rawSvg + '</svg>';
    document.querySelectorAll('.injected-svg-container').forEach(container => {{
        container.innerHTML = svgContent;
    }});
    initIndiaMapHover();
}}'''

    pattern2 = re.compile(r'function loadAndInitIndiaMap\(\) \{[\s\S]+\}')
    js = pattern2.sub(initFunction, js)
    
    with open('lean_nimbus.js', 'w', encoding='utf-8') as f:
        f.write(js)
        
    print('Fixed JS formatting successfully')

except Exception as e:
    import traceback
    traceback.print_exc()
    print('Error:', e)
