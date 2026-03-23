// Mapa centralizado no campus
var map = L.map('map', {
  center: [-20.80318, -41.1544], // centro aproximado do campus
  zoom: 18,
  maxZoom: 26
});

// Tiles bonitos
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; OpenStreetMap & CartoDB',
  maxZoom: 26
}).addTo(map);


var icones = {
  jambo: L.icon({
    iconUrl: '/icons/water-apple.png',
    iconSize: [25, 25]
  }),
  mangueira: L.icon({
    iconUrl: '/icons/mango (1).png',
    iconSize: [25, 25]
  }),
  amora: L.icon({
    iconUrl: '/icons/icons8-raspberry-96.png',
    iconSize: [25, 25]
  }),
  bananeira: L.icon({
    iconUrl: '/icons/banana.png',
    iconSize: [25, 25]
  }),
  limoeiro: L.icon({
    iconUrl: '/icons/lemon.png',
    iconSize: [25, 25]
  }),
  mamao: L.icon({
    iconUrl: '/icons/icons8-papaya-32.png',
    iconSize: [25, 25]
  }),
  jabuticabeira: L.icon({
    iconUrl: '/icons/rowan.png',
    iconSize: [25, 25]
  }),
  acerola: L.icon({
    iconUrl: '/icons/blueberry.png',
    iconSize: [25, 25]
  }),
  coqueiro: L.icon({
    iconUrl: '/icons/coconut.png',
    iconSize: [25, 25]
  }),
  carambola: L.icon({
    iconUrl: '/icons/carambola.png',
    iconSize: [25, 25]
  }),
  cajueiro: L.icon({
    iconUrl: '/icons/cashew.png',
    iconSize: [25, 25]
  }),

};


function adicionarArvores(lat, lng, quantidade, tipo) {
  for (let i = 0; i < quantidade; i++) {
    // pequeno deslocamento para não sobrepor os ícones
    let offsetLat = lat + (Math.random() - 0.5) * 0.0001;
    let offsetLng = lng + (Math.random() - 0.5) * 0.0001;

    L.marker([offsetLat, offsetLng], { icon: icones[tipo] })
      .addTo(map)
      .bindPopup(`${quantidade} ${tipo.charAt(0).toUpperCase() + tipo.slice(1)}${quantidade > 1 ? 's' : ''}`);
  }
}


adicionarArvores(-20.80275, -41.15434, 1, 'jambo');
adicionarArvores(-20.80319, -41.15433, 1, 'mangueira');
adicionarArvores(-20.80333, -41.15439, 2, 'amora');
adicionarArvores(-20.80339, -41.15442, 2, 'bananeira');
adicionarArvores(-20.80339, -41.15442, 2, 'limoeiro');
adicionarArvores(-20.80345, -41.15444, 2, 'mamao');
adicionarArvores(-20.80329, -41.15437, 1, 'jabuticabeira');
adicionarArvores(-20.80336, -41.15441, 2, 'acerola');
adicionarArvores(-20.80343, -41.15443, 2, 'coqueiro');
adicionarArvores(-20.80273, -41.15551, 1, 'carambola');
adicionarArvores(-20.80209, -41.15482, 1, 'cajueiro');


