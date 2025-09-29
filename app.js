// Inicializar mapa centrado en Pachacutec Ventanilla
var map = L.map('map').setView([-11.860, -77.144], 15);

// Capas base
var osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

var esriSat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
  attribution: 'Tiles &copy; Esri'
});

// Control de capas base
var baseMaps = {
  "OpenStreetMap": osm,
  "Satélite": esriSat
};

// --- Función onEachFeature ---
function onEachFeature(feature, layer) {
  let props = feature.properties;
  let content = '<b>Información:</b><br>';
  for (let key in props) {
    content += `${key}: ${props[key]}<br>`;
  }
  layer.bindPopup(content);
}

// --- Cargar Perímetro ---
fetch('datos/perimetro.geojson')
  .then(res => res.json())
  .then(data => {
    L.geoJSON(data, {
      style: { color: 'red', weight: 2, fillOpacity: 0 },
      onEachFeature: onEachFeature
    }).addTo(map);
  });

// --- Cargar Vías ---
fetch('datos/vias.geojson')
  .then(res => res.json())
  .then(data => {
    L.geoJSON(data, {
      style: { color: 'blue', weight: 2 },
      onEachFeature: onEachFeature
    }).addTo(map);
  });

// --- Cargar Lotes ---
fetch('datos/lotes.geojson')
  .then(res => res.json())
  .then(data => {
    L.geoJSON(data, {
      style: { color: 'green', weight: 1, fillOpacity: 0.3 },
      onEachFeature: onEachFeature
    }).addTo(map);
  });

// Control de capas
L.control.layers(baseMaps, {}).addTo(map);

// --- LEYENDA PERSONALIZADA ---
var legend = L.control({ position: 'bottomright' });

legend.onAdd = function (map) {
  var div = L.DomUtil.create('div', 'info legend');
  div.innerHTML += '<h4>Leyenda</h4>';
  div.innerHTML += '<i style="background:red; width:18px; height:18px; float:left; margin-right:8px; opacity:0.7;"></i> Perímetro<br>';
  div.innerHTML += '<i style="background:blue; width:18px; height:3px; display:inline-block; margin-right:8px; opacity:0.7;"></i> Vías<br>';
  div.innerHTML += '<i style="background:green; width:18px; height:18px; float:left; margin-right:8px; opacity:0.3; border:1px solid green;"></i> Lotes<br>';
  return div;
};
legend.addTo(map);

// --- CONTROL DE BÚSQUEDA DE DIRECCIONES ---
L.Control.geocoder({
  defaultMarkGeocode: true,
  position: 'topleft'
}).addTo(map);