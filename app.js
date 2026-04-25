// Lista donde guardamos todos los pines
let pines = [];

// Diseño del mapa
let layout = {
  mapbox: {
    style: "open-street-map",
    center: { lat: 4.711, lon: -74.0721 },
    zoom: 10
  },
  margin: { t: 0, b: 0, l: 0, r: 0 },
  showlegend: false
};

// Crear el mapa vacío primero
Plotly.newPlot("mapa", [{
  type: "scattermapbox",
  lat: [4.711],
  lon: [-74.0721],
  mode: "markers",
  marker: { size: 1, color: "rgba(0,0,0,0)" }, // punto invisible para inicializar
  hoverinfo: "skip"
}], layout);

// Capturar clic en el contenedor del mapa
document.getElementById("mapa").addEventListener("click", function(evento) {

  // Obtener el objeto interno del mapa de Plotly
  let mapaDiv = document.getElementById("mapa");
  let bbox = mapaDiv.getBoundingClientRect();

  // Coordenadas del clic dentro del div
  let x = evento.clientX - bbox.left;
  let y = evento.clientY - bbox.top;

  // Convertir píxeles a coordenadas lat/lon usando Plotly
  let coordenadas = mapaDiv._fullLayout.mapbox._subplot.map.unproject([x, y]);

  let lat = coordenadas.lat;
  let lon = coordenadas.lng;

  // Agregar pin a la lista
  pines.push({ lat: lat, lon: lon });

  // Reconstruir arrays
  let lats = pines.map(p => p.lat);
  let lons = pines.map(p => p.lon);
  let textos = pines.map((p, i) =>
    `📍 Pin ${i + 1}<br>Lat: ${p.lat.toFixed(4)}<br>Lon: ${p.lon.toFixed(4)}`
  );

  // Actualizar el mapa con todos los pines
  Plotly.react("mapa", [{
    type: "scattermapbox",
    lat: lats,
    lon: lons,
    mode: "markers",
    marker: {
      size: 18,
      color: "red"
    },
    text: textos,
    hoverinfo: "text"
  }], layout);

  // Actualizar contador
  document.getElementById("contador").textContent = `Pines colocados: ${pines.length}`;
});