// const socket = io();


// if(navigator.geolocation){
//     navigator.geolocation.watchPosition((position) => {
//       const {latitude, longitude } = position.coords;
//       socket.emit("send-location", {latitude, longitude });
//     }, 
//    (error) => {
//      console.log(error);
     
//    },
//    {
//      enableHighAccuracy: true,
//      timeout: 5000,
//      maximumAge: 0,
//    }   
// )
// }

// const map = L.map("map").setView([0,0], 10)

// L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
//     attribution: "OpenStreetMap"
// }).addTo(map)

// const markers = {};

// socket.on("receive-location", (data) => {
//     const {id, latitude, longitude } = data;
//     map.setView([latitude, longitude]);
// })

const socket = io();

// Get User Location
if (navigator.geolocation) {
  navigator.geolocation.watchPosition(
    (position) => {
      const { latitude, longitude } = position.coords;

      console.log("Location Sent:", latitude, longitude);

      socket.emit("send-location", {
        latitude,
        longitude,
      });
    },
    (error) => {
      console.error("Geolocation Error:", error);
    },
    {
      enableHighAccuracy: true,
      timeout: 30000, // 30 seconds
      maximumAge: 0,
    }
  );
} else {
  alert("Geolocation is not supported by this browser.");
}

// Initialize Map
const map = L.map("map").setView([0, 0], 16);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

// Store Markers
const markers = {};

// Receive Location Updates
socket.on("receive-location", (data) => {
  const { id, latitude, longitude } = data;

  map.setView([latitude, longitude]);

  if (markers[id]) {
    markers[id].setLatLng([latitude, longitude]);
  } else {
    markers[id] = L.marker([latitude, longitude]).addTo(map);
  }
});

// Remove Marker When User Disconnects
socket.on("user-disconnected", (id) => {
  if (markers[id]) {
    map.removeLayer(markers[id]);
    delete markers[id];
  }
});