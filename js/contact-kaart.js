const kaart = L.map("kaart").setView([51.24278, 4.44139], 15);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

const mijnIcoon = L.icon({
    iconUrl: "images/punt-marker.svg",
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -8]
});

L.marker([51.24278, 4.44139], {
    icon: mijnIcoon,
    alt: "Paarse stip op Merksem",
    title: "Merksem, 2170 Antwerpen"
}).addTo(kaart).bindPopup("Merksem, 2170 Antwerpen");
