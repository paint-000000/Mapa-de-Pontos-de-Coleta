// Pontos de coleta espalhados pela Grande SP (exemplo)
const pontos = [
  { nome: "Coleta de Eletrônicos - Butantã", coords: [-23.56, -46.73] },
  { nome: "Reciclagem de Plástico - Pinheiros", coords: [-23.56, -46.69] },
  { nome: "Coleta de Óleo Usado - Lapa", coords: [-23.53, -46.72] },
  { nome: "Ponto de Reciclagem - Vila Madalena", coords: [-23.56, -46.69] },
  { nome: "Coleta de Eletrônicos - Bairro Centro", coords: [-23.546, -46.932] },
  { nome: "Reciclagem de Plástico - Vila Aurora", coords: [-23.55, -46.938] },
  { nome: "Coleta de Óleo Usado - Jd. Rainha", coords: [-23.543, -46.928] },

  // Pontos mais ao norte
  { nome: "Coleta Zona Norte - Santana", coords: [-23.49, -46.63] },

  // Pontos na Zona Leste
  { nome: "Coleta Zona Leste - Itaquera", coords: [-23.55, -46.48] },

  // Pontos na Zona Sul
  { nome: "Coleta Zona Sul - Santo Amaro", coords: [-23.65, -46.7] },

  // Pontos no ABC Paulista
  { nome: "Coleta em Santo André", coords: [-23.67, -46.53] },
  { nome: "Coleta em São Bernardo do Campo", coords: [-23.7, -46.55] },
];

// Centro do mapa na Grande SP (aprox.)
const centroGrandeSP = [-23.55, -46.65];

// Cria o mapa
const map = L.map("map").setView(centroGrandeSP, 11);

// Mapa base
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors",
}).addTo(map);

// Adiciona marcadores
pontos.forEach((ponto) => {
  L.marker(ponto.coords).addTo(map).bindPopup(`<strong>${ponto.nome}</strong>`);
});

// Ajusta zoom para mostrar todos os pontos
const pontosCoords = pontos.map((p) => p.coords);
const bounds = L.latLngBounds(pontosCoords);
map.fitBounds(bounds);

// Ícone customizado para localização do usuário
const userIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Tenta obter a localização do usuário
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      // Marca a localização do usuário com o ícone customizado
      L.marker([lat, lng], { icon: userIcon })
        .addTo(map)
        .bindPopup("Você está aqui!")
        .openPopup();

      // Centraliza e da zoom na localização do usuário
      map.setView([lat, lng], 14);
    },
    () => {
      alert("Não foi possível acessar sua localização.");
      // Opcional: aqui pode manter o mapa no fitBounds dos pontos
    }
  );
} else {
  alert("Geolocalização não é suportada pelo seu navegador.");
}
